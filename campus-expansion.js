/* Four additional explorable campus zones. Existing friend and quest IDs remain intact. */
PLACES.push("Club de música","Cafetería de Resonancia","Invernadero de Génesis","Mirador de la Cúpula");
function campusRegion(place=""){
 const p=String(place||"");
 if(/club de música|sala de música|ensayo|karaoke|rehearsal/i.test(p))return 4;
 if(/caf[eé](?:ter[ií]a)?|coffee/i.test(p))return 5;
 if(/jard[ií]n|invernadero|bot[aá]nic/i.test(p))return 6;
 if(/terraza|azotea|mirador/i.test(p))return 7;
 return /Residencia|estudio|conferencias/i.test(p)?1:/Biblioteca|Archivo|Legado/i.test(p)?2:/Observatorio|Laboratorio/i.test(p)?3:0;
}
for(const [id,place] of [["soren",4],["alma",5],["mara",6],["saira",7]]){const n=SOCIAL_NPCS.find(x=>x.id===id);if(n)n.place=place}
const EXTRA_CAMPUS_QUESTS=[
{ch:1,id:"scoremusic",name:"Partitura de cuatro notas",place:4,clue:"Una melodía de cuatro notas se anotó dos veces. El segundo registro conserva las mismas alturas, pero invierte el orden.",q:"¿Qué permite comprobar el cambio?",opts:["Comparar las notas una por una en orden","Comparar solo la última nota","Afirmar que son dos melodías idénticas"],right:0,item:"Notación del eco"},
{ch:2,id:"caferegister",name:"La cuenta cruzada",place:5,clue:"Dos recibos registran cuatro tazas y dos pasteles. El primero indica dos tazas y un pastel; el segundo no distingue los artículos.",q:"Si todo fue registrado una sola vez, ¿qué contiene el segundo recibo?",opts:["Cuatro tazas y un pastel","Dos tazas y un pastel","Una taza y dos pasteles"],right:1,item:"Registro de cafetería"},
{ch:3,id:"gardenlight",name:"La flor que se inclina",place:6,clue:"Dos plantas de la misma especie reciben la misma agua y tierra. Una está junto al cristal iluminado, la otra bajo una tela opaca.",q:"¿Qué variable habría que cambiar para contrastar la hipótesis?",opts:["Cambiar simultáneamente tierra y agua","Medir solo una planta","Modificar la luz manteniendo constantes las demás condiciones"],right:2,item:"Ficha de fototropismo"},
{ch:4,id:"roofsignal",name:"Las luces del mirador",place:7,clue:"Las luces A, B y C parpadean cada 2, 3 y 4 segundos respectivamente. Acaban de coincidir.",q:"¿Cuántos segundos pasarán hasta la próxima coincidencia de las tres?",opts:["12 segundos","9 segundos","24 segundos"],right:0,item:"Secuencia luminosa"}
];
for(const q of EXTRA_CAMPUS_QUESTS){QUESTS.push(q);ITEMS[q.id]=q.clue}
const CAMPUS_DATE_SCENES=[
 {place:4,chapter:0,title:"Una melodía para dos",line:"El salón de ensayo está vacío. Hay una guitarra junto al piano y una partitura en blanco. ¿Te quedás a escuchar una canción conmigo?",options:[["Compartir una melodía que te guste","Me encanta descubrir lo que escuchás. Guardemos este recuerdo."],["Inventar un ritmo juntos","¡Me gusta! Aunque salga torcido, es nuestro."]]},
 {place:5,chapter:1,title:"Café sin prisas",line:"Encontré una mesa junto a la ventana. Pedí algo para compartir, pero podés elegir lo que quieras. ¿Nos regalamos diez minutos sin hablar de exámenes?",options:[["Preguntar por su bebida favorita","Gracias por preguntarme. La próxima invito yo."],["Compartir una anécdota divertida","¡No me imaginaba eso! Me encanta escuchar tus historias."]]},
 {place:6,chapter:2,title:"Un secreto entre flores",line:"La luz atraviesa el invernadero como si fuera un pequeño cielo. Hay una planta que todavía no floreció. ¿Qué nombre le pondrías?",options:[["Elegir un nombre juntos","Entonces queda decidido. Cada vez que la vea, me voy a acordar de vos."],["Dejar una nota para quienes la cuidan","Qué lindo detalle. Cuidar algo juntos también es una forma de acercarnos."]]},
 {place:7,chapter:3,title:"Donde termina el ruido",line:"Desde el mirador, las luces del campus parecen estrellas. Subí para respirar un poco. ¿Querés quedarte conmigo hasta que se enciendan las últimas ventanas?",options:[["Contar un deseo para el futuro","Quiero que lo puedas cumplir a tu manera. Me alegra estar acá con vos."],["Disfrutar del silencio en compañía","Me gusta que no tengamos que llenar todos los silencios. Este momento ya dice mucho."]]}
];
for(const route of Object.keys(ROUTES))for(const d of CAMPUS_DATE_SCENES){const id="date_"+route+"_campus"+d.place;DATING_EVENTS[id]={...d,id,route};MOMENTS[id]={route,chapter:d.chapter,title:d.title,kind:"composition"}}
const originalCampusPage=campus;
campus=function(){const html=originalCampusPage().replace("Explorá cuatro zonas","Explorá ocho zonas");return proPrefs.relationships?html:html.replace(/<span>Vínculo [-0-9]+<\/span>/g,"")};
const originalSocialPage=social;
social=function(){
 const html=proPrefs.relationships?originalSocialPage():originalSocialPage().replace(/<div class="social-bond"[^>]*>[^<]*<\/div>/g,"").replace("Vínculo de amistad avanzado · ","");
 if(!state||socialActive||socialResponse)return html;
 const select=CAMPUS_DATE_SCENES.find(d=>d.place===socialPlace);
 if(!select||!ROUTES[state.route])return html;
 const event=DATING_EVENTS["date_"+state.route+"_campus"+select.place],done=state.campus?.dates??{},available=socialChapter()>=event.chapter;
 const label=Object.hasOwn(done,event.id)?"Recuerdo de esta cita obtenido":available?"Compartir este lugar con "+ROUTES[state.route].name:"Disponible en el capítulo "+(event.chapter+1);
 return html.replace('<h2>'+PLACES[socialPlace]+'</h2>','<h2>'+PLACES[socialPlace]+'</h2><section class="panel campus-special-encounter"><h3>'+safe(event.title)+'</h3><p>'+safe(label)+'</p>'+(available&&!Object.hasOwn(done,event.id)?'<button class="btn primary" data-campus-date="'+event.id+'">Invitar a mi ruta</button>':'')+'</section>');
};
const originalHandleSocial=handleSocial;
handleSocial=function(d){
 if(d.campusDate){
  const event=DATING_EVENTS[d.campusDate],done=state?.campus?.dates??{};
  if(screen==="social"&&event&&event.route===state?.route&&event.place===socialPlace&&!Object.hasOwn(done,event.id)&&socialChapter()>=event.chapter){datingActive=event.id;datingResponse=null;sub("dating")}
  return true;
 }
 return originalHandleSocial(d);
};
const originalUnlockCampusMemory=unlockMemory;
unlockMemory=function(id,place){return originalUnlockCampusMemory(id,place??(DATING_EVENTS[id]?PLACES[DATING_EVENTS[id].place]:undefined))};

const originalDatingPage=dating;
dating=function(){const html=originalDatingPage();return proPrefs.relationships?html:html.replace(/<span>♥ [-0-9]+ afinidad<\/span>/g,"").replace("♥ Afinidad aumentada · Recuerdo desbloqueado","Recuerdo desbloqueado")};
