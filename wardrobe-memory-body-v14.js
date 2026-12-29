/* Catálogo de vestuario y recuerdos de Resonancia. */
const WARDROBE=["Uniforme de Resonancia","Casual marfil","Rebelde nocturno","Gala carmesí","Cárdigan burdeos","Cuello alto negro","Camisa celeste","Blazer ciruela","Chaqueta oliva","Lino claro","Denim","Gabardina crema","Tweed académico","Seda rosa","Terciopelo esmeralda","Uniforme plata","Chaqueta universitaria","Gótico negro","Pijama violeta","Gala negra y oro","Uniforme azul y oro","Varsity celeste","Cárdigan crema trenzado","Gala ciruela bordada","Gótico plata","Traje musgo","Blusa de encaje marfil","Cárdigan rosa pastel","Denim con capucha","Gala blanca","Punk carmesí","Suéter lavanda","Blusa menta","Gala rosa dorada","Biker carbón","Abrigo burdeos","Gala de las estrellas","Seda esmeralda","Suéter amarillo","Uniforme lunar","Uniforme con lazo","Vestido lavanda bordado","Blusa rosa perlada","Vestido gótico de terciopelo","Vestido carmesí de gala","Blusa marinera celeste","Vestido turquesa y oro","Cárdigan marfil de encaje","Vestido estelar","Blusa de seda rosa","Blazer con pañuelo","Cárdigan botánico","Vestido champán","Uniforme zafiro","Chaqueta invernal blanca","Blusa gótica ciruela","Blusa amarilla de verano","Cárdigan rosa académico","Vestido esmeralda","Vestido lunar de plata","Gala del pacto azul","Vestido del pacto azul","Gala del eco violeta","Vestido del eco violeta","Gala del archivo esmeralda","Vestido del archivo esmeralda"];

// The pronoun chooses the initial wardrobe selection; staples are shared.
// Neutral pronouns make the entire compatible catalog available.
const COOP_OUTFITS=new Set([60,61,62,63,64,65]);
const OUTFIT_FEMININE=new Set([13,26,27,32,37,61,63,65,...Array.from({length:20},(_,i)=>40+i)]);
const OUTFIT_MASCULINE=new Set([60,62,64,3,7,12,14,19,20,23,24,25,29,30,33,34,36,39]);
function outfitCategory(i){return OUTFIT_FEMININE.has(i)?"feminine":OUTFIT_MASCULINE.has(i)?"masculine":"shared"}
function outfitForPronouns(i,pronouns){const category=outfitCategory(i);return category==="shared"||pronouns==="Ella"&&category==="feminine"||pronouns==="Él"&&category==="masculine"||!["Ella","Él"].includes(pronouns)}
function outfitCategoryLabel(category){return ({feminine:"Moda femenina",masculine:"Moda masculina",shared:"Moda unisex"})[category]||"Vestuario"}
function wardrobeSections(pronouns){return pronouns==="Ella"?["feminine","shared"]:pronouns==="Él"?["masculine","shared"]:["feminine","masculine","shared"]}
function groupedWardrobeMarkup(items,pronouns,card){return wardrobeSections(pronouns).map(category=>{const ids=items.filter(i=>outfitCategory(i)===category);return ids.length?'<section class="wardrobe-section" aria-label="'+outfitCategoryLabel(category)+'"><h3 class="wardrobe-category">'+outfitCategoryLabel(category)+' <small>('+ids.length+')</small></h3><div class="wardrobe-grid studio-catalog">'+ids.map(card).join("")+'</div></section>':""}).join("")||'<p class="muted">No hay conjuntos de esta selección.</p>'}
function outfitForLook(i,look){return i<ORIGINAL_OUTFIT_COUNT||isModularLook(look)}
function wardrobeChoices(look,pronouns){return WARDROBE.map((_,i)=>i).filter(i=>outfitForLook(i,look)&&outfitForPronouns(i,pronouns))}
const LOOKS=["Rizos largos","Melena corta","Ondas cortas","Cabello corto","Plateado astral","Pelirroja bohemia","Violeta rebelde","Rosa con gafas","Pastel multicolor","Melena violeta","Castaño académico"];
if(typeof MODULAR_FACES!=="undefined")for(let face=0;face<MODULAR_FACES.length;face++)for(let style=0;style<MODULAR_HAIRS.length;style++)LOOKS[modularLook(face,style)]=MODULAR_FACES[face]+" · "+MODULAR_HAIRS[style];
const COLLECTION_KEY="resonancia.memories.v2";
const CG_ROUTES={seraphine:["mentors",0],hyun:["romance_cast3",0],renzo:["romance_cast3",1],zaria:["romance_cast3",2],celestia:["romance_cast3",3],riven:["romance_cast2",0],malik:["romance_cast2",1],mireya:["romance_cast2",2],aurielle:["romance_cast2",3],teo:["newcast",0],elian:["newcast",1],selene:["newcast",2],iris:["newcast",3],kael:["cgmen",0],leyar:["cgmen",1],noah:["cgmen",2],cael:["cgmen",3],valeria:["cgwomen",0],lyra:["cgwomen",1],elara:["cgwomen",2],evelyn:["cgwomen",3]};
for(const id of Object.keys(NEW_ART))CG_ROUTES[id]=["new_art",0];
const cgStyle=(sheet,cell)=>"background-image:url('assets/real/"+sheet+".jpg');background-position:"+(cell%2*100)+"% "+(Math.floor(cell/2)*100)+"%;";
const gridStyle=(sheet,cell,n)=>"background-image:url('assets/real/"+sheet+".jpg');background-size:"+(n*100)+"% "+(n*100)+"%;background-position:"+(cell%n*100/(n-1))+"% "+(Math.floor(cell/n)*100/(n-1))+"%;";
const avatarStyle=(look,outfit)=>typeof isModularLook==="function"&&isModularLook(look)?"background-image:none;":look>=4?"background-image:url('assets/real/avatar-style-"+look+".jpg');background-size:400% 500%;background-position:"+(outfit%4*100/3)+"% "+(Math.floor(outfit/4)*25)+"%;":outfit<4?cgStyle("avatar"+look,outfit):gridStyle("closet"+look,outfit-4,4);
const avatarView=(look,outfit,extra="",hair="natural")=>'<div class="photo-tile avatar-photo '+extra+((typeof isModularLook==="function"&&isModularLook(look))?" modular-avatar":"")+'" data-avatar-look="'+look+'" data-avatar-outfit="'+outfit+'" data-avatar-hair="'+hairOf(hair)+'" data-avatar-skin="'+activeSkin()+'" role="img" aria-label="'+LOOKS[look]+' · '+hairInfo(hair).label+' · '+WARDROBE[outfit]+'" style="'+avatarStyle(look,outfit)+'"></div>';
const originalPair=m=>!NEW_ART[m.route]?.illustrated&&MOMENTS[m.id]?.kind==="pair"&&m.look<4&&m.outfit===0&&hairOf(m.hair)==="natural";
const memoryLocation=place=>campusRegion(place||"");

/* A common, locally rendered cinematic illustration is used by the album,
   the reward popup and the downloadable keepsake. No player data leaves the device. */
const memoryArtCache=new Map();
// Dedicated, hand-composed CG for the original Mara friendship reward. Existing unlock IDs are unchanged.
const FIXED_MEMORY_ART=Object.freeze({friend_mara_0:"assets/real/recuerdo-mara-maceta-rebelde.webp"});
function fixedMemoryArt(m){return Object.hasOwn(FIXED_MEMORY_ART,m.id)?FIXED_MEMORY_ART[m.id]:null;}
const HD_SCENERY="assets/real/hd-campus-scenes.webp";
const hdSceneryCache=new Map();
function sceneryTile(loc){if(!hdSceneryCache.has(loc)){const promise=loc>=4?loadPhoto("assets/real/loc-"+loc+".jpg"):loadPhoto(HD_SCENERY).then(im=>cropPhoto(im,loc,2,2)).catch(()=>loadPhoto("assets/real/loc-"+loc+".jpg"));hdSceneryCache.set(loc,promise);promise.catch(()=>hdSceneryCache.delete(loc))}return hdSceneryCache.get(loc)}
function hydrateSceneBackdrop(root){const game=root.querySelector(".game");if(!game)return;const loc=[0,1,2,3,4,5,6,7].find(i=>game.classList.contains("loc-"+i));if(loc===undefined)return;sceneryTile(loc).then(im=>{if(!game.isConnected)return;let c=im;if(!im.toDataURL){c=makeCanvas(im.width,im.height);c.getContext("2d").drawImage(im,0,0)}game.style.setProperty("--scene-bg","url(\'"+c.toDataURL("image/webp",.94)+"\')");game.dataset.hdScenery="true"}).catch(()=>{})}
let memoryArtPending=false,memoryArtObserver=null;
function memoryNpcArt(id){
 const special=NEW_ART[id]||(typeof FRIEND_ART!=="undefined"?FRIEND_ART[id]:null);
 if(special)return special;
 const tile=CG_ROUTES[id];if(!tile)throw Error("Recuerdo sin retrato");
 return {src:"assets/real/"+tile[0]+".jpg",cell:tile[1],cols:2,rows:2};
}
function memoryNpcStyle(id){const a=memoryNpcArt(id);return "background-image:url("+a.src+");background-size:"+(a.cols*100)+"% "+(a.rows*100)+"%;background-position:"+(a.cols>1?a.cell%a.cols*100/(a.cols-1):50)+"% "+(a.rows>1?Math.floor(a.cell/a.cols)*100/(a.rows-1):50)+"%;background-repeat:no-repeat;"}
function memoryPortrait(c){
 const size=Math.max(800,c.width,c.height),out=makeCanvas(size),g=out.getContext("2d"),z=Math.min(size/c.width,size/c.height);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(c,(size-c.width*z)/2,size-c.height*z,c.width*z,c.height*z);
 const corner=g.getImageData(0,0,1,1).data[3]+g.getImageData(size-1,0,1,1).data[3]+g.getImageData(0,size-1,1,1).data[3]+g.getImageData(size-1,size-1,1,1).data[3];
 if(corner>850){
  // A few legacy photographs are opaque. Remove only their connected studio
  // backdrop when possible, not pixels from the face or hair.
  if(typeof avatarBackgroundMask==="function"){
   try{const im=g.getImageData(0,0,size,size),alpha=avatarBackgroundMask(out);for(let i=0;i<alpha.length;i++)im.data[4*i+3]=Math.min(im.data[4*i+3],alpha[i]);g.putImageData(im,0,0)}catch{}
  }else{
   g.globalCompositeOperation="destination-in";const side=g.createLinearGradient(0,0,size,0);side.addColorStop(0,"#0000");side.addColorStop(.055,"#000");side.addColorStop(.945,"#000");side.addColorStop(1,"#0000");g.fillStyle=side;g.fillRect(0,0,size,size);g.globalCompositeOperation="source-over";
  }
 }
 return out;
}
function memoryCover(g,im,w,h){const z=Math.max(w/im.width,h/im.height);g.drawImage(im,(w-im.width*z)/2,(h-im.height*z)/2,im.width*z,im.height*z)}
// Portraits are anchored at the same lower edge. The maximum overlap is
// confined to the outside shoulders: the two head areas cannot cover each other.
function memorySceneLayout(category,round,w=1920,h=1280){
 const size=category==="romance"?1080:category==="friend"?1000:category==="coop"?1020+(round%3)*12:1020;
 const margin=category==="romance"?-24:16,step=w-size-margin;
 return {left:{x:margin,y:h-size,size},right:{x:step,y:h-size,size},headGap:step-margin-size*.76};
}
function memoryDrawSubject(g,subject,frame,w,h,category){
 const {x,y,size}=frame;
 g.save();g.globalAlpha=1;g.drawImage(subject,x,y,size,size);g.restore();
 // Subtle light harmonization, clipped to the original transparent subject,
 // without washing out the avatar's saved hair / skin / clothing colors.
}
async function composeMemory(m){
 const fixed=fixedMemoryArt(m);
 if(fixed){const im=await loadPhoto(fixed),canvas=makeCanvas(im.width,im.height),ctx=canvas.getContext("2d");ctx.drawImage(im,0,0);return canvas;}
 const w=1920,h=1280,c=makeCanvas(w,h),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 const category=Object.values(CHAPTER_MEMORY_KINDS).includes(MOMENTS[m.id]?.kind)?memoryCategory(MOMENTS[m.id]):MOMENTS[m.id]?.kind==="friendship"?"friend":"other",art=memoryNpcArt(m.route),cooperative=MOMENTS[m.id]?.kind==="coop",round=cooperative?Math.max(0,Math.min(4,Number(m.id.split("_")[1])-1)):0,loc=cooperative?[2,3,1,0,2][round]:memoryLocation(m.place||"Academia");
 const [avatar,npc,backdrop,pair]=await Promise.all([
  avatarTile(m.look,m.outfit,m.hair,AVATAR_HD_SIZE,skinOf(m.skin)),loadPhoto(art.src),sceneryTile(loc).catch(()=>null),
  originalPair(m)?loadPhoto("assets/real/pair_"+m.route+".jpg").catch(()=>null):Promise.resolve(null)
 ]);
 g.fillStyle="#23192d";g.fillRect(0,0,w,h);
 if(backdrop){
  // Maintain the setting while bringing both faces into the same focal plane.
  g.save();g.filter="blur(2.4px)";memoryCover(g,backdrop,w,h);g.restore();
  const backdropLight=g.createLinearGradient(0,0,0,h);backdropLight.addColorStop(0,"rgba(255,231,193,.09)");backdropLight.addColorStop(.6,"rgba(39,30,45,.02)");backdropLight.addColorStop(1,"rgba(28,23,38,.17)");g.fillStyle=backdropLight;g.fillRect(0,0,w,h);
 }
 if(cooperative){const aura=g.createRadialGradient(w*.5,h*.33,40,w*.5,h*.33,w*.63);aura.addColorStop(0,["rgba(255,220,155,.24)","rgba(140,180,255,.32)","rgba(255,192,136,.24)","rgba(160,245,212,.24)","rgba(215,175,255,.32)"][round]);aura.addColorStop(1,"rgba(60,35,80,.10)");g.fillStyle=aura;g.fillRect(0,0,w,h);}
 const wash=g.createLinearGradient(0,0,w,h);wash.addColorStop(0,category==="friend"?"rgba(38,100,125,.09)":category==="romance"?"rgba(120,41,67,.12)":"rgba(42,26,66,.13)");wash.addColorStop(.55,"rgba(33,18,36,.03)");wash.addColorStop(1,category==="friend"?"rgba(95,160,140,.08)":category==="romance"?"rgba(220,105,91,.14)":"rgba(155,87,74,.11)");g.fillStyle=wash;g.fillRect(0,0,w,h);
 if(pair){const p=cropPhoto(pair,m.look,2,2);g.save();g.beginPath();g.rect(0,0,w,h);g.clip();memoryCover(g,p,w,h);g.restore();}
 else{
  const right=cropPhoto(npc,art.cell,art.cols,art.rows),left=memoryPortrait(avatar),other=memoryPortrait(right);
  const orientation=(m.title||"").split("").reduce((a,b)=>a+b.charCodeAt(0),0)%2;
  const layout=memorySceneLayout(cooperative?"coop":category,round,w,h);
  const glow=g.createRadialGradient(w*.5,h*.19,40,w*.5,h*.32,w*.54);glow.addColorStop(0,"rgba(255,227,184,.14)");glow.addColorStop(1,"rgba(255,218,170,0)");g.fillStyle=glow;g.fillRect(0,0,w,h);
  // Render the two upper bodies side by side, not one over the other's face.
  memoryDrawSubject(g,orientation?other:left,layout.left,w,h,category);
  memoryDrawSubject(g,orientation?left:other,layout.right,w,h,category);
  // Shared warm light unifies the scene; extremely low opacity protects color.
  const shared=g.createLinearGradient(0,0,0,h);shared.addColorStop(0,"rgba(255,238,215,.04)");shared.addColorStop(.55,"rgba(255,238,215,0)");shared.addColorStop(1,"rgba(34,22,42,.08)");g.fillStyle=shared;g.fillRect(0,0,w,h);
 }
 if(category==="romance"&&MOMENTS[m.id]?.kind===CHAPTER_MEMORY_KINDS.romance){g.save();g.globalCompositeOperation="screen";for(let k=0;k<10;k++){const x=((k*357+137*m.chapter)%w),y=((k*173+51*m.chapter)%h);if(y>h*.24)continue;const radius=12+(k%4)*9,b=g.createRadialGradient(x,y,0,x,y,radius);b.addColorStop(0,"rgba(255,201,161,.19)");b.addColorStop(1,"rgba(255,201,161,0)");g.fillStyle=b;g.fillRect(x-radius,y-radius,radius*2,radius*2)}g.restore();}
 const vignette=g.createRadialGradient(w*.5,h*.42,w*.32,w*.5,h*.47,w*.75);vignette.addColorStop(0,"rgba(23,14,33,0)");vignette.addColorStop(1,"rgba(23,14,33,.18)");g.fillStyle=vignette;g.fillRect(0,0,w,h);
 return c;
}

/* Original CGs: local, opt-in, no network or paid service.
   An illustration belongs to one exact unlocked avatar snapshot. */
function originalCGKey(m){
 return JSON.stringify([m.id,m.route,m.name,m.look,m.outfit,hairOf(m.hair),skinOf(m.skin),shoeOf(m.shoes),m.place||""]);
}
let originalCGDatabase;
function openOriginalCG(){
 if(!originalCGDatabase)originalCGDatabase=new Promise((resolve,reject)=>{
  if(!window.indexedDB){reject(Error("Almacenamiento no disponible"));return;}
  const request=indexedDB.open("resonancia.original-cg.v1",1);
  request.onupgradeneeded=()=>request.result.createObjectStore("illustrations");
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
  request.onblocked=()=>reject(Error("Cerrá otras pestañas del juego"));
 }).catch(err=>{originalCGDatabase=null;throw err});
 return originalCGDatabase;
}
async function readOriginalCG(m){
 try{const db=await openOriginalCG();return await new Promise((resolve,reject)=>{
  const req=db.transaction("illustrations","readonly").objectStore("illustrations").get(originalCGKey(m));
  req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);
 })}catch{return null}
}
async function writeOriginalCG(m,blob){
 const db=await openOriginalCG();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("illustrations","readwrite");
  tx.objectStore("illustrations").put(blob,originalCGKey(m));
  tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
 });
}
function originalCGFileURL(blob){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();reader.onload=()=>resolve(reader.result);
  reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);
 });
}
async function normalizeOriginalCG(file){
 if(!file||!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>20*1024*1024)throw Error("Elegí una imagen PNG, JPG o WebP de hasta 20 MB.");
 const src=URL.createObjectURL(file);
 try{
  const im=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error("No se pudo leer la imagen."));i.src=src});
  if(!im.naturalWidth||!im.naturalHeight)throw Error("La imagen está vacía.");
  const scale=Math.min(1,2560/Math.max(im.naturalWidth,im.naturalHeight));
  const canvas=makeCanvas(Math.max(1,Math.round(im.naturalWidth*scale)),Math.max(1,Math.round(im.naturalHeight*scale)));
  canvas.getContext("2d").drawImage(im,0,0,canvas.width,canvas.height);
  return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("No se pudo preparar la imagen.")),"image/png"));
 }finally{URL.revokeObjectURL(src);}
}
function downloadCGRequest(m){
 const meta=MOMENTS[m.id],npc=PERSON[m.route];
 const request={version:1,recuerdo:m.id,titulo:m.title,capitulo:m.chapter+1,tipo:memoryCategory(meta),escenario:m.place||"Academia",personaje:npc?.name||m.route,avatar:{nombre:m.name,apariencia:LOOKS[m.look]||m.look,vestuario:WARDROBE[m.outfit]||m.outfit,cabello:hairOf(m.hair),piel:skinOf(m.skin),zapatos:shoeOf(m.shoes)},indicaciones:"Ilustración CG original de novela visual anime, horizontal, escena completa, interacción natural, mantener el diseño exacto del avatar y NPC. Sin texto ni marcas de agua."};
 const url=URL.createObjectURL(new Blob([JSON.stringify(request,null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download="Resonancia_solicitud_"+m.id+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

async function downloadCGReferences(m){
 const art=memoryNpcArt(m.route);
 const [avatar,npc]=await Promise.all([
  avatarTile(m.look,m.outfit,m.hair,AVATAR_HD_SIZE,skinOf(m.skin)),loadPhoto(art.src)
 ]);
 const canvas=makeCanvas(1600,1050),g=canvas.getContext("2d");
 g.fillStyle="#20192d";g.fillRect(0,0,1600,1050);
 g.fillStyle="#e6daee";g.font="bold 42px system-ui, sans-serif";g.fillText("RESONANCIA · Referencias para ilustración",48,65);
 g.fillStyle="#f8f1fc";g.font="27px system-ui, sans-serif";
 function line(value,x,y,width){let s=String(value??"");while(s.length>1&&g.measureText(s).width>width)s=s.slice(0,-2)+"…";g.fillText(s,x,y);}
 line(m.title,48,112,1504);
 g.fillStyle="#b6a7ce";g.font="22px system-ui, sans-serif";line(m.id+" · Capítulo "+(m.chapter+1)+" · "+(m.place||"Academia"),48,148,1504);
 function panel(im,x,y,w,h){
  g.fillStyle="#342946";g.fillRect(x,y,w,h);g.save();
  g.beginPath();g.rect(x,y,w,h);g.clip();
  const z=Math.min(w/im.width,h/im.height);g.drawImage(im,x+(w-im.width*z)/2,y+(h-im.height*z)/2,im.width*z,im.height*z);g.restore();
 }
 panel(avatar,48,180,736,720);panel(cropPhoto(npc,art.cell,art.cols,art.rows),816,180,736,720);
 g.fillStyle="#f8f1fc";g.font="bold 29px system-ui, sans-serif";line("Avatar: "+m.name,48,936,736);line("NPC: "+(PERSON[m.route]?.name||m.route),816,936,736);
 g.fillStyle="#d6c5e3";g.font="21px system-ui, sans-serif";line((LOOKS[m.look]||"Apariencia "+m.look)+" · "+(WARDROBE[m.outfit]||"Conjunto "+m.outfit),48,974,1504);
 line("Escena con poses naturales e interacción; no reutilizar estas referencias como montaje final.",48,1012,1504);
 const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="Resonancia_referencias_"+m.id+".png";document.body.append(a);a.click();a.remove();
}

function originalCGControls(index){
 return '<div class="heroactions"><button type="button" class="btn ghost small" data-cg-request="'+index+'">Ficha para ilustrar</button><button type="button" class="btn ghost small" data-cg-references="'+index+'">Referencias visuales</button><button type="button" class="btn ghost small" data-cg-import="'+index+'">Añadir ilustración original</button></div><p class="muted" style="font-size:.82rem" data-cg-status="'+index+'">Vista provisional hasta recibir tu ilustración personalizada.</p>';
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button[data-cg-request],button[data-cg-references],button[data-cg-import]");if(!b)return;
 const index=Number(b.dataset.cgRequest??b.dataset.cgReferences??b.dataset.cgImport),m=getMemoryList()[index];
 if(!m||!state||m.name!==state.name)return;
 if(b.dataset.cgRequest!==undefined){downloadCGRequest(m);return;}
 if(b.dataset.cgReferences!==undefined){b.disabled=true;downloadCGReferences(m).catch(()=>notify("No se pudieron preparar las referencias visuales. Usá la ficha para ilustrar.")).finally(()=>{b.disabled=false});return;}
 const input=document.createElement("input");input.type="file";input.accept="image/png,image/jpeg,image/webp";
 input.addEventListener("change",async()=>{
  if(!input.files?.[0])return;
  b.disabled=true;
  try{const blob=await normalizeOriginalCG(input.files[0]);await writeOriginalCG(m,blob);notify("Ilustración original guardada en tu álbum.");if(screen==="gallery")render();}
  catch(err){notify(err?.message||"No se pudo guardar la ilustración.");}
  finally{b.disabled=false;}
 },{once:true});input.click();
});

async function memoryArt(m){
 const original=await readOriginalCG(m);if(original)return originalCGFileURL(original);

 const key=fixedMemoryArt(m)?JSON.stringify(["cg-fixed-v1",m.id]):JSON.stringify(["cg-v2",m.id,m.name,m.look,m.outfit,hairOf(m.hair),skinOf(m.skin),shoeOf(m.shoes),m.place]);
 if(!memoryArtCache.has(key)){
  if(memoryArtCache.size>=8)memoryArtCache.delete(memoryArtCache.keys().next().value);
  const task=composeMemory(m).then(c=>c.toDataURL("image/png"));memoryArtCache.set(key,task);task.catch(()=>memoryArtCache.delete(key));
 }return memoryArtCache.get(key);
}
function loadMemoryPreview(img){
 if(img.dataset.artBusy)return;img.dataset.artBusy="true";
 let m;try{m=JSON.parse(img.dataset.memoryArt)}catch{return}
 Promise.resolve().then(async()=>{const original=await readOriginalCG(m);const status=img.closest(".memory-card")?.querySelector("[data-cg-status]");if(status)status.textContent=original?"Ilustración original personalizada guardada en este dispositivo.":fixedMemoryArt(m)?"Ilustración especial original del juego.":"Vista provisional hasta recibir tu ilustración personalizada.";return original?originalCGFileURL(original):memoryArt(m);}).then(url=>{if(img.isConnected){img.src=url;img.hidden=false;img.style.display="block";const placeholder=img.previousElementSibling;if(placeholder){placeholder.hidden=true;placeholder.style.display="none";}}}).catch(()=>{if(img.isConnected){img.dataset.artBusy="error";const placeholder=img.previousElementSibling;if(placeholder){placeholder.textContent="No se pudo cargar la vista provisional. Tu recuerdo sigue guardado.";const retry=document.createElement("button");retry.type="button";retry.className="btn ghost small";retry.textContent="Reintentar";retry.addEventListener("click",()=>{delete img.dataset.artBusy;placeholder.textContent="Preparando tu ilustración…";loadMemoryPreview(img)},{once:true});placeholder.append(retry)}}});
}
function scheduleMemoryArt(){
 if(memoryArtPending)return;memoryArtPending=true;queueMicrotask(()=>{memoryArtPending=false;
  if("IntersectionObserver" in window&&!memoryArtObserver)memoryArtObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){memoryArtObserver.unobserve(entry.target);const img=entry.target.querySelector("img[data-memory-art]");if(img)loadMemoryPreview(img)}},{rootMargin:"150px"});
  for(const img of document.querySelectorAll("img[data-memory-art]:not([data-art-busy])")){if(memoryArtObserver&&img.parentElement){memoryArtObserver.observe(img.parentElement);if(img.parentElement.getBoundingClientRect().top<window.innerHeight+150){memoryArtObserver.unobserve(img.parentElement);loadMemoryPreview(img)}}else loadMemoryPreview(img)}
 });
}
const memoryView=m=>{
 scheduleMemoryArt();
 return '<div class="memory-cinematic" style="overflow:hidden;border-radius:12px;background:#251a30;border:1px solid #d9bd9166"><div role="status" style="display:grid;place-items:center;aspect-ratio:3/2;color:#f4e8f1;padding:12px;text-align:center">Preparando tu ilustración…</div><img data-memory-art="'+safe(JSON.stringify(m))+'" alt="'+safe(m.title+" · "+m.name+" y "+PERSON[m.route].name)+'" style="display:none;width:100%;height:auto;aspect-ratio:3/2;object-fit:contain" hidden></div>';
};
function getMemoryList(){return read(COLLECTION_KEY,[])}
function unlockMemory(id,place){if(!MOMENTS[id]||!state)return;const meta=MOMENTS[id],list=getMemoryList(),m={id,route:meta.route,title:meta.title,chapter:meta.chapter,name:state.name,look:state.look??0,outfit:state.outfit??0,hair:hairOf(state.hair),skin:skinOf(state.skin),shoes:shoeOf(state.shoes),...(typeof place==="string"?{place}: {})};
if(!list.some(x=>x.id===m.id&&x.name===m.name&&x.look===m.look&&x.outfit===m.outfit&&hairOf(x.hair)===m.hair&&skinOf(x.skin)===m.skin&&shoeOf(x.shoes)===m.shoes)){list.push(m);if(save(COLLECTION_KEY,list)){notify("Recuerdo desbloqueado: "+m.title);queueMemoryReveal(m)}else notify("No se pudo guardar el recuerdo. Revisá el almacenamiento del navegador.");} }
function avatarControls(look,outfit,hair="natural"){return studioControls(look,outfit,hair)}
function wardrobe(){if(!state||ENDINGS[state.node])return '<main class="page"><h1 class="heading">Vestidor</h1><p>Comenzá una partida para elegir tu avatar y vestuario.</p><button class="btn primary" data-act="new">Crear personaje</button></main>';return '<main class="page"><span class="eyebrow">Tu personaje</span><h1 class="heading">Vestidor de '+safe(state.name)+'</h1>'+avatarControls(state.look??0,state.outfit??0,state.hair)+outfitEncounterPanel()+'<button class="btn primary" data-act="back">Volver a la historia</button></main>'}
let galleryRoute="all",galleryMode="unlocked",galleryCategory="all",galleryPage=0;
function gallery(){if(!state)return '<main class="page"><h1 class="heading">Álbum de recuerdos</h1><p>Comenzá tu historia para descubrir los personajes y ganar ilustraciones.</p><button class="btn primary" data-act="new">Comenzar historia</button></main>';const stored=getMemoryList(),list=stored.filter(m=>!state||m.name===state.name),unlockedIds=new Set(list.map(m=>m.id)),filtered=Object.entries(MOMENTS).filter(([id,m])=>(galleryRoute==="all"||m.route===galleryRoute)&&(galleryCategory==="all"||memoryCategory(m)===galleryCategory)&&(hasMet(m.route)||unlockedIds.has(id))&&(!m.wardrobe||unlockedIds.has(id))&&(m.kind!=="chapter"||unlockedIds.has(id))&&(galleryMode==="all"||unlockedIds.has(id))),pages=Math.max(1,Math.ceil(filtered.length/24));galleryPage=Math.min(galleryPage,pages-1);const entries=filtered.slice(galleryPage*24,galleryPage*24+24);
return '<main class="page"><span class="eyebrow">Álbum personal</span><h1 class="heading">Recuerdos bajo la Cúpula</h1><p class="muted">Cada capítulo permite ganar una ilustración de amistad y otra romántica. Las decisiones de confianza y afinidad desbloquean cada una por separado. Los recuerdos personalizados conservan el nombre, cabello y ropa del avatar al conseguirlos. Podés exportar la ficha para preparar una CG original, añadirla sin coste y conservarla en este dispositivo. Descargala también como copia antes de cambiar de navegador. Las ilustraciones especiales de composición fija conservan su recompensa original. Los recuerdos «Exclusivo de equipo» solo se consiguen resolviendo desafíos cooperativos en esa ruta.</p><div class="gallery-filter"><div class="heroactions"><button class="btn '+(galleryMode==="unlocked"?"primary":"ghost")+'" data-gallery-mode="unlocked" aria-pressed="'+(galleryMode==="unlocked")+'">Desbloqueados ('+list.length+')</button><button class="btn '+(galleryMode==="all"?"primary":"ghost")+'" data-gallery-mode="all" aria-pressed="'+(galleryMode==="all")+'">Todos</button></div><label class="field">Filtrar por personaje<select id="gallery-route"><option value="all">Todos los personajes</option>'+Object.entries(Object.fromEntries(Object.entries(PERSON).filter(([id])=>CG_ROUTES[id]))).filter(([id])=>hasMet(id)||list.some(m=>m.route===id)).map(([id,r])=>'<option value="'+id+'" '+(galleryRoute===id?"selected":"")+'>'+safe(r.name)+'</option>').join('')+'</select></label><label class="field">Tipo de recuerdo<select id="gallery-category">'+[["all","Todos"],["friend","Amistad"],["romance","Romance"],["other","Otros recuerdos"]].map(([id,label])=>'<option value="'+id+'" '+(galleryCategory===id?"selected":"")+'>'+label+'</option>').join("")+'</select></label></div>'+(!entries.length?'<p class="panel">Todavía no hay recuerdos de esta selección. Avanzá en la historia o compartí una cita.</p>':'<div class="memory-grid">'+entries.map(([id,meta])=>{const matches=list.filter(m=>m.id===id);if(!matches.length)return '<article class="panel memory-locked"><div class="lock-symbol">✧</div><h3>Recuerdo sin descubrir</h3><p class="muted">'+safe(memoryCategoryLabel(meta))+' · '+safe(PERSON[meta.route].name)+'</p></article>';return matches.map(m=>'<article class="panel memory-card">'+memoryView(m)+'<h3>'+safe(m.title)+'</h3><p class="muted">'+safe(m.name)+' &amp; '+safe(PERSON[m.route].name)+'</p>'+(m.place?'<p class="muted">'+safe(m.place)+'</p>':'')+'<button class="btn ghost small" data-memory="'+stored.indexOf(m)+'">Descargar recuerdo</button>'+originalCGControls(stored.indexOf(m))+'</article>').join("")}).join("")+'</div>')+(pages>1?'<div class="heroactions"><button class="btn ghost" data-gallery-page="-1" '+(galleryPage===0?'disabled':'')+'>Anterior</button><span>Página '+(galleryPage+1)+' de '+pages+'</span><button class="btn ghost" data-gallery-page="1" '+(galleryPage===pages-1?'disabled':'')+'>Siguiente</button></div>':'')+'<div class="heroactions"><button class="btn primary" data-act="back">Volver</button></div></main>'}
async function downloadMemory(index){const m=getMemoryList()[index];if(!m||!CG_ROUTES[m.route])return;try{const url=await memoryArt(m),a=document.createElement("a");a.download="Resonancia_"+m.route+"_cap"+(m.chapter+1)+"_"+memoryCategory(MOMENTS[m.id])+".png";a.href=url;document.body.append(a);a.click();a.remove()}catch{notify("No se pudo generar el recuerdo. Probá nuevamente.")}}

const CHAPTER_MEMORY_KINDS={friend:"chapter_friend",romance:"chapter_romance"};
function chapterMemoryId(ch,kind,route){return "chapter_"+kind+"_"+ch+"_"+route}
function chapterFriendEligible(route){return !!route&&Object.hasOwn(PERSON,route)&&Object.hasOwn(CG_ROUTES,route)}
function registerChapterMemories(){
 const romanceIds=Object.keys(ROUTES),friendIds=Object.keys(CG_ROUTES).filter(chapterFriendEligible);
 for(let ch=0;ch<TOTAL_CHAPTERS;ch++){
  // Keep the original keys valid for existing albums and imported save files.
  for(const route of (ch===0?["seraphine",...romanceIds]:romanceIds)){const id="chapter_"+ch+"_"+route;MOMENTS[id]={route,chapter:ch,title:"Capítulo "+(ch+1)+" · "+CHAPTER_NAMES[ch],kind:"chapter"};}
  for(const route of friendIds)MOMENTS[chapterMemoryId(ch,"friend",route)]={route,chapter:ch,title:"Amistad · Capítulo "+(ch+1)+" · "+CHAPTER_NAMES[ch],kind:CHAPTER_MEMORY_KINDS.friend};
  for(const route of romanceIds)MOMENTS[chapterMemoryId(ch,"romance",route)]={route,chapter:ch,title:"Romance · Capítulo "+(ch+1)+" · "+CHAPTER_NAMES[ch],kind:CHAPTER_MEMORY_KINDS.romance};
 }
}
function chapterMemoryProgress(ch){
 if(state.chapterMemoryProgress?.chapter!==ch)state.chapterMemoryProgress={chapter:ch,friend:0,romance:0,friendRoute:null,romanceRoute:null};
 return state.chapterMemoryProgress;
}
function recordChapterMemoryChoice(sc,choice){
 if(!state||!sc||!choice)return;
 const p=chapterMemoryProgress(sc.chapter),d=choice.delta||{},route=ROUTES[choice.flag]?choice.flag:ROUTES[state.route]?state.route:null;
 const trust=Number(d.trust)||0;
 p.friend=Math.max(0,Math.min(100000,p.friend+trust));
 if(trust>0){
  const companion=[sc.speaker,sc.portrait,route].find(chapterFriendEligible);
  if(companion)p.friendRoute=companion;
 }
 if(route){
  if(p.romanceRoute!==route){p.romance=0;p.romanceRoute=route}
  // In the first night, actively choosing to meet the selected character counts as a route decision.
  const bonus=sc.chapter===1&&choice.flag===route?1:0;
  p.romance=Math.max(0,Math.min(100000,p.romance+(Number(d[route])||0)+bonus));
 }
}
function awardChapterMemory(sc,destination){
 const ch=sc.chapter,p=state.chapterMemoryProgress;
 if(p?.chapter!==ch)return;
 const route=ROUTES[state.route]?state.route:null,friend=[p.friendRoute,route,sc.speaker,sc.portrait,"kael"].find(chapterFriendEligible);
 const list=getMemoryList();
 const award=(kind,who)=>{if(!who)return;const id=chapterMemoryId(ch,kind,who);if(MOMENTS[id]&&!list.some(m=>m.id===id&&m.name===state.name))unlockMemory(id,sc.place)};
 if(p.friend>=1)award("friend",friend);
 if(route&&p.romanceRoute===route&&p.romance>=2)award("romance",route);
}
function memoryCategory(meta){
 if(meta?.kind===CHAPTER_MEMORY_KINDS.friend||meta?.kind==="friendship")return "friend";
 if(meta?.kind===CHAPTER_MEMORY_KINDS.romance)return "romance";
 return "other";
}
function memoryCategoryLabel(meta){return {friend:"Amistad",romance:"Romance",other:"Especial"}[memoryCategory(meta)]}
