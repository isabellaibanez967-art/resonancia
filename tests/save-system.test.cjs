const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const ctx=vm.createContext({console});
const files=["story.js","routes.js","newroutes.js","expansion.js","semester.js","avatar-colors.js","wardrobe.js","campus.js","save-system.js"];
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

// Personalized hair survives import, export and independent memory snapshots.
const hairChecks=vm.runInContext(`(()=>{
 const saved=SaveSystem.pack({...base,hair:"pink"},[],[{...m,hair:"blue"}]);
 const restored=SaveSystem.parse(JSON.stringify(saved));
 let rejected=0;
 for(const bad of [{...saved,state:{...saved.state,hair:"constructor"}},{...saved,memories:[{...m,hair:"<img>"}]}]){
  try{SaveSystem.parse(JSON.stringify(bad))}catch{rejected++}
 }
 return {palette:Object.keys(HAIR_COLORS).length,avatar:restored.state.hair,memory:restored.memories[0].hair,old:SaveSystem.pack(base,[],[m]).state.hair,oldMemory:SaveSystem.pack(base,[],[m]).memories[0].hair,rejected};
})()`,ctx);
assert.equal(hairChecks.palette,24);
assert.equal(hairChecks.avatar,"pink");
assert.equal(hairChecks.memory,"blue");
assert.equal(hairChecks.old,"natural");
assert.equal(hairChecks.oldMemory,"natural");
assert.equal(hairChecks.rejected,2);
console.log("OK: 24 colores, recuerdos independientes, guardados antiguos y validación de color.");
const wardrobeChecks=vm.runInContext(`(()=>{
 const store=new Map();
 const read=(k,f)=>store.get(k)??f, save=(k,v)=>store.set(k,v),notify=()=>{};
 // Keep test variables local to utility; verify persisted snapshot through SaveSystem.
 const memoryId=Object.keys(MOMENTS).find(k=>MOMENTS[k].route==="cael"&&MOMENTS[k].kind==="pair");
 const meta=MOMENTS[memoryId];
 const newMemory={id:memoryId,route:meta.route,name:"Luna",look:10,outfit:19,hair:"purple"};
 const checked=SaveSystem.pack({...base,look:10,hair:"silver"},[],[newMemory]);
 return {lookCount:LOOKS.length,masks:HAIR_MASKS.length,avatar:checked.state.look,photo:checked.memories[0].look,photoHair:checked.memories[0].hair,usesComposite:!originalPair(newMemory),newStyle:avatarStyle(10,19).includes("avatar-style-10.jpg")};
})()`,ctx);
assert.equal(wardrobeChecks.lookCount,11);
assert.equal(wardrobeChecks.masks,11);
assert.equal(wardrobeChecks.avatar,10);
assert.equal(wardrobeChecks.photo,10);
assert.equal(wardrobeChecks.photoHair,"purple");
assert.equal(wardrobeChecks.usesComposite,true);
assert.equal(wardrobeChecks.newStyle,true);
console.log("OK: 11 apariencias, recursos y recuerdos compatibles con las nuevas variantes.");

const customChecks=vm.runInContext(`(()=>{
 const saved=SaveSystem.pack({...base,hair:"#A458DA",campus:{...base.campus,social:{mara_0:1,vera_1:0}}},[],[{...m,hair:"#10c2ef"}]);
 const restored=SaveSystem.parse(JSON.stringify(saved));
 let rejected=0;
 for(const bad of [{...saved,state:{...saved.state,hair:"#123abc;"}},{...saved,state:{...saved.state,campus:{...saved.state.campus,social:{unknown:1}}}},{...saved,state:{...saved.state,campus:{...saved.state.campus,social:{mara_0:2}}}}])try{SaveSystem.parse(JSON.stringify(bad))}catch{rejected++}
 return {hair:restored.state.hair,memory:restored.memories[0].hair,social:restored.state.campus.social.mara_0,npcs:SOCIAL_NPCS.length,rejected};
})()`,ctx);
assert.equal(customChecks.hair,"#a458da");assert.equal(customChecks.memory,"#10c2ef");assert.equal(customChecks.social,1);assert.equal(customChecks.npcs,12);assert.equal(customChecks.rejected,3);
console.log("OK: color libre, NPC y encuentros persistentes con validación.");

const dateChecks=vm.runInContext(`(()=>{
 const m2={id:"date_noah_0",route:"noah",name:base.name,look:2,outfit:19,hair:"#8a44ff"};
 const payload=SaveSystem.pack({...base,campus:{...base.campus,dates:{date_noah_0:0,date_leyar_1:1}}},[],[m2]);
 const restored=SaveSystem.parse(JSON.stringify(payload));
 let rejected=0;
 for(const bad of [{foo:0},{date_noah_0:2}])try{SaveSystem.pack({...base,campus:{...base.campus,dates:bad}},[],[])}catch{rejected++}
 return {dates:restored.state.campus.dates.date_leyar_1,memory:restored.memories[0].id,rejected,legacy:SaveSystem.pack(base,[],[]).state.campus.dates};
})()`,ctx);
assert.equal(dateChecks.dates,1);assert.equal(dateChecks.memory,"date_noah_0");assert.equal(dateChecks.rejected,2);assert.equal(Object.keys(dateChecks.legacy).length,0);console.log("OK: citas, álbum y validación compatible.");
