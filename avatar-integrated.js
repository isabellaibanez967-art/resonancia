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
   let hkeep=1;
   if(y>.565){
    // Below the lower jaw keep naturally painted skin and the original
    // locks; the maroon sample uniform is not part of the head.
    let s=sm;
    if(i%W>0&&i%W<W-1&&i>=W&&i<W*(H-1)){s=Math.max(s,skin[i-1]*.75,skin[i+1]*.75,skin[i-W]*.75,skin[i+W]*.75)}
    const neckEnd=W>=600?.633:.648,neckStart=W>=600?.609:.618;
    const neck=x>.37&&x<.63&&y<neckEnd?s*clamp((neckEnd-y)/(neckEnd-neckStart),0,1):0;
    hkeep=Math.max(hm,neck);
    if(y<(W>=600?.577:.595)&&x>.27&&x<.73)hkeep=Math.max(hkeep,clamp(((W>=600?.577:.595)-y)/.022,0,1));
   }
   hp[j]=rr;hp[j+1]=gg;hp[j+2]=bb;hp[j+3]=Math.round(alpha*hkeep);
   lp[j]=rr;lp[j+1]=gg;lp[j+2]=bb;lp[j+3]=Math.round(alpha*hm);
  }
  wg.putImageData(pixels,0,0);hg.putImageData(headPixels,0,0);lg.putImageData(locksPixels,0,0);
  return {whole,head,locks,hd:W>=600};
 });
 if(integratedCache.size>=28)integratedCache.delete(integratedCache.keys().next().value);
 integratedCache.set(key,task);task.catch(()=>integratedCache.delete(key));return task;
}
function integratedNeck(g,portrait,fit,N){
 const ctx=portrait.getContext("2d"),w=portrait.width,h=portrait.height;
 let rgb=[188,131,102];
 const tones=[];for(const y of [.595,.605,.612])for(const x of [.47,.50,.53]){const p=ctx.getImageData(Math.floor(w*x),Math.floor(h*y),1,1).data;if(p[3]>160&&p[0]-p[1]>16&&p[0]-p[2]>24)tones.push([p[0],p[1],p[2]])}if(tones.length){rgb=[0,1,2].map(k=>Math.round(tones.reduce((sum,t)=>sum+t[k],0)/tones.length));}
 const shade=f=>`rgb(${rgb.map(v=>Math.round(v*f)).join(",")})`,grad=g.createLinearGradient(0,.555*N,0,.88*N);grad.addColorStop(0,shade(.91));grad.addColorStop(.32,shade(.99));grad.addColorStop(1,shade(1.025));
 g.fillStyle=grad;g.beginPath();g.moveTo(.407*N,.575*N);g.lineTo(.593*N,.575*N);g.bezierCurveTo(.60*N,.68*N,.64*N,.75*N,.66*N,.9*N);g.lineTo(.34*N,.90*N);g.bezierCurveTo(.36*N,.75*N,.40*N,.68*N,.407*N,.575*N);g.closePath();g.fill();
 g.save();g.clip();const side=g.createLinearGradient(.36*N,0,.64*N,0);side.addColorStop(0,"rgba(65,26,32,.16)");side.addColorStop(.28,"rgba(65,26,32,.02)");side.addColorStop(.65,"rgba(255,227,207,.055)");side.addColorStop(1,"rgba(65,26,32,.14)");g.fillStyle=side;g.fillRect(.33*N,.55*N,.34*N,.35*N);g.restore();
}
modularAvatarTile=async function(look,outfit,hair){
 try{
  const {face,style}=modularParts(look),p=await portraitTone(face,style,hair),N=p.hd?820:640,c=makeCanvas(N,N),g=c.getContext("2d");g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
  if(+outfit===0){g.drawImage(p.whole,0,0,N,N);return c;}
  const fit=FACE_FIT[face],{image:cloth,bounds:cb}=await fittedGarmentLayer(+outfit);
  integratedNeck(g,p.whole,fit,N);g.drawImage(p.head,0,0,N,N);
  const high=HIGH_COLLARS.has(+outfit),width=fit.width*N,scale=width/cb[2],height=cb[3]*scale,top=clamp(fit.top-(high?.020:0)+(p.hd?.003:0),.575,.625)*N;
  // Garment registration uses the actual alpha bounds and neckline. Long hair is reapplied in front.
  g.drawImage(cloth,...cb,(N-width)/2,top,width,height);
  // Repaint only long locks that are drawn naturally across the shoulders.
  g.save();g.beginPath();g.rect(0,top,N,N-top);g.clip();g.drawImage(p.locks,0,0,N,N);g.restore();
  return c;
 }catch(err){console.warn("Integrated avatar unavailable; preserving existing avatar.",err);return integratedFallback(look,outfit,hair);}
};
