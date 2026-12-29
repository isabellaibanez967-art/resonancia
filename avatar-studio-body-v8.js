/* Personalización del protagonista. Las elecciones conservan el formato local de partida. */
let avatarStudioTab="appearance",avatarStudioClothes="all";
const STUDIO_UNIFORM=[0,6,7,12,15,16,20,21,39,40,45,53,57],STUDIO_GALA=[3,13,14,19,23,24,25,29,33,36,37,41,43,44,46,48,49,52,55,58,59];
const STUDIO_GROUPS={all:WARDROBE.map((_,i)=>i),uniform:STUDIO_UNIFORM,casual:WARDROBE.map((_,i)=>i).filter(i=>!STUDIO_UNIFORM.includes(i)&&!STUDIO_GALA.includes(i)),gala:STUDIO_GALA};
function studioPronouns(){return (screen==="setup"?draft.pronouns:state?.pronouns)||"Otro"}
function studioCurrentName(){return (screen==="setup"?draft.name:state?.name)?.trim()||"Tu protagonista"}
function studioButtonGroup(items,active,attr){return '<div class="studio-tabs" role="group" aria-label="Opciones">'+items.map(([id,label])=>'<button type="button" data-'+attr+'="'+id+'" aria-pressed="'+(active===id)+'" class="'+(active===id?'active':'')+'">'+label+'</button>').join("")+'</div>'}
function studioCatalog(look,outfit,hair){
 const looks=LOOKS.slice(0,MODULAR_START).map((x,i)=>'<button class="catalog-button studio-look '+(look===i?"selected":"")+'" data-look="'+i+'" aria-pressed="'+(look===i)+'">'+avatarView(i,0,"",hair)+'<span>'+x+'</span>'+(look===i?'<i aria-hidden="true">✓</i>':'')+'</button>').join("");
 const items=groupedWardrobeMarkup((STUDIO_GROUPS[avatarStudioClothes]||STUDIO_GROUPS.all).filter(i=>outfitForLook(i,look)&&outfitForPronouns(i,studioPronouns())&&(screen!=="setup"||!COOP_OUTFITS.has(i))),studioPronouns(),i=>{const locked=screen==="wardrobe"&&!wallet().owned.includes(i);return '<button class="catalog-button studio-look '+(outfit===i?"selected":"")+'" '+(locked?'data-studio-action="try" data-try-outfit="'+i+'"':'data-outfit="'+i+'"')+' aria-pressed="'+(outfit===i)+'" aria-label="'+WARDROBE[i]+(locked?" · bloqueado · probar":"")+'">'+avatarView(look,i,"",hair)+'<span>'+WARDROBE[i]+'</span>'+(locked?'<i class="studio-lock" title="Probar sin comprar">🔒</i><small class="studio-hd-label">Probar</small>':outfit===i?'<i aria-hidden="true">✓</i>':'')+'</button>'});
 return {looks,items};
}
function studioModularFaces(look,outfit,hair){
 const parts=isModularLook(look)?modularParts(look):{face:-1,style:0};
 return '<h3>Avatares ilustrados</h3><p class="muted">Elegí un rostro ilustrado y personalizá el cabello y el conjunto.</p><div class="wardrobe-grid studio-catalog modular-faces">'+MODULAR_FACES.map((face,i)=>{
  const k=modularLook(i,parts.style);return '<button class="catalog-button studio-look '+(parts.face===i?'selected':'')+'" data-mod-base="'+i+'" aria-pressed="'+(parts.face===i)+'">'+avatarView(k,outfit,"",hair)+'<span>'+face+'</span>'+(parts.face===i?'<i aria-hidden="true">✓</i>':'')+'</button>'
 }).join("")+'</div>';
}
function studioModularHair(look,outfit,hair){
 if(!isModularLook(look))return '<section class="studio-panel modular-hair"><h3>Peinados intercambiables</h3><p class="muted">Disponible con el nuevo avatar ilustrado. Los avatares fotográficos anteriores siguen disponibles.</p><button class="btn primary small" data-mod-base="0">Activar avatar ilustrado</button></section>';
 const {face,style}=modularParts(look);
 return '<section class="studio-panel modular-hair"><h3>Elegí tu peinado</h3><p class="muted">Cambiá el estilo sin cambiar de rostro, color o vestuario.</p><div class="wardrobe-grid studio-catalog modular-hairs">'+MODULAR_HAIRS.map((label,i)=>!hairStyleForPronouns(i,studioPronouns())?"":'<button class="catalog-button studio-look '+(style===i?'selected':'')+'" data-mod-hair="'+i+'" aria-pressed="'+(style===i)+'">'+avatarView(modularLook(face,i),outfit,"",hair)+'<span>'+label+'</span>'+('<small class="studio-hd-label" title="Vista ampliada de 1080 px; ilustración de alta resolución">HD</small>')+(style===i?'<i aria-hidden="true">✓</i>':'')+'</button>').join("")+'</div></section>';
}
function studioPalette(hair){
 const info=hairInfo(hair);
 return '<section class="hair-studio studio-panel"><div class="hair-heading"><div><h3>Color de cabello</h3><span class="muted">Elegí un tono o creá el tuyo.</span></div><button class="btn ghost small" data-hair="natural">Natural</button></div>'+HAIR_GROUPS.map(([label,ids])=>'<h4>'+label+'</h4><div class="hair-palette">'+ids.map(id=>{const c=HAIR_COLORS[id];return '<button class="hair-choice '+(hair===id?'selected':'')+'" data-hair="'+id+'" aria-pressed="'+(hair===id)+'" title="'+c.label+'"><span class="hair-swatch" style="background:'+c.hex+'"></span><span>'+c.label+'</span></button>'}).join('')+'</div>').join('')+'<div class="hair-custom"><label for="hair-custom-color">Color libre</label><input type="color" id="hair-custom-color" aria-label="Elegir color personalizado" value="'+info.hex+'"><label class="hair-hex"><span>HEX</span><input id="hair-custom-hex" maxlength="7" value="'+info.hex+'" aria-label="Código hexadecimal del color"></label><button class="btn primary small" data-hair-apply="true">Aplicar</button></div><p id="hair-status" class="muted" aria-live="polite"></p></section>';
}
function studioControls(look,outfit,hair="natural"){
 hair=hairOf(hair);const info=hairInfo(hair),{looks,items}=studioCatalog(look,outfit,hair);
 const tabs=studioButtonGroup([["appearance","Apariencia"],["hair","Cabello"],["clothes","Vestuario"],["body","Piel y calzado"]],avatarStudioTab,"studio-tab");
 return '<div class="avatar-builder studio-builder"><aside class="avatar-preview studio-preview"><div class="studio-previewart">'+bodyView(look,outfit,hair)+'<button class="studio-enlarge" data-studio-action="preview" aria-label="Ampliar vista del avatar">⤢</button></div><div class="studio-profile"><span class="studio-kicker">TU PERSONAJE</span><h3 data-studio-name>'+safe(studioCurrentName())+'</h3><div class="studio-summary"><span>'+LOOKS[look]+'</span><span><i style="background:'+info.hex+'"></i><span data-hair-current>'+info.label+'</span></span><span>'+WARDROBE[outfit]+'</span></div><div class="studio-quick"><button class="btn ghost small" data-studio-action="portrait">Ver rostro</button><button class="btn ghost small" data-studio-action="random">Sorprenderme</button><button class="btn ghost small" data-studio-action="reset">Restablecer</button></div></div></aside><div class="studio-editor">'+tabs+
 (avatarStudioTab==="appearance"?'<section class="studio-panel">'+studioModularFaces(look,outfit,hair)+'<details class="studio-legacy" '+(!isModularLook(look)?'open':'')+'"><summary>Avatares fotográficos anteriores</summary><div class="wardrobe-grid studio-catalog">'+looks+'</div></details></section>':avatarStudioTab==="hair"?studioModularHair(look,outfit,hair)+studioPalette(hair):avatarStudioTab==="body"?studioBodyPanel(look,outfit):'<section class="studio-panel"><h3>Elegí tu conjunto</h3><p class="muted">'+(screen==="wardrobe"?"Tus conjuntos desbloqueados se pueden usar durante toda la historia. Probá los bloqueados antes de comprarlos.":"Tu primer conjunto es gratis.")+' '+(studioPronouns()==="Ella"?"Selección femenina y compartida.":studioPronouns()==="Él"?"Selección masculina y compartida.":"Todos los estilos.")+(!isModularLook(look)?" Los nuevos conjuntos están disponibles con los avatares ilustrados.":"")+'</p>'+studioButtonGroup([["all","Todos"],["uniform","Académico"],["casual","Casual"],["gala","Gala"]],avatarStudioClothes,"studio-clothes")+(!outfitForPronouns(outfit,studioPronouns())?'<p class="muted" role="status">Conservás el conjunto de una partida anterior. Elegí uno de tu catálogo para actualizarlo.</p>':'')+items+'</section>')+
 '<div class="studio-bottom"><span>'+({appearance:"Elegí tu estilo y seguí con el cabello.",hair:"Tu color se guarda también en tus recuerdos.",clothes:"Tu personaje usará este conjunto en la historia.",body:"Tu piel y calzado se guardan con tu avatar."}[avatarStudioTab])+'</span><button class="btn primary small" data-studio-tab="'+({appearance:"hair",hair:"clothes",clothes:"body",body:"appearance"}[avatarStudioTab])+'">'+({appearance:"Elegir cabello →",hair:"Elegir ropa →",clothes:"Elegir piel y calzado →",body:"Volver a apariencia"}[avatarStudioTab])+'</button></div></div></div>';
}
function studioHandle(data){
 if(handleBodyStudio(data))return true;
 if(!data.studioTab&&!data.studioClothes&&!data.studioAction&&data.modBase===undefined&&data.modHair===undefined)return false;
 if(!["setup","wardrobe"].includes(screen))return true;
 const target=screen==="setup"?draft:state;if(!target)return true;
 if(screen==="setup"){draft.name=document.querySelector("#customname")?.value??draft.name;draft.pronouns=document.querySelector("#pronouns")?.value??draft.pronouns}
 if(["appearance","hair","clothes","body"].includes(data.studioTab))avatarStudioTab=data.studioTab;
 if(Object.hasOwn(STUDIO_GROUPS,data.studioClothes))avatarStudioClothes=data.studioClothes;
 if(data.modBase!==undefined&&Number.isInteger(+data.modBase)&&+data.modBase>=0&&+data.modBase<MODULAR_FACES.length){
  const style=isModularLook(target.look)?modularParts(target.look).style:0;target.look=modularLook(+data.modBase,style);
 }
 if(data.modHair!==undefined&&isModularLook(target.look)&&Number.isInteger(+data.modHair)&&+data.modHair>=0&&+data.modHair<MODULAR_HAIRS.length&&hairStyleForPronouns(+data.modHair,target.pronouns)){target.look=modularLook(modularParts(target.look).face,+data.modHair);}

 if(data.studioAction==="random"){
  const pool=(screen==="wardrobe"?wallet().owned:WARDROBE.map((_,i)=>i).filter(i=>!COOP_OUTFITS.has(i))).filter(i=>outfitForLook(i,target.look)&&outfitForPronouns(i,target.pronouns));
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  target.look=pick(LOOKS.map((_,i)=>i).filter(i=>i!==target.look&&(isModularLook(target.look)?isModularLook(i)&&hairStyleForPronouns(modularParts(i).style,target.pronouns):i<MODULAR_START)));
  target.hair=pick(Object.keys(HAIR_COLORS));
  target.outfit=pick(pool.length?pool:[0]);
 }
 if(data.studioAction==="reset"){target.look=isModularLook(target.look)?modularLook(modularParts(target.look).face,target.pronouns==='Él'?4:0):0;target.outfit=0;target.hair="natural";target.skin="natural";target.shoes="original"}
 if(data.studioAction==="preview"||data.studioAction==="portrait"||data.studioAction==="try"){
  const trial=data.studioAction==="try",outfit=trial?Number(data.tryOutfit):(target.outfit??0);
  if(trial&&(screen!=="wardrobe"||!Number.isInteger(outfit)||outfit<0||outfit>=WARDROBE.length||!outfitForLook(outfit,target.look)||!outfitForPronouns(outfit,target.pronouns)))return true;
  const dialog=document.createElement("dialog");dialog.className="studio-modal";
  dialog.innerHTML='<div class="studio-modal-body"><div class="studio-modal-head"><h2>'+safe(trial?"Probar conjunto":studioCurrentName())+'</h2><button class="btn ghost small" data-studio-close>✕ Cerrar</button></div>'+(data.studioAction==="portrait"?avatarView(target.look??0,outfit,"",target.hair):bodyView(target.look??0,outfit,target.hair))+'<p>'+safe(LOOKS[target.look??0])+' · '+safe(WARDROBE[outfit])+'</p>'+(trial?'<p class="muted">Vista de prueba. No se gastan Lúmenes ni se cambia tu conjunto.</p>'+(COOP_OUTFITS.has(outfit)?'<p>Recompensa exclusiva de cooperación.</p>':'<button class="btn primary small" data-studio-shop>Ir a la boutique</button>'):'')+'</div>';
  document.body.append(dialog);dialog.querySelector("[data-studio-close]").addEventListener("click",()=>dialog.close());dialog.querySelector("[data-studio-shop]")?.addEventListener("click",()=>{dialog.close();sub("shop")});dialog.addEventListener("close",()=>dialog.remove(),{once:true});dialog.showModal();hydrateAvatarColors(dialog);return true;
 }
 if(screen==="wardrobe"&&(data.studioAction||data.modBase!==undefined||data.modHair!==undefined))persist();
 render();return true;
}
