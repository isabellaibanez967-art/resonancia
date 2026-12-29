/* Portraits with the hair painted into the original illustration. Existing
   look indices, color identifiers and outfit indices remain unchanged. */
const integratedFallback=modularAvatarTile;
const integratedCache=new Map();
const integratedRawCache=new Map();
const HD_AVATAR_STYLES=new Map([[0,0],[1,1],[4,2],[5,3]]);
const HD_AVATAR_SHEETS=["assets/real/hd-avatar-fem.webp","assets/real/hd-avatar-masc.webp"];
function integratedPortrait(face,style){
 const gender=face===0||face===2?0:1,atlas=gender*2+Math.floor(style/16),cell=style%16,key=atlas+":"+cell;
 if(!integratedRawCache.has(key)){
  const hd=HD_AVATAR_STYLES.get(style),src=globalThis.RESONANCIA_PORTRAITS?.[atlas];
  if(!src)throw Error("Missing illustrated portrait atlas");
  const legacy=()=>loadPhoto(src).then(im=>cropPhoto(im,cell,4,4));
  const task=hd===undefined?legacy():loadPhoto(HD_AVATAR_SHEETS[gender]).then(im=>cropPhoto(im,hd,2,2)).catch(legacy);
  integratedRawCache.set(key,task);task.catch(()=>integratedRawCache.delete(key));
 }
 return integratedRawCache.get(key);
}
function portraitMasks(src){
 const W=src.width,H=src.height,g=src.getContext("2d"),pixels=g.getImageData(0,0,W,H),p=pixels.data;
 const hair=new Float32Array(W*H),skin=new Float32Array(W*H),seen=new Uint8Array(W*H),queue=new Int32Array(W*H);
 // The production atlases were drawn with a saturated teal hair key. Keep
 // the painter's original luminance; only select the connected hair pixels.
 const score=new Float32Array(W*H);
 for(let i=0;i<W*H;i++){const j=i*4,r=p[j],v=p[j+1],b=p[j+2],x=(i%W)/W,y=Math.floor(i/W)/H;if(p[j+3]<15)continue;
  score[i]=clamp((Math.min(v,b)-r+1)/6,0,1);
  if(x>.22&&x<.78&&y>.15&&y<.72)skin[i]=clamp((r-v-13)/16,0,1)*clamp((r-b-24)/17,0,1)*clamp((r-62)/55,0,1);
 }
 let a=0,z=0;
 for(let y=0;y<Math.floor(H*.29);y++)for(let x=0;x<W;x++){const i=y*W+x;if(score[i]>.42&&!seen[i]){queue[z++]=i;seen[i]=1;}}
 while(a<z){const i=queue[a++],x=i%W;hair[i]=score[i];
  for(const n of [x?i-1:-1,x<W-1?i+1:-1,i-W,i+W]){if(n<0||n>=W*H||seen[n]||score[n]<.09)continue;seen[n]=1;queue[z++]=n;}
 }
 // Smooth fringe antialiasing without bringing in eyes or the background.
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(hair[i]===0&&score[i]>.05){
  const m=Math.max(hair[i-1],hair[i+1],hair[i-W],hair[i+W]);hair[i]=Math.min(score[i],m*.6);
 }}
 // Catch fine teal fringe strands disconnected by very dark linework, but preserve iris pixels.
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,j=i*4,xx=x/W,yy=y/H;if(p[j+3]<12||score[i]<.33)continue;
  const eyeBand=xx>.30&&xx<.70&&yy>.295&&yy<.43;
  const near=Math.max(hair[i-1],hair[i+1],hair[i-W],hair[i+W]);
  if(!eyeBand||near>.60)hair[i]=Math.max(hair[i],Math.min(score[i]*1.25,eyeBand?near*.9:1));
 }
 return {pixels,hair,skin};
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
  case 3: case 11:left=right=true;lo=.19;hi=.405;break;
  case 5:left=right=hd||fem;lo=.245;hi=.435;break;
  case 8:case 9:left=true;lo=.075;hi=.445;break;
  case 10:left=right=true;lo=.08;hi=.425;break;
  case 19:left=true;lo=.25;hi=.445;break;
  case 28:left=right=fem;lo=.19;hi=.43;break;
  default:return 0;
 }
 const feather=.023,band=t=>clamp((t-lo)/feather,0,1)*clamp((hi-t)/feather,0,1);
 const start=hd?.535:.60;
 return Math.max(left?band(x):0,right?band(1-x):0)*clamp((y-start)/.05,0,1);
}
function portraitTone(face,style,color){
 const key=face+":"+style+":"+hairOf(color);
 if(integratedCache.has(key))return integratedCache.get(key);
 const task=integratedPortrait(face,style).then(src=>{
  const W=src.width,H=src.height,{pixels,hair,skin}=portraitMasks(src),p=pixels.data;
  const whole=makeCanvas(W,H),head=makeCanvas(W,H),locks=makeCanvas(W,H),wg=whole.getContext("2d"),hg=head.getContext("2d"),lg=locks.getContext("2d");
  const headPixels=hg.createImageData(W,H),locksPixels=lg.createImageData(W,H),hp=headPixels.data,lp=locksPixels.data;
  const rgb=hairInfo(color).rgb||[106,65,48],tone=face===2?[.70,.62,.56]:face===1?[.92,.85,.78]:[1,1,1];
  for(let i=0;i<W*H;i++){
   const j=i*4,r=p[j],g=p[j+1],b=p[j+2],x=(i%W)/W,y=Math.floor(i/W)/H,alpha=p[j+3],hm=hair[i],sm=skin[i];
   let rr=r,gg=g,bb=b;
   if(hm>0){
    const lum=(.2126*r+.7152*g+.0722*b)/255,m=.12+1.70*Math.pow(lum,.85),hi=.25*Math.pow(Math.max(0,(lum-.43)/.57),1.3);
    const c=[r,g,b].map((v,k)=>v*(1-hm)+clamp(rgb[k]*m*(1-hi)+255*hi,0,255)*hm);
    [rr,gg,bb]=c;
   }else if(sm>0){rr=r*(1-sm+sm*tone[0]);gg=g*(1-sm+sm*tone[1]);bb=b*(1-sm+sm*tone[2]);}
   // The two male variants differ in iris shade; color the blue iris only,
   // never a connected fringe. Position is limited to the eye band.
   if(face===1&&hm<.1&&y>.31&&y<.44&&x>.32&&x<.68&&b>r+13&&g>r+5&&alpha>160){rr=clamp(r*.65+65,0,255);gg=clamp(g*.66+30,0,255);bb=b*.45;}
   p[j]=rr;p[j+1]=gg;p[j+2]=bb;
   // Keep the original chin, then only skin inside the neck. Never retain
   // cream cloth, gold piping or the old ruffled collar under a new outfit.
   const hd=W>=600,edge=hd?.542:.598,neckMax=hd?.625:.676;
   let hkeep=1;
   if(y>edge){
    const center=1-Math.min(1,Math.abs(x-.5)/.125);
    const limit=edge+.021+.035*center;
    const chroma=clamp((r-g-21)/13,0,1)*clamp((r-b-29)/16,0,1);
    const neck=chroma*clamp((limit-y)/.010,0,1)*clamp((.119-Math.abs(x-.5))/.014,0,1);
    const band=clamp((edge+.012-y)/.012,0,1);
    hkeep=Math.max(hm,neck,band);
    if(y>neckMax)hkeep=hm;
    // Exclude old garment-edge chroma and detached strands at the lower
    // outside edges, where the original uniform reached farther than the new one.
    const lower=clamp((y-(hd?.73:.80))/.17,0,1),margin=.025+.10*lower;
    if(lower>0)hkeep*=clamp((Math.min(x,1-x)-margin)/.025,0,1);
   }
   hp[j]=rr;hp[j+1]=gg;hp[j+2]=bb;hp[j+3]=Math.round(alpha*hkeep);
   lp[j]=rr;lp[j+1]=gg;lp[j+2]=bb;lp[j+3]=Math.round(alpha*hm*frontHairDepth(face,style,W>=600,x,y));
  }
  wg.putImageData(pixels,0,0);hg.putImageData(headPixels,0,0);lg.putImageData(locksPixels,0,0);
  return {whole,head,locks,hd:W>=600};
 });
 if(integratedCache.size>=28)integratedCache.delete(integratedCache.keys().next().value);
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
function naturalGarment(outfit){
 if(NATURAL_GARMENTS.has(outfit))return NATURAL_GARMENTS.get(outfit);
 const source=outfit>=60?(outfit%2?48:36):outfit,slot=source%20,kind=source>=40?"femClothes":source>=20?"extraClothes":"clothes";
 const task=modularLayer(kind,slot,4,5).then(raw=>{
  const c=makeCanvas(raw.width,raw.height),g=c.getContext("2d");g.drawImage(raw,0,0);
  const cb=layerBounds(raw),w=c.width,h=c.height,by=cb[1],depth=NATURAL_NECK_DEPTH[source],v=NATURAL_NECK_V.has(source);
  if(outfit>=60){const shades=[[42,71,122],[88,45,119],[25,110,107]],rgb=shades[Math.floor((outfit-60)/2)]||shades[0],im=g.getImageData(0,0,w,h),p=im.data;for(let i=0;i<p.length;i+=4){if(p[i+3]<15)continue;const lum=(p[i]*.213+p[i+1]*.715+p[i+2]*.072)/255;if(lum>.72&&Math.max(p[i],p[i+1],p[i+2])-Math.min(p[i],p[i+1],p[i+2])<45)continue;const factor=.22+1.6*lum,hi=Math.max(0,(lum-.45)/.55)*.5;for(let k=0;k<3;k++)p[i+k]=clamp(rgb[k]*factor*(1-hi)+255*hi,0,255)}g.putImageData(im,0,0);}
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
function integratedNeck(g,portrait,face,hd,N){
 const ctx=portrait.getContext("2d"),w=portrait.width,h=portrait.height;
 const y=hd?.554:.611,top=hd?.503:.555;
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
modularAvatarTile=async function(look,outfit,hair,size=AVATAR_HD_SIZE){
 try{
  const {face,style}=modularParts(look),p=await portraitTone(face,style,hair),N=avatarResolution(size),c=makeCanvas(N,N),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
  if(+outfit===0){g.drawImage(p.whole,0,0,N,N);return c;}
  const {image:cloth,bounds:cb,front,source}=await naturalGarment(+outfit);
  const fem=face===0||face===2,high=HIGH_COLLARS.has(source);
  const width=(fem?.925:.985)*N,scale=width/cb[2],height=cb[3]*scale;
  const exposed=clamp((front-cb[1])/cloth.height,.025,.45);
  const target=(p.hd?.593:.651)+(high?-.018:.016)+Math.max(0,exposed-.14)*.39;
  const top=target*N-(front-cb[1])*scale;
  integratedNeck(g,p.whole,face,p.hd,N);g.drawImage(p.head,0,0,N,N);
  // Place the collar at its actual front edge; retain shoulder width and
  // extend the lower garment to the portrait boundary if needed.
  const garment=makeCanvas(N,N),gg=garment.getContext("2d");
  gg.imageSmoothingEnabled=true;gg.imageSmoothingQuality="high";
  gg.drawImage(cloth,...cb,(N-width)/2,top,width,Math.max(height,N-top));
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

