/* Optional outfit encounters. Rewards, eligibility and memories are local. */
const OUTFIT_SCENES=[
 {title:"Una pausa entre clases",place:2,friend:"Encontré un rincón para descansar después de clase. ¿Te sentás conmigo?",romance:"Te vi entrar al archivo y pensé que sería bonito compartir la tarde. ¿Nos quedamos un rato?",choices:["Compartir una taza y conversar","Proponer guardar este momento"],replies:["Me hizo bien no tener que pensar en las clases. Gracias por venir.","Entonces guardemos un recuerdo de esta tarde."]},
 {title:"Una tarde inesperada",place:0,friend:"Hoy el patio está precioso. Me gustaría que recordáramos algo más que los exámenes.",romance:"Me gusta descubrirte lejos del uniforme y las obligaciones. ¿Paseamos sin prisa?",choices:["Pasear juntos por el patio","Sentarse a ver caer el sol"],replies:["Qué fácil se vuelve el día cuando podemos hablar así.","Me alegra que hayamos encontrado un momento para disfrutar."]},
 {title:"Luces de la gala",place:1,friend:"La música ya empezó. ¿Compartimos un recuerdo de la celebración?",romance:"La música me hizo pensar en vos. ¿Te gustaría bailar conmigo, si te apetece?",choices:["Compartir un baile","Disfrutar de la música juntos"],replies:["Esta noche no la voy a olvidar.","No hace falta bailar para que este momento sea especial."]},
 {title:"Bajo un cielo de estrellas",place:3,friend:"Vine a mirar las estrellas y pensé que sería genial compartirlas con un amigo.",romance:"Hay algo que quería decirte lejos del ruido. Me alegra estar a tu lado.",choices:["Elegir una estrella para recordar","Compartir un deseo"],replies:["Siempre que mire al cielo, recordaré esta noche.","Me gusta que podamos compartir nuestros sueños."]}
];
function outfitSceneCategory(i){return [3,7,13,14,19,23,29,33,37,41,43,44,46,48,52,55,58,59].includes(i)?2:[15,36,39,48,59].includes(i)?3:[0,12,20,40,53,57].includes(i)?0:1}
function outfitSceneId(kind,n,i){return "outfit_"+kind+"_"+n+"_"+i}
for(let i=0;i<WARDROBE.length;i++){const scene=OUTFIT_SCENES[outfitSceneCategory(i)];for(const route of Object.keys(ROUTES)){const id=outfitSceneId("romance",route,i);MOMENTS[id]={route,chapter:6,title:"Romance · "+scene.title+" · "+WARDROBE[i],kind:"composition",wardrobe:true}}
 for(const n of SOCIAL_NPCS){const id=outfitSceneId("friend",n.id,i);MOMENTS[id]={route:"friend_"+n.id,chapter:3,title:"Amistad · "+scene.title+" · "+WARDROBE[i],kind:"friendship",wardrobe:true}}}
let outfitEncounterActive=null;
function outfitEncounterChoices(){
 if(!state)return [];const i=state.outfit??0,ch=socialChapter(),out=[],seen=state.campus?.social??{},unlocked=new Set(getMemoryList().filter(m=>m.name===state.name).map(m=>m.id));
 if(ch>=6&&ROUTES[state.route]&&(state[state.route]||0)>=12){const id=outfitSceneId("romance",state.route,i);if(!unlocked.has(id))out.push({id,route:state.route,kind:"romance",name:ROUTES[state.route].name})}
 if(ch>=3)for(const n of SOCIAL_NPCS){if(n.episodes.filter((_,j)=>Object.hasOwn(seen,n.id+"_"+j)).length<2)continue;const id=outfitSceneId("friend",n.id,i);if(!unlocked.has(id))out.push({id,route:"friend_"+n.id,kind:"friend",name:n.name})}
 return out;
}
function outfitEncounterPanel(){
 if(!state)return "";const options=outfitEncounterChoices(),active=options.find(x=>x.id===outfitEncounterActive),scene=OUTFIT_SCENES[outfitSceneCategory(state.outfit??0)];let inner="";
 if(active){inner='<div class="social-person"><span class="portrait" role="img" aria-label="'+safe(active.name)+'" style="'+memoryNpcStyle(active.route)+'"></span><div><h3>'+safe(active.name)+'</h3><small>'+safe(scene.title)+'</small></div></div><p class="speech">'+safe(active.kind==="romance"?scene.romance:scene.friend)+'</p><div class="choices">'+scene.choices.map((c,i)=>'<button data-outfit-answer="'+i+'">'+safe(c)+'</button>').join("")+'</div><button class="btn ghost" data-outfit-cancel="yes">Volver</button>'}
 else{inner='<p class="muted">Tu conjunto actual: '+safe(WARDROBE[state.outfit??0])+'. Las escenas de romance requieren capítulo 7 y 12 de afinidad; las de amistad requieren dos conversaciones con el personaje.</p>'+(options.length?'<div class="heroactions">'+options.map(o=>'<button class="btn '+(o.kind==="romance"?"primary":"ghost")+'" data-outfit-encounter="'+o.id+'">'+(o.kind==="romance"?"♥ Romance con ":"✦ Amistad con ")+safe(o.name)+'</button>').join("")+'</div>':'<p>Por ahora no hay encuentros nuevos con este conjunto. Seguí construyendo vínculos o probá otro vestuario.</p>')}
 return '<section class="panel outfit-encounters"><h2>Encuentros de vestuario</h2>'+inner+'</section>';
}
function handleOutfitEncounter(d){
 if(!d.outfitEncounter&&!d.outfitCancel&&d.outfitAnswer===undefined)return false;
 if(screen!=="wardrobe"||!state)return true;
 if(d.outfitCancel){outfitEncounterActive=null;render();return true}
 if(d.outfitEncounter){if(outfitEncounterChoices().some(x=>x.id===d.outfitEncounter)){outfitEncounterActive=d.outfitEncounter;render()}return true}
 const a=+d.outfitAnswer,active=outfitEncounterChoices().find(x=>x.id===outfitEncounterActive);if(!active||![0,1].includes(a))return true;const scene=OUTFIT_SCENES[outfitSceneCategory(state.outfit??0)];
 state.log.push({speaker:state.name,text:scene.choices[a]},{speaker:active.name,text:scene.replies[a]});persist();outfitEncounterActive=null;unlockMemory(active.id,PLACES[scene.place]);render();notify(scene.replies[a]+" · Recuerdo desbloqueado");return true;
}
