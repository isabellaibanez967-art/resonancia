/* El guion y los identificadores de escena se conservan para las partidas existentes.
   Ninguna escena de la edición de lectura contiene metadatos de reproducción. */
for(const scene of Object.values(STORY)){
 delete scene.audio;
 delete scene.audioStart;
 delete scene.audioEnd;
}
