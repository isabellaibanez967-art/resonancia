/* Resonancia · edición de lectura, navegación y guardados profesionales. */
const PRO_RECOVERY_KEY="resonancia.previous.v1";
function proArchiveActive(){
 if(!state)return true;
 try{const raw=JSON.stringify(SaveSystem.pack(state,unlocked,getMemoryList()));if(new Blob([raw]).size>SaveSystem.maxBytes)return false;localStorage.setItem(PRO_RECOVERY_KEY,raw);return localStorage.getItem(PRO_RECOVERY_KEY)===raw}catch{return false}
}
function proRecoveryData(){try{const raw=localStorage.getItem(PRO_RECOVERY_KEY);return raw?SaveSystem.parse(raw):null}catch{return null}}
function proBeforeReplace(){return proArchiveActive()||confirm("No hay espacio para guardar automáticamente tu partida anterior. Descargá una copia para conservarla. ¿Continuar sin esa copia automática?")}
function proRestorePrevious(){
 const previous=proRecoveryData();if(!previous?.state)return;
 if(!confirm("¿Recuperar la partida anterior? La partida actual se guardará como copia de recuperación si hay espacio."))return;
 if(!proBeforeReplace())return;
 try{SaveSystem.replace(previous);state=previous.state;unlocked=previous.endings;storageIssues.clear();proResetReader();returnScreen="home";setScreen("home");notify("Partida anterior recuperada.")}catch{notify("No se pudo recuperar. Probá descargar tus guardados antes de continuar.")}
}
function proRecoveryMarkup(){const previous=proRecoveryData()?.state;if(!previous)return "";return '<section class="panel pro-recovery" style="margin-top:16px"><h2>Partida anterior</h2><p class="muted">Copia automática antes de cambiar de historia: '+safe(previous.name)+' · Capítulo '+((STORY[previous.node]?.chapter??199)+1)+'</p><button class="btn ghost" data-pro="restore-previous">Recuperar partida anterior</button></section>'}
const PRO_PREF_KEY="resonancia.reader.v1",PRO_SLOT_PREFIX="resonancia.slot.v1.";
const proDefaults={size:"normal",layout:"pages",theme:"light",focus:false,feedback:true,relationships:false};
function proReadPrefs(){try{const p=JSON.parse(localStorage.getItem(PRO_PREF_KEY)||"{}");return {size:["normal","large","extra"].includes(p.size)?p.size:"normal",layout:p.layout==="continuous"?"continuous":"pages",theme:["light","sepia","night"].includes(p.theme)?p.theme:"light",focus:p.focus===true,feedback:p.feedback!==false,relationships:p.relationships===true}}catch{return {...proDefaults}}}
const proPrefs=proReadPrefs();let proStream=false;let proReader=null,proPageScene="",proPageNumber=0,proPlan=null,proBusy=false;
function proSavePrefs(){try{localStorage.setItem(PRO_PREF_KEY,JSON.stringify(proPrefs))}catch{}}
function proResetReader(){proPageScene="";proPageNumber=0;proReader=null}
function proSplit(text,limit=620){
 if(text.length<=limit)return [text];const pages=[];let rest=text;
 while(rest.length>limit){let cut=-1;const sample=rest.slice(0,limit+1);const para=sample.lastIndexOf("\n\n");if(para>limit*.40)cut=para+2;
 if(cut<0){const re=/[.!?…][”’»"']?\s+/g;let m;while((m=re.exec(sample)))if(m.index>limit*.42)cut=m.index+m[0].length}
 if(cut<0)cut=sample.lastIndexOf(" ");if(cut<limit*.25)cut=limit;pages.push(rest.slice(0,cut));rest=rest.slice(cut)}
 if(rest.length)pages.push(rest);return pages;
}
function storyPages(parts,limit){
 const pages=[];let page=[],size=0;
 const flush=()=>{if(page.length){pages.push(page);page=[];size=0}};
 for(const part of parts){
  const chunks=proSplit(part.text,limit);
  for(const chunk of chunks){if(!chunk.trim())continue;if(page.length&&size+chunk.length>limit)flush();page.push({kind:part.kind,text:chunk});size+=chunk.length;if(size>=limit)flush()}
 }
 flush();return pages.length?pages:[parts];
}
function proApply(){
 document.body.dataset.streamMode=String(proStream);document.body.dataset.readerTheme=proPrefs.theme;document.body.dataset.readerFocus=String(proPrefs.focus&&screen==="game");document.body.dataset.readerFeedback=String(proPrefs.feedback);
 proReader=null;if(screen!=="game"||!state||!current()){for(const old of app.querySelectorAll(".social-dialog .speech,.date-dialog .speech,.outfit-encounters .speech")){const raw=old.textContent,box=document.createElement("div");box.className="speech story-speech";box.innerHTML=storySegmentMarkup(storySegments(raw,/[«“—]/.test(raw)?"":"npc"));old.replaceWith(box)}return;}
 const dialog=app.querySelector(".game .dialog"),speech=dialog?.querySelector(".speech");if(!dialog||!speech)return;
 const tools=document.createElement("div");tools.className="pro-reader-tools";tools.innerHTML='<button type="button" class="pro-iconbtn" data-pro="focus" aria-pressed="'+proPrefs.focus+'">'+(proPrefs.focus?"Mostrar escenario":"Modo lectura")+'</button><button type="button" class="pro-iconbtn" data-act="settings">Preferencias</button>';dialog.querySelector(".nameplate")?.append(tools);
 const key=state.name+"|"+state.node+"|"+state.steps;if(key!==proPageScene){proPageScene=key;proPageNumber=0}
 if(proPrefs.layout==="continuous"&&!proStream){speech.classList.remove("scroll");return}
 const pages=storyPages(storySegments(sceneLine(current()),current().speaker),proStream?360:readingSize==="extra"?420:readingSize==="large"?510:620);if(pages.length<=1){speech.classList.remove("scroll");return}
 const choices=dialog.querySelector(".story-choice-area,.continuation");const bar=document.createElement("div");bar.className="pro-pagebar";bar.innerHTML='<button class="btn ghost small" data-pro="page-prev" aria-label="Página anterior">← Anterior</button><span class="pro-pagecount" aria-live="polite"></span><button class="btn primary small" data-pro="page-next">Seguir leyendo →</button>';dialog.insertBefore(bar,choices||null);
 proReader={pages,speech,choices,bar};speech.classList.remove("scroll");proPageNumber=Math.max(0,Math.min(proPageNumber,pages.length-1));proDrawPage();
}
function proDrawPage(){if(!proReader)return;const {pages,speech,choices,bar}=proReader;const last=proPageNumber===pages.length-1;speech.innerHTML=storySegmentMarkup(pages[proPageNumber]);bar.querySelector(".pro-pagecount").textContent="Página "+(proPageNumber+1)+" de "+pages.length;bar.querySelector('[data-pro="page-prev"]').disabled=proPageNumber===0;bar.querySelector('[data-pro="page-next"]').hidden=last;if(choices)choices.hidden=!last;bar.classList.toggle("last",last)}
function proPage(delta){if(!proReader)return false;const old=proPageNumber;proPageNumber=Math.max(0,Math.min(proReader.pages.length-1,old+delta));if(old===proPageNumber)return false;proDrawPage();return true}
function proOptions(key,items){return '<div class="pro-options" role="group" aria-label="'+(key==="layout"?"Formato de lectura":key==="theme"?"Tema de lectura":"Mostrar consecuencias")+'">'+items.map(([v,label])=>'<button class="btn '+(String(proPrefs[key])===v?"primary":"ghost")+'" data-pro-pref="'+key+'" data-pro-value="'+v+'" aria-pressed="'+(String(proPrefs[key])===v)+'">'+label+'</button>').join("")+'</div>'}
function proSettingsMarkup(){return '<section class="panel pro-settings"><h2>Experiencia de lectura</h2><h3>Formato</h3>'+proOptions("layout",[["pages","Por páginas"],["continuous","Texto completo"]])+'<h3>Fondo y contraste</h3>'+proOptions("theme",[["light","Claro"],["sepia","Sepia"],["night","Nocturno"]])+'<h3>Consecuencias de las decisiones</h3>'+proOptions("feedback",[["true","Mostrar puntos"],["false","Mantener el misterio"]])+'<p class="muted">Usá la flecha derecha o la barra espaciadora para avanzar cuando no haya una decisión. Las preferencias se conservan en este navegador.</p></section>'}
function proSlotRaw(i){try{return localStorage.getItem(PRO_SLOT_PREFIX+i)}catch{return null}}
function proSaveMarkup(){return '<section class="pro-slots"><h2>Ranuras de partida</h2><p class="muted">Conservá hasta tres historias distintas. Guardá una ruta antes de empezar otra. Cada ranura incluye su progreso, recuerdos y finales.</p><div class="pro-slot-grid">'+[1,2,3].map(i=>{let info=null;try{const raw=proSlotRaw(i);if(raw){const x=JSON.parse(raw);const q=x.payload?.state;if(q)info={name:String(q.name||""),chapter:(STORY[q.node]?.chapter??199)+1,route:q.route&&ROUTES[q.route]?.name,date:new Date(x.payload.exportedAt).toLocaleDateString("es-UY")}}}catch{}return '<article class="panel pro-slot"><span class="pro-slot-kicker">Partida '+i+'</span><h3>'+safe(info?.name||"Ranura vacía")+'</h3><p class="muted">'+(info?'Capítulo '+info.chapter+(info.route?' · '+safe(info.route):'')+'<br>'+safe(info.date):'Guardá tu historia aquí.')+'</p><div class="pro-slot-actions"><button class="btn primary small" data-pro="slot-save" data-slot="'+i+'" '+(!state?"disabled":"")+'>'+(info?"Sobrescribir":"Guardar")+'</button><button class="btn ghost small" data-pro="slot-load" data-slot="'+i+'" '+(!info?"disabled":"")+'>Cargar</button></div></article>'}).join("")+'</div></section>'}
async function proSlot(action,i){
 if(proBusy||![1,2,3].includes(i))return;const raw=proSlotRaw(i);if(action==="slot-save"&&(!state||(raw&&!confirm("¿Sobrescribir únicamente esta ranura? Tu partida actual no se modificará."))))return;
 if(action==="slot-load"&&(!raw||!confirm("¿Cargar esta ranura? Reemplazará la partida activa. Las otras ranuras se conservan.")))return;
 proBusy=true;try{if(action==="slot-save"){const data=await SaveSystem.packVerified(state,unlocked,getMemoryList());const json=JSON.stringify(data);if(new Blob([json]).size>SaveSystem.maxBytes)throw Error("size");localStorage.setItem(PRO_SLOT_PREFIX+i,json);if(proSlotRaw(i)!==json)throw Error("write");notify("Partida guardada en la ranura "+i+".");render()}
 else{const {data}=await SaveSystem.parseVerified(raw);if(!proBeforeReplace())return;SaveSystem.replace(data);state=data.state;unlocked=data.endings;storageIssues.clear();proResetReader();setScreen("home");notify("Partida "+i+" cargada.")}}catch{notify("No se pudo "+(action==="slot-save"?"guardar":"cargar")+". Revisá el espacio disponible y descargá una copia.")}finally{proBusy=false}
}
function routePortraitStyle(id){
 if(NEW_ART[id])return newArtStyle(id);
 const a=CG_ROUTES[id];if(!a)return "";
 const sheet=a[0]==="cgmen"?"men":a[0]==="cgwomen"?"women":a[0];
 return "background-image:url(assets/real/"+sheet+".jpg);background-size:200% 200%;background-position:"+(a[1]%2*100)+"% "+(Math.floor(a[1]/2)*100)+"%;background-repeat:no-repeat;";
}
function proRouteCards(initial=false){
 const choices=STORY.night.choices;return ["Chico","Chica"].map(g=>'<h2 class="pro-route-group">'+(g==="Chico"?"Encuentros con chicos":"Encuentros con chicas")+'</h2><div class="pro-route-grid">'+choices.map((ch,i)=>{const r=ROUTES[ch.flag];if(!r||r.gender!==g)return "";const place=STORY[ch.next]?.place||"Academia",loc=sceneRegion(place),chosen=state?.route===ch.flag,selected=proPlan===ch.flag;return '<button class="pro-route-card'+(selected||chosen?" selected":"")+'" '+(initial?'data-act="choose-initial-route" data-route-id="'+safe(ch.flag)+'"':state?.node==="night"&&!state.route?'data-pro="route-start" data-route-index="'+i+'"':'data-pro="route-plan" data-route-id="'+safe(ch.flag)+'"')+'><div class="pro-route-art" style="background-image:url(assets/real/loc-'+loc+'.jpg)">'+'<div class="portrait '+safe(ch.flag)+'" style="'+routePortraitStyle(ch.flag)+'" role="img" aria-label="'+safe(r.name)+'"></div>'+'</div><div class="pro-route-text"><strong>'+safe(r.name)+'</strong><small>'+safe(chosen?"Tu ruta actual":selected?"Encuentro seleccionado":place+" · "+r.title)+'</small></div><span class="pro-route-arrow" aria-hidden="true">›</span></button>'}).join("")+'</div>').join("")
}
function initialRouteScreen(){return '<main class="page pro-routes"><header class="pro-section-title"><div><span class="eyebrow">Tu ingreso · Paso 2 de 2</span><h1 class="heading">¿Quién conquistará tu corazón?</h1><p class="muted">Elegí una de las 32 rutas para comenzar tu historia. Tus decisiones definirán la amistad, el romance o un camino independiente.</p></div></header><div class="heroactions"><button class="btn ghost" data-act="avatar-back">Volver al avatar</button></div>'+proRouteCards(true)+'</main>'}
function routesScreen(){
 const atChoice=state?.node==="night"&&!state.route,active=!!state?.route;
 return '<main class="page pro-routes"><header class="pro-section-title"><div><span class="eyebrow">Temporada 1</span><h1 class="heading">Elegí tu ruta</h1><p class="muted">'+(atChoice?"Este es tu momento: elegí el encuentro que dará comienzo a tu ruta romántica.":active?"Tu historia actual continúa por una ruta. Guardala en una ranura antes de iniciar otra.":"Podés elegir cualquier ruta al crear tu protagonista, antes de empezar la historia.")+'</p></div><div class="pro-route-count">'+Object.keys(ROUTES).length+'<small>rutas románticas</small></div></header>'+(!atChoice?'<div class="pro-route-actions"><button class="btn primary" data-act="'+(state?"resume":"new")+'">'+(state?"Continuar mi historia":"Comenzar mi historia")+'</button>'+(state?'<button class="btn ghost" data-act="backup">Guardar en una ranura</button><button class="btn ghost" data-act="new">Empezar otra ruta</button>':'')+'</div>':'')+proRouteCards()+'</main>'
}
function proInitEvents(){
 app.addEventListener("click",e=>{const b=e.target.closest("[data-pro],[data-pro-pref]");if(!b||b.disabled)return;const act=b.dataset.pro;
 if(b.dataset.proPref){const k=b.dataset.proPref,v=b.dataset.proValue;if(k==="feedback")proPrefs.feedback=v==="true";else if(k==="layout"&&["pages","continuous"].includes(v))proPrefs.layout=v;else if(k==="theme"&&["light","sepia","night"].includes(v))proPrefs.theme=v;proSavePrefs();render();return}
 if(act==="stream"){proStream=!proStream;proPageNumber=0;render();return}if(act==="focus"){proPrefs.focus=!proPrefs.focus;proSavePrefs();document.body.dataset.readerFocus=String(proPrefs.focus);b.setAttribute("aria-pressed",String(proPrefs.focus));b.textContent=proPrefs.focus?"Mostrar escenario":"Modo lectura"}
 if(act==="page-prev"||act==="page-next")proPage(act==="page-prev"?-1:1);
 if(act==="restore-previous")proRestorePrevious();
 if(act==="slot-save"||act==="slot-load")proSlot(act,Number(b.dataset.slot));
 if(act==="route-plan"&&ROUTES[b.dataset.routeId]){proPlan=b.dataset.routeId;render();notify("Encuentro marcado. Creá una partida nueva para elegir esta ruta desde el comienzo.")}
 if(act==="route-start"&&state?.node==="night"&&!state.route){const i=Number(b.dataset.routeIndex);const option=STORY.night.choices[i];if(option&&ROUTES[option.flag]){proPlan=null;choice(i)}}
 });
 document.addEventListener("keydown",e=>{if(screen!=="game"||!state||e.repeat||e.ctrlKey||e.altKey||e.metaKey||document.querySelector("dialog[open]")||e.target?.closest("button,input,select,textarea,a,[contenteditable]"))return;if(["ArrowRight"," ","Enter"].includes(e.key)){if(proPage(1)){e.preventDefault();return}if(current()?.next&&!current()?.choices){e.preventDefault();advanceStory()}}else if(e.key==="ArrowLeft"&&proPage(-1))e.preventDefault()});
}

let proReaction="";
function proMood(sc,line){
 if(proReaction)return proReaction;
 const t=(sc.title+" "+sc.context+" "+line.slice(0,600)).toLowerCase();
 if(/sonrí|risas|sonris|se ríe|broma|carcajada|alegr|abrazo|sonroj|ternura/.test(t))return "warm";
 if(/tembl|miedo|peligro|amenaz|furia|enoj|discusión|enfure|irrit|grita/.test(t))return "tense";
 if(/sorprend|asombro|inesperad|sobresalto|de repente|destello/.test(t))return "surprise";
 if(/triste|lágrima|solloz|nostalgia|dolor|llora|melancol/.test(t))return "soft";
 return "calm";
}
function proChoiceReaction(option){
 const d=option?.delta||{},aff=state?.route?d[state.route]||0:0;
 if(aff>0||d.trust>0)return "warm";
 if(d.risk>0||aff<0||d.trust<0)return "tense";
 if(d.caution>0)return "soft";
 if(d.clues>0)return "surprise";
 const t=(option?.label||"").toLowerCase();
 return /ayudar|acompañar|sonreír|agradecer|escuchar|compartir/.test(t)?"warm":/rechazar|alejar|enfrentar|desconfiar/.test(t)?"tense":"calm";
}
