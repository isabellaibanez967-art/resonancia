/* Layered illustrated avatar. Legacy indices 0–10 remain valid. 
   A modular look encodes face and hairstyle independently in the existing local-save index. */
const MODULAR_START=11,MODULAR_FACES=["Rostro cálido","Rostro avellana","Rostro ámbar","Rostro azul"];
const MODULAR_HAIRS=["Melena lisa larga","Ondas románticas","Coletas altas","Trenzas dobles","Pixie corto","Wolf cut","Moño alto","Corte cortina","Melena lateral","Ondas de sirena","Coletas onduladas","Trenzas con flequillo","Corona trenzada","Bob ondulado","Capas suaves","Liso con flequillo","Moño trenzado","Moños bajos","Trenza de princesa","Lob asimétrico","Corto texturizado","Raya lateral","Rizos despeinados","Pompadour","Recogido bajo","Corte a capas","Flequillo rebelde","Cortinas onduladas","Mullet largo","Flequillo desfilado","Peinado hacia atrás","Rizos cortos"];
const modularLook=(face,style)=>style<8?MODULAR_START+face*8+style:MODULAR_START+32+face*24+style-8;
function hairStyleForPronouns(style,p){return style<8||!["Ella","Él"].includes(p)||(p==="Ella"?style<20:style>=20)}
const isModularLook=look=>Number.isInteger(+look)&&+look>=MODULAR_START&&+look<MODULAR_START+MODULAR_FACES.length*MODULAR_HAIRS.length;
const modularParts=look=>{let k=+look-MODULAR_START;if(k<32)return {face:Math.floor(k/8),style:k%8};k-=32;return {face:Math.floor(k/24),style:8+k%24}};
function modularLabel(look){if(!isModularLook(look))return LOOKS[look];const {face,style}=modularParts(look);return MODULAR_FACES[face]+" · "+MODULAR_HAIRS[style]}
const modularLayers=new Map(),modularColorCache=new Map();
function modularLayer(kind,cell,cols,rows){
 const key=kind+":"+cell;
 if(!modularLayers.has(key)){const src=MODULAR_ASSETS[kind];const task=loadPhoto(src).then(im=>{const c=cropPhoto(im,cell,cols,rows);if(kind!=="base"){const g=c.getContext("2d");g.clearRect(0,0,c.width,2);g.clearRect(0,0,2,c.height);g.clearRect(c.width-2,0,2,c.height);g.clearRect(0,c.height-2,c.width,2)}return c});modularLayers.set(key,task);task.catch(()=>modularLayers.delete(key));}
 return modularLayers.get(key);
}
function modularColorHair(canvas,hair){
 const out=makeCanvas(canvas.width,canvas.height),ctx=out.getContext("2d");ctx.drawImage(canvas,0,0);
 const im=ctx.getImageData(0,0,out.width,out.height),p=im.data;
 const rgb=hairInfo(hair).rgb||[77,46,39];
 for(let i=0;i<p.length;i+=4){
  if(p[i+3]===0)continue;
  const lum=(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/255;
  // Recolour the separated alpha layer, not a mask estimated from a photograph.
  // Shadows and bright strands retain contrast; fantasy pastels are not forced to black.
  // Keep the darkest roots shaded and individual strands visible, even for pastel colours.
  const value=Math.pow(lum,1.20),shadow=.15+1.43*value;
  const highlight=Math.pow(Math.max(0,(lum-.35)/.65),1.65)*.12;
  const shade=typeof consistentHairShade==="function"?consistentHairShade(lum,rgb):rgb.map(v=>clamp(v*shadow*(1-highlight)+255*highlight,0,255));
  for(let k=0;k<3;k++)p[i+k]=Math.round(shade[k]);
 }
 ctx.putImageData(im,0,0);return out;
}
function modularHairLayer(style,hair){
 const key=style+":"+hairOf(hair);
 if(!modularColorCache.has(key)){if(modularColorCache.size>=96)modularColorCache.delete(modularColorCache.keys().next().value);
  const p=modularLayer(style<8?"hair":"extraHair",style<8?style:style-8,4,style<8?2:6).then(c=>modularColorHair(c,hair));modularColorCache.set(key,p);p.catch(()=>modularColorCache.delete(key));}
 return modularColorCache.get(key);
}
function layerBounds(canvas){
 const w=canvas.width,h=canvas.height,a=canvas.getContext("2d").getImageData(0,0,w,h).data;
 const rows=new Uint32Array(h),cols=new Uint32Array(w);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(a[(y*w+x)*4+3]>135){rows[y]++;cols[x]++}
 let x0=0,x1=w-1,y0=0,y1=h-1;
 while(x0<x1&&cols[x0]<Math.max(2,h*.025))x0++;while(x1>x0&&cols[x1]<Math.max(2,h*.025))x1--;
 while(y0<y1&&rows[y0]<Math.max(2,w*.035))y0++;while(y1>y0&&rows[y1]<Math.max(2,w*.035))y1--;
 return [x0,y0,x1-x0+1,y1-y0+1];
}
const ORIGINAL_OUTFIT_COUNT=20;
const FACE_FIT=[
 {left:.408,right:.596,cut:.632,tip:.716,top:.610,width:.956},
 {left:.376,right:.622,cut:.611,tip:.718,top:.593,width:1.002},
 {left:.407,right:.597,cut:.631,tip:.717,top:.610,width:.957},
 {left:.385,right:.618,cut:.619,tip:.716,top:.599,width:1.000}
];
// Neckline shapes traced to the actual 300x200 source cells. The opening
// is cut out; the face's own shaded neck is visible instead of the empty garment.
const NECK_CUTS=[
 [.398,.608,.450,"v"],[.393,.607,.395,"round"],[.398,.606,.462,"round"],[.398,.608,.414,"round"],
 [.394,.610,.443,"v"],[.389,.611,.303,"round"],[.397,.606,.502,"v"],[.395,.610,.550,"v"],
 [.395,.609,.466,"round"],[.389,.617,.617,"v"],[.393,.609,.444,"round"],[.399,.608,.414,"v"],
 [.395,.609,.418,"v"],[.392,.613,.624,"v"],[.397,.608,.421,"v"],[.393,.612,.433,"v"],
 [.396,.608,.441,"round"],[.394,.615,.333,"round"],[.391,.609,.685,"v"],[.396,.609,.443,"v"]
];

// Source-cell neckline registration for the expanded collections.
const EXTRA_NECK_CUTS=[
 [.396,.609,.417,"v"],[.394,.609,.475,"round"],[.394,.614,.475,"round"],[.394,.606,.418,"round"],
 [.394,.609,.393,"v"],[.392,.609,.436,"v"],[.389,.615,.400,"round"],[.389,.610,.435,"round"],
 [.389,.613,.502,"round"],[.395,.608,.429,"v"],[.391,.612,.501,"round"],[.386,.616,.394,"round"],
 [.394,.610,.435,"v"],[.394,.608,.445,"v"],[.394,.609,.476,"round"],[.390,.611,.386,"round"],
 [.394,.608,.431,"v"],[.389,.611,.446,"v"],[.390,.611,.381,"round"],[.393,.609,.500,"v"]
];
const FEM_NECK_CUTS=[[.394,.610,.40,"v"],[.394,.610,.31,"round"],[.394,.610,.31,"round"],[.394,.610,.30,"round"],[.394,.610,.33,"round"],[.394,.610,.56,"v"],[.394,.610,.33,"round"],[.394,.610,.35,"v"],[.394,.610,.31,"round"],[.394,.610,.43,"v"],[.394,.610,.39,"v"],[.394,.610,.35,"round"],[.394,.610,.34,"round"],[.394,.610,.43,"v"],[.394,.610,.35,"round"],[.394,.610,.31,"round"],[.394,.610,.45,"v"],[.394,.610,.44,"v"],[.394,.610,.34,"round"],[.394,.610,.34,"round"]];
const HIGH_COLLARS=new Set([5,17,24,26,27,31,33,35,39,41,42,43,44,46,48,52,54,55,58,59]);
const fittedGarmentCache=new Map();
function fittedGarmentLayer(outfit){
 if(!fittedGarmentCache.has(outfit)){
  const special=outfit>=60,source=special?(outfit%2?48:36):outfit,slot=source%20;
  const kind=source>=40?"femClothes":source>=20?"extraClothes":"clothes";
  const task=modularLayer(kind,slot,4,5).then(raw=>{
   const c=makeCanvas(raw.width,raw.height),g=c.getContext("2d");g.drawImage(raw,0,0);
   const bounds=layerBounds(raw),[bx,by,bw,bh]=bounds;
   if(special){const tones=[[42,71,122],[88,45,119],[25,110,107]],rgb=tones[Math.floor((outfit-60)/2)]||tones[0],im=g.getImageData(0,0,c.width,c.height),p=im.data;for(let i=0;i<p.length;i+=4){if(p[i+3]<15)continue;const r=p[i],v=p[i+1],b=p[i+2],lum=(r*.213+v*.715+b*.072)/255;if(lum>.72&&Math.max(r,v,b)-Math.min(r,v,b)<45)continue;const factor=.22+1.6*lum,highlight=Math.max(0,(lum-.45)/.55)*.50;for(let k=0;k<3;k++)p[i+k]=Math.round(clamp(rgb[k]*factor*(1-highlight)+255*highlight,0,255));}g.putImageData(im,0,0);}
   const opening=(source>=40?FEM_NECK_CUTS[slot]:source>=20?EXTRA_NECK_CUTS[slot]:NECK_CUTS[source])||[.394,.610,.44,"round"];
   const [left,right,depth,shape]=opening,w=c.width,h=c.height;
   // Erase the hollow interior but keep the lapel, seam, and collar border.
   const y0=Math.max(0,by-4),ytop=by+Math.max(2,h*.018),bottom=Math.max(ytop+3,h*depth);
   const l=left*w,r=right*w,mid=(l+r)/2;
   g.globalCompositeOperation="destination-out";g.beginPath();g.moveTo(l,y0);g.lineTo(r,y0);g.lineTo(r,ytop);
   if(shape==="v"){g.bezierCurveTo(r-h*.015,ytop+h*.045,mid+h*.03,bottom-h*.025,mid,bottom);g.bezierCurveTo(mid-h*.03,bottom-h*.025,l+h*.015,ytop+h*.045,l,ytop)}
   else{g.bezierCurveTo(r,ytop+h*.04,r-h*.04,bottom,mid,bottom);g.bezierCurveTo(l+h*.04,bottom,l,ytop+h*.04,l,ytop)}
   g.closePath();g.fill();g.globalCompositeOperation="source-over";return {image:c,bounds};
  });fittedGarmentCache.set(outfit,task);task.catch(()=>fittedGarmentCache.delete(outfit));
 }
 return fittedGarmentCache.get(outfit);
}
function retainedFace(g,base,fit,N){
 // Paint only the extension of the original neck beneath the garment. Its
 // tone is sampled from this face (rather than a fixed skin color).
 const p=base.getContext("2d"),sample=(x,y)=>{let d=p.getImageData(Math.round(base.width*x),Math.round(base.height*y),1,1).data;return "rgb("+d[0]+","+d[1]+","+d[2]+")"};
 const tone=g.createLinearGradient(0,fit.cut*N,0,.88*N);
 tone.addColorStop(0,sample(.50,fit.cut+.035));tone.addColorStop(.50,sample(.54,fit.cut+.025));tone.addColorStop(1,sample(.50,fit.cut+.048));
 g.fillStyle=tone;g.beginPath();g.moveTo((fit.left+.003)*N,(fit.cut-.042)*N);g.lineTo((fit.right-.003)*N,(fit.cut-.042)*N);
 g.bezierCurveTo(fit.right*N,(fit.cut+.10)*N,.652*N,.77*N,.659*N,.90*N);
 g.lineTo(.341*N,.90*N);g.bezierCurveTo(.348*N,.77*N,fit.left*N,(fit.cut+.10)*N,(fit.left+.003)*N,(fit.cut-.042)*N);g.closePath();g.fill();
 g.save();g.beginPath();g.moveTo(0,0);g.lineTo(N,0);g.lineTo(N,fit.cut*N);g.lineTo(fit.right*N,fit.cut*N);
 g.bezierCurveTo((fit.right-.009)*N,(fit.cut+.024)*N,.546*N,(fit.tip-.030)*N,.5*N,fit.tip*N);
 g.bezierCurveTo(.455*N,(fit.tip-.030)*N,(fit.left+.009)*N,(fit.cut+.024)*N,fit.left*N,fit.cut*N);
 g.lineTo(0,fit.cut*N);g.closePath();g.clip();g.drawImage(base,0,0,N,N);g.restore();
}
/* Each hairstyle has its own face-opening landmark. Register that point
   to the illustrated eye line, rather than blindly positioning the entire
   tile. The crown and lengths are adjusted independently. */
const HAIR_EYE_LINE=[.48,.47,.49,.48,.59,.62,.62,.62,.45,.41,.41,.42,.50,.46,.45,.43,.65,.64,.52,.62,.65,.64,.68,.57,.57,.63,.68,.64,.65,.65,.44,.63];
const HAIR_WIDTH=[.96,.98,1.02,.99,.98,.98,1.00,.98,.98,1.06,1.06,1.02,1.00,1.00,1.06,1.02,1.00,.98,1.00,.98,.94,.95,1.00,.94,.94,.96,.98,.96,.98,.98,.94,.98];
const HAIR_SHIFT=[-.043,-.008,-.008,-.01,-.02,-.02,-.01,-.012,-.032,0,.005,.005,-.008,-.008,.004,0,-.02,-.008,-.005,-.024,-.02,-.045,-.043,-.035,-.012,-.025,-.01,-.025,-.02,-.025,-.032,-.028];
const SHORT_HAIR=new Set([4,5,7,13,14,17,19,20,21,22,23,25,26,27,28,29,30,31]);
const LONG_HAIR=new Set([0,1,2,3,8,9,10,11,15,18]);
const BACK_HAIR=new Set([0,1,8,9,13,14,15,18,19,24,25,28]);
function rearHairFromFront(front,N){
 const c=makeCanvas(N,N),g=c.getContext("2d");
 const src=front.getContext("2d").getImageData(0,0,N,N).data;
 const back=g.createImageData(N,N),d=back.data;
 // Extend the inner strands inward behind ears, not across the outer silhouette.
 // The original portrait covers this darker rear layer.
 for(let y=Math.round(.20*N);y<Math.round(.74*N);y++){
  const taper=Math.min(1,(y/N-.20)/.06,(.74-y/N)/.09);
  const maxStep=Math.round(.095*N*taper);
  for(const side of [-1,1]){
   const centre=Math.round(.5*N),edge=Math.round((.5+side*.27)*N);
   let inner=-1;
   for(let x=centre+side*Math.round(.13*N);side*(edge-x)>=0;x+=side){
    if(src[(y*N+x)*4+3]>180){inner=x;break}
   }
   if(inner<0)continue;
   for(let k=0;k<maxStep;k++){
    const x=inner-side*k;if(x<0||x>=N)continue;
    const i=(y*N+x)*4,j=(y*N+Math.max(0,Math.min(N-1,inner+side*Math.round(k*.35))))*4;
    if(src[i+3]>180)continue;
    const sample=src[j+3]>90?j:(y*N+inner)*4;
    for(let q=0;q<3;q++)d[i+q]=Math.round(src[sample+q]*.69);
    d[i+3]=Math.round(255*Math.min(1,(maxStep-k)/Math.max(1,N*.018)));
   }
  }
 }
 g.putImageData(back,0,0);return c;
}
function drawFittedHair(g,layer,face,style,N){
 const w=layer.width,h=layer.height,anchor=HAIR_EYE_LINE[style]??.48;
 const sx=HAIR_WIDTH[style]*(face===1||face===3?1.018:1);
 const left=(.5-sx/2+HAIR_SHIFT[style])*N;
 // Every base has eye centers close to the same y, but the two broader faces
 // require a slightly higher registration. The source crown keeps its room.
 const eye=[.394,.380,.381,.379][face]*N;
 const top=(style===6||style===16?-.018:SHORT_HAIR.has(style)?-.018:.018)*N;
 const split=Math.round(anchor*h),topHeight=eye-top;
 g.drawImage(layer,0,0,w,split,left,top,N*sx,topHeight);
 // Avoid visibly chopped long locks by letting their ends reach the frame.
 // Short-haired sideburns keep the original proportion below the eye.
 const lower=LONG_HAIR.has(style)?(1.015*N-eye):((1-anchor)*.79*N);
 g.drawImage(layer,0,split,w,h-split,left,eye,N*sx,lower);
}

async function modularAvatarTile(look,outfit,hair){
 const {face,style}=modularParts(look),base=await modularLayer("base",face,2,2),hairLayer=await modularHairLayer(style,hair);
 const N=540,c=makeCanvas(N,N),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 let frontHair=makeCanvas(N,N);drawFittedHair(frontHair.getContext("2d"),hairLayer,face,style,N);
 // Match the approved illustration's controlled volume: compress only the outer
 // masses, not the forehead opening or the face itself.
 if(SHORT_HAIR.has(style)){
  const raw=frontHair;frontHair=makeCanvas(N,N);const fg=frontHair.getContext("2d"),a=Math.round(.33*N),b=Math.round(.67*N),outer=.76;
  fg.drawImage(raw,0,0,a,N,a*(1-outer),0,a*outer,N);
  fg.drawImage(raw,a,0,b-a,N,a,0,b-a,N);
  fg.drawImage(raw,b,0,N-b,N,b,0,(N-b)*outer,N);
 }
 if(BACK_HAIR.has(style))g.drawImage(rearHairFromFront(frontHair,N),0,0);
 if(+outfit===0){g.drawImage(base,0,0,N,N)}else{
  const fit=FACE_FIT[face];const {image:cloth,bounds:cb}=await fittedGarmentLayer(+outfit);
  retainedFace(g,base,fit,N);
  // Align collar to neck and keep original garment aspect ratio, with the
  // bottom intentionally outside the portrait; never squash it vertically.
  const width=fit.width*N,scale=width/cb[2],height=cb[3]*scale,top=(fit.top-(HIGH_COLLARS.has(+outfit)?.035:0))*N;
  g.drawImage(cloth,...cb,(N-width)/2,top,width,height);
 }
 const shadow=makeCanvas(N,N),sh=shadow.getContext("2d");
 sh.drawImage(frontHair,0,2);sh.globalCompositeOperation="source-in";sh.fillStyle="rgba(43,22,31,.24)";sh.fillRect(0,0,N,N);
 g.save();g.globalCompositeOperation="source-atop";g.drawImage(shadow,0,0);g.restore();
 g.drawImage(frontHair,0,0);
 return c;
}
