/* Layered illustrated avatar. Legacy indices 0–10 remain valid. 
   A modular look encodes face and hairstyle independently in the existing local-save index. */
const MODULAR_START=11,MODULAR_FACES=["Rostro cálido","Rostro avellana","Rostro ámbar","Rostro azul"];
const MODULAR_HAIRS=["Melena lisa larga","Ondas románticas","Coletas altas","Trenzas dobles","Pixie corto","Wolf cut","Moño alto","Corte cortina"];
const modularLook=(face,style)=>MODULAR_START+face*MODULAR_HAIRS.length+style;
const isModularLook=look=>Number.isInteger(+look)&&+look>=MODULAR_START&&+look<MODULAR_START+MODULAR_FACES.length*MODULAR_HAIRS.length;
const modularParts=look=>{const k=(+look)-MODULAR_START;return {face:Math.floor(k/MODULAR_HAIRS.length),style:k%MODULAR_HAIRS.length}};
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
  const value=Math.pow(lum,.68),shadow=.20+1.45*value,highlight=Math.max(0,lum-.58)*.42;
  for(let k=0;k<3;k++)p[i+k]=Math.round(clamp(rgb[k]*shadow+255*highlight,0,255));
 }
 ctx.putImageData(im,0,0);return out;
}
function modularHairLayer(style,hair){
 const key=style+":"+hairOf(hair);
 if(!modularColorCache.has(key)){if(modularColorCache.size>=96)modularColorCache.delete(modularColorCache.keys().next().value);
  const p=modularLayer("hair",style,4,2).then(c=>modularColorHair(c,hair));modularColorCache.set(key,p);p.catch(()=>modularColorCache.delete(key));}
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
const HAIR_LAYOUT=[
 [0,0,1,1],[0,0,1,1],[0,0,1,1],[0,0,1,1],[0,-.035,1,1],[0,-.025,1,1],[0,0,1,1],[0,-.02,1,1]
];
const CLOTHING_LAYOUT=Array.from({length:20},()=>[0,.585,1,.415]);
async function modularAvatarTile(look,outfit,hair){
 const {face,style}=modularParts(look),base=await modularLayer("base",face,2,2),hairLayer=await modularHairLayer(style,hair);
 const N=540,c=makeCanvas(N,N),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 if(+outfit===0){g.drawImage(base,0,0,N,N)}else{
  const cloth=await modularLayer("clothes",outfit,4,5),cb=layerBounds(cloth),[cx,cy,cw,ch]=CLOTHING_LAYOUT[outfit];
  // Remove the original uniform from the base while retaining the illustrated face and neck.
  g.save();g.beginPath();g.moveTo(0,0);g.lineTo(N,0);g.lineTo(N,.59*N);g.lineTo(.61*N,.59*N);g.lineTo(.61*N,.70*N);g.lineTo(.39*N,.70*N);g.lineTo(.39*N,.59*N);g.lineTo(0,.59*N);g.closePath();g.clip();g.drawImage(base,0,0,N,N);g.restore();
  g.drawImage(cloth,...cb,cx*N,cy*N,cw*N,ch*N);
 }
 const [x,y,w,h]=HAIR_LAYOUT[style];g.drawImage(hairLayer,x*N,y*N,w*N,h*N);
 return c;
}
