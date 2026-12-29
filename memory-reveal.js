/* Revelación de recuerdos personalizados: el álbum se escribe antes de mostrar la recompensa. */
const memoryRevealQueue=[];
let memoryRevealDialog=null,memoryRevealScheduled=false,memoryRevealReturn=null,memoryRevealOpenAlbum=false;
function queueMemoryReveal(memory){
 memoryRevealQueue.push({...memory});
 if(!memoryRevealScheduled){memoryRevealScheduled=true;queueMicrotask(()=>{memoryRevealScheduled=false;showMemoryReveal()})}
}
function showMemoryReveal(){
 if(memoryRevealDialog?.open||!memoryRevealQueue.length)return;
 const m=memoryRevealQueue.shift(),category=memoryCategory(MOMENTS[m.id]),dialog=document.createElement("dialog");
 memoryRevealReturn=document.activeElement;memoryRevealDialog=dialog;
 dialog.className="memory-reveal";dialog.setAttribute("aria-labelledby","memory-reveal-title");
 dialog.innerHTML='<div class="memory-reveal-inner"><div class="memory-reveal-head"><span aria-hidden="true">'+(category==="friend"?"✧":"♡")+'</span><div><p>'+ (category==="friend"?"Ilustración de amistad desbloqueada":category==="romance"?"Ilustración romántica desbloqueada":"Recuerdo desbloqueado")+'</p><h2 id="memory-reveal-title">'+safe(m.title)+'</h2></div></div><div class="memory-reveal-art">'+memoryView(m)+'</div><p class="memory-reveal-caption">'+safe(m.name)+' · '+safe(PERSON[m.route].name)+'</p><p class="memory-reveal-saved" role="status">✓ Guardado automáticamente en tu álbum</p><div class="memory-reveal-actions"><button class="btn ghost" data-memory-reveal="album">'+ (memoryRevealQueue.length?"Ver álbum después":"Ver álbum")+'</button><button class="btn primary" data-memory-reveal="continue" autofocus>'+ (memoryRevealQueue.length?"Ver siguiente ilustración":"Continuar")+'</button></div></div>';
 let viewAlbum=false;
 dialog.addEventListener("click",e=>{const b=e.target.closest("[data-memory-reveal]");if(!b)return;viewAlbum=b.dataset.memoryReveal==="album";dialog.close()});
 dialog.addEventListener("close",()=>{dialog.remove();memoryRevealDialog=null;if(viewAlbum)memoryRevealOpenAlbum=true;if(memoryRevealQueue.length)showMemoryReveal();else if(memoryRevealOpenAlbum){memoryRevealOpenAlbum=false;sub("gallery")}else if(memoryRevealReturn?.isConnected)memoryRevealReturn.focus();else app.querySelector(".dialog .continuation button, .dialog .choices button, .game .hud button")?.focus()},{once:true});
 document.body.append(dialog);dialog.showModal();hydrateAvatarColors(dialog);hydrateNewArt(dialog);
}
