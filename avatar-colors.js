/* Recolour photographic hair locally. No image upload, remote API or player data transfer. */
const HAIR_COLORS=Object.freeze({
 natural:{label:"Natural",hex:"#614838",rgb:null},
 black:{label:"Negro azabache",hex:"#191820",rgb:[30,28,39]},
 brown:{label:"Chocolate",hex:"#805133",rgb:[112,66,37]},
 blonde:{label:"Rubio dorado",hex:"#e8c27b",rgb:[224,180,99]},
 silver:{label:"Plata",hex:"#ccd2e1",rgb:[191,202,219]},
 red:{label:"Rojo cobrizo",hex:"#c04d38",rgb:[187,67,37]},
 burgundy:{label:"Borgoña",hex:"#9d3558",rgb:[144,36,69]},
 pink:{label:"Rosa",hex:"#ea83b1",rgb:[225,111,158]},
 purple:{label:"Violeta",hex:"#9867d8",rgb:[139,86,204]},
 blue:{label:"Azul",hex:"#4d87dd",rgb:[48,105,201]},
 teal:{label:"Turquesa",hex:"#4ec4bf",rgb:[37,170,165]},
 green:{label:"Verde esmeralda",hex:"#4b9d72",rgb:[49,144,83]},
 espresso:{label:"Espresso",hex:"#34252a",rgb:[52,37,42]},
 caramel:{label:"Caramelo",hex:"#b97b50",rgb:[185,123,80]},
 platinum:{label:"Platino",hex:"#e9e3d2",rgb:[233,227,210]},
 ash:{label:"Rubio ceniza",hex:"#a89b88",rgb:[168,155,136]},
 copper:{label:"Cobre",hex:"#dc793d",rgb:[220,121,61]},
 white:{label:"Blanco lunar",hex:"#f1f3f9",rgb:[241,243,249]},
 coral:{label:"Coral",hex:"#fb927f",rgb:[251,146,127]},
 rose:{label:"Rosa apagado",hex:"#b56584",rgb:[181,101,132]},
 lilac:{label:"Lavanda",hex:"#c4a5eb",rgb:[196,165,235]},
 midnight:{label:"Azul noche",hex:"#283b73",rgb:[40,59,115]},
 ice:{label:"Azul hielo",hex:"#a0d7f4",rgb:[160,215,244]},
 mint:{label:"Menta",hex:"#a0e4c5",rgb:[160,228,197]}
});
const HAIR_GROUPS=[["Tonos naturales",["natural","black","espresso","brown","caramel","blonde","ash","platinum","silver","white","red","copper"]],["Tonos fantasía",["burgundy","pink","coral","rose","purple","lilac","blue","midnight","ice","teal","green","mint"]]];
const validHair=v=>typeof v==="string"&&(Object.hasOwn(HAIR_COLORS,v)||/^#[0-9a-f]{6}$/i.test(v));
const hairOf=v=>validHair(v)?v.toLowerCase():"natural";
function hairInfo(v){const h=hairOf(v);return HAIR_COLORS[h]??{label:"Personalizado",hex:h,rgb:[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}}
// Coordinates are fractions of each photograph, restricted to the hair silhouette.
// Separate masks for portrait and full-body catalogue photography.
const HAIR_MASKS=[
 [
  [[.40,.018,.47,.005,.54,.01,.59,.032,.63,.09,.64,.17,.60,.25,.58,.30,.55,.27,.56,.16,.55,.085,.51,.055,.47,.07,.46,.13,.44,.19,.44,.25,.43,.33,.42,.40,.39,.47,.34,.47,.31,.43,.31,.36,.33,.28,.35,.20,.36,.12,.38,.06]],
  [[.445,.015,.49,.007,.535,.012,.56,.035,.58,.085,.58,.15,.56,.19,.54,.17,.55,.07,.51,.045,.48,.055,.47,.10,.46,.16,.45,.22,.43,.30,.41,.34,.38,.33,.38,.27,.40,.19,.41,.10,.43,.045]]
 ],
 [
  [[.42,.04,.46,.015,.51,.008,.56,.016,.60,.055,.62,.12,.62,.19,.59,.23,.55,.235,.55,.18,.57,.13,.56,.07,.52,.045,.48,.055,.45,.085,.45,.145,.47,.195,.46,.23,.42,.22,.40,.18,.39,.13,.40,.08]],
  [[.46,.035,.49,.02,.52,.02,.545,.038,.56,.09,.56,.145,.54,.16,.526,.153,.535,.10,.53,.06,.50,.043,.48,.055,.47,.09,.475,.135,.46,.16,.44,.145,.44,.09]]
 ],
 [
  [[.42,.045,.45,.02,.49,.012,.54,.02,.58,.045,.59,.075,.57,.11,.55,.115,.55,.075,.52,.065,.49,.055,.46,.08,.46,.115,.43,.11,.41,.075]],
  [[.455,.035,.48,.022,.52,.024,.545,.045,.55,.072,.537,.085,.53,.058,.50,.05,.48,.06,.47,.09,.455,.075]]
 ],
 [
  [[.43,.036,.46,.017,.50,.01,.54,.02,.56,.04,.56,.086,.55,.09,.54,.065,.47,.065,.45,.09,.43,.078]],
  [[.46,.035,.48,.022,.51,.02,.54,.034,.545,.067,.535,.074,.53,.055,.48,.055,.47,.075,.455,.065]]
 ]
];
// All new styles use the original complete 20-outfit sheet. The default preserves the
// original multicolour hair, accessories and face (including glasses).
const SHORT_NEW=[.44,.033,.47,.012,.50,.007,.54,.013,.57,.035,.57,.076,.55,.098,.54,.072,.52,.05,.48,.05,.46,.076,.44,.09,.43,.062];
const LONG_NEW=[.43,.041,.46,.013,.50,.006,.54,.014,.57,.039,.60,.085,.61,.15,.60,.23,.57,.29,.54,.29,.55,.18,.55,.09,.53,.05,.50,.039,.48,.045,.47,.08,.47,.15,.46,.21,.45,.29,.41,.3,.40,.24,.41,.16,.41,.08];
for(const poly of [SHORT_NEW,LONG_NEW,SHORT_NEW,SHORT_NEW,LONG_NEW,LONG_NEW,SHORT_NEW])HAIR_MASKS.push([[poly],[poly]]);
const photoCache=new Map(), coloredCache=new Map();
function loadPhoto(path){
 if(!photoCache.has(path)){
  const p=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error("Imagen no disponible"));im.src=path});
  photoCache.set(path,p);p.catch(()=>photoCache.delete(path));
 }
 return photoCache.get(path);
}
function makeCanvas(w,h=w){const c=document.createElement("canvas");c.width=w;c.height=h;return c}
function cropPhoto(im,cell,grid,rows=grid){const w=im.width/grid,h=im.height/rows,c=makeCanvas(Math.round(w),Math.round(h));const ctx=c.getContext("2d");ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,cell%grid*w,Math.floor(cell/grid)*h,w,h,0,0,c.width,c.height);return c}
function hairTint(canvas,look,full,hair){
 const rgb=hairInfo(hair).rgb;if(!rgb)return canvas;
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext("2d"),mask=makeCanvas(w,h),mc=mask.getContext("2d");
 mc.fillStyle="#fff";mc.filter="blur("+Math.max(.7,w*.002)+"px)";
 for(const poly of HAIR_MASKS[look][full?1:0]){
  mc.beginPath();for(let i=0;i<poly.length;i+=2){const x=poly[i]*w,y=poly[i+1]*h;i?mc.lineTo(x,y):mc.moveTo(x,y)}mc.closePath();mc.fill();
 }
 const pixels=ctx.getImageData(0,0,w,h),p=pixels.data,m=mc.getImageData(0,0,w,h).data;
 for(let i=0;i<p.length;i+=4){
  if(!m[i+3])continue;
  const r=p[i],g=p[i+1],b=p[i+2],lum=.2126*r+.7152*g+.0722*b;
  // Preserve warm skin, studio background and all uncovered pixels; keep strand shading.
  const dark=look>=4?Math.max(.55,Math.min(1,(205-lum)/54)):Math.max(0,Math.min(1,(120-lum)/55));
  const skin=look===3?Math.max(0,Math.min(1,(r-g-10)/25))*Math.max(0,Math.min(1,(lum-28)/30)):Math.max(0,Math.min(1,(r-g-12)/30))*Math.max(0,Math.min(1,(lum-65)/30));
  const a=m[i+3]/255*dark*(1-skin)*.94;
  const factor=.60+Math.min(1.0,lum/110);
  for(let k=0;k<3;k++)p[i+k]=p[i+k]*(1-a)+Math.min(255,rgb[k]*factor+lum*.19)*a;
 }
 ctx.putImageData(pixels,0,0);return canvas;
}
async function avatarTile(look,outfit,hair="natural"){
 hair=hairOf(hair);if(look>=4){const im=await loadPhoto("assets/real/avatar-style-"+look+".jpg");const full=hairTint(cropPhoto(im,outfit,4,5),look,true,hair);if(outfit>=4)return full;const w=Math.round(full.width*.68),h=Math.round(full.height*.68),c=makeCanvas(w,h);const ctx=c.getContext("2d");ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(full,(full.width-w)/2,0,w,h,0,0,w,h);return c}const full=outfit>=4,im=await loadPhoto("assets/real/"+(full?"closet":"avatar")+look+".jpg");
 return hairTint(cropPhoto(im,full?outfit-4:outfit,full?4:2),look,full,hair);
}
function avatarURL(look,outfit,hair){
 const key=[look,outfit,hair].join(":");
 if(!coloredCache.has(key)){
  if(coloredCache.size>=72)coloredCache.delete(coloredCache.keys().next().value);
  const p=avatarTile(look,outfit,hair).then(c=>c.toDataURL("image/png"));
  coloredCache.set(key,p);p.catch(()=>coloredCache.delete(key));
 }
 return coloredCache.get(key);
}
function hydrateAvatarColors(root){
 for(const node of root.querySelectorAll("[data-avatar-hair]")){
  const {avatarLook,avatarOutfit,avatarHair}=node.dataset;
  if(avatarHair==="natural"&&+avatarLook<4){node.style.cssText=avatarStyle(+avatarLook,+avatarOutfit);node.dataset.recolored="true";continue;}
  avatarURL(+avatarLook,+avatarOutfit,avatarHair).then(url=>{if(node.isConnected&&node.dataset.avatarHair===avatarHair){node.style.backgroundImage="url('"+url+"')";node.style.backgroundSize="100% 100%";node.style.backgroundPosition="center";node.dataset.recolored="true"}}).catch(()=>{if(node.isConnected&&node.dataset.avatarHair===avatarHair)node.dataset.recolored="error"});
 }
}
