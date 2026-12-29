/* Isa: guía de la creadora, tutorial y regalos locales. */
const ISA_TUTORIAL_KEY="resonancia.isa.tutorial.v1";
const ISA_NEWS_KEY="resonancia.isa.news.20261229";
const ISA_NEWS=[
 {title:"¡Tengo novedades para vos!",text:"Soy Isa. Preparé una nueva forma de disfrutar Resonancia. Tu partida y tus recuerdos siguen donde los dejaste. Te voy a explicar los cambios sin contarte los secretos de tu ruta.",icon:"✦"},
 {title:"Empezá cuando estés listo",text:"Cada capítulo comienza con su propia pantalla. Pulsá Comenzar capítulo cuando quieras seguir. Podés preparar tu personaje y leer a tu ritmo.",icon:"◇"},
 {title:"Vestí tu propia historia",text:"Antes del primer encuentro de cada capítulo y en escenas especiales, vas a poder elegir entre tres conjuntos. El que ya llevás puesto es gratis; las otras opciones pueden costar 15 o 30 Lúmenes. Si ya tenés una prenda, no se vuelve a cobrar. El conjunto cambia la reacción del personaje y puede influir en la afinidad, la confianza o las pistas. No siempre lo más caro es lo mejor.",icon:"✧"},
 {title:"¿Querés saber cómo va tu relación?",text:"Buscá Ver vínculos en el menú superior para consultar tu afinidad y progreso. Con Ocultar vínculos volvés a disfrutar la historia sin ver las puntuaciones. Empiezan ocultas para mantener la sorpresa. Tus decisiones cuentan siempre, aunque no veas los números.",icon:"♡"},
 {title:"Ocho lugares por descubrir",text:"Desde el Campus podés visitar el nuevo club de música, la cafetería, el invernadero y el mirador, además de las zonas anteriores. Encontrá estudiantes, resolvé investigaciones y descubrí nuevos encuentros, citas y recuerdos según tu ruta.",icon:"♧"},
 {title:"Escuchá lo que no se dice",text:"Los personajes reaccionan con movimientos y actitudes diferentes según el momento y tus elecciones. Prestá atención a sus palabras y a cómo se comportan. Los recuerdos que consigas aparecen en pantalla y se guardan en el Álbum. Si querés volver a leer mis consejos, tocá Guía.",icon:"♡"}
];
const ISA_LESSONS=[
 {title:"¡Bienvenida a Resonancia!",text:"Soy Isa, la creadora de este mundo. Gracias por abrir mi juego. Acá vas a vivir tu propia historia en una academia de magia, secretos y romance. No hay una sola manera correcta de vivirla.",icon:"✦"},
 {title:"Tu personaje, tus reglas",text:"Elegí tu nombre, pronombres, rostro, peinado, color de cabello y ropa. Después podés cambiar tu apariencia desde el Vestidor. Tu nombre aparecerá en las conversaciones.",icon:"◇"},
 {title:"Los Pilares de Resonancia",text:"Los ocho Pilares son las comunidades académicas que cuidan diferentes formas de conocimiento y poder. No necesitás elegir uno para jugar: aparecen en las clases, los personajes, las misiones y los misterios que vas a investigar.",icon:"✧",pillars:true},
 {title:"Un secreto bajo la Cúpula",text:"Los Pilares colaboran, compiten y protegen sus archivos. Durante la historia vas a descubrir por qué la academia guarda secretos y cómo tus decisiones pueden unir o separar a sus estudiantes. Hay rumores sobre Nexum, un nombre que todavía no todos se atreven a pronunciar. Descubrilo jugando.",icon:"✦"},
 {title:"Recorré la academia",text:"Leé los diálogos y avanzá a tu ritmo. Cuando cambie el escenario, elegí una zona del campus para llegar a tu destino. Explorá los lugares, hacé misiones y conocé estudiantes sin apuro.",icon:"♧"},
 {title:"Cada decisión importa",text:"Las respuestas cambian la afinidad, la confianza y algunos desenlaces. Elegí tu ruta al comenzar. El vínculo evoluciona según tus respuestas. Cada capítulo ofrece dos ilustraciones: una de amistad al ganar confianza y otra romántica al aumentar la afinidad con tu ruta. Podés ganar las dos. Aparecen en pantalla y se guardan en tu Álbum con tu apariencia. Los recuerdos especiales siguen disponibles.",icon:"♡"},
 {title:"Investiguen en equipo",text:"Invitá a otra persona al menú Equipo. Usen el mismo código, elegí A y pedile que elija B. Cada expediente contiene pistas distintas. Combinen sus descubrimientos para ganar prendas y recuerdos que no se compran en la boutique.",icon:"♧"},
 ...ISA_NEWS.slice(1),
 {title:"Lúmenes, regalos y guardados",text:"Ganá Lúmenes jugando, completando capítulos y participando en eventos. Usalos en la Boutique. A veces volveré con regalos de mi parte. Tu partida se guarda en este navegador; desde Guardados podés descargar una copia.",icon:"✧"}
];
const ISA_GIFTS=[
 {chapter:1,key:"isagift_0001",coins:125,title:"Un pequeño comienzo",message:"Te dejo un regalito para empezar tu aventura. ¡Ojalá disfrutes cada momento!"},
 {chapter:5,key:"isagift_0005",coins:150,outfit:6,title:"Un detalle celeste",message:"Ya estás encontrando tu lugar. Quiero que tengas un conjunto especial para seguir explorando."},
 {chapter:12,key:"isagift_0012",coins:220,outfit:15,title:"Brillo de plata",message:"¡Cuánto avanzaste! Te merecés algo bonito por todo el camino recorrido."},
 {chapter:25,key:"isagift_0025",coins:250,outfit:14,title:"Un secreto esmeralda",message:"Gracias por seguir descubriendo los secretos de la academia. Esto es para vos."},
 {chapter:50,key:"isagift_0050",coins:300,outfit:19,title:"Una noche de gala",message:"Cincuenta capítulos de aventuras. ¡Celebremos con algo de gala!"},
 {chapter:100,key:"isagift_0100",coins:500,outfit:13,title:"La mitad de un sueño",message:"¡Ya llegaste tan lejos! Gracias por darle vida a esta historia."},
 {chapter:150,key:"isagift_0150",coins:600,outfit:17,title:"El último horizonte",message:"Tu historia está llegando a una etapa muy especial. Te dejo un regalo para acompañarte."},
 {chapter:200,key:"isagift_0200",coins:800,outfit:18,title:"Gracias por resonar",message:"Gracias por llegar hasta aquí. Este recuerdo es mi manera de agradecerte por jugar."}
];
function isaTutorialSeen(){try{return localStorage.getItem(ISA_TUTORIAL_KEY)==="1"}catch{return false}}
function isaNewsSeen(){try{return localStorage.getItem(ISA_NEWS_KEY)==="1"}catch{return false}}
let isaNewsSession=isaNewsSeen(),isaSeenSession=isaTutorialSeen(),isaDialog=null,isaLesson=0,isaAutoKeys=new Set(),isaTimer=0,isaFocus=null;
function isaMarkSeen(){isaSeenSession=true;isaNewsSession=true;try{localStorage.setItem(ISA_TUTORIAL_KEY,"1");localStorage.setItem(ISA_NEWS_KEY,"1")}catch{}}
function isaChapter(){if(!state)return 0;if(state.node?.startsWith("final200_"))return 200;return (STORY[state.node]?.chapter??0)+1}
function isaPendingGift(now=new Date()){
 if(!state)return null;
 const w=wallet(),chapter=isaChapter(),month=now.getMonth(),day=now.getDate(),year=now.getFullYear();
 const seasonal=(month===11&&day>=26)||(month===0&&day<=5)?{key:"isafiestas_"+(month===0?year-1:year),coins:250,outfit:19,title:"De Isa, con cariño",message:"¡Feliz año! Que esta nueva etapa esté llena de historias bonitas y nuevas oportunidades."}:null;
 const gifts=[...(chapter===1?[ISA_GIFTS[0]]:[]),...(seasonal?[seasonal]:[]),...ISA_GIFTS.filter(g=>g.chapter<=chapter).reverse()];
 return gifts.find(g=>!w.claims.includes(g.key))||null;
}
function isaGiftAmount(g,w=wallet()){return g.coins+(g.outfit!==undefined&&w.owned.includes(g.outfit)?60:0)}
function isaClaimGift(g){
 if(!state||!g||!isaPendingGift()||isaPendingGift().key!==g.key)return false;
 const w=wallet();if(w.claims.includes(g.key))return false;
 const before={balance:w.balance,owned:[...w.owned],claims:[...w.claims]};
 w.balance+=isaGiftAmount(g,w);w.claims.push(g.key);
 if(g.outfit!==undefined&&!w.owned.includes(g.outfit))w.owned.push(g.outfit);
 if(!persist()){Object.assign(w,before);return false}
 return true;
}
function isaSetPanel({title,text,body,actions,icon="✦",step=""}){
 isaDialog.innerHTML='<div class="isa-layout"><div class="isa-portrait"><img src="'+ISA_GUIDE_IMAGE+'" alt="Isa, la creadora de Resonancia, con lentes y un regalo"><div class="isa-signature"><strong>Isa</strong><span>Creadora de Resonancia</span></div></div><section class="isa-content"><div class="isa-kicker">'+icon+' '+safe(step||"Un mensaje de Isa")+'</div><h2 id="isa-title">'+safe(title)+'</h2><p>'+safe(text)+'</p>'+(body||"")+'<div class="isa-actions">'+actions+'</div></section></div>';
}
function isaOpen(){
 if(document.querySelector("dialog[open]"))return false;
 isaFocus=document.activeElement;isaDialog=document.createElement("dialog");isaDialog.className="isa-dialog";isaDialog.setAttribute("aria-labelledby","isa-title");
 document.body.append(isaDialog);
 isaDialog.addEventListener("close",()=>{isaDialog.remove();isaDialog=null;if(isaFocus?.isConnected)isaFocus.focus()});
 return true;
}
function isaPillarList(){return '<div class="isa-pillar-grid">'+PILLARS.map(([name,desc])=>'<div><strong>'+safe(name)+'</strong><small>'+safe(desc)+'</small></div>').join("")+'</div>'}
function isaShowPillars(){if(!isaOpen())return;isaSetPanel({title:"Los Pilares de Resonancia",text:"Soy Isa. Los Pilares organizan la vida académica y cada uno protege un conocimiento diferente. Forman parte de tus misiones, tus amistades y el misterio de la Cúpula. No tenés que seleccionar uno para empezar.",body:isaPillarList()+'<p>Hay rumores sobre un noveno Pilar: Nexum. Descubrí su significado en la historia.</p>',actions:'<button class="isa-primary" data-isa="close">Entendido</button>'});isaDialog.addEventListener("click",e=>{if(e.target.closest("[data-isa]")?.dataset.isa==="close")isaDialog.close()});isaDialog.showModal()}
function isaShowTutorial(mode="full"){
 if(!isaOpen())return;
 let lessons=mode==="news"?ISA_NEWS:ISA_LESSONS; let label=mode==="news"?"Novedades de Isa":"Guía de inicio";
 isaLesson=0;isaDialog.addEventListener("cancel",isaMarkSeen);
 const draw=()=>{const l=lessons[isaLesson];isaSetPanel({title:l.title,text:l.text,icon:l.icon,step:label+" · "+(isaLesson+1)+" de "+lessons.length,body:(l.pillars?isaPillarList():"")+'<div class="isa-progress" aria-label="Progreso">'+lessons.map((_,i)=>'<span class="'+(i<=isaLesson?"on":"")+'"></span>').join("")+'</div>',actions:'<button class="isa-secondary" data-isa="skip">Saltar</button>'+(mode==="full"&&isaLesson===0?'<button class="isa-secondary" data-isa="news">Ver novedades</button>':"")+''+(isaLesson?'<button class="isa-secondary" data-isa="back">Anterior</button>':'')+'<button class="isa-primary" data-isa="next">'+(isaLesson===lessons.length-1?"¡Vamos!":"Continuar")+'</button>'})};
 draw();isaDialog.addEventListener("click",e=>{const action=e.target.closest("[data-isa]")?.dataset.isa;if(action==="news"){lessons=ISA_NEWS;mode="news";label="Novedades de Isa";isaLesson=0;draw()}else if(action==="back"){isaLesson--;draw()}else if(action==="next"&&isaLesson<lessons.length-1){isaLesson++;draw()}else if(action==="next"||action==="skip"){isaMarkSeen();isaDialog.close();}});
 isaDialog.showModal();
}
function isaShowGift(g){
 if(!g||!isaOpen())return;
 const w=wallet(),amount=isaGiftAmount(g,w),newOutfit=g.outfit!==undefined&&!w.owned.includes(g.outfit);
 isaSetPanel({title:g.title,text:(state.name?state.name+", ":"")+g.message,icon:"✧",step:"Regalo sorpresa",body:'<div class="isa-rewards"><div><span>✦</span><strong>+'+amount+' Lúmenes</strong></div>'+(newOutfit?'<div>'+avatarView(state.look,g.outfit,"isa-outfit",state.hair)+'<strong>'+safe(WARDROBE[g.outfit])+'</strong></div>':'')+'</div>',actions:'<button class="isa-secondary" data-isa="later">Más tarde</button><button class="isa-primary" data-isa="claim">Abrir regalo</button>'});
 isaDialog.addEventListener("click",e=>{const action=e.target.closest("[data-isa]")?.dataset.isa;if(action==="later")isaDialog.close();else if(action==="claim"){if(isaClaimGift(g)){isaDialog.close();render();notify("Regalo de Isa recibido: +"+amount+" Lúmenes"+(newOutfit?" y "+WARDROBE[g.outfit]:""))}else notify("No se pudo guardar el regalo. Probá de nuevo.");}});
 hydrateAvatarColors(isaDialog);isaDialog.showModal();
}
function isaRefresh(){
 const header=app.querySelector(".ot-account");if(header&&!header.querySelector("[data-isa-guide]")){
 const help=document.createElement("button");help.type="button";help.className="ot-utility isa-help-button";help.dataset.isaGuide="1";help.textContent="Guía de Isa";help.title="Tutorial opcional y novedades";help.addEventListener("click",()=>isaShowTutorial());header.append(help);
 const gift=isaPendingGift();if(gift){const b=document.createElement("button");b.type="button";b.className="ot-utility isa-guide-button";b.title="Abrir regalo de Isa";b.innerHTML='<span aria-hidden="true">🎁</span> Regalo';b.addEventListener("click",()=>isaShowGift(isaPendingGift()));header.prepend(b);}
 const pillars=document.createElement("button");pillars.type="button";pillars.className="ot-utility";pillars.textContent="Pilares";pillars.title="Isa explica los Pilares";pillars.addEventListener("click",isaShowPillars);header.append(pillars);
 }
 clearTimeout(isaTimer);
 isaTimer=setTimeout(()=>{
 if(document.querySelector("dialog[open]"))return;
 // Guides never open on their own. Gifts retain their usual arrival behavior.
 if(!state||!["home","game","campus"].includes(screen))return;
 const gift=isaPendingGift();
 const visitKey=state.name+"|"+isaChapter();
 if(gift&&!isaAutoKeys.has(visitKey)){isaAutoKeys.add(visitKey);isaShowGift(gift)}
 },250);
}
const isaPreviousRender=render;
render=function(){isaPreviousRender();isaRefresh()};
isaRefresh();
