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
// Silhouettes traced against the original portraits and catalogue photographs.
// Coordinates are local to the reference photograph; no part of the face is painted.
const P=(left,scale,size,xy)=>xy.map((n,i)=>(n/scale+(i%2?0:left))/size);
const CURLS=[
[148,5,170,6,188,15,207,24,217,40,220,58,227,76,230,92,234,111,230,130,237,147,234,166,218,166,204,151,192,142,193,130,202,116,205,97,200,78,191,63,179,42,168,33,152,29,140,34,130,49,122,71,124,93,122,111,129,126,139,143,134,162,127,180,121,199,113,221,113,243,102,260,89,279,76,284,65,272,48,270,42,253,37,240,36,224,28,218,35,200,41,190,52,174,60,158,62,143,69,130,76,113,79,93,86,73,89,53,100,31,119,15,135,7],
[151,6,176,7,197,14,217,30,226,47,229,65,231,85,236,102,235,129,237,152,228,163,207,156,199,143,200,133,207,111,210,95,202,77,189,53,175,34,160,30,141,37,131,53,127,72,127,94,129,116,139,129,145,141,140,155,132,178,126,197,117,217,113,240,105,264,99,289,85,293,76,276,66,264,52,255,51,235,45,222,36,214,40,199,49,182,59,166,62,146,69,127,78,112,82,90,92,69,97,48,109,29,126,13],
[149,5,165,8,181,13,198,26,212,49,219,70,225,87,229,105,231,122,235,144,234,158,220,162,207,148,198,140,195,124,200,108,200,90,191,70,179,45,167,34,151,30,135,38,124,56,119,78,118,96,123,113,132,132,136,147,130,166,125,184,126,208,117,226,114,250,102,273,91,284,77,286,66,273,53,265,44,248,43,229,32,219,34,203,48,183,52,167,59,153,66,135,76,118,81,95,90,70,96,47,111,23,130,10],
[144,5,163,6,180,12,198,23,213,39,222,57,229,78,233,99,234,120,238,143,235,163,221,163,203,150,193,139,196,124,204,105,201,89,193,72,180,47,169,33,151,29,137,35,126,54,119,74,120,98,122,116,132,133,139,146,136,166,129,186,126,204,121,222,116,246,106,263,95,277,83,284,68,279,54,267,48,250,43,231,35,220,43,202,47,185,58,166,66,148,74,132,81,113,84,88,89,68,96,44,112,23,131,10]
].map(a=>P(160,1,627,a));
const PORTRAITS=[CURLS[0],
P(180,1,627,[120,10,147,8,171,20,186,40,195,68,199,97,198,123,186,138,168,147,170,126,177,109,180,84,175,59,168,43,158,32,140,36,124,48,115,67,108,91,109,112,118,133,112,147,94,148,79,140,69,124,67,106,69,89,76,67,86,45,99,26]),
P(180,1,627,[123,10,147,11,164,19,175,31,177,46,172,61,166,70,162,62,163,45,153,40,140,36,130,42,118,39,108,48,104,61,98,74,91,69,81,62,81,50,78,40,89,29,102,19]),
P(180,1,627,[107,12,126,9,143,11,158,18,166,29,170,44,170,61,165,69,162,44,154,36,141,35,129,33,116,35,104,42,100,67,94,66,92,50,93,34,99,21])];
const FULL_OLD=[
P(100,2,313,[101,11,124,12,143,26,151,42,160,62,166,82,175,104,177,121,163,123,149,113,145,94,151,76,143,52,132,35,118,32,109,42,102,62,104,83,112,96,107,115,101,135,96,157,89,181,77,198,66,196,55,185,47,173,48,151,55,134,63,118,67,99,74,78,77,59,83,38,93,20]),
P(100,2,313,[110,14,129,17,144,30,151,49,155,70,151,89,139,101,128,105,131,85,138,66,137,47,130,36,117,35,104,44,98,59,96,76,105,96,99,108,83,103,73,91,68,75,71,57,80,36,94,21]),
P(100,2,313,[101,16,119,15,137,23,145,36,146,50,140,59,134,54,134,41,125,34,116,35,106,38,100,48,100,58,93,57,88,48,87,33,94,23]),
P(100,2,313,[93,10,108,8,122,9,131,15,137,23,137,35,134,43,130,30,122,28,110,27,101,29,98,40,91,39,88,28,90,19])];
const FULL_NEW=[
P(84,2,280,[106,11,124,10,136,16,147,28,149,42,143,53,135,58,132,70,127,71,127,58,134,47,130,37,122,32,114,39,111,47,106,44,100,47,97,44,92,33,94,23,100,16]), // silver
P(84,2,280,[113,10,133,9,149,18,155,34,161,53,160,73,169,89,177,110,175,124,160,122,149,106,143,88,146,65,143,47,135,34,119,29,110,39,104,54,106,72,115,85,110,104,100,126,91,145,79,155,68,150,64,134,68,116,79,101,84,80,91,59,93,38,102,21]), // copper waves
P(84,2,280,[112,12,131,12,149,18,159,29,165,42,163,52,152,64,143,68,141,57,147,44,141,34,131,30,122,37,116,48,109,53,102,48,96,49,91,44,90,33,98,21]), // violet
P(84,2,280,[103,12,123,11,136,17,149,28,151,41,144,53,137,65,132,63,135,49,133,41,125,32,116,35,109,42,106,49,98,46,94,51,89,46,86,35,94,22]), // rose
P(84,2,280,[114,10,135,12,151,24,162,41,166,65,174,82,183,99,192,118,180,125,166,112,154,93,151,78,153,60,145,43,133,35,120,38,111,50,108,66,113,82,111,98,106,113,99,129,97,145,88,159,87,177,76,194,65,195,55,185,58,172,51,160,62,139,65,120,77,105,81,87,89,68,92,45,103,27]), // pale waves
P(84,2,280,[113,10,132,11,149,21,157,38,160,63,170,82,177,106,173,117,160,111,149,96,141,78,144,55,139,45,131,34,124,42,118,44,109,54,105,65,108,79,115,89,109,110,103,126,98,146,91,166,82,187,67,197,55,187,50,169,52,149,60,131,62,113,69,96,78,80,85,63,90,39,100,19]), // plum waves
P(84,2,280,[112,10,131,11,144,18,154,31,158,45,151,60,142,72,137,78,133,70,138,56,137,43,129,37,122,51,114,58,111,69,101,75,98,65,91,62,86,50,88,35,96,23]) // dark fringe
];
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
function hairPolygon(look,full,outfit){return look>=4?FULL_NEW[look-4]:full?FULL_OLD[look]:look===0?CURLS[outfit]:PORTRAITS[look]}
// Align the traced reference to the actual outfit, using the head only. The face
// and outfit are not tokens in the saved game, and are never changed by this step.
function alignHair(reference,canvas,poly){
 if(!reference)return [0,0,1];const w=canvas.width,h=canvas.height;
 const a=reference.getContext("2d").getImageData(0,0,w,h).data,b=canvas.getContext("2d").getImageData(0,0,w,h).data;
 const xs=poly.filter((_,i)=>i%2===0),ys=poly.filter((_,i)=>i%2),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=Math.min(...ys),headH=Math.min(.15,(Math.max(...ys)-cy)*.70);
 const samples=[];for(let y=cy+.01;y<cy+headH;y+=.009)for(let x=cx-.065;x<cx+.065;x+=.009){let i=(Math.round(y*h)*w+Math.round(x*w))*4;samples.push([x,y,a[i],a[i+1],a[i+2]])}
 let best=[0,0,1],score=Infinity;
 for(const scale of [.94,1,1.06])for(let dy=-.025;dy<=.026;dy+=.0075)for(let dx=-.04;dx<=.041;dx+=.0075){
  let loss=0;for(const [x,y,r,g,bl] of samples){const xx=Math.round((cx+(x-cx)*scale+dx)*w),yy=Math.round((cy+(y-cy)*scale+dy)*h);if(xx<0||xx>=w||yy<0||yy>=h){loss+=255;continue}const i=(yy*w+xx)*4;loss+=Math.min(110,Math.abs(r-b[i])+Math.abs(g-b[i+1])+Math.abs(bl-b[i+2]));}
  loss/=samples.length;loss+=35*(Math.abs(dx)+Math.abs(dy))+6*Math.abs(scale-1);if(loss<score){score=loss;best=[dx,dy,scale]}
 }return best;
}
function pigmentAffinity(look,r,g,b,lum){
 // Distinguish natural pigment from skin, studio wall and uniform fabric.
 if(look===4){return clamp((b-r+13)/18)*clamp((lum-45)/30)*clamp((242-lum)/18)}
 if(look===8){return clamp((lum-100)/45)*clamp((r-g+14)/26)*clamp((b-g+20)/24)}
 if(look===7){return clamp((r-g-3)/17)*clamp((b-g+19)/20)*clamp((183-lum)/48)}
 if(look===6||look===9){return clamp((b-g+8)/14)*clamp((b-r+25)/22)*clamp((115-lum)/48)}
 if(look===5){return clamp((r-b-4)/14)*clamp((g-b+1)/10)*clamp((145-lum)/55)}
 if(look===0||look===1||look===2||look===10){return clamp((r-b+1)/11)*clamp((88-lum)/40)}
 return clamp((64-lum)/32);
}
const photoCache=new Map(), coloredCache=new Map(), maskCache=new Map();
function loadPhoto(path){
 if(!photoCache.has(path)){
  const p=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error("Imagen no disponible"));im.src=path});
  photoCache.set(path,p);p.catch(()=>photoCache.delete(path));
 }
 return photoCache.get(path);
}
function makeCanvas(w,h=w){const c=document.createElement("canvas");c.width=w;c.height=h;return c}
function cropPhoto(im,cell,grid,rows=grid){const w=im.width/grid,h=im.height/rows,c=makeCanvas(Math.round(w),Math.round(h));const ctx=c.getContext("2d");ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,cell%grid*w,Math.floor(cell/grid)*h,w,h,0,0,c.width,c.height);return c}
function hairTint(canvas,look,full,hair,outfit,reference){
 const rgb=hairInfo(hair).rgb;if(!rgb)return canvas;
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext("2d"),pixels=ctx.getImageData(0,0,w,h),p=pixels.data,key=look+":"+outfit;
 let cached=maskCache.get(key);
 if(!cached){
  const poly=hairPolygon(look,full,outfit),[dx,dy,scale]=alignHair(reference,canvas,poly),xs=poly.filter((_,i)=>i%2===0),ys=poly.filter((_,i)=>i%2),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=Math.min(...ys);
  const mask=makeCanvas(w,h),mc=mask.getContext("2d");mc.fillStyle="#fff";mc.filter="blur("+Math.max(.7,w*.002)+"px)";
  mc.beginPath();for(let i=0;i<poly.length;i+=2){const x=(cx+(poly[i]-cx)*scale+dx)*w,y=(cy+(poly[i+1]-cy)*scale+dy)*h;i?mc.lineTo(x,y):mc.moveTo(x,y)}mc.closePath();mc.fill();
  const m=mc.getImageData(0,0,w,h).data,alpha=new Uint8Array(w*h),hist=new Uint32Array(256);let count=0;
  for(let i=0;i<p.length;i+=4){if(!m[i+3])continue;const r=p[i],g=p[i+1],b=p[i+2],lum=.2126*r+.7152*g+.0722*b;
   const a=m[i+3]*pigmentAffinity(look,r,g,b,lum);alpha[i/4]=Math.round(a);
   if(a>160){hist[Math.round(lum)]++;count++}
  }
  let base=0,cs=0;for(;base<255;base++){cs+=hist[base];if(cs>=count*.76)break}base=Math.max(25,base);
  // Blend neighbouring pigment values only inside the traced hair region.
  // This keeps fine strands from looking like isolated coloured speckles.
  const smooth=new Uint8Array(alpha.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=y*w+x,coverage=m[i*4+3];if(!coverage)continue;
   let sum=0,weight=0;
   for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){
    const j=yy*w+xx,k=xx===x&&yy===y?4:1;if(m[j*4+3]>30){sum+=alpha[j]*k;weight+=k;}
   }
   smooth[i]=Math.min(coverage,Math.round(alpha[i]*.55+(weight?sum/weight:alpha[i])*.45));
  }
  cached={alpha:smooth,base};if(maskCache.size>=96)maskCache.delete(maskCache.keys().next().value);maskCache.set(key,cached);
 }
 const {alpha,base}=cached;
 for(let i=0;i<p.length;i+=4){const a=alpha[i/4]/255*.87;if(a<.015)continue;const lum=.2126*p[i]+.7152*p[i+1]+.0722*p[i+2];
  // Multiply the target pigment by the original strand luminance. Deep shadows
  // stay dark and light strands retain their highlights instead of becoming flat.
  const factor=clamp(Math.pow((lum+2)/(base+2),.8),.05,1.06);
  for(let k=0;k<3;k++)p[i+k]=Math.round(p[i+k]*(1-a)+clamp(rgb[k]*factor,0,255)*a);
 }
 ctx.putImageData(pixels,0,0);return canvas;
}
const AVATAR_HD_SIZE=1080,AVATAR_THUMB_SIZE=512;
function avatarResolution(value){return value===AVATAR_THUMB_SIZE?AVATAR_THUMB_SIZE:AVATAR_HD_SIZE;}
function avatarRenderSize(source,size){
 size=avatarResolution(size);if(source.width===size&&source.height===size)return source;
 const out=makeCanvas(size,size),g=out.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 const ratio=Math.min(size/source.width,size/source.height),w=Math.round(source.width*ratio),h=Math.round(source.height*ratio);
 g.drawImage(source,Math.round((size-w)/2),Math.round((size-h)/2),w,h);return out;
}
async function avatarSourceTile(look,outfit,hair="natural",size=AVATAR_HD_SIZE,skin="natural"){
 hair=hairOf(hair);
 if(typeof isModularLook==="function"&&isModularLook(look))return modularAvatarTile(look,outfit,hair,size,skin);
 if(look>=4){const im=await loadPhoto("assets/real/avatar-style-"+look+".jpg"),canvas=cropPhoto(im,outfit,4,5);const full=hairTint(canvas,look,true,hair,outfit,outfit?cropPhoto(im,0,4,5):null);if(outfit>=4)return full;const w=Math.round(full.width*.68),h=Math.round(full.height*.68),c=makeCanvas(w,h),ctx=c.getContext("2d");ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(full,(full.width-w)/2,0,w,h,0,0,w,h);return c}
 const full=outfit>=4,im=await loadPhoto("assets/real/"+(full?"closet":"avatar")+look+".jpg"),cell=full?outfit-4:outfit,grid=full?4:2;
 return hairTint(cropPhoto(im,cell,grid),look,full,hair,outfit,cell&&(full||look!==0)?cropPhoto(im,0,grid):null);
}
async function avatarTile(look,outfit,hair="natural",size=AVATAR_HD_SIZE,skin="natural"){return avatarRenderSize(await avatarSourceTile(look,outfit,hair,size,skin),size);}
function avatarURL(look,outfit,hair,size=AVATAR_HD_SIZE,skin="natural"){
 size=avatarResolution(size);const key=[look,outfit,hairOf(hair),size,skinOf(skin)].join(":");
 if(!coloredCache.has(key)){
  if(coloredCache.size>=40)coloredCache.delete(coloredCache.keys().next().value);
  const p=avatarTile(look,outfit,hair,size,skin).then(c=>c.toDataURL("image/webp",size===AVATAR_HD_SIZE?.99:.94));
  coloredCache.set(key,p);p.catch(()=>coloredCache.delete(key));
 }
 return coloredCache.get(key);
}
/* Render the main portrait immediately and catalogue previews only near the viewport.
 * A changing selection cancels stale queued work, keeping mobile scrolling responsive. */
const avatarPending=new WeakMap(),avatarQueue=[],avatarObserved=new Set();
let avatarRunning=0,avatarObserver=null,avatarTick=false;
function avatarJobMatches(node,job){return node.isConnected&&avatarPending.get(node)===job&&node.dataset.avatarLook===job.look&&node.dataset.avatarOutfit===job.outfit&&node.dataset.avatarHair===job.hair}
function avatarSchedule(){
 if(avatarTick)return;avatarTick=true;
 requestAnimationFrame(()=>{avatarTick=false;while(avatarRunning<2&&avatarQueue.length){
  const job=avatarQueue.shift(),node=job.node;if(!avatarJobMatches(node,job))continue;
  avatarRunning++;
  avatarURL(+job.look,+job.outfit,job.hair,job.size,job.skin).then(url=>{
   if(!avatarJobMatches(node,job))return;
   node.style.backgroundImage="url('"+url+"')";node.style.backgroundSize="100% 100%";node.style.backgroundPosition="center";node.dataset.recolored="true";node.removeAttribute("aria-busy");
  }).catch(()=>{if(avatarJobMatches(node,job)){node.dataset.recolored="error";node.removeAttribute("aria-busy")}}).finally(()=>{avatarRunning--;avatarSchedule()});
 }});
}
function avatarEnqueue(job,priority=false){if(job.queued)return;job.queued=true;priority?avatarQueue.unshift(job):avatarQueue.push(job);avatarSchedule()}
function hydrateAvatarColors(root){
 for(const node of avatarObserved)if(!node.isConnected){avatarObserver.unobserve(node);avatarObserved.delete(node)}
 if("IntersectionObserver" in window&&!avatarObserver)avatarObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;avatarObserver.unobserve(entry.target);avatarObserved.delete(entry.target);const job=avatarPending.get(entry.target);if(job)avatarEnqueue(job)}},{rootMargin:"260px"});
 for(const node of root.querySelectorAll("[data-avatar-hair]")){
  const {avatarLook:look,avatarOutfit:outfit,avatarHair:hair,avatarSkin:skin="natural"}=node.dataset;
  if(node.closest?.(".scene-avatar")&&+look<=1&&[0,2,3].includes(+outfit)&&typeof hydrateSceneAvatar==="function"){hydrateSceneAvatar(node);continue}
  const thumb=!!node.closest?.(".catalog-button,.wardrobe-grid,.studio-catalog"),size=thumb?AVATAR_THUMB_SIZE:AVATAR_HD_SIZE;
  const old=avatarPending.get(node);if(old&&old.look===look&&old.outfit===outfit&&old.hair===hair&&old.skin===skin&&old.size===size&&node.dataset.recolored!=="error")continue;
  const job={node,look,outfit,hair,skin,size,queued:false};avatarPending.set(node,job);node.dataset.recolored="pending";node.setAttribute("aria-busy","true");
  if(thumb&&avatarObserver){avatarObserver.unobserve(node);avatarObserver.observe(node);avatarObserved.add(node)}else avatarEnqueue(job,true);
 }
}
