/* Cooperative logic challenges. Entirely local, with player-shared room and clue codes. */
const COOP_ROUNDS=[
 {title:"La bóveda de cristal",place:"Biblioteca de Legado",n:6,coins:180,desc:"Seis sellos protegen un documento censurado. Reconstruyan el orden."},
 {title:"La clave del observatorio",place:"Observatorio astral",n:6,coins:240,desc:"Las posiciones de las estrellas forman una clave que ningún equipo posee por sí solo."},
 {title:"El reloj de los investigadores",place:"Sala de conferencias",n:7,coins:320,desc:"Siete registros fueron desordenados. Las relaciones de distancia y posición importan."},
 {title:"El laberinto de los ecos",place:"Jardín de Génesis",n:7,coins:420,desc:"Ordenen las siete piezas de un eco sin confundir vecinos, extremos ni posiciones."},
 {title:"El último código de Resonancia",place:"Archivo de Legado",n:7,coins:550,desc:"La última prueba combina relaciones numéricas, posiciones y restricciones. Solo la información compartida permite una deducción única."}
];
const COOP_SYMBOLS=["Luna","Sol","Rosa","Llave","Estrella","Reloj","Pluma"];
const COOP_KEY="resonancia.coop.v1";
const COOP_CACHE=new Map();
let coopPrefs=(()=>{try{const p=JSON.parse(localStorage.getItem(COOP_KEY)||"{}");return {team:/^[A-Z0-9]{6}$/.test(p.team||"")?p.team:"",role:p.role==="B"?"B":"A",round:Number.isInteger(p.round)&&p.round>=0&&p.round<5?p.round:0}}catch{return {team:"",role:"A",round:0}}})();
let coopFailures={};
function coopPersist(){try{localStorage.setItem(COOP_KEY,JSON.stringify(coopPrefs))}catch{}}
function coopHash(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function coopRandom(seed){let x=seed>>>0;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}}
function coopShuffle(a,r){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function coopPermute(a){if(a.length===0)return [[]];return a.flatMap((v,i)=>coopPermute(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function coopPuzzle(team,round){
 const key=team+":"+round;if(COOP_CACHE.has(key))return COOP_CACHE.get(key);
 const n=COOP_ROUNDS[round].n,nums=Array.from({length:n},(_,i)=>i+1),random=coopRandom(coopHash(key)||1),answer=coopShuffle(nums,random),p=(a,x)=>a.indexOf(x)+1,s=x=>COOP_SYMBOLS[x-1],pool=[];
 function rule(label,test){if(test(answer))pool.push({label,test})}
 for(const x of nums){
  const k=p(answer,x);if(k>1&&k<n)rule(s(x)+" no está en ninguno de los extremos.",a=>p(a,x)>1&&p(a,x)<n);
  rule(s(x)+" está en una posición "+(k%2?"impar.":"par."),a=>p(a,x)%2===k%2);
  if(round>0)rule(s(x)+" no ocupa la posición "+((k+n-2)%n+1)+".",a=>p(a,x)!==((k+n-2)%n+1));
  for(const y of nums.filter(y=>y!==x)){
   const d=p(answer,y)-k;if(d>0){
    rule(s(x)+" está antes que "+s(y)+".",a=>p(a,x)<p(a,y));
    if(d===1)rule(s(y)+" está inmediatamente después de "+s(x)+".",a=>p(a,y)===p(a,x)+1);
    if(d>1&&d<n)rule("Hay exactamente "+(d-1)+" sello"+(d===2?"":"s")+" entre "+s(x)+" y "+s(y)+".",a=>Math.abs(p(a,y)-p(a,x))===d);
    if(round>=2){const sum=k+p(answer,y);rule("Las posiciones de "+s(x)+" y "+s(y)+" suman "+sum+".",a=>p(a,x)+p(a,y)===sum);}
   }
  }
 }
 const all=coopPermute(nums);let candidates=all,selected=[];
 const rules=coopShuffle(pool,random);
 // Select several informative constraints rather than giving either analyst the answer.
 while(candidates.length>1&&selected.length<14){
  let best=null,score=Infinity,next=[];for(const r of rules){if(selected.includes(r))continue;const arr=candidates.filter(r.test);if(arr.length>=candidates.length||!arr.length)continue;const target=candidates.length<=3?1:Math.max(2,Math.floor(candidates.length*(round>=2?.47:.38)));const diff=Math.abs(arr.length-target);if(diff<score){best=r;score=diff;next=arr}}
  if(!best)break;selected.push(best);candidates=next;
 }
 let A=selected.filter((_,i)=>i%2===0),B=selected.filter((_,i)=>i%2===1);
 if(candidates.length!==1||all.filter(a=>A.every(r=>r.test(a))).length<2||all.filter(a=>B.every(r=>r.test(a))).length<2||!A.length||!B.length){
  const chain=answer.slice(0,-1).map((v,i)=>({label:s(v)+" aparece antes que "+s(answer[i+1])+".",test:a=>p(a,v)<p(a,answer[i+1])}));A=chain.filter((_,i)=>i%2===0);B=chain.filter((_,i)=>i%2===1);
 }
 const result={answer:answer.join(""),A:A.map(r=>r.label),B:B.map(r=>r.label)};
 if(COOP_CACHE.size>20)COOP_CACHE.delete(COOP_CACHE.keys().next().value);COOP_CACHE.set(key,result);return result;
}
function coopSeal(role){return "R1-"+coopPrefs.team+"-"+(coopPrefs.round+1)+"-"+role+"-"+coopHash(coopPrefs.team+":"+coopPrefs.round+":"+role+":resonancia").toString(36).toUpperCase().padStart(7,"0")}
function coopKey(i){return "coop_"+String(i+1).padStart(4,"0")}
function coopOutfit(i){const set=i===0?[60,61]:i===2?[62,63]:i===4?[64,65]:[];return set.filter(v=>outfitForPronouns(v,state?.pronouns))}
const COOP_MEMORY_TITLES=["Una promesa entre secretos","Bajo el mismo cielo","El tiempo que nos queda","Un refugio entre los ecos","Nuestro secreto bajo la Cúpula"];
function coopRoute(){return state?.route&&ROUTES[state.route]?state.route:null}
function coopMemoryId(i,route=coopRoute()){return "coop_"+(i+1)+"_"+route}
function coopClaimed(i,route=coopRoute()){return !!route&&getMemoryList().some(m=>m.id===coopMemoryId(i,route)&&m.name===state.name)}
function coopUnlocked(i){return i===0||coopClaimed(i-1)}
function registerCoopMemories(){for(let i=0;i<COOP_ROUNDS.length;i++)for(const route of new Set(["seraphine",...Object.keys(ROUTES)]))MOMENTS[coopMemoryId(i,route)]={route,chapter:i,title:"Exclusivo de equipo · "+COOP_MEMORY_TITLES[i],kind:"coop"}}
registerCoopMemories();
function coopScreen(){
 if(!state)return '<main class="page"><h1 class="heading">Desafíos en equipo</h1><p>Creá tu avatar y elegí tu ruta antes de participar.</p><button class="btn primary" data-act="new">Crear personaje</button></main>';
 const route=coopRoute();if(!route)return '<main class="page"><h1 class="heading">Desafíos en equipo</h1><p>Elegí una ruta romántica para recibir sus recuerdos exclusivos.</p><button class="btn primary" data-act="routes">Ver rutas</button></main>';
 const w=wallet(),round=coopPrefs.round,r=COOP_ROUNDS[round],team=coopPrefs.team,claimed=coopClaimed(round),unlocked=coopUnlocked(round),p=team?coopPuzzle(team,round):null;
 const routeName=ROUTES[route].name,earned=COOP_ROUNDS.filter((_,i)=>coopClaimed(i)).length,coinText=w.claims.includes(coopKey(round))?"Ilustración exclusiva (monedas ya cobradas en esta partida)":r.coins+" Lúmenes + ilustración exclusiva";
 let sealed=team?'<div class="coop-share"><strong>Tu código de equipo</strong><code>'+safe(team)+'</code><button class="btn ghost small" data-coop="copy-team">Copiar código</button></div>':"";
 return '<main class="page coop-page"><header class="coop-head"><span class="eyebrow">Archivo reservado · Modo cooperativo</span><h1 class="heading">El círculo de investigadores</h1><p>Dos jugadores con expedientes diferentes. Compartan las pistas por chat o en llamada y resuelvan juntos los misterios para ganar prendas e ilustraciones exclusivas.</p></header><div class="coop-info">Cooperación por códigos · No requiere servidor, registro ni conexión en tiempo real. Cada jugador reclama su recompensa en su propia partida.</div><section class="panel"><h2>Recuerdos exclusivos de tu ruta</h2><p>Tu compañero recibe una ilustración con su propio interés romántico. Vos recibirás una escena de '+safe(routeName)+' con tu avatar y el look que lleves al completar la prueba.</p><p><strong>'+earned+'/5 ilustraciones de esta ruta</strong> · No se compran ni se desbloquean jugando capítulos normales.</p></section><section class="panel"><h2>Formen su equipo</h2><div class="coop-join"><label class="field">Código de equipo<input id="coop-team" maxlength="6" value="'+safe(team)+'" placeholder="Ej.: N7C2Q4" autocomplete="off"></label><label class="field">Tu expediente<select id="coop-role"><option value="A" '+(coopPrefs.role==="A"?"selected":"")+'>A · Analista</option><option value="B" '+(coopPrefs.role==="B"?"selected":"")+'>B · Archivista</option></select></label><button class="btn primary" data-coop="join">Unirme</button><button class="btn ghost" data-coop="new">Crear equipo</button></div>'+sealed+'<p class="muted">Una persona usa A y la otra B, con el mismo código y desafío. Pueden compartirlo sin revelar datos personales.</p></section><div class="coop-rounds">'+COOP_ROUNDS.map((x,i)=>'<button class="coop-round '+(i===round?"active":"")+'" data-coop="round" data-round="'+i+'" '+(!coopUnlocked(i)?"disabled":"")+'><span>Prueba '+(i+1)+'</span><strong>'+safe(x.title)+'</strong><small>'+(coopClaimed(i)?"Ilustración obtenida":x.coins+" Lúmenes")+'</small></button>').join("")+'</div><section class="panel coop-puzzle"><h2>'+safe(r.title)+'</h2><p>'+safe(r.desc)+'</p>'+(claimed?'<p class="gold">✓ Recompensa de esta prueba recibida.</p><button class="btn ghost" data-act="gallery">Abrir álbum</button>':!p||!unlocked?'<p>Ingresá al equipo para conocer tus pistas.</p>':'<div class="coop-symbols">'+COOP_SYMBOLS.slice(0,r.n).map((s,i)=>'<span><b>'+(i+1)+'</b> '+s+'</span>').join("")+'</div><h3>Expediente '+coopPrefs.role+' · Tus pistas privadas</h3><ol class="coop-clues">'+p[coopPrefs.role].map(x=>'<li>'+safe(x)+'</li>').join("")+'</ol><div class="coop-share"><strong>Tu sello para compartir</strong><code>'+coopSeal(coopPrefs.role)+'</code><button class="btn ghost small" data-coop="copy-seal">Copiar pistas y sello</button></div><label class="field">Sello de tu compañera/o<input id="coop-partner" placeholder="Pegá el sello del expediente contrario" maxlength="35" autocomplete="off"></label><label class="field">Orden final de los sellos<input id="coop-answer" inputmode="numeric" maxlength="'+r.n+'" placeholder="Ej.: '+Array.from({length:r.n},(_,i)=>i+1).join("")+' (cada número una vez)" autocomplete="off"></label><button class="btn primary" data-coop="solve">Descifrar y reclamar recompensa</button><p class="muted">Recompensa: '+safe(coinText)+''+(coopOutfit(round).length?" + conjunto exclusivo":"")+'.</p>')+'</section><div class="heroactions"><button class="btn ghost" data-act="home">Volver al inicio</button></div></main>';
}
function coopCopy(value){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>notify("Copiado para compartir.")).catch(()=>notify("Copiá el código manualmente."));else notify("Copiá el código manualmente.")}
function coopAction(d){
 if(!d.coop)return false;if(!state)return true;
 if(d.coop==="new"){const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",a=new Uint8Array(6);crypto.getRandomValues(a);coopPrefs.team=[...a].map(v=>alphabet[v%alphabet.length]).join("");coopPrefs.role="A";coopPersist();render();return true}
 if(d.coop==="join"){const team=document.querySelector("#coop-team")?.value.trim().toUpperCase(),role=document.querySelector("#coop-role")?.value;if(!/^[A-Z0-9]{6}$/.test(team||"")||!["A","B"].includes(role)){notify("Ingresá un código de seis letras o números y elegí tu expediente.");return true}coopPrefs.team=team;coopPrefs.role=role;coopPersist();render();return true}
 if(d.coop==="round"){const i=Number(d.round);if(Number.isInteger(i)&&i>=0&&i<COOP_ROUNDS.length&&coopUnlocked(i)){coopPrefs.round=i;coopPersist();render()}return true}
 if(!coopPrefs.team)return true;
 if(d.coop==="copy-team"){coopCopy(coopPrefs.team);return true}
 if(d.coop==="copy-seal"){const p=coopPuzzle(coopPrefs.team,coopPrefs.round);coopCopy("RESONANCIA · Equipo "+coopPrefs.team+" · Prueba "+(coopPrefs.round+1)+" · Expediente "+coopPrefs.role+"\n"+p[coopPrefs.role].join("\n")+"\nSello: "+coopSeal(coopPrefs.role));return true}
 if(d.coop!=="solve")return true;
 const i=coopPrefs.round,w=wallet(),key=coopKey(i),p=coopPuzzle(coopPrefs.team,i),r=COOP_ROUNDS[i];const route=coopRoute();if(!route||coopClaimed(i)||!coopUnlocked(i))return true;
 const failKey=coopPrefs.team+":"+i,fail=coopFailures[failKey]||{count:0,until:0};if(fail.until>Date.now()){notify("Revisen sus pistas. Volvé a intentarlo en "+Math.ceil((fail.until-Date.now())/1000)+" segundos.");return true}
 const seal=document.querySelector("#coop-partner")?.value.trim().toUpperCase(),answer=document.querySelector("#coop-answer")?.value.trim();
 if(seal!==coopSeal(coopPrefs.role==="A"?"B":"A")){notify("Necesitás el sello correcto del otro expediente de tu equipo.");return true}
 if(answer!==p.answer){fail.count++;if(fail.count%3===0)fail.until=Date.now()+30000;coopFailures[failKey]=fail;notify("La secuencia no coincide. Comparen todas las pistas antes de volver a intentar.");return true}
 const before={balance:w.balance,owned:[...w.owned],claims:[...w.claims]},paid=w.claims.includes(key);if(!paid){w.balance+=r.coins;w.claims.push(key)}for(const o of coopOutfit(i))if(!w.owned.includes(o))w.owned.push(o);
 if(!persist()){Object.assign(w,before);return true}
 unlockMemory(coopMemoryId(i,route),r.place);if(coopClaimed(i,route))notify("¡Recuerdo exclusivo con "+ROUTES[route].name+" desbloqueado!"+(paid?"":" +"+r.coins+" Lúmenes."));render();return true
}
