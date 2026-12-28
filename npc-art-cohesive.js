/* These transparent illustrated atlas entries supersede the previous photographic portraits. */
const illustratedNpcAtlases=Object.create(null);
function registerNpcAtlas(group,src,ids){
 illustratedNpcAtlases[group]=src;
 document.documentElement.style.setProperty("--npc-"+group,'url("'+src+'")');
 ids.forEach((id,cell)=>{NEW_ART[id]={src,cell,cols:4,rows:4,illustrated:true,group}});
}
const originalNewArtStyle=newArtStyle;
newArtStyle=function(id){const a=NEW_ART[id];if(!a?.illustrated)return originalNewArtStyle(id);return "background-image:var(--npc-"+a.group+");background-size:400% 400%;background-position:"+(a.cell%4*100/3)+"% "+(Math.floor(a.cell/4)*100/3)+"%;background-repeat:no-repeat;";};
hydrateNewArt=function(root){for(const el of root.querySelectorAll(".portrait")){const id=Object.keys(NEW_ART).find(id=>el.classList.contains(id));if(!id)continue;const a=NEW_ART[id];if(a.illustrated){el.classList.add("illustrated-npc");el.style.setProperty("background-image","var(--npc-"+a.group+")","important");el.style.setProperty("background-size","400% 400%","important");el.style.setProperty("background-position",(a.cell%4*100/3)+"% "+(Math.floor(a.cell/4)*100/3)+"%","important");el.style.setProperty("background-repeat","no-repeat","important")}else el.style.cssText+=";"+newArtStyle(id)}};
const previousMemoryNpcStyle=memoryNpcStyle;
memoryNpcStyle=function(id){return NEW_ART[id]?.illustrated?newArtStyle(id):previousMemoryNpcStyle(id)};
const previousFriendPortrait=friendPortrait;
friendPortrait=function(n){const id="friend_"+n.id;if(!NEW_ART[id]?.illustrated)return previousFriendPortrait(n);return '<span class="social-monogram" role="img" aria-label="'+safe(n.name)+'" style="'+newArtStyle(id)+'border-radius:12px;width:92px;height:92px;flex:none;background-color:#e5d5e6;border:1px solid #c9a67a"></span>'};
