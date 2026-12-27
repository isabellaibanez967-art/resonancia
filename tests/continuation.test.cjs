const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['story.js','routes.js','newroutes.js','expansion.js','semester.js','avatar-colors.js','wardrobe.js','campus.js','voice-scenes.js','early-voices.js','continuation-data.js','continuation.js','continuation-campus.js','reading-mode.js','save-system.js'];
const db=new Map();const context=vm.createContext({console,crypto:require('node:crypto').webcrypto,TextEncoder,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)}});
for(const f of files)vm.runInContext(fs.readFileSync(path.resolve(__dirname,'..',f),'utf8'),context,{filename:f});
context.assert=assert;
vm.runInContext(`
assert.equal(TOTAL_CHAPTERS,148);assert.equal(CONTINUATION.length,100);assert.equal(Object.keys(ROUTES).length,20);
assert.equal(EXAMS.length,14);assert.equal(QUESTS.length,17);assert.equal(TOTAL_ENDINGS,Object.keys(ENDINGS).length);
assert.equal(new Set(CONTINUATION.map(r=>r[0])).size,100);
assert.equal(new Set(CONTINUATION.map(r=>r[4])).size,100);
for(const [id,r] of Object.entries(ROUTES)){
 for(let ch=48;ch<148;ch++){
  const key="z_"+id+"_"+ch;
  assert.equal(STORY[key].chapter,ch);assert.equal(STORY[key].next,key+"a");
  const sc=STORY[key+"a"];assert.equal(sc.choices.length,3);assert.ok(PERSON[sc.speaker]);assert.ok(typeof sc.text==='string'||typeof sc.text==='function');
  for(const c of sc.choices){
   assert.ok(STORY[c.next]);
   let outcome=STORY[c.next];
   assert.ok(STORY[outcome.next]||ENDINGS[outcome.next]||outcome.next==="future_romance_"+id);
   if(c.memory)assert.equal(MOMENTS[c.memory].route,id);
  }
 }
 for(let choiceIndex=0;choiceIndex<3;choiceIndex++){
  let node="z_"+id+"_48",seen=new Set(),steps=0;
  while(STORY[node]){
   let sc=STORY[node];seen.add(sc.chapter);node=sc.choices?sc.choices[choiceIndex].next:sc.next;
   assert.ok(++steps<500);
  }
  assert.equal(seen.size,100);assert.equal(node,["future_romance_"+id,"future_nexum","future_independent"][choiceIndex]);
 }
 const state={name:"Prueba",pillar:"Ánima",pronouns:"Elle",route:id,node:"z_"+id+"_147a",steps:500,flags:{},log:[],campus:{credits:200,reputation:30,visited:Array.from({length:148},(_,i)=>i),exams:Object.fromEntries(EXAMS.map((e,i)=>[i,100])),quests:Object.fromEntries(QUESTS.map(e=>[e.id,true])),objects:QUESTS.map(q=>q.id),used:QUESTS.map(q=>q.id),gifts:[]}};
 const packed=SaveSystem.pack(state,["future_"+id],[]);assert.equal(SaveSystem.parse(JSON.stringify(packed)).state.node,state.node);
}
for(const x of CHECKPOINTS){if(x.exam!==undefined)assert.ok(EXAMS[x.exam].ch<=x.at);else assert.ok(QUESTS.find(q=>q.id===x.quest).ch<=x.at)}
assert.equal(EARLY_VOICES.length,93);
assert.equal(new Set(Object.values(STORY).map(s=>s.chapter)).size,148);
assert.ok(Object.values(STORY).every(s=>!('audio' in s)&&!('audioStart' in s)&&!('audioEnd' in s)));
for(const id of Object.keys(ROUTES)){
 for(let ch=4;ch<148;ch++){
  const key=(ch<24?"x_":ch<48?"s_":"z_")+id+"_"+ch;
  // Written content remains available before any branching decision in this chapter.
  let n=key,textFound=false;for(let i=0;i<5&&STORY[n]?.chapter===ch;i++){
   const s=STORY[n];if((typeof s.text==='string'&&s.text.trim())||typeof s.text==='function')textFound=true;
   if(s.choices)break;n=s.next;
  }
  assert.ok(textFound,id+" capítulo "+(ch+1)+" sin texto antes de decidir");
 }
}
for(const id of NEW_TEXT_ROUTES){
 assert.ok(STORY.night.choices.some(c=>c.flag===id));
 assert.ok(STORY[id+"_meet"]&&STORY[id+"_voice"]&&!STORY[id+"_voice"].audio);
 assert.ok(STORY[id+"_confession"]&&!STORY[id+"_confession"].audio);
 assert.ok(ENDINGS["end_"+id]&&ENDINGS["future_"+id]);
 assert.equal(MOMENTS[id+"_34"].kind,"composition");
 assert.ok(CG_ROUTES[id]);
 assert.equal(PERSONAL_ARCS[id].length,6);assert.equal(FUTURE_ROUTE_BEATS[id].length,10);assert.equal(NEW_SEMESTER_LINES[id].length,6);for(const ch of [24,27,34,39,44,47]){const sc=STORY["s_"+id+"_"+ch+"a"];assert.equal(sc.speaker,id);assert.ok(!sc.audio);}
 for(let ch=4;ch<48;ch++){const key=(ch<24?"x_":"s_")+id+"_"+ch;assert.ok(STORY[key]&&STORY[key+"a"]);}
}
assert.equal(Object.keys(DATING_EVENTS).length,40);
for(const id of Object.keys(ROUTES)){const dates=Object.values(DATING_EVENTS).filter(e=>e.route===id);assert.equal(dates.length,2);for(const d of dates){assert.equal(MOMENTS[d.id].route,id);assert.equal(MOMENTS[d.id].kind,"composition");assert.equal(d.options.length,2)}}
assert.ok(STORY.decision_voice.text&&!STORY.decision_voice.audio);
assert.equal(STORY.decision_voice.next,"decision");
for(const [key,s] of Object.entries(STORY)){
 if(s.next==="decision"&&key!=="decision_voice")assert.fail("No pasa por diálogo del capítulo 4: "+key);
 for(const c of s.choices||[])assert.notEqual(c.next,"decision");
}
console.log("OK: 148 capítulos con texto; ninguna escena contiene metadatos de audio.");
console.log("OK: 148 capítulos; 20 rutas × 3 recorridos completos; 14 exámenes; 17 investigaciones; "+TOTAL_ENDINGS+" finales; guardados compatibles.");
`,context);
