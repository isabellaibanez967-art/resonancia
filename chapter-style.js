/* Chapter entry gates and three optional wardrobe choices for important encounters. */
const SCENE_STYLE_PROFILES={
 formal:{title:"Una ocasión especial",pools:[[44,52,41,58,59,46,3,19,23,29,36,39],[55,43,48,33,37,17,24,30,7,14]],hints:["Natural y personal","Elegante y apropiado para la ocasión","Original, con un detalle llamativo"],lines:["Me alegra que hayas venido tal como sos. Lo importante es compartir este momento.","Ese conjunto queda muy bien para esta ocasión. ¿Me guardás un momento para conversar?","Vaya, no esperaba ese estilo. Tiene mucha personalidad; me gustaría saber qué te inspiró."]},
 academic:{title:"Preparación académica",pools:[[40,53,20,12,6,22,15,4,50],[47,51,26,32,8,10,11,25,5,7]],hints:["Tu estilo habitual","Ordenado y práctico para trabajar","Creativo y diferente"],lines:["Perfecto, vamos a ponernos manos a la obra. No hace falta impresionar a nadie.","Se nota que pensaste en la actividad. ¿Revisamos juntos los detalles?","Ese look es inesperado. Me recuerda que una mirada diferente puede descubrir lo que otros pasan por alto."]},
 intimate:{title:"Un momento personal",pools:[[27,42,49,57,13,31,22,4,9,21],[43,46,55,56,17,30,34,35,5,14]],hints:["Cómodo y auténtico","Cálido, con un toque especial","Atrevido y expresivo"],lines:["Me gusta que podamos encontrarnos sin formalidades. ¿Caminamos un rato?","Hoy te ves especialmente bien. Me alegra que hayas elegido compartir este momento conmigo.","¡Qué cambio! Me gusta que tengas tu propio estilo. Contame qué te hizo elegirlo."]},
 casual:{title:"Un encuentro en el campus",pools:[[21,22,4,6,9,10,16,27,31,38,45,54,57],[17,30,34,35,7,8,11,24,32,37,42,55]],hints:["Tu look de siempre","Casual y cercano","Un estilo con carácter"],lines:["¡Hola! Qué gusto verte. Podemos conversar con tranquilidad.","Me encanta ese toque de tu conjunto. Se siente muy tuyo.","¡Eso sí que es un cambio! Me sorprendiste, y tengo curiosidad por saber más."]}
};
function styleActor(sc){
 const id=sc?.speaker||sc?.portrait||((sc?.companion||state?.node?.startsWith("stream_exp_ch"))&&state?.route?state.route:null);
 return id&&PERSON[id]?id:null;
}
function sceneStyleProfile(sc){
 const t=(sc.title+" "+sc.place+" "+sc.context).toLowerCase();
 return /gala|baile|festival|ceremonia|celebración|fiesta|banquete|máscara/.test(t)?"formal":/cita|confesi[oó]n|paseo|jardín|terraza|observatorio|promesa|encuentro inesperado/.test(t)?"intimate":/archivo|biblioteca|laboratorio|examen|prueba|investigaci[oó]n|conferencia|aula/.test(t)?"academic":"casual";
}
function chapterNeedsStart(sc=current()){return !!state&&!!sc&&state.chapterStarted!==sc.chapter}
function styleDecisionNeeded(sc=current()){
 if(!state||!sc||!styleActor(sc)||state.sceneOutfits?.[state.node])return false;
 const already=Object.keys(state.sceneOutfits||{}).some(id=>STORY[id]?.chapter===sc.chapter);
 const special=!!sc.choices&&/gala|baile|festival|confesi[oó]n|cita|declaraci[oó]n|ceremonia|ba[nñ]quete|despedida|promesa|primer encuentro|encuentro inesperado/i.test(sc.title||"");
 return !already||special;
}
function scenePrepPending(){return chapterNeedsStart()||styleDecisionNeeded()}
function styleOptions(sc=current()){
 const w=wallet(),p=SCENE_STYLE_PROFILES[sceneStyleProfile(sc)],compatible=wardrobeChoices(state.look,state.pronouns).filter(i=>!COOP_OUTFITS.has(i));
 const first=Number.isInteger(state.outfit)&&w.owned.includes(state.outfit)&&outfitForLook(state.outfit,state.look)&&outfitForPronouns(state.outfit,state.pronouns)?state.outfit:(compatible.find(i=>w.owned.includes(i))??0);
 const used=new Set([first]);
 const seed=sc.chapter+Array.from(state.node).reduce((sum,x)=>sum+x.charCodeAt(0),0);
 const options=[{outfit:first,price:0,hint:p.hints[0],type:0}];
 for(let j=0;j<2;j++){
  const pool=p.pools[j].filter(i=>compatible.includes(i)&&!used.has(i));
  const fallback=compatible.filter(i=>!used.has(i));const list=pool.length?pool:fallback;
  const outfit=list[seed%list.length];if(outfit===undefined)continue;used.add(outfit);
  options.push({outfit,price:w.owned.includes(outfit)?0:(j===0?15:30),hint:p.hints[j+1],type:j+1});
 }
 return options;
}
function chapterEntryScreen(sc=current()){
 const title=chapterNames[sc.chapter]||sc.title;return '<main class="page chapter-entry"><div class="chapter-entry-cover" style="background-image:linear-gradient(0deg,#241934db,#24193420),url(assets/real/loc-'+sceneRegion(sc.place)+'.jpg)"><span class="eyebrow">Temporada 1 · Capítulo '+(sc.chapter+1)+' de '+TOTAL_CHAPTERS+'</span><h1>'+safe(title)+'</h1><p>'+safe(sc.place)+'</p></div><section class="panel chapter-entry-body"><p>Tu historia está lista. Podés retomar desde este punto cuando quieras.</p><p class="muted">En este capítulo podés ganar dos ilustraciones: una de amistad si fortalecés la confianza, y otra romántica si cultivás la afinidad con tu ruta. Tus decisiones cuentan; no se compran.</p><button class="btn primary chapter-start" data-scene-prepare="start">Comenzar capítulo '+(sc.chapter+1)+' →</button></section></main>';
}
function sceneWardrobeScreen(sc=current()){
 const actor=styleActor(sc),p=SCENE_STYLE_PROFILES[sceneStyleProfile(sc)],w=wallet(),items=styleOptions(sc);
 return '<main class="page chapter-style"><header><span class="eyebrow">Capítulo '+(sc.chapter+1)+' · Antes del encuentro</span><h1 class="heading">'+safe(p.title)+'</h1><p>'+safe(sc.title)+' · '+safe(sc.place)+'</p><p>Elegí cómo presentarte ante '+safe(PERSON[actor].name)+'. El atuendo cambia su reacción y el tipo de vínculo que desarrollan.</p><div class="campus-stat"><span>✦ '+w.balance+' Lúmenes</span><span>Las compras quedan en tu vestidor.</span></div></header><div class="scene-style-grid">'+items.map((o,i)=>'<article class="panel scene-style-card">'+avatarView(state.look,o.outfit,"",state.hair)+'<div class="scene-style-meta"><h2>'+safe(WARDROBE[o.outfit])+'</h2><p>'+safe(o.hint)+'</p><strong>'+(o.price?o.price+' Lúmenes':i===0?"Sin costo":"Ya lo tenés")+'</strong><button class="btn '+(i===0?"ghost":"primary")+'" data-scene-prepare="outfit" data-scene-option="'+i+'" '+(o.price>w.balance?"disabled":"")+'>'+(o.price>w.balance?"Lúmenes insuficientes":o.price?"Comprar y vestir":"Vestir y continuar")+'</button></div></article>').join("")+'</div><p class="muted">No necesitás pagar para continuar. Las respuestas de los personajes son diferentes; ninguna opción bloquea la historia.</p></main>';
}
const NPC_STYLE_LINES={
 kael:["No necesitás esforzarte para impresionarme. Estás bien así.","Te queda bien. No suelo decir esas cosas, pero quería que lo supieras.","Vaya. Eso no me lo esperaba de vos."],
 leyar:["¡La compañía hace el conjunto, no al revés!","¿Y ese look? Me vas a hacer sonrojar antes de empezar.","¡Me ganaste en estilo! Voy a tener que esforzarme."],
 noah:["Me alegra verte cómoda con tu elección.","Te queda muy bien. ¿Querés que vayamos juntos?","No esperaba ese cambio. Es bueno verte haciendo las cosas a tu manera."],
 cael:["Muy sensato. Tenemos asuntos más interesantes que discutir.","Buena elección; el detalle del conjunto está muy bien logrado.","Esa combinación desafía mis predicciones. Interesante."],
 lyra:["Lo importante es que podamos compartir este instante.","Ese conjunto tiene algo muy luminoso. Me recuerda al cielo de esta tarde.","Qué sorpresa tan bonita. Parecés una nueva constelación."],
 valeria:["Me gusta que elijas por vos, no por lo que esperan los demás.","Ese estilo te queda precioso. Se siente muy tuyo.","No te había visto con algo así. Me alegra descubrir otra faceta de vos."],
 elara:["¡Vení! Tenemos mucho que descubrir hoy.","¡Me encanta! Ese detalle merece un recuerdo.","¡Qué sorpresa! Justo cuando pensaba que ya conocía tu estilo."],
 aren:["No hace falta vestirse de cierta manera para compartir música.","Ese look combina con una melodía que estaba componiendo.","¡Eso sí que tiene actitud! Podría inspirarme para una canción."],
 elian:["Qué alegría verte. Espero que estés a gusto.","Te queda muy bonito. Pensé en llevarte un té, ¿te apetece?","¡Oh! No me lo esperaba, pero es un toque muy original."],
 selene:["Bien, elegiste tu estilo en lugar de seguir expectativas.","Tiene un equilibrio precioso de colores. Me diste una idea para un mural.","¡Ahora sí! Me encanta que te atrevas a romper esquemas."],
 iris:["Una elección práctica. Podemos continuar.","Me gusta la atención que pusiste en los detalles.","No estaba en mis cálculos. Admito que me sorprendiste."],
 teo:["No tenemos que vivir pendientes de las apariencias.","Te queda muy bien, pero no por lo caro: por cómo lo llevás.","No sé qué esperaba, pero tu elección tiene mucha personalidad."]
};
function styleReaction(sc=current(),record=state?.sceneOutfits?.[state.node]){
 if(!record||!PERSON[record.actor])return null;
 const p=SCENE_STYLE_PROFILES[sceneStyleProfile(sc)],type=record.kind;
 const route=record.actor===state.route&&ROUTES[record.actor];
 const effect=type===0?{key:"trust",label:"Confianza +1",mood:"soft"}:type===1?(route?{key:record.actor,label:"Afinidad +1",mood:"warm"}:{key:"clues",label:"Pistas +1",mood:"warm"}):{key:"caution",label:"Prudencia +1",mood:"surprise"};
 return {...effect,actor:record.actor,line:NPC_STYLE_LINES[record.actor]?.[type]||p.lines[type]};
}
function sceneStyleMarkup(sc){
 const r=styleReaction(sc);if(!r)return "";
 return '<aside class="scene-style-reaction"><strong>'+safe(PERSON[r.actor].name)+' · Reacción a tu atuendo</strong><p>«'+safe(r.line)+'»</p>'+(proPrefs.relationships?'<small>'+safe(r.label)+'</small>':"")+'</aside>';
}
function scenePrepareAction(d){
 if(!d.scenePrepare)return false;
 if(screen!=="game"||!state||!current())return true;
 const sc=current();
 if(d.scenePrepare==="start"&&chapterNeedsStart(sc)){
  const before=state.chapterStarted;state.chapterStarted=sc.chapter;
  if(!persist()){state.chapterStarted=before;return true}
  proResetReader();render();return true;
 }
 if(d.scenePrepare!=="outfit"||chapterNeedsStart(sc)||!styleDecisionNeeded(sc))return true;
 const index=Number(d.sceneOption),o=styleOptions(sc)[index],w=wallet();if(!Number.isInteger(index)||!o||w.balance<o.price)return true;
 const actor=styleActor(sc),record={actor,outfit:o.outfit,kind:o.type},r=styleReaction(sc,record),key=state.node;
 const old={outfit:state.outfit,balance:w.balance,owned:[...w.owned],score:state[r.key],records:state.sceneOutfits,logLength:state.log.length};
 state.sceneOutfits={...(state.sceneOutfits||{}),[key]:record};state.outfit=o.outfit;w.balance-=o.price;if(!w.owned.includes(o.outfit))w.owned.push(o.outfit);
 state[r.key]=(state[r.key]||0)+1;state.log.push({speaker:PERSON[actor].name,text:r.line});
 if(!persist()){state.outfit=old.outfit;w.balance=old.balance;w.owned=old.owned;state[r.key]=old.score;state.sceneOutfits=old.records;state.log.length=old.logLength;return true}
 proReaction=r.mood;proResetReader();render();return true;
}
