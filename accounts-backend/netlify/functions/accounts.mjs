import { getDatabase } from "@netlify/database";
import { randomBytes, randomUUID, createHash, scrypt as derive, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
const scrypt=promisify(derive);
const hash=(s)=>createHash("sha256").update(s).digest("hex");
const newToken=()=>randomBytes(32).toString("base64url");
const db=getDatabase();
const allowedOrigins=new Set(["https://resonanciaotome.org","https://www.resonanciaotome.org"]);
const passwordValid=p=>typeof p==="string"&&p.length>=10&&p.length<=128;
const nameOf=n=>typeof n==="string"?n.normalize("NFC").trim().replace(/ +/g," "):"";
const nameValid=n=>n.length>=3&&n.length<=35&&/^[\p{L}\p{N}][\p{L}\p{N} _-]*$/u.test(n);
const canonical=n=>n.toLocaleLowerCase("es");
const hashPassword=async password=>{const salt=randomBytes(16);const key=await scrypt(password,salt,64,{N:32768,r:8,p:3,maxmem:96*1024*1024});return "scrypt-v1:"+salt.toString("hex")+":"+key.toString("hex")};
const verifyPassword=async (password,stored)=>{try{const [,salt,expected]=stored.split(":");if(!/^[a-f0-9]{32}$/.test(salt)||!/^[a-f0-9]{128}$/.test(expected))return false;const key=await scrypt(password,Buffer.from(salt,"hex"),64,{N:32768,r:8,p:3,maxmem:96*1024*1024});return timingSafeEqual(key,Buffer.from(expected,"hex"))}catch{return false}};
const fakeHash="scrypt-v1:"+"0".repeat(32)+":"+"0".repeat(128);
const tokenFormat=t=>typeof t==="string"&&/^[A-Za-z0-9_-]{43}$/.test(t);
async function attempt(key,limit){const k=hash(key);const [r]=await db.sql`INSERT INTO resonance_rate (k,count,expires_at) VALUES (${k},1,now()+interval '15 minutes') ON CONFLICT(k) DO UPDATE SET count=CASE WHEN resonance_rate.expires_at<=now() THEN 1 ELSE resonance_rate.count+1 END, expires_at=CASE WHEN resonance_rate.expires_at<=now() THEN now()+interval '15 minutes' ELSE resonance_rate.expires_at END RETURNING count`;return Number(r.count)<=limit}
async function session(id){const token=newToken();await db.sql`INSERT INTO resonance_sessions(token_hash,user_id,expires_at) VALUES (${hash(token)},${id},now()+interval '30 days')`;return token}
function snapshotValid(s){return s&&typeof s==="object"&&!Array.isArray(s)&&s.format==="resonancia-save"&&s.version===1&&Object.hasOwn(s,"state")&&Array.isArray(s.endings)&&Array.isArray(s.memories)&&s.endings.length<=2000&&s.memories.length<=8000&&(s.state===null||typeof s.state==="object")&&JSON.stringify(s).length<=2*1024*1024}
export default async (req,context)=>{
 const origin=req.headers.get("origin")||"";
 const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Vary":"Origin","X-Content-Type-Options":"nosniff"};
 if(allowedOrigins.has(origin)){headers["Access-Control-Allow-Origin"]=origin;headers["Access-Control-Allow-Methods"]="POST, OPTIONS";headers["Access-Control-Allow-Headers"]="Content-Type, Authorization";headers["Access-Control-Max-Age"]="600"}
 const response=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(req.method==="OPTIONS")return allowedOrigins.has(origin)?new Response(null,{status:204,headers}):response({error:"Origen no permitido."},403);
 if(req.method==="GET"){try{await db.sql`SELECT 1`;return response({ok:true,service:"resonancia-accounts"})}catch{return response({ok:false},503)}}
 if(req.method!=="POST"||!allowedOrigins.has(origin))return response({error:"Solicitud no permitida."},403);
 try{
  const size=Number(req.headers.get("content-length")||0);if(size>2200000)return response({error:"La partida supera el límite."},413);
  const text=await req.text();if(text.length>2200000)return response({error:"La partida supera el límite."},413);
  let body;try{body=JSON.parse(text)}catch{return response({error:"Solicitud inválida."},400)}
  if(!body||typeof body!=="object")return response({error:"Solicitud inválida."},400);
  const action=body.action;
  if(["register","login","recover"].includes(action)){
   const name=nameOf(body.name),handle=canonical(name),pass=body.password;
   if(!nameValid(name)||!passwordValid(pass))return response({error:"Usá un nombre de 3 a 35 caracteres y una contraseña de 10 a 128 caracteres."},400);
   const ip=context.ip||"unknown";
   if(!await attempt("ip:"+ip,35)||!await attempt("handle:"+handle,8))return response({error:"Demasiados intentos. Esperá 15 minutos."},429);
   if(action==="register"){
    const id=randomUUID(),recovery=newToken(),password_hash=await hashPassword(pass);
    const rows=await db.sql`INSERT INTO resonance_users (id,handle,display_name,password_hash,recovery_hash) VALUES (${id},${handle},${name},${password_hash},${hash(recovery)}) ON CONFLICT(handle) DO NOTHING RETURNING id`;
    if(!rows.length)return response({error:"Ese nombre no está disponible."},409);
    return response({id,name,token:await session(id),recovery,revision:0,snapshot:null},201);
   }
   const [u]=await db.sql`SELECT id,display_name,password_hash,recovery_hash,revision,snapshot FROM resonance_users WHERE handle=${handle}`;
   if(action==="login"){
    const ok=await verifyPassword(pass,u?.password_hash||fakeHash);
    if(!u||!ok)return response({error:"Nombre o contraseña incorrectos."},401);
    return response({id:u.id,name:u.display_name,token:await session(u.id),revision:u.revision,snapshot:u.snapshot});
   }
   if(!u||!tokenFormat(body.recovery)||!timingSafeEqual(Buffer.from(hash(body.recovery),"hex"),Buffer.from(u.recovery_hash,"hex")))return response({error:"Nombre o código de recuperación incorrectos."},401);
   const code=newToken(),newHash=await hashPassword(pass),client=await db.pool.connect();
   try{await client.query("BEGIN");const update=await client.query("UPDATE resonance_users SET password_hash=$1,recovery_hash=$2 WHERE id=$3 AND recovery_hash=$4 RETURNING id",[newHash,hash(code),u.id,u.recovery_hash]);if(!update.rowCount){await client.query("ROLLBACK");return response({error:"Código ya utilizado."},409)}await client.query("DELETE FROM resonance_sessions WHERE user_id=$1",[u.id]);await client.query("COMMIT")}catch(e){await client.query("ROLLBACK");throw e}finally{client.release()}
   return response({id:u.id,name:u.display_name,token:await session(u.id),recovery:code,revision:u.revision,snapshot:u.snapshot});
  }
  const token=(req.headers.get("authorization")||"").replace(/^Bearer /,"");
  if(!tokenFormat(token))return response({error:"Iniciá sesión."},401);
  const th=hash(token),[u]=await db.sql`SELECT u.id,u.display_name,u.revision,u.snapshot FROM resonance_sessions s JOIN resonance_users u ON u.id=s.user_id WHERE s.token_hash=${th} AND s.expires_at>now()`;
  if(!u)return response({error:"Sesión vencida. Iniciá sesión de nuevo."},401);
  if(action==="load")return response({id:u.id,name:u.display_name,snapshot:u.snapshot,revision:u.revision});
  if(action==="logout"){await db.sql`DELETE FROM resonance_sessions WHERE token_hash=${th}`;return response({ok:true})}
  if(action==="save"){
   if(!Number.isSafeInteger(body.revision)||body.revision<0||!snapshotValid(body.snapshot))return response({error:"Partida inválida."},400);
   const [next]=await db.sql`UPDATE resonance_users SET snapshot=${JSON.stringify(body.snapshot)}::jsonb,revision=revision+1 WHERE id=${u.id} AND revision=${body.revision} RETURNING revision`;
   if(!next)return response({error:"La partida cambió en otro dispositivo. Volvé a iniciar sesión antes de sobrescribirla.",code:"CONFLICT"},409);
   return response({revision:next.revision});
  }
  return response({error:"Acción desconocida."},400);
 }catch(e){console.error("Resonancia account operation failed",e?.name||"Error");return response({error:"El servicio no está disponible en este momento."},503)}
};
export const config={path:"/api/accounts",rateLimit:{action:"rate_limit",aggregateBy:["ip"],windowSize:60,windowLimit:80}};
