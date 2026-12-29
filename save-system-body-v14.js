/* RESONANCIA: versioned local save format, validation and transfer.
 * No requests, accounts, or remote storage. This is integrity validation, not DRM.
 */
const SaveSystem = (() => {
  "use strict";
  const keys = Object.freeze({state:"adom.ecos.v1",endings:"adom.ecos.endings.v1",memories:"resonancia.memories.v2"});
  const format="resonancia-save", version=1, maxBytes=2*1024*1024;
  const own=(obj,key)=>typeof key==="string"&&Object.prototype.hasOwnProperty.call(obj,key);
  const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
  const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
  const score=(v,def=0,min=-100000,max=100000)=>v===undefined?def:int(v,min,max)?v:null;
  const str=(v,max)=>typeof v==="string"&&v.length<=max;
  const fail=()=>{throw new Error("El archivo contiene datos incompatibles o dañados.")};
  const ensure=(ok)=>{if(!ok)fail()};
  const unique=(arr,test,max)=>{ensure(Array.isArray(arr)&&arr.length<=max&&arr.every(test));return [...new Set(arr)]};
  function campus(c){
    if(c===undefined)return undefined;
    ensure(object(c));
    const ids=QUESTS.map(q=>q.id);
    const credits=score(c.credits,30,0,100000),reputation=score(c.reputation,0);
    ensure(credits!==null&&reputation!==null);
    const exams={},quests={};
    ensure(object(c.exams)&&object(c.quests));
    for(const [k,v] of Object.entries(c.exams)){ensure(/^(0|[1-9][0-9]*)$/.test(k)&&int(+k,0,EXAMS.length-1)&&int(v,0,100)&&v%20===0);exams[k]=v}
    for(const [k,v] of Object.entries(c.quests)){ensure(ids.includes(k)&&v===true);quests[k]=true}
    const objects=unique(c.objects,k=>ids.includes(k),ids.length);
    const used=unique(c.used,k=>objects.includes(k),ids.length);
    const gifts=unique(c.gifts,k=>int(k,0,2),3);
    const visited=unique(c.visited,k=>int(k,0,TOTAL_CHAPTERS-1),TOTAL_CHAPTERS);
    const social={};
    ensure(object(c.social??{}));
    const allowed=SOCIAL_NPCS.flatMap(n=>n.episodes.map((e,i)=>n.id+"_"+i));
    for(const [k,v] of Object.entries(c.social??{})){ensure(allowed.includes(k)&&int(v,0,1));social[k]=v}
    const dates={};ensure(object(c.dates??{}));for(const [key,value] of Object.entries(c.dates??{})){ensure(own(DATING_EVENTS,key)&&int(value,0,1));dates[key]=value}
    return {credits,reputation,visited,exams,quests,objects,used,gifts,social,dates};
  }
  function state(s){
    if(s===null)return null;
    ensure(object(s)&&str(s.name,35)&&s.name.trim()&&
      (own(STORY,s.node)||own(ENDINGS,s.node))&&
      (s.pillar==="Sin asignar"||PILLARS.some(p=>p[0]===s.pillar))&&["Ella","Él","Elle","Otro"].includes(s.pronouns)&&
      validHair(s.hair??"natural")&&int(s.look??0,0,LOOKS.length-1)&&int(s.outfit??0,0,WARDROBE.length-1)&&
      (s.route===null||s.route===undefined||own(ROUTES,s.route)));
    const out={name:s.name.trim(),look:s.look??0,outfit:s.outfit??0,hair:hairOf(s.hair),skin:skinOf(s.skin),shoes:shoeOf(s.shoes),pillar:s.pillar,pronouns:s.pronouns,node:s.node,route:s.route??null,steps:score(s.steps,0,0,100000),flags:{},log:[]};
    ensure(out.steps!==null&&object(s.flags??{})&&Array.isArray(s.log??[])&&(s.log??[]).length<=5000);
    const knownFlags=["responsible","protect","leak","choose_romance","choose_secret","choose_independent"];
    for(const [k,v] of Object.entries(s.flags??{})){ensure(knownFlags.includes(k)&&typeof v==="boolean");out.flags[k]=v}
    for(const k of ["trust","clues","risk","caution",...Object.keys(ROUTES)]){const v=score(s[k]);ensure(v!==null);out[k]=v}
    for(const e of s.log??[]){ensure(object(e)&&str(e.speaker,200)&&str(e.text,10000));out.log.push({speaker:e.speaker,text:e.text})}
    if(s.wallet!==undefined){ensure(object(s.wallet)&&int(s.wallet.balance,0,10000000));out.wallet={balance:s.wallet.balance,owned:unique(s.wallet.owned,i=>int(i,0,WARDROBE.length-1),WARDROBE.length),claims:unique(s.wallet.claims,k=>typeof k==="string"&&/^(daily_\d{4}-\d{2}-\d{2}|[a-z]+_\d{4})$/.test(k),10000)};ensure(out.wallet.owned.includes(out.outfit))}
    out.chapterStarted=s.chapterStarted===undefined?-1:s.chapterStarted;ensure(int(out.chapterStarted,-1,TOTAL_CHAPTERS-1));
    out.sceneOutfits={};ensure(object(s.sceneOutfits??{})&&Object.keys(s.sceneOutfits??{}).length<=3000);
    for(const [id,v] of Object.entries(s.sceneOutfits??{})){ensure(own(STORY,id)&&object(v)&&own(PERSON,v.actor)&&int(v.outfit,0,WARDROBE.length-1)&&int(v.kind,0,2));out.sceneOutfits[id]={actor:v.actor,outfit:v.outfit,kind:v.kind}}
    if(s.chapterMerit!==undefined){ensure(int(s.chapterMerit,0,100000));out.chapterMerit=s.chapterMerit}
    if(s.chapterMemoryProgress!==undefined){const p=s.chapterMemoryProgress;ensure(object(p)&&int(p.chapter,0,TOTAL_CHAPTERS-1)&&int(p.friend,0,100000)&&int(p.romance,0,100000)&&(p.friendRoute===null||chapterFriendEligible(p.friendRoute))&&(p.romanceRoute===null||own(ROUTES,p.romanceRoute)));out.chapterMemoryProgress={chapter:p.chapter,friend:p.friend,romance:p.romance,friendRoute:p.friendRoute,romanceRoute:p.romanceRoute};}if(s.met!==undefined)out.met=unique(s.met,id=>own(PERSON,id),Object.keys(PERSON).length);
    const c=campus(s.campus);if(c!==undefined)out.campus=c;
    if(s.correspondence!==undefined){ensure(object(s.correspondence));out.correspondence={};for(const [k,v] of Object.entries(s.correspondence)){ensure(own(JOURNAL_LETTERS,k)&&int(v,0,1));out.correspondence[k]=v}}
    return out;
  }
  function endings(a){return unique(a,k=>own(ENDINGS,k),Object.keys(ENDINGS).length)}
  function memories(a){
    ensure(Array.isArray(a)&&a.length<=8000);
    return a.map(m=>{
      ensure(object(m)&&own(MOMENTS,m.id)&&str(m.name,35)&&m.name.trim()&&int(m.look,0,LOOKS.length-1)&&int(m.outfit,0,WARDROBE.length-1)&&validHair(m.hair??"natural"));
      ensure(m.place===undefined||str(m.place,160));const meta=MOMENTS[m.id];ensure(m.route===meta.route&&(own(ROUTES,m.route)||m.route==="seraphine"||((meta.kind==="friendship"||meta.kind==="chapter_friend")&&own(PERSON,m.route)&&own(CG_ROUTES,m.route))));
      return {id:m.id,route:meta.route,title:meta.title,chapter:meta.chapter,name:m.name,look:m.look,outfit:m.outfit,hair:hairOf(m.hair),skin:skinOf(m.skin),shoes:shoeOf(m.shoes),...(m.place!==undefined?{place:m.place}:{})};
    });
  }
  function validate(key,value){
    if(key===keys.state)return state(value);
    if(key===keys.endings)return endings(value);
    if(key===keys.memories)return memories(value);
    fail();
  }
  function read(key,fallback,storage=localStorage){
    try{const raw=storage.getItem(key);return {value:raw===null?fallback:validate(key,JSON.parse(raw)),ok:true};}
    catch{return {value:fallback,ok:false};}
  }
  function write(key,value,storage=localStorage){
    try{const data=JSON.stringify(validate(key,value));storage.setItem(key,data);return storage.getItem(key)===data;}catch{return false;}
  }
  function pack(s,e,m){return {format,version,exportedAt:new Date().toISOString(),state:state(s),endings:endings(e),memories:memories(m)}}
  function parse(raw){
    ensure(typeof raw==="string"&&raw.length<=maxBytes);
    const x=JSON.parse(raw);
    ensure(object(x)&&x.format===format&&x.version===version&&Object.hasOwn(x,"state")&&Object.hasOwn(x,"endings")&&Object.hasOwn(x,"memories"));
    return {state:state(x.state),endings:endings(x.endings),memories:memories(x.memories)};
  }
  // SHA-256 detects corruption, not malicious edits by somebody controlling the browser.
  async function digest(value){
    if(!globalThis.crypto?.subtle)throw new Error("El navegador no permite comprobar la integridad del archivo.");
    const bytes=new TextEncoder().encode(JSON.stringify(value));
    return Array.from(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
  }
  async function packVerified(s,e,m){
    const payload=pack(s,e,m);
    return {format,version:2,payload,sha256:await digest(payload)};
  }
  async function parseVerified(raw){
    ensure(typeof raw==="string"&&raw.length<=maxBytes);
    const x=JSON.parse(raw);
    ensure(object(x)&&x.format===format);
    if(x.version===1)return {data:parse(raw),legacy:true};
    ensure(x.version===2&&object(x.payload)&&typeof x.sha256==="string"&&/^[a-f0-9]{64}$/.test(x.sha256));
    ensure(await digest(x.payload)===x.sha256);
    return {data:parse(JSON.stringify(x.payload)),legacy:false};
  }
  function replace(data,storage=localStorage){
    const entries=[[keys.state,data.state],[keys.endings,data.endings],[keys.memories,data.memories]];
    const prepared=entries.map(([key,value])=>[key,JSON.stringify(validate(key,value))]);
    const previous=prepared.map(([key])=>[key,storage.getItem(key)]);
    try{
      for(const [key,value] of prepared){storage.setItem(key,value);if(storage.getItem(key)!==value)throw new Error("No se pudo guardar")}
    }catch(e){
      for(const [key,value] of previous){try{if(value===null)storage.removeItem(key);else storage.setItem(key,value)}catch{}}
      throw new Error("No se pudo importar el archivo. Revisá el almacenamiento disponible y tu copia de seguridad.");
    }
  }
  return Object.freeze({keys,maxBytes,read,write,pack,parse,packVerified,parseVerified,replace,state,endings,memories});
})();
