/* Runtime alpha mask for the player's own studio photograph. No upload or remote data. */
const avatarCutoutCache=new Map(),avatarMaskCache=new Map();
function avatarBackgroundMask(canvas){
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext("2d"),px=ctx.getImageData(0,0,w,h).data;
 const avg=(y,x1,x2)=>{let r=0,g=0,b=0,n=0;for(let x=x1;x<x2;x++){const p=(y*w+x)*4;r+=px[p];g+=px[p+1];b+=px[p+2];n++}return [r/n,g/n,b/n]};
 const edges=[],strip=Math.max(2,Math.round(w*.035));
 for(let y=0;y<h;y++)edges.push([avg(y,2,2+strip),avg(y,w-2-strip,w-2)]);
 // Most studio walls share a muted brown chromaticity but vary slightly in exposure.
 const diff=(i,rgb)=>{const k=i*4,r=px[k],g=px[k+1],b=px[k+2];const dr=r-rgb[0],dg=g-rgb[1],db=b-rgb[2];return Math.sqrt(dr*dr+dg*dg+db*db)};
 const top=edges[Math.round(h*.05)],mid=edges[Math.round(h*.5)];
 const wall=(i)=>{const y=Math.floor(i/w);return Math.min(diff(i,edges[y][0]),diff(i,edges[y][1]),diff(i,top[0]),diff(i,top[1]),diff(i,mid[0]),diff(i,mid[1]))};
 const n=w*h,mask=new Uint8Array(n),queue=new Int32Array(n);let front=0,tail=0;
 const test=(i,threshold)=>{if(i<0||i>=n||mask[i]||wall(i)>threshold)return;mask[i]=1;queue[tail++]=i};
 for(let x=0;x<w;x++){test(x,23);test((h-1)*w+x,18)}
 for(let y=0;y<h;y++){test(y*w,25);test(y*w+w-1,25)}
 // Only remove pixels connected to the exterior. Never erase isolated areas in the face or clothing.
 while(front<tail){const i=queue[front++],x=i%w;if(x>0)test(i-1,22);if(x<w-1)test(i+1,22);test(i-w,22);test(i+w,22)}
 // Anti-alias the boundary, avoiding a visible hard brown fringe.
 const alpha=new Uint8Array(n);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(mask[i]){alpha[i]=0;continue}
  let count=0,k=0;for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++){count+=mask[yy*w+xx];k++}
  alpha[i]=count?Math.max(50,Math.round(255*(1-count/k))):255;
 }
 return alpha;
}
function avatarSpriteURL(look,outfit,hair){
 const key=[look,outfit,hairOf(hair)].join(":");
 if(!avatarCutoutCache.has(key)){
  if(avatarCutoutCache.size>=35)avatarCutoutCache.delete(avatarCutoutCache.keys().next().value);
  const p=(async()=>{
   const styled=await avatarTile(look,outfit,hair),maskKey=look+":"+outfit;
   let mask=avatarMaskCache.get(maskKey);
   if(!mask){const original=await avatarTile(look,outfit,"natural");mask=avatarBackgroundMask(original);if(avatarMaskCache.size>=42)avatarMaskCache.delete(avatarMaskCache.keys().next().value);avatarMaskCache.set(maskKey,mask)}
   const ctx=styled.getContext("2d"),image=ctx.getImageData(0,0,styled.width,styled.height),px=image.data;
   for(let i=0;i<mask.length;i++)px[i*4+3]=Math.min(px[i*4+3],mask[i]);ctx.putImageData(image,0,0);
   return styled.toDataURL("image/png");
  })();avatarCutoutCache.set(key,p);p.catch(()=>avatarCutoutCache.delete(key));
 }
 return avatarCutoutCache.get(key);
}
function hydrateSceneAvatar(node){
 const {avatarLook,avatarOutfit,avatarHair}=node.dataset;
 avatarSpriteURL(+avatarLook,+avatarOutfit,avatarHair).then(url=>{
  if(!node.isConnected||node.dataset.avatarHair!==avatarHair)return;
  node.style.backgroundImage="url('"+url+"')";node.style.backgroundSize="100% 100%";node.style.backgroundPosition="center";node.dataset.spriteReady="true";node.dataset.recolored="true";
 }).catch(()=>{if(node.isConnected)node.dataset.spriteReady="false"});
}
