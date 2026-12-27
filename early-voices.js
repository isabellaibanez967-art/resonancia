/* Doblaje de los capítulos 5–24, 28, 32, 36, 40 y 44. Una intervención original por capítulo y ruta. */
const EARLY_VOICES=[
 [
  5,
  "adrian",
  "La pulsación que acaba de aparecer no estaba prevista. Registren el resultado antes de interpretarlo.",
  "early-adrian.mp3",
  0.0,
  8.6
 ],
 [
  8,
  "adrian",
  "Dos resultados casi idénticos pueden responder a mecanismos distintos. Busquen una prueba que permita diferenciarlos.",
  "early-adrian.mp3",
  9.6,
  18.4
 ],
 [
  21,
  "adrian",
  "Tres instrumentos han registrado el mismo fenómeno. Conservemos las mediciones originales y sus condiciones.",
  "early-adrian.mp3",
  19.4,
  28.0
 ],
 [
  32,
  "adrian",
  "Una competencia que favorece al primero no mide lo que pretende medir. Revisemos el diseño de las reglas.",
  "early-adrian.mp3",
  29.0,
  37.9
 ],
 [
  6,
  "elias",
  "La carta menciona cuatro estudiantes. No completemos con suposiciones lo que el archivo no conserva.",
  "early-elias.mp3",
  0.0,
  8.8
 ],
 [
  11,
  "elias",
  "Cuatro nombres tachados. Antes de atribuirles una historia, averigüemos quién modificó este registro.",
  "early-elias.mp3",
  9.8,
  18.6
 ],
 [
  18,
  "elias",
  "Los sellos coinciden, pero eso no demuestra que los cuatro estudiantes compartieran las mismas intenciones.",
  "early-elias.mp3",
  19.6,
  28.4
 ],
 [
  24,
  "elias",
  "Llegar al final del curso no significa conocer todas las respuestas. Conserven las preguntas que aún importan.",
  "early-elias.mp3",
  29.4,
  38.3
 ],
 [
  44,
  "elias",
  "La institución reconoció que ocultó investigaciones. Ahora necesitamos registros que permitan establecer responsabilidades.",
  "early-elias.mp3",
  39.3,
  48.0
 ],
 [
  7,
  "selene",
  "No quiero que me conozcas solo a través de mis obras. También hay partes de mí que no sé representar.",
  "early-selene.mp3",
  0.0,
  8.8
 ],
 [
  9,
  "selene",
  "Mirá ese programa. Hay un asiento más de los que esperaba encontrar esta noche.",
  "early-selene.mp3",
  9.8,
  18.6
 ],
 [
  10,
  "selene",
  "Hoy no tengo que terminar ningún dibujo. Podemos hacer algo bonito sin convertirlo en un proyecto.",
  "early-selene.mp3",
  19.6,
  28.4
 ],
 [
  13,
  "selene",
  "No necesito que estés de acuerdo para querer escuchar tu opinión.",
  "early-selene.mp3",
  29.4,
  38.3
 ],
 [
  16,
  "selene",
  "Ese cielo parece una obra sin terminar. Me gusta que nadie tenga que decidir todavía qué significa.",
  "early-selene.mp3",
  39.3,
  48.2
 ],
 [
  20,
  "selene",
  "Mirá cómo cambió el color del patio. Por una vez, no necesito una cámara para recordarlo.",
  "early-selene.mp3",
  49.2,
  58.1
 ],
 [
  28,
  "selene",
  "Hoy las obras hablan por sí mismas. Me gusta que los apellidos no decidan quién merece ser escuchado.",
  "early-selene.mp3",
  59.1,
  67.7
 ],
 [
  40,
  "selene",
  "Quiero decirle a mi futuro que no convirtió su vida en una obra para complacer a los demás.",
  "early-selene.mp3",
  68.7,
  77.4
 ],
 [
  7,
  "elara",
  "A veces salgo a buscar misterios para no enfrentar otras preguntas. Hoy me gustaría quedarme a conversar.",
  "early-elara.mp3",
  0.0,
  8.8
 ],
 [
  10,
  "elara",
  "Podemos inventar un juego sin pistas ni premios. Solo para disfrutar la tarde.",
  "early-elara.mp3",
  9.8,
  18.6
 ],
 [
  12,
  "elara",
  "La estación de este mapa no aparece en el recorrido oficial. Me gustaría comparar las dos versiones.",
  "early-elara.mp3",
  19.6,
  28.5
 ],
 [
  13,
  "elara",
  "No quiero que nuestra curiosidad se convierta en otra obligación. Decidamos con calma.",
  "early-elara.mp3",
  29.5,
  38.2
 ],
 [
  16,
  "elara",
  "Me encantaría descubrir qué es esa luz, pero también me gusta verla contigo.",
  "early-elara.mp3",
  39.2,
  47.8
 ],
 [
  20,
  "elara",
  "La Cúpula acaba de arruinar nuestro plan. ¡Eso significa que podemos inventar uno nuevo!",
  "early-elara.mp3",
  48.8,
  57.6
 ],
 [
  40,
  "elara",
  "Le escribiría a mi futuro que descansar no significa renunciar a la aventura.",
  "early-elara.mp3",
  58.6,
  67.3
 ],
 [
  14,
  "alaric",
  "Suspendemos la práctica. Ningún descubrimiento justifica ignorar una señal que todavía no comprendemos.",
  "early-alaric.mp3",
  0.0,
  8.6
 ],
 [
  23,
  "alaric",
  "El emblema de Nexum señala algo que debemos estudiar. No tenemos autorización para activar el mecanismo.",
  "early-alaric.mp3",
  9.6,
  18.6
 ],
 [
  15,
  "seraphine",
  "Sus experiencias no pertenecen al Consejo. Una declaración requiere consentimiento y límites claros.",
  "early-seraphine.mp3",
  0.0,
  8.9
 ],
 [
  17,
  "seraphine",
  "Podemos proteger su identidad y contrastar lo que nos contó. No tiene que volver a pasar por lo mismo.",
  "early-seraphine.mp3",
  9.9,
  18.7
 ],
 [
  22,
  "seraphine",
  "Esta audiencia debe escuchar a estudiantes y testigos. La confianza no se restablece con un discurso.",
  "early-seraphine.mp3",
  19.7,
  28.4
 ],
 [
  7,
  "teo",
  "Me acostumbré a que mi apellido hablara por mí. Con vos me gustaría poder hablar por mí mismo.",
  "early-teo.mp3",
  0.0,
  8.0
 ],
 [
  10,
  "teo",
  "No hace falta reservar un salón para disfrutar una tarde. Este jardín está bien.",
  "early-teo.mp3",
  9.0,
  17.8
 ],
 [
  13,
  "teo",
  "Mi familia espera una decisión. Pero la decisión es mía, y la tuya también te pertenece.",
  "early-teo.mp3",
  18.8,
  27.5
 ],
 [
  16,
  "teo",
  "Es extraño mirar algo que nadie puede comprar ni controlar. Me gusta.",
  "early-teo.mp3",
  28.5,
  37.2
 ],
 [
  19,
  "teo",
  "Una oportunidad que exige silencio no es un regalo. Deberíamos conocer sus condiciones antes de aceptar.",
  "early-teo.mp3",
  38.2,
  47.0
 ],
 [
  20,
  "teo",
  "No pienso pedir que alguien detenga la lluvia por mí. Podemos disfrutarla.",
  "early-teo.mp3",
  48.0,
  56.7
 ],
 [
  40,
  "teo",
  "Quiero recordarle a mi futuro que no eligió su apellido, pero sí puede elegir su vida.",
  "early-teo.mp3",
  57.7,
  66.5
 ],
 [
  7,
  "iris",
  "Hay cosas que no puedo explicar con un informe. Me gustaría aprender a hablar de ellas contigo.",
  "early-iris.mp3",
  0.0,
  8.7
 ],
 [
  10,
  "iris",
  "Dejé los apuntes en la habitación. Hoy no quiero que ninguna pregunta se convierta en una investigación.",
  "early-iris.mp3",
  9.7,
  18.5
 ],
 [
  13,
  "iris",
  "No hace falta que estemos de acuerdo. Me importa que tengamos razones y que podamos escucharlas.",
  "early-iris.mp3",
  19.5,
  28.1
 ],
 [
  16,
  "iris",
  "La observación puede esperar. Quiero recordar esta noche sin tener que documentarla toda.",
  "early-iris.mp3",
  29.1,
  37.9
 ],
 [
  20,
  "iris",
  "La predicción y el clima real no coincidieron. Por una vez me alegra que el informe estuviera equivocado.",
  "early-iris.mp3",
  38.9,
  47.8
 ],
 [
  36,
  "iris",
  "El número del ascensor podría ser un código antiguo. Prefiero comprobarlo antes de imaginar otro piso.",
  "early-iris.mp3",
  48.8,
  57.5
 ],
 [
  40,
  "iris",
  "Le escribiría a mi futuro que sea honesto consigo mismo, incluso cuando no tenga una respuesta.",
  "early-iris.mp3",
  58.5,
  67.4
 ],
 [
  7,
  "kael",
  "No suelo contar lo que me preocupa. Pero con vos no siento que tenga que tener todas las respuestas.",
  "early-kael.mp3",
  0.0,
  8.6
 ],
 [
  10,
  "kael",
  "Podemos quedarnos un rato sin hablar de la academia. Me alcanza con tu compañía.",
  "early-kael.mp3",
  9.6,
  18.4
 ],
 [
  13,
  "kael",
  "No quiero protegerte decidiendo por vos. Me gustaría que nos escuchemos antes de elegir.",
  "early-kael.mp3",
  19.4,
  28.2
 ],
 [
  16,
  "kael",
  "No sé qué significa esa luz. Por una vez, podemos mirar el cielo sin buscar una respuesta.",
  "early-kael.mp3",
  29.2,
  38.0
 ],
 [
  20,
  "kael",
  "Tomá mi chaqueta. No hace falta que lo conviertas en un gran gesto.",
  "early-kael.mp3",
  39.0,
  47.8
 ],
 [
  40,
  "kael",
  "No sé qué escribirle a mi futuro. Tal vez recordarle que también merece estar tranquilo.",
  "early-kael.mp3",
  48.8,
  57.6
 ],
 [
  7,
  "leyar",
  "Si te hago reír es porque me gusta verte bien. Pero no siempre necesito esconderme detrás de una broma.",
  "early-leyar.mp3",
  0.0,
  8.9
 ],
 [
  10,
  "leyar",
  "Hoy prometo no tocar tu lista de canciones sin permiso. Bueno, al menos voy a intentarlo.",
  "early-leyar.mp3",
  9.9,
  18.7
 ],
 [
  13,
  "leyar",
  "Me cuesta hablar en serio, pero esto importa. Quiero saber qué pensás, de verdad.",
  "early-leyar.mp3",
  19.7,
  28.6
 ],
 [
  16,
  "leyar",
  "Podríamos ponerle nombre a una estrella, aunque nadie más lo entienda.",
  "early-leyar.mp3",
  29.6,
  38.4
 ],
 [
  20,
  "leyar",
  "¡Estamos empapados! Te juro que no estaba en mis planes, pero tampoco me arrepiento.",
  "early-leyar.mp3",
  39.4,
  48.1
 ],
 [
  40,
  "leyar",
  "Voy a escribirle a mi futuro que no se olvide de disfrutar las pequeñas cosas.",
  "early-leyar.mp3",
  49.1,
  57.9
 ],
 [
  7,
  "noah",
  "Con vos me dan ganas de dejar de fingir que todo me resulta fácil.",
  "early-noah.mp3",
  0.0,
  5.2
 ],
 [
  10,
  "noah",
  "Me gusta estar a tu lado sin tener que buscar siempre algo divertido que hacer.",
  "early-noah.mp3",
  6.2,
  12.2
 ],
 [
  13,
  "noah",
  "No quiero que te sientas responsable de mis decisiones. Podemos acompañarnos sin decidir por el otro.",
  "early-noah.mp3",
  13.2,
  22.0
 ],
 [
  16,
  "noah",
  "Si el cielo no tiene respuestas esta noche, no pasa nada. Me alegra estar acá.",
  "early-noah.mp3",
  23.0,
  31.7
 ],
 [
  20,
  "noah",
  "Compartamos el paraguas. No quiero que lleguemos a casa hechos un desastre.",
  "early-noah.mp3",
  32.7,
  39.5
 ],
 [
  40,
  "noah",
  "Espero que mi futuro recuerde que no necesita ganarse el derecho a ser querido.",
  "early-noah.mp3",
  40.5,
  46.9
 ],
 [
  7,
  "cael",
  "Hay preguntas que no encuentro en ningún libro. Me interesa escucharte incluso cuando no tenemos conclusiones.",
  "early-cael.mp3",
  0.0,
  8.9
 ],
 [
  10,
  "cael",
  "Podemos discutir otro día. Hoy me gustaría compartir una taza de té sin ninguna teoría pendiente.",
  "early-cael.mp3",
  9.9,
  18.9
 ],
 [
  13,
  "cael",
  "No quiero una respuesta que me dé la razón. Quiero saber qué necesitás vos.",
  "early-cael.mp3",
  19.9,
  28.7
 ],
 [
  16,
  "cael",
  "La irregularidad del cielo puede esperar. No quiero perderme este momento buscando explicaciones.",
  "early-cael.mp3",
  29.7,
  38.5
 ],
 [
  20,
  "cael",
  "Por una vez, la lluvia contradice el pronóstico. Admito que me gusta esta interrupción.",
  "early-cael.mp3",
  39.5,
  48.4
 ],
 [
  40,
  "cael",
  "Le escribiría a mi futuro que los márgenes de un libro no tienen por qué estar llenos.",
  "early-cael.mp3",
  49.4,
  58.1
 ],
 [
  7,
  "elian",
  "Me gusta escucharte. A veces una pregunta sencilla ayuda más que todas las soluciones del mundo.",
  "early-elian.mp3",
  0.0,
  8.8
 ],
 [
  10,
  "elian",
  "Preparé algo para tomar. No tenemos que hacer nada especial para que esta tarde sea bonita.",
  "early-elian.mp3",
  9.8,
  18.6
 ],
 [
  13,
  "elian",
  "Si necesitás pensar, tenemos tiempo. No quiero que respondas solo para dejarme tranquilo.",
  "early-elian.mp3",
  19.6,
  28.4
 ],
 [
  16,
  "elian",
  "Mirá esa luz. Aunque no entendamos lo que ocurre, podemos disfrutarla un momento.",
  "early-elian.mp3",
  29.4,
  38.3
 ],
 [
  20,
  "elian",
  "Busquemos refugio. Después podemos reírnos de lo rápido que cambió el clima.",
  "early-elian.mp3",
  39.3,
  48.1
 ],
 [
  40,
  "elian",
  "Me gustaría decirle a mi futuro que también se permitió recibir cariño, no solamente darlo.",
  "early-elian.mp3",
  49.1,
  57.9
 ],
 [
  7,
  "valeria",
  "No todas mis memorias están completas. Pero sé que puedo elegir qué compartir contigo ahora.",
  "early-valeria.mp3",
  0.0,
  8.5
 ],
 [
  10,
  "valeria",
  "Hoy quiero guardar un recuerdo nuevo, sin que el pasado decida cómo tiene que ser.",
  "early-valeria.mp3",
  9.5,
  18.3
 ],
 [
  13,
  "valeria",
  "No necesito que nadie elija por mí. Me importa que podamos escucharnos sin miedo.",
  "early-valeria.mp3",
  19.3,
  28.4
 ],
 [
  16,
  "valeria",
  "Por esta noche prefiero recordar el cielo tal como lo vemos, no como alguien dice que fue.",
  "early-valeria.mp3",
  29.4,
  38.2
 ],
 [
  20,
  "valeria",
  "La lluvia tiene algo familiar que no sé explicar. No necesito encontrarle una respuesta ahora.",
  "early-valeria.mp3",
  39.2,
  48.0
 ],
 [
  40,
  "valeria",
  "Le escribiría a mi futuro que sus recuerdos no determinan todo lo que puede llegar a ser.",
  "early-valeria.mp3",
  49.0,
  57.9
 ],
 [
  7,
  "lyra",
  "A veces mirar demasiados futuros me hace olvidar el presente. Gracias por recordarme que estamos acá.",
  "early-lyra.mp3",
  0.0,
  8.7
 ],
 [
  10,
  "lyra",
  "Quiero pasar una tarde sin consultarle nada a las estrellas. ¿Te parece?",
  "early-lyra.mp3",
  9.7,
  18.6
 ],
 [
  13,
  "lyra",
  "Una visión no debería decidir por ninguno de nosotros. Prefiero que podamos elegir libremente.",
  "early-lyra.mp3",
  19.6,
  28.5
 ],
 [
  16,
  "lyra",
  "El cielo es hermoso, incluso cuando no entiendo lo que muestra.",
  "early-lyra.mp3",
  29.5,
  38.3
 ],
 [
  20,
  "lyra",
  "Las gotas reflejan la luz como pequeñas estrellas. Nunca había querido detenerme tanto a mirarlas.",
  "early-lyra.mp3",
  39.3,
  48.1
 ],
 [
  40,
  "lyra",
  "Le diría a mi futuro que no confunda lo posible con lo inevitable.",
  "early-lyra.mp3",
  49.1,
  57.7
 ],
 [
  7,
  "evelyn",
  "Me cuesta dejar una pregunta sin responder. Estoy aprendiendo que también puedo pedir ayuda.",
  "early-evelyn.mp3",
  0.0,
  7.8
 ],
 [
  10,
  "evelyn",
  "Hoy cerré el cuaderno antes de venir. Quiero disfrutar de esta tarde sin medirlo todo.",
  "early-evelyn.mp3",
  8.8,
  17.6
 ],
 [
  13,
  "evelyn",
  "Podemos decidir qué hacer después de descansar. No necesitamos convertir esto en otra prueba.",
  "early-evelyn.mp3",
  18.6,
  27.3
 ],
 [
  16,
  "evelyn",
  "Quisiera que las preguntas esperen hasta mañana. Esta noche podemos disfrutar el silencio.",
  "early-evelyn.mp3",
  28.3,
  37.1
 ],
 [
  20,
  "evelyn",
  "No voy a calcular cuántas gotas caen, lo prometo. Vamos a ponernos a salvo de la lluvia.",
  "early-evelyn.mp3",
  38.1,
  46.9
 ],
 [
  40,
  "evelyn",
  "Espero que mi futuro haya aprendido a descansar sin sentirse culpable por hacerlo.",
  "early-evelyn.mp3",
  47.9,
  56.6
 ],
 [
  4,
  "elias",
  "Un expediente alterado merece una investigación. Conserven lo que puedan demostrar y protejan la identidad de los estudiantes.",
  "early-ch04.mp3",
  0,
  8.6
 ],
 [
  48,
  "seraphine",
  "Llegó el momento de elegir su camino. No deben demostrarle a nadie que su futuro es correcto, solamente construirlo con libertad.",
  "early-ch48.mp3",
  0,
  8.8
 ]
];

const EARLY_PERSONAL_CHAPTERS=new Set([7,10,13,16,20,40]);
for(const [id,r] of Object.entries(ROUTES)){
 for(const ch of new Set(EARLY_VOICES.map(x=>x[0]))){
  const entry=EARLY_VOICES.find(x=>x[0]===ch&&(!EARLY_PERSONAL_CHAPTERS.has(ch)||x[1]===id));
  if(!entry||ch===4)continue;
  const [number,speaker,text,audio,audioStart,audioEnd]=entry;
  const chapter=number-1,base=(chapter<24?"x_":"s_")+id+"_"+chapter;
  const original=STORY[base];
  if(!original||!PERSON[speaker])continue;
  const key=base+"v";
  STORY[key]={chapter,title:original.title,place:original.place,context:original.context,speaker,text,audio,audioStart,audioEnd,next:original.next};
  original.next=key;
 }
}
const EARLY_CH4=EARLY_VOICES.find(x=>x[0]===4);
if(EARLY_CH4){
 const [number,speaker,text,audio,audioStart,audioEnd]=EARLY_CH4;
 for(const scene of Object.values(STORY)){
  if(scene.next==="decision")scene.next="decision_voice";
  for(const option of scene.choices||[])if(option.next==="decision")option.next="decision_voice";
 }
 STORY.decision_voice={chapter:3,title:"El peso de una verdad",place:"Academia · Amanecer",context:"Consejo de Legado",speaker,text,audio,audioStart,audioEnd,next:"decision"};
}
