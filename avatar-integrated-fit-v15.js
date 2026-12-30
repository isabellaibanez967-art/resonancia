/* Portraits with the hair painted into the original illustration. Existing
   look indices, color identifiers and outfit indices remain unchanged. */
const integratedFallback=modularAvatarTile;
const integratedCache=new Map();
const integratedRawCache=new Map();
const HD_AVATAR_GROUPS=[
 [["base",[0,1,4,5]],["shared",[2,3,6,7]],["extra-a",[8,9,10,11]],["fem",[12,13,16,18]],["extra-b",[14,15,17,19]],["cross-a",[20,21,22,23]],["cross-b",[24,25,26,27]],["cross-c",[28,29,30,31]]],
 [["base",[0,1,4,5]],["shared",[2,3,6,7]],["cross-a",[8,9,10,11]],["cross-b",[12,13,16,18]],["cross-c",[14,15,17,19]],["masc",[20,21,22,23]],["extra-a",[24,25,26,27]],["extra-b",[28,29,30,31]]]
];
function hdAvatarSource(gender,style){const group=HD_AVATAR_GROUPS[gender].find(([,ids])=>ids.includes(style));if(!group)return null;const [suffix,ids]=group;const name=gender?"masc":"fem";return {cell:ids.indexOf(style),src:"assets/real/hd-avatar-"+name+(suffix==="base"?"":"-"+suffix)+".webp"}}
function highDetailAvatar(face,style){return !!hdAvatarSource(face%2,style)}
function integratedPortrait(face,style){
 const gender=face===0||face===2?0:1,atlas=gender*2+Math.floor(style/16),cell=style%16,key=atlas+":"+cell;
 if(!integratedRawCache.has(key)){
  const hd=hdAvatarSource(gender,style),src=globalThis.RESONANCIA_PORTRAITS?.[atlas];
  if(!src)throw Error("Missing illustrated portrait atlas");
  const legacy=()=>loadPhoto(src).then(im=>cropPhoto(im,cell,4,4));
  const task=hd?loadPhoto(hd.src).then(im=>{const c=cropPhoto(im,hd.cell,2,2);const g=c.getContext("2d");g.clearRect(0,0,c.width,1);g.clearRect(0,c.height-1,c.width,1);return c}).catch(legacy):legacy();
  if(integratedRawCache.size>=20)integratedRawCache.delete(integratedRawCache.keys().next().value);
  integratedRawCache.set(key,task);task.catch(()=>integratedRawCache.delete(key));
 }
 return integratedRawCache.get(key);
}
function portraitMasks(src,face=0){
 const W=src.width,H=src.height,g=src.getContext("2d"),pixels=g.getImageData(0,0,W,H),p=pixels.data,N=W*H;
 const hair=new Float32Array(N),skin=new Float32Array(N),key=new Int16Array(N),eye=new Uint8Array(N),queue=new Int32Array(N),dist=new Uint16Array(N);
 const male=face===1||face===3;
 // Hair is painted teal as a chroma key. Female source eyes are warm brown;
 // only the actual iris zones of the male source need a protected mask.
 let a=0,z=0;
 for(let i=0;i<N;i++){
  const j=i*4,r=p[j],v=p[j+1],b=p[j+2],x=(i%W)/W,y=Math.floor(i/W)/H;
  if(p[j+3]<15){key[i]=-255;continue;}
  // Antialiasing mixes teal with warm skin (green can remain dominant
  // although blue falls slightly below red). Include that fringe chroma.
  const k=Math.max(Math.min(v,b)-r,v-r>=4&&b>=r-18?Math.min(v-r,b-r+18)-1:-255);key[i]=k;
  if(x>.22&&x<.78&&y>.15&&y<.72)skin[i]=clamp((r-v-13)/16,0,1)*clamp((r-b-24)/17,0,1)*clamp((r-62)/55,0,1);
  eye[i]=male&&y>.293&&y<.445&&((x>.285&&x<.443)||(x>.557&&x<.715))?1:0;
  // The blue iris has a cooler, less saturated key than the teal strands.
  const irisX=Math.min(Math.abs(x-.423),Math.abs(x-.58));
  if(eye[i]&&irisX<.024&&y>.30&&y<.36&&b>=v+2&&k<=35)eye[i]=2;
  if(k>=2&&!eye[i]){hair[i]=1;queue[z++]=i;}
 }
 // Eight-connected regions catch thin strands that diagonal outlines disconnect
 // from the crown. The bridge of the nose is not an iris zone.
 while(a<z){
  const i=queue[a++],x=i%W,y=Math.floor(i/W);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   if((!dx&&!dy)||x+dx<0||x+dx>=W||y+dy<0||y+dy>=H)continue;
   const n=i+dy*W+dx;
   if(hair[n]||key[n]<2||skin[n]>.05||eye[n]===2)continue;
   hair[n]=1;queue[z++]=n;
  }
 }
 // Grow only a few pixels around teal regions to capture neutral reflected
 // light, dark linework and antialiased strands. Never paint warm skin.
 for(let i=0;i<N;i++)dist[i]=hair[i]===1?0:32767;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;let d=dist[i];if(x)d=Math.min(d,dist[i-1]+2);if(y){d=Math.min(d,dist[i-W]+2);if(x)d=Math.min(d,dist[i-W-1]+3);if(x<W-1)d=Math.min(d,dist[i-W+1]+3)}dist[i]=d;}
 for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;let d=dist[i];if(x<W-1)d=Math.min(d,dist[i+1]+2);if(y<H-1){d=Math.min(d,dist[i+W]+2);if(x)d=Math.min(d,dist[i+W-1]+3);if(x<W-1)d=Math.min(d,dist[i+W+1]+3)}dist[i]=d;}
 const radius=W>=600?10:6;
 for(let i=0;i<N;i++){
  if(hair[i]||key[i]===-255||skin[i]>.04)continue;
  const k=key[i],d=dist[i];if(d>radius)continue;
  if(eye[i]===2)continue;
  if(eye[i]){if(k>=3&&d<=4)hair[i]=1;else if(k>=1&&d<=3)hair[i]=.75;continue;}
  // Neutral fine highlights remain on the selected hue rather than becoming
  // turquoise/gray streaks. Feather only the narrow outside boundary.
  if(k>=1)hair[i]=d<=radius-2?1:Math.max(.70,1-(d-radius+2)*.14);
  else if(k>=-3&&d<=6)hair[i]=clamp((7-d)/3,0,1)*clamp((k+4)/3,0,1);
 }
 return {pixels,hair,skin};
}
// A single hue-preserving tone curve for every palette colour. Compress
// bright reflections smoothly instead of clipping individual RGB channels.
function consistentHairShade(lum,rgb){
 const l=clamp(lum,0,1),factor=.22+1.57*Math.pow(l,.88),peak=Math.max(rgb[0],rgb[1],rgb[2])*factor;
 const scaled=peak>216?216+39*(1-Math.exp(-(peak-216)/39)):peak;
 const scale=peak>0?factor*scaled/peak:0;
 const gloss=.055*Math.pow(clamp((l-.62)/.38,0,1),1.5);
 return rgb.map(v=>clamp(v*scale*(1-gloss)+255*gloss,0,255));
}
// Depth is derived from the original painted hairstyle. The back of the
// hair stays behind the shoulders; only the identified hanging strands
// can be painted over newly selected clothes.
function frontHairDepth(face,style,hd,x,y){
 const fem=face===0||face===2;
 let left=false,right=false,lo=.16,hi=.435;
 switch(style){
  case 0: left=hd||fem;right=hd&&!fem;lo=.17;hi=.403;break;
  case 1: left=hd||fem;right=hd&&!fem;lo=.10;hi=.435;break;
  case 2: left=!fem;lo=.12;hi=.38;break;
  case 3: case 11:left=right=true;lo=.19;hi=.405;break;
  case 5:left=right=hd||fem;lo=.245;hi=.435;break;
  case 8:left=fem;right=!fem;lo=.075;hi=.445;break;
  case 9:left=true;right=!fem;lo=.075;hi=.445;break;
  case 10:left=right=true;lo=.08;hi=.425;break;
  case 12:left=right=!fem;lo=.18;hi=.40;break;
  case 14:case 15:left=right=true;lo=.16;hi=.435;break;
  case 18:left=true;right=!fem;lo=.16;hi=.445;break;
  case 19:left=fem;right=!fem;lo=.16;hi=.445;break;
  case 21:left=fem;lo=.14;hi=.43;break;
  case 25:left=right=true;lo=.15;hi=.40;break;
  case 28:left=true;right=!fem;lo=.19;hi=.43;break;
  default:return 0;
 }
 // The actual hair mask and garment alpha define the final silhouette.
 // Use a broad feathered side rather than cutting a strand at a fixed x coordinate.
 const feather=.055,band=t=>clamp((t-Math.max(.012,lo-.17))/feather,0,1)*clamp((Math.min(.495,hi+.085)-t)/feather,0,1);
 const start=hd?.485:.545;
 return Math.max(left?band(x):0,right?band(1-x):0)*clamp((y-start)/.048,0,1);
}
// Register the neckline to actual painted skin in the source, not to a single
// neckline coordinate for every hairstyle. Robust median keeps side strands out.
function portraitNeckOffset(src,pixels){
 const w=src.width,h=src.height,p=pixels.data,hd=w>=600,base=hd?.605:.659,levels=[];
 for(const x of [.465,.485,.50,.515,.535]){
  let last=0,breaks=0;for(let y=hd?.48:.53;y<=(hd?.68:.73);y+=.003){
   const i=(Math.min(h-1,Math.round(y*h))*w+Math.round(x*w))*4;
   const r=p[i],g=p[i+1],b=p[i+2],skin=p[i+3]>210&&r-g>19&&r-b>28&&r>95;
   if(skin){last=y;breaks=0}else if(last&&++breaks>=5)break;
  }
  if(last>base-.045&&last<base+.045)levels.push(last);
 }
 if(levels.length<3)return 0;levels.sort((x,y)=>x-y);return clamp(levels[Math.floor(levels.length/2)]-base,-.020,.020);
}
function portraitTone(face,style,color,skinChoice="natural"){
 const key=face+":"+style+":"+hairOf(color)+":"+skinOf(skinChoice);
 if(integratedCache.has(key))return integratedCache.get(key);
 const task=integratedPortrait(face,style).then(src=>{
  const W=src.width,H=src.height,{pixels,hair,skin}=portraitMasks(src,face),p=pixels.data,neckOffset=portraitNeckOffset(src,pixels);
  const whole=makeCanvas(W,H),head=makeCanvas(W,H),locks=makeCanvas(W,H),wg=whole.getContext("2d"),hg=head.getContext("2d"),lg=locks.getContext("2d");
  const headPixels=hg.createImageData(W,H),locksPixels=lg.createImageData(W,H),hp=headPixels.data,lp=locksPixels.data;
  const rgb=hairInfo(color).rgb||[106,65,48],tone=face===2?[.70,.62,.56]:face===1?[.92,.85,.78]:[1,1,1];
  for(let i=0;i<W*H;i++){
   const j=i*4,r=p[j],g=p[j+1],b=p[j+2],x=(i%W)/W,y=Math.floor(i/W)/H,alpha=p[j+3],hm=hair[i],sm=skin[i];
   let rr=r,gg=g,bb=b;
   if(hm>0){
    const lum=(.2126*r+.7152*g+.0722*b)/255,shade=consistentHairShade(lum,rgb);
    const c=[r,g,b].map((v,k)=>v*(1-hm)+shade[k]*hm);
    [rr,gg,bb]=c;
   }else if(sm>0){if(skinOf(skinChoice)!=="natural"){const selected=skinShade(r,g,b,skinChoice);[rr,gg,bb]=[r,g,b].map((v,k)=>v*(1-sm)+selected[k]*sm);}else{rr=r*(1-sm+sm*tone[0]);gg=g*(1-sm+sm*tone[1]);bb=b*(1-sm+sm*tone[2]);}}
   // The two male variants differ in iris shade; color the blue iris only,
   // never a connected fringe. Position is limited to the eye band.
   if(face===1&&hm<.1&&y>.31&&y<.44&&x>.32&&x<.68&&b>r+13&&g>r+5&&alpha>160){rr=clamp(r*.65+65,0,255);gg=clamp(g*.66+30,0,255);bb=b*.45;}
   p[j]=rr;p[j+1]=gg;p[j+2]=bb;
   // Keep the original chin, then only skin inside the neck. Never retain
   // cream cloth, gold piping or the old ruffled collar under a new outfit.
   // Preserve the continuous painted jaw and its soft neck transition.
   const hd=W>=600,cx=Math.abs(x-.5),center=clamp(1-cx/.20,0,1);
   const jaw=(hd?.538:.587)+.059*center+neckOffset*.40,neckMax=(hd?.636:.687)+neckOffset;
   const chroma=clamp((r-g-7)/13,0,1)*clamp((r-b-13)/18,0,1);
   const faceKeep=clamp((jaw+.018-y)/.027,0,1);
   const neckKeep=chroma*clamp((neckMax-y)/.035,0,1)*clamp((.124-cx)/.028,0,1);
   let hkeep=y<(hd?.48:.52)?1:Math.max(hm,faceKeep,neckKeep);
   const lower=clamp((y-(hd?.76:.80))/.13,0,1),margin=.018+.075*lower;
   if(lower>0)hkeep*=clamp((Math.min(x,1-x)-margin)/.035,0,1);
   hp[j]=rr;hp[j+1]=gg;hp[j+2]=bb;hp[j+3]=Math.round(alpha*hkeep);
   lp[j]=rr;lp[j+1]=gg;lp[j+2]=bb;lp[j+3]=Math.round(alpha*hm*frontHairDepth(face,style,W>=600,x,y));
  }
  wg.putImageData(pixels,0,0);hg.putImageData(headPixels,0,0);lg.putImageData(locksPixels,0,0);
  return {whole,head,locks,hd:W>=600,neckOffset};
 });
 if(integratedCache.size>=12)integratedCache.delete(integratedCache.keys().next().value);
 integratedCache.set(key,task);task.catch(()=>integratedCache.delete(key));return task;
}
/* Measured front neckline depths, in original garment-cell coordinates.
   The back fabric is removed only up to the front edge, preserving collar seams. */
const NATURAL_NECK_DEPTH=[
 .446,.394,.405,.402,.421,.282,.527,.468,.490,.597,
 .432,.395,.405,.585,.390,.470,.431,.300,.680,.399,
 .425,.482,.690,.402,.421,.432,.361,.433,.502,.399,
 .409,.389,.426,.478,.428,.365,.432,.449,.402,.546,
 .409,.357,.365,.325,.327,.435,.485,.357,.353,.435,
 .456,.350,.387,.405,.350,.351,.413,.420,.505,.408
];
const NATURAL_NECK_V=new Set([0,3,4,6,7,9,11,12,13,14,15,18,19,20,22,23,24,25,29,32,33,36,37,39,40,46,49,50,53,56,57,58,59]);
const NATURAL_GARMENTS=new Map();
const PAINTED_CLOTHES={clothes:"assets/real/clothes-painted.webp",extraClothes:"assets/real/clothes-extra-painted.webp",femClothes:"assets/real/clothes-fem-painted.webp"};
const HD_GARMENT_GROUPS=[["shared",[1,2,4,5]],["masc",[3,7,14,20]],["fem",[13,26,41,46]]];
function paintedGarmentSource(kind,slot){
 const source=(kind==="femClothes"?40:kind==="extraClothes"?20:0)+slot;
 const original=()=>loadPhoto(PAINTED_CLOTHES[kind]).then(im=>({raw:cropPhoto(im,slot,4,5),painted:true})).catch(()=>modularLayer(kind,slot,4,5).then(raw=>({raw,painted:false})));
 const group=HD_GARMENT_GROUPS.find(([,ids])=>ids.includes(source));
 if(!group)return original();
 return loadPhoto("assets/real/clothes-hd-"+group[0]+".webp").then(im=>{
  if(im.width<1200||im.height<800)throw Error("Invalid HD garment atlas");
  const raw=cropPhoto(im,group[1].indexOf(source),2,2);
  const g=raw.getContext("2d"),a=g.getImageData(0,0,1,1).data[3];if(a>90)throw Error("Invalid transparent sprite");
  return {raw,painted:true};
 }).catch(original);
}
function revealPaintedCollar(c){
 const g=c.getContext("2d"),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,depth=[];
 const solid=(x,y)=>d[(y*w+x)*4+3]>90;
 for(let x=Math.floor(.32*w);x<Math.ceil(.68*w);x++){
  let y=0;while(y<h*.48&&!solid(x,y))y++;
  if(y>=h*.48)continue;let a=y;
  while(y<h*.60&&solid(x,y))y++;
  const gap=y;while(y<h*.80&&!solid(x,y))y++;
  if(y-gap<3||y>=h*.80||gap-a>h*.15)continue;
  // The back collar rim sits behind the player's neck; remove it without
  // touching the painted front collar or lapels.
  for(let q=0;q<gap;q++)d[(q*w+x)*4+3]=0;
  if(x>w*.485&&x<w*.515)depth.push(y);
 }
 g.putImageData(im,0,0);depth.sort((a,b)=>a-b);
 return depth.length?depth[Math.floor(depth.length/2)]:null;
}
function naturalGarment(outfit){
 if(NATURAL_GARMENTS.has(outfit))return NATURAL_GARMENTS.get(outfit);
 const source=outfit>=60?(outfit%2?48:36):outfit,slot=source%20,kind=source>=40?"femClothes":source>=20?"extraClothes":"clothes";
 const task=paintedGarmentSource(kind,slot).then(({raw,painted})=>{
  const c=makeCanvas(raw.width,raw.height),g=c.getContext("2d");g.drawImage(raw,0,0);
  const cb=layerBounds(raw),w=c.width,h=c.height,by=cb[1],depth=NATURAL_NECK_DEPTH[source],v=NATURAL_NECK_V.has(source);
  if(outfit>=60){const shades=[[42,71,122],[88,45,119],[25,110,107]],rgb=shades[Math.floor((outfit-60)/2)]||shades[0],im=g.getImageData(0,0,w,h),p=im.data;for(let i=0;i<p.length;i+=4){if(p[i+3]<15)continue;const lum=(p[i]*.213+p[i+1]*.715+p[i+2]*.072)/255;if(lum>.72&&Math.max(p[i],p[i+1],p[i+2])-Math.min(p[i],p[i+1],p[i+2])<45)continue;const factor=.22+1.6*lum,hi=Math.max(0,(lum-.45)/.55)*.5;for(let k=0;k<3;k++)p[i+k]=clamp(rgb[k]*factor*(1-hi)+255*hi,0,255)}g.putImageData(im,0,0);}
  const measured=painted?revealPaintedCollar(c):null;
  if(measured!==null)return {image:c,bounds:cb,front:measured,source};
  const top=by+h*.027,bottom=h*depth,l=w*.394,r=w*.606,mid=w*.5;
  // The curved edges follow the inner collar rather than cutting a generic
  // hole through the lapels. Closed collars have only a shallow opening.
  g.globalCompositeOperation="destination-out";g.beginPath();g.moveTo(l,by-3);g.lineTo(r,by-3);g.lineTo(r,top);
  if(v){g.bezierCurveTo(r-w*.012,top+(bottom-top)*.55,mid+w*.024,bottom-h*.012,mid,bottom);g.bezierCurveTo(mid-w*.024,bottom-h*.012,l+w*.012,top+(bottom-top)*.55,l,top)}
  else{g.bezierCurveTo(r-w*.005,top+(bottom-top)*.63,mid+w*.062,bottom,mid,bottom);g.bezierCurveTo(mid-w*.062,bottom,l+w*.005,top+(bottom-top)*.63,l,top)}
  g.closePath();g.fill();g.globalCompositeOperation="source-over";
  return {image:c,bounds:cb,front:bottom,source};
 });NATURAL_GARMENTS.set(outfit,task);task.catch(()=>NATURAL_GARMENTS.delete(outfit));return task;
}
// Register the new garment to the actual painted shoulders instead of
// placing a fixed rectangular shirt below the head. Portraits have subtly
// different shoulder heights and widths even within a face collection.
function shoulderLandmarks(p,face){
 if(p.landmarks)return p.landmarks;
 const c=p.whole,w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data;
 const alpha=(x,y)=>d[(Math.round(y*(h-1))*w+Math.round(x*(w-1)))*4+3];
 const side=x=>{for(let y=.60;y<.88;y+=.006){if(alpha(x,y)>180&&alpha(x,y+.028)>180&&alpha(x,y+.052)>180)return y;}return p.hd?.72:.76;};
 const ys=[.10,.13,.16,.84,.87,.90].map(side).sort((a,b)=>a-b),shoulder=(ys[2]+ys[3])/2;
 const fem=face===0||face===2;const edges=[];for(const y of [.84,.88,.92]){let l=.5,r=.5;for(let x=.01;x<.5;x+=.006)if(alpha(x,y)>180){l=x;break;}for(let x=.99;x>.5;x-=.006)if(alpha(x,y)>180){r=x;break;}if(r-l>.6)edges.push(r-l);}edges.sort((x,y)=>x-y);const nominal=fem?.925:.985,observed=edges.length?edges[Math.floor(edges.length/2)]:nominal;return p.landmarks={width:clamp(.75*nominal+.25*observed,nominal-.025,nominal+.012),shoulder:clamp(shoulder,p.hd?.675:.70,p.hd?.76:.80)};
}
function garmentShoulder(raw,cb){
 const w=raw.width,h=raw.height,d=raw.getContext("2d").getImageData(0,0,w,h).data;
 const ys=[];for(const x of [.10,.14,.18,.82,.86,.90]){const xi=Math.round(cb[0]+x*(cb[2]-1));for(let y=cb[1];y<cb[1]+cb[3];y++){if(d[(y*w+xi)*4+3]>170){ys.push(y);break;}}}
 ys.sort((a,b)=>a-b);return ys[Math.floor(ys.length/2)]||cb[1]+cb[3]*.28;
}
function drawTailoredGarment(g,cloth,cb,front,top,target,width,shoulder,N){
 // Piecewise placement: neckline, shoulder seam and lower torso are
 // anchored separately. Preserve the garment's vertical fabric grain.
 const x=(N-width)/2,base=cb[1],end=cb[1]+cb[3],shoulderSrc=garmentShoulder(cloth,cb);
 const naturalShoulder=top+(shoulderSrc-base)*(width/cb[2]);
 const fittedShoulder=clamp(shoulder,naturalShoulder-N*.024,naturalShoulder+N*.024);
 const points=[[base,top],[front,target],[shoulderSrc,fittedShoulder]].sort((a,b)=>a[0]-b[0]);
 const cleaned=[];for(const p of points){if(cleaned.length&&p[0]-cleaned.at(-1)[0]<3)continue;const py=cleaned.length?Math.max(cleaned.at(-1)[1]+3,p[1]):p[1];cleaned.push([p[0],py]);}
 cleaned.push([end,N+1]);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 for(let k=0;k<cleaned.length-1;k++){const [sy,dy]=cleaned[k],[ey,ey2]=cleaned[k+1];if(ey<=sy||ey2<=dy)continue;
  // Tiny overlap prevents seams caused by independent raster samples.
  g.drawImage(cloth,cb[0],sy,cb[2],Math.min(end-sy,ey-sy+1),x,dy,width,ey2-dy+1);
 }
}
function cohesiveGarment(garment,p,N){
 const result=makeCanvas(N,N),g=result.getContext("2d");
 // Older hand-painted portraits have softer texture; keep the original
 // fabric details but harmonize their lighting and local contrast.
 g.filter=p.hd?"saturate(.98) contrast(.98)":"saturate(.90) contrast(.94)";g.drawImage(garment,0,0);g.filter="none";
 if(!p.hd){g.globalAlpha=.22;g.filter="blur("+Math.max(.45,N*.00075)+"px)";g.drawImage(garment,0,0);g.filter="none";g.globalAlpha=1;}
 g.globalCompositeOperation="source-atop";
 const light=g.createLinearGradient(.12*N,.53*N,.88*N,N);light.addColorStop(0,"rgba(255,225,211,.065)");light.addColorStop(.48,"rgba(255,225,211,0)");light.addColorStop(1,"rgba(49,26,47,.09)");g.fillStyle=light;g.fillRect(0,0,N,N);g.globalCompositeOperation="source-over";return result;
}
function integratedNeck(g,portrait,face,hd,N,offset=0){
 const ctx=portrait.getContext("2d"),w=portrait.width,h=portrait.height;
 const y=(hd?.554:.611)+offset*.6,top=(hd?.503:.555)+offset*.6;
 const points=[.425,.455,.485,.515,.545,.575],colors=points.map(x=>{
  const v=[];for(const dy of [-.012,-.006,0,.006]){const p=ctx.getImageData(Math.round(w*x),Math.round(h*(y+dy)),1,1).data;if(p[3]>220&&p[0]-p[1]>16&&p[0]-p[2]>24)v.push([...p]);}
  if(!v.length){const p=ctx.getImageData(Math.round(w*.5),Math.round(h*(y-.018)),1,1).data;v.push([...p]);}
  return [0,1,2].map(k=>Math.round(v.reduce((sum,p)=>sum+p[k],0)/v.length));
 });
 const half=face===0||face===2?.094:.106;
 g.save();g.beginPath();g.moveTo((.5-half)*N,top*N);g.lineTo((.5+half)*N,top*N);
 g.bezierCurveTo((.5+half)*N,(top+.105)*N,.665*N,.79*N,.69*N,.96*N);
 g.lineTo(.31*N,.96*N);g.bezierCurveTo(.335*N,.79*N,(.5-half)*N,(top+.105)*N,(.5-half)*N,top*N);g.closePath();g.clip();
 const grad=g.createLinearGradient(.38*N,0,.62*N,0);colors.forEach((rgb,i)=>grad.addColorStop(i/(colors.length-1),"rgb("+rgb.join(",")+")"));
 g.fillStyle=grad;g.fillRect(.30*N,top*N,.40*N,N);
 const shade=g.createLinearGradient(0,top*N,0,(top+.24)*N);shade.addColorStop(0,"rgba(55,24,30,.28)");shade.addColorStop(.50,"rgba(55,24,30,.05)");shade.addColorStop(1,"rgba(255,221,196,.07)");g.fillStyle=shade;g.fillRect(.30*N,top*N,.40*N,N);g.restore();
}
modularAvatarTile=async function(look,outfit,hair,size=AVATAR_HD_SIZE,skin="natural"){
 try{
  const {face,style}=modularParts(look),p=await portraitTone(face,style,hair,skin),N=avatarResolution(size),c=makeCanvas(N,N),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
  if(+outfit===0){g.drawImage(p.whole,0,0,N,N);return c;}
  const {image:cloth,bounds:cb,front,source}=await naturalGarment(+outfit);
  const high=HIGH_COLLARS.has(source),landmark=shoulderLandmarks(p,face);
  const width=landmark.width*N,scale=width/cb[2];
  const exposed=clamp((front-cb[1])/cloth.height,.025,.45);
  const target=(p.hd?.593:.651)+(p.neckOffset||0)+(high?-.018:.016)+Math.max(0,exposed-.14)*.34;
  const top=target*N-(front-cb[1])*scale;
  integratedNeck(g,p.whole,face,p.hd,N,p.neckOffset);g.drawImage(p.head,0,0,N,N);
  // Place the collar at its actual front edge; retain shoulder width and
  // extend the lower garment to the portrait boundary if needed.
  const rawGarment=makeCanvas(N,N),gg=rawGarment.getContext("2d");
  drawTailoredGarment(gg,cloth,cb,front,top,target*N,width,landmark.shoulder*N,N);
  const garment=cohesiveGarment(rawGarment,p,N);
  // Contact shadow on exposed neck and skin just beyond collar. The shadow
  // is clipped to the painted body, so it never floats on the background.
  const collarShadow=makeCanvas(N,N),cg=collarShadow.getContext("2d");
  cg.filter="blur("+Math.max(1,N*.008)+"px)";cg.drawImage(garment,0,-N*.004);cg.filter="none";
  cg.globalCompositeOperation="source-in";cg.fillStyle="rgba(45,22,30,.19)";cg.fillRect(0,0,N,N);
  g.save();g.globalCompositeOperation="source-atop";g.drawImage(collarShadow,0,0);g.restore();
  g.drawImage(garment,0,0);
  // Foreground locks may overlap the new garment only where fabric exists.
  // Rear hair has already been covered by the opaque collar and shoulders.
  const frontLayer=makeCanvas(N,N),fg=frontLayer.getContext("2d");
  fg.drawImage(p.locks,0,0,N,N);fg.globalCompositeOperation="destination-in";fg.drawImage(garment,0,0);
  const shadow=makeCanvas(N,N),sg=shadow.getContext("2d");
  sg.filter="blur("+Math.max(1,N*.003)+"px)";sg.drawImage(frontLayer,N*.004,N*.006);
  sg.filter="none";sg.globalCompositeOperation="source-in";sg.fillStyle="rgba(34,18,27,.29)";sg.fillRect(0,0,N,N);
  sg.globalCompositeOperation="destination-in";sg.drawImage(garment,0,0);
  g.drawImage(shadow,0,0);g.drawImage(frontLayer,0,0);
  return c;
 }catch(err){console.warn("Integrated avatar unavailable; preserving existing avatar.",err);return avatarRenderSize(await integratedFallback(look,outfit,hair),size);}
};

