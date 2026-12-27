const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const ctx=vm.createContext({console});
const files=["story.js","routes.js","newroutes.js","expansion.js","semester.js","wardrobe.js","campus.js","save-system.js"];
files.forEach(file=>vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),ctx,{filename:file}));
const out=vm.runInContext(`
let base={name:"Personaje de prueba",look:2,outfit:19,pillar:"Ánima",pronouns:"Ella",node:"s_elian_24a",steps:58,route:"elian",flags:{protect:true},log:[{speaker:"Elian",text:"Hola"}],trust:10,clues:12,risk:0,caution:1,elian:8,campus:{credits:130,reputation:2,visited:[0,1,2,3,4,5,24],exams:{"0":80},quests:{note:true},objects:["note"],used:["note"],gifts:[0]}};
const m={id:"elian_9",route:"elian",title:"Original",chapter:9,name:base.name,look:2,outfit:19};
const saved=SaveSystem.pack(base,["end_elian"],[m]);
const data=SaveSystem.parse(JSON.stringify(saved));
const roundTrip=data.state.node===base.node&&data.state.campus.exams[0]===80&&data.state.campus.used[0]==="note"&&data.endings[0]==="end_elian"&&data.memories[0].id===m.id;
let rejected=0;
for(const bad of [{...saved,format:"other"},{...saved,version:2},{...saved,state:{...saved.state,node:"constructor"}},{...saved,state:{...saved.state,look:999}},{...saved,state:{...saved.state,campus:{...saved.state.campus,credits:"<img>"}}},{...saved,memories:[{...m,route:"constructor"}]},{...saved,endings:["__proto__"]}]){
try{SaveSystem.parse(JSON.stringify(bad))}catch{rejected++}}
const mem=new Map([["unrelated","keep"]]);
const storage={getItem:k=>mem.has(k)?mem.get(k):null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
SaveSystem.replace(data,storage);
const restored=SaveSystem.read(SaveSystem.keys.state,null,storage).value.node===base.node;
const before=mem.get(SaveSystem.keys.state);
let once=true,didThrow=false;
const failing={...storage,setItem(k,v){if(k===SaveSystem.keys.endings&&once){once=false;throw Error("quota")}storage.setItem(k,v)}};
try{SaveSystem.replace({...data,state:{...data.state,name:"Other"}},failing)}catch{didThrow=true}
({roundTrip,rejected,restored,rollback:didThrow&&mem.get(SaveSystem.keys.state)===before,unrelated:mem.get("unrelated")==="keep"});
`,ctx);
assert.equal(out.roundTrip,true);
assert.equal(out.rejected,7);
assert.equal(out.restored,true);
assert.equal(out.rollback,true);
assert.equal(out.unrelated,true);
console.log("OK: guardados, validación, restauración, rollback y aislamiento.");

// New integrity checks run in the same JS VM with standards-compatible Web Crypto.
ctx.crypto=require("node:crypto").webcrypto;
ctx.TextEncoder=TextEncoder;
(async()=>{
  const result=await vm.runInContext(`(async()=>{
    const legacyCopy=SaveSystem.pack(base,["end_elian"],[m]);
    const checkedCopy=await SaveSystem.packVerified(base,["end_elian"],[m]);
    const round=await SaveSystem.parseVerified(JSON.stringify(checkedCopy));
    const old=await SaveSystem.parseVerified(JSON.stringify(legacyCopy));
    checkedCopy.payload.state.clues++;
    let modified=false;
    try{await SaveSystem.parseVerified(JSON.stringify(checkedCopy))}catch{modified=true}
    return {valid:round.data.state.clues===12&&!round.legacy,old:old.legacy&&old.data.state.clues===12,modified};
  })()`,ctx);
  assert.equal(result.valid,true);
  assert.equal(result.old,true);
  assert.equal(result.modified,true);
  console.log("OK: SHA-256, archivo alterado rechazado y legado compatible.");
})().catch(e=>{console.error(e);process.exitCode=1});
