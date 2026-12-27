/* New second-semester voice scenes. Separate from the narrative and save system. */
const SECOND_SEMESTER_VOICES = {
  "kael": {
    "text": "No hace falta que me cuentes todo ahora. Podemos ir paso a paso.",
    "audio": "kael_ch25.mp3"
  },
  "leyar": {
    "text": "Sobrevivimos al primer semestre. Eso merece una celebración, ¿no te parece?",
    "audio": "leyar_ch25.mp3"
  },
  "noah": {
    "text": "Hoy quiero que hagamos algo divertido. Después podremos volver a investigar.",
    "audio": "noah_ch25.mp3"
  },
  "cael": {
    "text": "Tengo una teoría nueva. Esta vez me gustaría escuchar primero la tuya.",
    "audio": "cael_ch25.mp3"
  },
  "teo": {
    "text": "Este semestre quiero tomar mis propias decisiones. Me gustaría saber qué elegís vos.",
    "audio": "teo_ch25.mp3"
  },
  "elian": {
    "text": "Preparé té para los dos. Si querés, podemos conversar un rato antes de estudiar.",
    "audio": "elian_ch25.mp3"
  },
  "valeria": {
    "text": "No tenemos que resolver todo lo que pasó para disfrutar un momento juntos.",
    "audio": "valeria_ch25.mp3"
  },
  "lyra": {
    "text": "Las estrellas no pueden decidir por nosotros. Hoy prefiero escuchar lo que pensás.",
    "audio": "lyra_ch25.mp3"
  },
  "elara": {
    "text": "Tengo curiosidad por lo que nos espera. ¿Querés descubrirlo conmigo?",
    "audio": "elara_ch25.mp3"
  },
  "evelyn": {
    "text": "Podemos investigar sin olvidarnos de descansar. Tu bienestar también importa.",
    "audio": "evelyn_ch25.mp3"
  },
  "selene": {
    "text": "Empezamos otro semestre. Esta vez quiero crear algo que de verdad nos represente.",
    "audio": "selene_ch25.mp3"
  },
  "iris": {
    "text": "He revisado mis apuntes. Hay cosas que todavía no entiendo, y está bien admitirlo.",
    "audio": "iris_ch25.mp3"
  }
};
for (const [id,clip] of Object.entries(SECOND_SEMESTER_VOICES)) {
  const scene=STORY["s_"+id+"_24a"];
  if(scene){scene.speaker=id;scene.text=clip.text;scene.audio=clip.audio;}
}

// Exact recurring spoken lines. Preserve the narrative lead-in in the scene context.
// A single recording is reused only where the same character says the same words.
const COMMON_SPOKEN_LINES = [
  "¿Qué parte de esto te parece más importante?",
  "Prefiero saber qué pensás antes de tomar una decisión.",
  "No tenemos por qué estar de acuerdo en todo."
];
for (const scene of Object.values(STORY)) {
  if(scene.audio || !scene.portrait || !Object.hasOwn(SECOND_SEMESTER_VOICES,scene.portrait) || typeof scene.text!=="string")continue;
  const id=scene.portrait;
  const prefix=ROUTES[id].name+" te espera después de la jornada. «";
  if(!scene.text.startsWith(prefix)||!scene.text.endsWith("»"))continue;
  const line=scene.text.slice(prefix.length,-1);
  const i=COMMON_SPOKEN_LINES.indexOf(line);
  if(i<0)continue;
  scene.context=scene.context+" · "+ROUTES[id].name+" te espera después de la jornada.";
  scene.speaker=id;
  scene.text=line;
  scene.audio=id+"_dialogue_"+(i+1)+".mp3";
}
