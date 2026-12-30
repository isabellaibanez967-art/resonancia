/* Full-length artwork and persistent color customization. All processing is local. */
const SKIN_PALETTE=Object.freeze([["natural","Original","#e9b69a"],["#ffe2cf","Porcelana","#ffe2cf"],["#f3c7ae","Claro","#f3c7ae"],["#e3ab8b","Durazno","#e3ab8b"],["#c88c64","Dorado","#c88c64"],["#ae765a","Canela","#ae765a"],["#975b43","Cobre","#975b43"],["#794a3b","Castaño","#794a3b"],["#58382e","Ébano","#58382e"],["#382421","Profundo","#382421"]]);
const SHOE_OPTIONS=Object.freeze([["original","Original"],["loafers","Mocasines"],["sneakers","Zapatillas"],["boots","Botines"],["formal","Zapatos de gala"]]);
function validSkin(v){return v==="natural"||typeof v==="string"&&/^#[a-f0-9]{6}$/i.test(v)}
function skinOf(v){return validSkin(v)?v.toLowerCase():"natural"}
function shoeOf(v){return SHOE_OPTIONS.some(([id])=>id===v)?v:"original"}
function skinInfo(v){return SKIN_PALETTE.find(([id])=>id===skinOf(v))?.[1]||"Personalizado"}
function skinRGB(v){return skinOf(v)==="natural"?null:[1,3,5].map(i=>parseInt(v.slice(i,i+2),16))}
function skinShade(r,g,b,skin){
 const t=skinRGB(skin);if(!t)return [r,g,b];
 const lum=.213*r+.715*g+.072*b,base=.213*234+.715*177+.072*151;
 const scale=Math.pow(Math.max(.08,lum/base),1.16);
 return t.map((v,k)=>clamp(v*scale+([r,g,b][k]-[234,177,151][k]*lum/base)*.28,0,255))
}
function appearanceTarget(){return typeof screen!=="undefined"&&screen==="setup"?draft:typeof state!=="undefined"?state:null}
function activeSkin(){return skinOf(appearanceTarget()?.skin)}
function activeShoes(){return shoeOf(appearanceTarget()?.shoes)}
/* The existing bust art remains available for outfits not yet redrawn. */
function bodyCell(look,outfit){
 if(!isModularLook(look))return -1;
 const male=modularParts(look).face%2===1;
 if(outfit===0)return male?1:0;
 if(!male&&outfit===11)return 2;
 if(male&&outfit===17)return 3;
 return -1;
}
function bodyCompatible(look,outfit){return bodyCell(look,outfit)>=0}
function studioBodyPanel(look,outfit){
 const skin=activeSkin(),shoe=activeShoes();
 return '<section class="studio-panel body-panel"><h3>Tono de piel</h3><p class="muted">Elegí el que más te guste. También podés crear un tono propio. Los tonos se aplican a los avatares ilustrados.</p><div class="skin-palette">'+SKIN_PALETTE.map(([id,label,hex])=>'<button type="button" class="skin-option '+(skin===id?'selected':'')+'" data-skin="'+id+'" aria-pressed="'+(skin===id)+'"><i style="background:'+hex+'"></i><span>'+label+'</span></button>').join("")+'</div><div class="skin-custom"><label for="skin-custom">Color libre</label><input id="skin-custom" type="color" value="'+(skin==="natural"?"#e9b69a":skin)+'"><button class="btn primary small" data-skin-apply="1">Aplicar</button></div><h3>Calzado</h3><p class="muted">Tu elección se guarda con el personaje. El calzado intercambiable se muestra con el uniforme.</p><div class="shoe-grid">'+SHOE_OPTIONS.map(([id,label],i)=>'<button type="button" data-shoe="'+id+'" class="shoe-option '+(shoe===id?'selected':'')+'" aria-pressed="'+(shoe===id)+'">'+(i?'<span class="shoe-art" style="background-position:'+((i-1)%2*100)+'% '+(Math.floor((i-1)/2)*100)+'%"></span>':'<span class="shoe-default">Del conjunto</span>')+'<span>'+label+'</span></button>').join("")+'</div><h3>Vista completa</h3><p class="muted">'+(bodyCompatible(look,outfit)?"Tu conjunto tiene ilustración de pies a cabeza.":"El uniforme y algunos abrigos cuentan con arte completo. Los demás conjuntos conservan su retrato original.")+'</p>'+(bodyCompatible(look,outfit)?'<span class="muted">Vista completa activa</span>':'<button class="btn ghost small" data-body-preview="1">Usar uniforme de cuerpo entero</button>')+'</section>';
}
function bodyView(look,outfit,hair,extra=""){
 const cell=bodyCell(look,outfit);if(cell<0)return avatarView(look,outfit,extra,hair);
 return '<div class="full-avatar '+extra+'" role="img" aria-label="Tu avatar de cuerpo entero" data-body-look="'+look+'" data-body-outfit="'+outfit+'" data-body-hair="'+hairOf(hair)+'" data-body-skin="'+activeSkin()+'" data-body-shoe="'+activeShoes()+'" aria-busy="true"></div>';
}
const bodyCache=new Map(),bodySources=new Map();
function bodySource(cell){
 if(!bodySources.has(cell)){const p=loadPhoto("assets/real/avatar-fullbody-headless.webp").then(im=>cropPhoto(im,cell,4,1));bodySources.set(cell,p);p.catch(()=>bodySources.delete(cell))}
 return bodySources.get(cell)
}
const BODY_HANDS=[
[[164,429,191,429,193,458,188,481,184,498,170,489,162,464],[347,430,375,430,377,457,371,481,359,497,347,475]],
[[114,427,148,427,149,459,147,495,132,501,117,481,113,458],[295,428,329,428,328,461,321,483,306,501,295,496,293,463]],
[[111,433,139,433,140,455,136,480,129,497,116,490,111,470],[299,433,328,434,331,457,324,483,311,497,301,482,299,460]],
[[88,435,121,435,121,461,117,487,108,501,91,481,87,458],[290,435,321,435,322,460,316,483,304,503,292,490,289,463]]];
function inBodyPoly(x,y,p){let inside=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){const xi=p[i],yi=p[i+1],xj=p[j],yj=p[j+1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside}return inside}
function tintBody(c,skin,cell){
 if(skinOf(skin)==="natural")return;
 const g=c.getContext("2d"),im=g.getImageData(0,0,c.width,c.height),p=im.data,w=c.width,h=c.height;
 // Restrict recoloring to the painted neck, hands, and the exposed calves.
 for(let i=0;i<p.length;i+=4){if(p[i+3]<16)continue;const x=(i/4%w)/w,y=Math.floor(i/4/w)/h,r=p[i],v=p[i+1],b=p[i+2];
  const hand=y>.47&&y<.57&&BODY_HANDS[cell].some(poly=>inBodyPoly(x*443,y*887,poly));
  const region=y<.155&&Math.abs(x-[.60,.50,.50,.48][cell])<.067||hand||cell===0&&y>.768&&y<.94||cell===2&&y>.759&&y<.787;
  if(!region)continue;
  const mask=clamp((r-v-13)/15,0,1)*clamp((r-b-21)/15,0,1)*clamp((r-65)/50,0,1);
  if(mask<=0)continue;const rgb=skinShade(r,v,b,skin);for(let k=0;k<3;k++)p[i+k]=Math.round(p[i+k]*(1-mask)+rgb[k]*mask)
 }g.putImageData(im,0,0)
}
const bodyHeadPlacement=[{cx:.60,y:.026,size:.216},{cx:.50,y:.006,size:.218},{cx:.50,y:.025,size:.216},{cx:.48,y:.002,size:.22}];
/* The head and hairstyle are the same painted assets as the close-up. The
   headless outfit is a separate full-body illustration, not a stretched bust. */
async function fullBodyCanvas(look,outfit,hair,skin,shoe){
 const cell=bodyCell(look,outfit);if(cell<0)throw Error("No full-body outfit");
 const {face,style}=modularParts(look),[body,p]=await Promise.all([bodySource(cell),portraitTone(face,style,hair,skin)]);
 const c=makeCanvas(body.width,body.height),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(body,0,0);const bodySkin=skinOf(skin)==="natural"?(face===2?"#ae765a":face===1?"#d5a58b":"natural"):skin;tintBody(c,bodySkin,cell);
 const pos=bodyHeadPlacement[cell],n=c.height*pos.size,cx=c.width*pos.cx;
 const headY=c.height*pos.y-n*clamp((p.neckOffset||0)*.65,-.012,.012);
 const head=makeCanvas(p.head.width,p.head.height),hg=head.getContext("2d");hg.drawImage(p.head,0,0);hg.globalCompositeOperation="destination-in";const taper=hg.createLinearGradient(0,0,0,head.height);taper.addColorStop(0,"#000");taper.addColorStop(.84,"#000");taper.addColorStop(1,"#0000");hg.fillStyle=taper;hg.fillRect(0,0,head.width,head.height);// A subtle, fabric-clipped shadow makes the hair sit against the shoulders.
 const hairShadow=makeCanvas(c.width,c.height),sg=hairShadow.getContext("2d");sg.filter="blur("+Math.max(1,n*.012)+"px)";sg.drawImage(p.locks,cx-n/2+n*.012,headY+n*.018,n,n);sg.filter="none";sg.globalCompositeOperation="source-in";sg.fillStyle="rgba(42,26,34,.20)";sg.fillRect(0,0,c.width,c.height);sg.globalCompositeOperation="destination-in";sg.drawImage(c,0,0);g.drawImage(hairShadow,0,0);
 g.drawImage(head,cx-n/2,headY,n,n);
 // Footwear art is fitted to the two feet of the academic uniform.
 if(cell<2&&shoeOf(shoe)!=="original"){
  const id=SHOE_OPTIONS.findIndex(([key])=>key===shoe)-1;
  if(id>=0){const sheet=await loadPhoto("assets/real/avatar-shoes.webp"),shoes=cropPhoto(sheet,id,2,2),bb=layerBounds(shoes),h=c.height,w=c.width;
   const W=h*(cell===0?.104:.145),H=h*(shoe==="boots"?.089:.065),x=cx-W/2,y=h*.986-H;
   g.clearRect(x-5,y+H*.32,W+10,h-y-H*.32);
   g.drawImage(shoes,bb[0],bb[1],bb[2],bb[3],x,y,W,H)
  }
 }
 return c
}
function bodyURL(look,outfit,hair,skin,shoe){
 const key=[look,outfit,hairOf(hair),skinOf(skin),shoeOf(shoe)].join(":");
 if(!bodyCache.has(key)){const p=fullBodyCanvas(look,outfit,hair,skin,shoe).then(c=>c.toDataURL("image/png"));if(bodyCache.size>=20)bodyCache.delete(bodyCache.keys().next().value);bodyCache.set(key,p);p.catch(()=>bodyCache.delete(key));}return bodyCache.get(key)
}
function hydrateFullBodies(root){
 for(const node of root.querySelectorAll("[data-body-look]:not([data-body-loading])")){
  node.dataset.bodyLoading="1";const d=node.dataset;
  bodyURL(+d.bodyLook,+d.bodyOutfit,d.bodyHair,d.bodySkin,d.bodyShoe).then(src=>{if(node.isConnected){node.style.backgroundImage="url('"+src+"')";node.removeAttribute("aria-busy");node.dataset.bodyReady="true"}}).catch(()=>{if(node.isConnected){node.innerHTML=avatarView(+d.bodyLook,+d.bodyOutfit,"",d.bodyHair);node.removeAttribute("aria-busy");hydrateAvatarColors(node)}})
 }
}
const previousBodyHydrate=hydrateAvatarColors;
hydrateAvatarColors=function(root){previousBodyHydrate(root);hydrateFullBodies(root)};
function fullNpcStyle(id){
 const a=NEW_ART[id];if(!a?.illustrated||!["men","women","campus"].includes(a.group))return null;
 return {src:"assets/real/npc-full-"+a.group+".webp",cell:a.cell}
}
const fullNpcCache=new Map();
function fullNpcURL(a){const key=a.src+":"+a.cell;if(!fullNpcCache.has(key)){const p=loadPhoto(a.src).then(im=>cropPhoto(im,a.cell,4,4).toDataURL("image/png"));fullNpcCache.set(key,p);p.catch(()=>fullNpcCache.delete(key))}return fullNpcCache.get(key)}
function hydrateNpcBodies(root){
 const socialStage=root.querySelector(".social-scene");if(socialStage&&!socialStage.querySelector(".npc-fullbody")){const npc=typeof socialResponse!=="undefined"&&socialResponse?.npc?socialResponse.npc:typeof socialActive!=="undefined"?SOCIAL_NPCS.find(n=>n.id===socialActive):null;if(npc){const el=document.createElement("div");el.className="portrait friend_"+npc.id;el.setAttribute("role","img");el.setAttribute("aria-label",npc.name);socialStage.append(el);}}
 for(const el of root.querySelectorAll(".game .scenechar .portrait,.social-scene .portrait,.date-scene .portrait")){
  const id=Object.keys(NEW_ART).find(k=>el.classList.contains(k)),a=fullNpcStyle(id);if(!a)continue;
  if(el.dataset.fullNpcPending)return;el.dataset.fullNpcPending="true";
  fullNpcURL(a).then(url=>{if(!el.isConnected)return;el.classList.add("npc-fullbody");el.style.setProperty("background-image","url('"+url+"')","important");el.style.setProperty("background-size","contain","important");el.style.setProperty("background-position","center bottom","important");el.style.setProperty("background-repeat","no-repeat","important");el.closest(".scenechar")?.classList.add("full-cast-member")}).catch(()=>{delete el.dataset.fullNpcPending});
 }
}
const previousFullNpcHydrate=hydrateNewArt;
hydrateNewArt=function(root){previousFullNpcHydrate(root);hydrateNpcBodies(root)};
function handleBodyStudio(data){
 if(data.skin===undefined&&data.skinApply===undefined&&data.shoe===undefined&&data.bodyPreview===undefined)return false;
 if(!["setup","wardrobe"].includes(screen))return true;const target=appearanceTarget();if(!target)return true;
 if(screen==="setup"){draft.name=document.querySelector("#customname")?.value??draft.name;draft.pronouns=document.querySelector("#pronouns")?.value??draft.pronouns}
 if((data.skin!==undefined||data.skinApply!==undefined)&&!isModularLook(target.look)){target.look=modularLook(target.pronouns==="Él"?1:0,0);if(!outfitForLook(target.outfit,target.look))target.outfit=0;}
 if(data.skin!==undefined&&validSkin(data.skin))target.skin=skinOf(data.skin);
 if(data.skinApply!==undefined){const value=document.querySelector("#skin-custom")?.value;if(validSkin(value))target.skin=skinOf(value)}
 if(data.shoe!==undefined)target.shoes=shoeOf(data.shoe);
 if(data.bodyPreview!==undefined&&!bodyCompatible(target.look,target.outfit)){if(screen==="wardrobe"&&!wallet().owned.includes(0)){notify("El uniforme completo debe estar en tu vestidor.");return true}target.look=isModularLook(target.look)?target.look:modularLook(target.pronouns==="Él"?1:0,0);target.outfit=0;}
 if(screen==="wardrobe")persist();render();return true
}
