/* Optional cloud backup. All local data stays local until the player chooses to upload. */
const ResonanciaCloud=(()=>{
 "use strict";
 const base="https://ymssqufnxiuiwqyeavts.supabase.co", key="sb_publishable_eDX58d00lH4bOR_FADqbeg_BGGtUwtS";
 let session=null,rows=[],busy=false,message="",auto=false,timer=null,synced=null;
 const label=s=>safe(String(s??""));
 async function request(path,method="GET",data,auth=false,prefer){
  const headers={"apikey":key,"Accept":"application/json"};
  if(data!==undefined)headers["Content-Type"]="application/json";
  if(auth){if(!session?.access_token)throw Error("Iniciá sesión primero.");headers.Authorization="Bearer "+session.access_token}
  if(prefer)headers.Prefer=prefer;
  const res=await fetch(base+path,{method,headers,...(data!==undefined?{body:JSON.stringify(data)}:{}),cache:"no-store"});
  let value=null;try{value=await res.json()}catch{}
  if(!res.ok){if(res.status===401&&auth){session=null;auto=false;synced=null;rows=[];throw Error("La sesión venció. Volvé a entrar; tu partida local no se modificó.")}throw Error(res.status===409?"Otra copia cambió. Actualizá la lista antes de guardar.":res.status===429?"Demasiados intentos. Esperá unos minutos.":auth?"No se pudo completar el guardado en la nube.":"No se pudo iniciar sesión o crear la cuenta. Verificá tus datos y el correo de confirmación.")}
  return value;
 }
 function route(name,revision){const q=new URLSearchParams({character_name:"eq."+name});if(revision!==undefined)q.set("revision","eq."+revision);return "/rest/v1/resonancia_saves?"+q}
 async function list(){rows=await request("/rest/v1/resonancia_saves?select=character_name,revision,updated_at&order=updated_at.desc&limit=100","GET",undefined,true)||[]}
 function syncView(){if(typeof screen!=="undefined"&&screen==="backup"){const el=document.getElementById("cloud-save-panel");if(el)el.outerHTML=markup()}}
 function say(s){message=s;syncView()}
 function markup(){
 const title='<section id="cloud-save-panel" class="panel" style="margin-top:18px"><h2>Guardado en la nube</h2><p class="muted">Opcional y gratuito dentro de los límites del servicio. Tu partida sigue guardándose localmente. Si guardás en la nube, Isa podrá consultar tu avatar, progreso y recuerdos para preparar recompensas personalizadas. <a href="privacidad.html">Privacidad</a>.</p>';
 const status='<p role="status" aria-live="polite" class="muted">'+label(message)+'</p>';
 const disabled=busy?" disabled":"";
 if(!session)return title+'<label class="field">Correo electrónico<input id="cloud-email" type="email" autocomplete="email" maxlength="254"></label><label class="field">Contraseña (mínimo 8 caracteres)<input id="cloud-password" type="password" autocomplete="current-password" minlength="8" maxlength="128"></label><div class="heroactions"><button type="button" class="btn primary" data-cloud="login"'+disabled+'>Entrar</button><button type="button" class="btn ghost" data-cloud="register"'+disabled+'>Crear cuenta</button></div>'+status+'</section>';
 return title+'<p>Sesión iniciada · '+label(session.user?.email||"Cuenta privada")+'</p><div class="heroactions"><button type="button" class="btn primary" data-cloud="save"'+disabled+'>Guardar mi partida actual</button><button type="button" class="btn ghost" data-cloud="refresh"'+disabled+'>Actualizar lista</button><button type="button" class="btn ghost" data-cloud="logout"'+disabled+'>Cerrar sesión</button></div><label style="display:flex;gap:10px;align-items:center;margin:16px 0"><input type="checkbox" id="cloud-auto" '+(auto?'checked':'')+(synced&&!busy?'':' disabled')+'> Guardar automáticamente durante esta sesión (después del primer guardado)</label><h3>Mis copias en la nube</h3>'+(!rows.length?'<p class="muted">Todavía no hay copias.</p>':rows.map((r,i)=>'<div style="border-top:1px solid #bbb5;padding:12px 0"><strong>'+label(r.character_name)+'</strong><p class="muted">'+label(new Date(r.updated_at).toLocaleString("es-UY"))+'</p><div class="heroactions"><button type="button" class="btn ghost small" data-cloud="restore" data-cloud-row="'+i+'"'+disabled+'>Recuperar copia</button><button type="button" class="btn ghost small" data-cloud="delete" data-cloud-row="'+i+'"'+disabled+'>Eliminar copia de la nube</button></div></div>').join(""))+status+'</section>';
 }
 async function authenticate(kind,email,password){
 if(!email||!email.includes("@")||password.length<8)throw Error("Ingresá un correo válido y una contraseña de al menos 8 caracteres.");
 const result=await request(kind==="register"?"/auth/v1/signup":"/auth/v1/token?grant_type=password","POST",{email,password});
 if(!result?.access_token){message="Revisá tu correo y confirmá la cuenta. Después volvé al juego e iniciá sesión.";return}
 session=result;await list();message="Cuenta conectada. Elegí Guardar mi partida actual para subir una copia voluntariamente.";
 }
 async function upload(automatic=false){
 if(!state||!session)throw Error("Necesitás una partida activa y una sesión iniciada.");
 const payload=SaveSystem.pack(state,unlocked,getMemoryList().filter(m=>m.name===state.name));
 const name=payload.state.name;
 if(new TextEncoder().encode(JSON.stringify(payload)).length>SaveSystem.maxBytes)throw Error("La copia supera 2 MB. Descargá una copia local.");
 let row;
 if(automatic){if(!synced||synced.name!==name||synced.user!==session.user.id){auto=false;synced=null;throw Error("Guardado automático pausado: cambió el personaje. Guardá manualmente.")}row={character_name:name,revision:synced.revision}}
 else{await list();row=rows.find(x=>x.character_name===name);if(row&&!confirm("Ya existe una copia de "+name+" en la nube. ¿Reemplazarla con la partida de este dispositivo?"))return}
 const updated_at=new Date().toISOString();
 const body=row?{payload,updated_at,revision:row.revision+1}:{user_id:session.user.id,character_name:name,payload,updated_at,revision:1};
 const result=await request(row?route(name,row.revision):"/rest/v1/resonancia_saves",row?"PATCH":"POST",body,true,"return=representation");
 if(!Array.isArray(result)||result.length!==1){auto=false;synced=null;throw Error("La copia cambió en otro dispositivo. No se sobrescribió; actualizá la lista.")}
 synced={name,user:session.user.id,revision:result[0].revision};
 await list();message="Copia de "+name+" guardada en la nube.";
 }
 async function restore(row){
 if(!row)return;
 const result=await request(route(row.character_name,row.revision)+"&select=payload","GET",undefined,true);
 if(!result?.[0]?.payload)throw Error("La copia ya no está disponible o cambió. Actualizá la lista.");
 const restored=SaveSystem.parse(JSON.stringify(result[0].payload));
 if(!restored.state)throw Error("La copia no contiene una partida activa.");
 if(!confirm("¿Recuperar la partida de "+row.character_name+"? Se sustituirá la historia activa de este navegador. Los recuerdos locales se conservarán cuando sean compatibles. Descargá tu copia local antes de continuar."))return;
 if(!proBeforeReplace())return;
 const memories=new Map();
 for(const m of [...getMemoryList(),...restored.memories])memories.set(JSON.stringify([m.id,m.name,m.look,m.outfit,hairOf(m.hair),skinOf(m.skin),shoeOf(m.shoes),m.place||""]),m);
 const merged={state:restored.state,endings:[...new Set([...unlocked,...restored.endings])],memories:[...memories.values()]};
 auto=false;synced=null;
 SaveSystem.replace(merged);state=merged.state;unlocked=merged.endings;storageIssues.clear();returnScreen="home";setScreen("home");notify("Partida recuperada de la nube.");
 }
 async function perform(action,rowIndex){
 if(busy)return;
 const email=document.getElementById("cloud-email")?.value.trim()||"",password=document.getElementById("cloud-password")?.value||"";
 const row=rows[rowIndex];
 busy=true;syncView();
 try{
 if(action==="login"||action==="register")await authenticate(action,email,password);
 else if(action==="save")await upload(false);
 else if(action==="refresh"){await list();message="Lista actualizada."}
 else if(action==="restore")await restore(row);
 else if(action==="delete"&&row&&confirm("¿Eliminar únicamente esta copia de la nube? Tu partida local no se borra.")){const result=await request(route(row.character_name,row.revision),"DELETE",undefined,true,"return=representation");if(!result?.length)throw Error("La copia cambió. Actualizá la lista.");if(synced?.name===row.character_name){auto=false;synced=null}await list();message="Copia de la nube eliminada."}
 else if(action==="logout"){auto=false;synced=null;clearTimeout(timer);try{await request("/auth/v1/logout","POST",undefined,true)}finally{session=null;rows=[];message="Sesión cerrada. Tu partida local sigue disponible."}}
 }catch(e){message=e?.message||"No se pudo completar la operación.";auto=false}
 finally{busy=false;syncView()}
 }
 document.addEventListener("click",e=>{const b=e.target.closest("button[data-cloud]");if(b){e.preventDefault();e.stopPropagation();perform(b.dataset.cloud,Number(b.dataset.cloudRow))}},true);
 document.addEventListener("change",e=>{if(e.target.id==="cloud-auto"){auto=Boolean(e.target.checked&&synced&&session);if(!auto)clearTimeout(timer);message=auto?"Guardado automático activo durante esta sesión.":"Guardado automático desactivado.";syncView()}});
 function changed(){
 if(!auto||!session||!synced)return;clearTimeout(timer);
 timer=setTimeout(async()=>{if(!auto||!session)return;if(busy){changed();return}busy=true;try{await upload(true)}catch(e){auto=false;message=e?.message||"Guardado automático pausado. Mantuvimos tu copia local.";notify(message)}finally{busy=false;syncView()}},12000);
 }
 return {markup,changed};
})();
