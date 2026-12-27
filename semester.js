// Segundo semestre. Nuevas decisiones y pistas, con un desenlace dependiente de tus elecciones.
const SEMESTER=[
["El regreso","Residencia","Tras el receso, la administración devuelve copias de los trabajos confiscados. Una hoja conserva una marca de sincronización.","Pedir una copia oficial de la hoja","Preguntar a tu compañía qué cambió durante el receso","Guardar la hoja sin registrar su origen"],
["La beca en disputa","Sala de conferencias","Un patrocinador exige eliminar la palabra Nexum de los proyectos. Una estudiante teme perder el acceso a su formación.","Solicitar una revisión de las condiciones","Acompañar a la estudiante a presentar una queja","Aceptar la condición sin cuestionarla"],
["Taller de restauración","Archivo de Legado","Elías deja a los estudiantes reconstruir una página fragmentada. Faltan dos líneas entre el comienzo y el final.","Señalar las lagunas sin inventarlas","Invitar a tu compañía a comparar las versiones","Completar las líneas con tu hipótesis"],
["Festival de medianoche","Patio de la academia","Las guirnaldas de Nova iluminan un festival donde los estudiantes exhiben obras sin sus apellidos.","Elegir una obra para comentar","Compartir un paseo con tu compañía","Competir para llamar la atención"],
["La radio olvidada","Laboratorio de Logos","Un receptor restaurado reproduce una señal antigua. El ruido de fondo contiene una segunda frecuencia.","Registrar la señal por separado","Escucharla con tu compañía y discutir las diferencias","Afirmar que es un mensaje del exterior"],
["El jardín enfermo","Jardín de invierno","Varias plantas del invernadero reaccionan a un cambio de iluminación. El registro no coincide con los sensores modernos.","Comparar dos muestras","Ayudar a reorganizar el jardín","Declarar culpable al cuidador"],
["Una amistad bajo presión","Residencia","La investigación causa desacuerdos entre amigos. Alguien cree que compartir pruebas pone en peligro su beca.","Ofrecer una copia anonimizada","Escuchar sus límites sin juzgar","Exigir que elijan un bando"],
["El torneo de Imperium","Patio de la academia","El torneo de estrategia termina cuando un equipo descubre que las reglas benefician al que empezó primero.","Proponer repetir con condiciones iguales","Apoyar a quienes desean retirarse","Aprovechar el desequilibrio"],
["Cartografía de la Cúpula","Biblioteca de Legado","Un mapa revela un sector que antes se describía como inhabitable, pero conserva registros de mantenimiento recientes.","Comparar las versiones","Preguntar a quienes trabajan allí con autorización","Anunciar que descubriste una ciudad oculta"],
["La exposición de los nombres","Salón de la academia","El proyecto de Legado reúne testimonios voluntarios de familiares de estudiantes del 082.","Verificar permisos y fechas","Invitar a tu compañía a visitar la exposición","Agregar nombres sin consultar"],
["La elección de una cita","Distrito Central","La tarde está libre de exámenes. Pueden pasar tiempo fuera de la academia sin hablar de obligaciones.","Planear algo que ambos disfruten","Preguntar qué desea hacer tu compañía","Decidir el plan sin consultar"],
["Una señal en el ascensor","Residencia","El panel muestra un piso inexistente; mantenimiento explica que conserva un antiguo código de diagnóstico.","Solicitar el registro de mantenimiento","Compartir la pista sin generar alarma","Intentar forzar el ascensor"],
["Los archivos del Consejo","Archivo de Legado","Una comisión autoriza revisar un conjunto limitado de documentos presupuestarios. Hay un gasto que no figura en el informe público.","Cruzar la cifra con otra fuente","Trabajar en equipo para revisar las notas","Acusar sin comparar"],
["El eco en la música","Sala de conferencias","Un ensayo de Nova contiene una melodía cuya vibración altera la lectura del sensor, sin provocar daño.","Repetir la observación en condiciones controladas","Escuchar la interpretación con tu compañía","Prometer que la música resuelve Nexum"],
["La visita del exterior","Patio de la academia","Una visitante del Distrito Exterior comparte su experiencia con los apagones. Su relato contradice un boletín oficial.","Pedir permiso para registrar lo pertinente","Facilitar que hable con sus propias palabras","Utilizar su historia como argumento sin consentimiento"],
["Una carta para mañana","Residencia","La academia propone escribir una carta al propio yo futuro. Tu compañía no sabe qué incluir.","Compartir tus aspiraciones","Escribir juntos sin exigir promesas","Pedir leer una carta privada"],
["La prueba de resonancia conjunta","Laboratorio de Logos","Los sensores muestran que dos resonancias pueden sincronizarse temporalmente sin fundirse.","Registrar condiciones y límites","Acordar una señal de pausa con tu compañía","Continuar aunque alguien quiera detenerse"],
["El invierno artificial","Jardín de invierno","La temperatura cambia sin que el programa lo ordene. Un equipo de mantenimiento busca voluntarios para revisar registros.","Ordenar los datos","Ofrecer ayuda a quienes están preocupados","Afirmar que el Cataclismo está repitiéndose"],
["La petición de los estudiantes","Aula magna","Los estudiantes piden una revisión independiente de la academia. La petición incluye salvaguardas para quienes quieran permanecer anónimos.","Revisar las propuestas","Acompañar a tu compañía a expresar su postura","Presionar a quienes no quieren firmar"],
["La segunda audiencia","Sala de conferencias","El Consejo debe responder a los registros verificados. Admite que ciertas investigaciones se ocultaron, pero pide más detalles antes de atribuir responsabilidades.","Presentar pruebas verificables","Defender el derecho a la privacidad","Exigir decisiones sin escuchar"],
["La habitación de Nexum","Observatorio astral","Un archivo autorizado conserva el diseño original de sincronización entre Pilares. La estructura no entrega control absoluto: depende de la cooperación.","Documentar el diseño","Debatir sus límites con tu compañía","Pretender utilizarlo sin autorización"],
["Una noche sin pronósticos","Observatorio astral","Por primera vez el observatorio deja de proyectar un cielo perfecto. La luz artificial se apaga y aparecen las estrellas del exterior.","Preservar la observación","Disfrutar el silencio juntos","Interpretar el cielo como una orden"],
["La graduación","Salón de la academia","Los estudiantes reciben su acreditación. La resolución del 082 ha abierto una oportunidad de cambiar la academia, aunque todavía no todo está resuelto.","Participar en la reconstrucción","Celebrar el camino compartido","Rechazar cualquier responsabilidad"],
["El mundo que elegimos","Jardín de invierno","El nuevo consejo estudiantil abre la primera sesión pública sobre Nexum. La decisión sobre tu propio futuro no pertenece a ninguna institución.","Hablar sinceramente de lo que sentís","Continuar la investigación de Nexum","Elegir tu propio camino"]
];
CHAPTER_NAMES.push(...SEMESTER.map(r=>r[0]));TOTAL_CHAPTERS=CHAPTER_NAMES.length;
for(const [id,r] of Object.entries(ROUTES)){
 let old=STORY["x_"+id+"_23a"];old.choices.forEach(c=>{c.next="s_"+id+"_24";c.flag=null});
 for(let i=0;i<SEMESTER.length;i++){
  let ch=i+24,[title,place,text,a,b,c]=SEMESTER[i],key="s_"+id+"_"+ch,next="s_"+id+"_"+(ch+1),last=i===SEMESTER.length-1;
  STORY[key]={chapter:ch,title,place,context:"Segundo semestre",text,next:key+"a"};
  let p=PERSONAL_ARCS[id]?.[Math.floor(i/4)%6];let line=i%4===3&&p?p[1]:r.name+" te espera después de la jornada. «"+["¿Qué parte de esto te parece más importante?","Prefiero saber qué pensás antes de tomar una decisión.","No tenemos por qué estar de acuerdo en todo.","¿Te gustaría que nos quedáramos un rato más?"][i%4]+"»";
  STORY[key+"a"]={chapter:ch,title,place,context:"Una decisión que importa",portrait:id,text:line,choices:[C(a,last?"expanded_final":key+"b",{[id]:1,clues:2,trust:1},last?"choose_romance":null),C(b,last?"expanded_final":key+"c",{[id]:2,trust:2,clues:1},last?"choose_secret":null),C(c,last?"expanded_final":key+"d",{risk:2},last?"choose_independent":null)]};
  if(!last){[["b","Anotás lo que pudiste comprobar. La información de esta jornada se añade a tu expediente."],["c","El tiempo compartido permite que ambos expresen su punto de vista. "+r.name+" agradece que no hayas decidido por los demás."],["d","La decisión deja preguntas abiertas. Algunas personas se apartan, y queda pendiente reparar la confianza."]].forEach(([suffix,desc])=>STORY[key+suffix]={chapter:ch,title:"Después de la decisión",place,context:title,text:desc,next});}
 }
 STORY[r.final].chapter=TOTAL_CHAPTERS-1;
}
STORY.neutral.chapter=TOTAL_CHAPTERS-1;STORY.truth_choice.chapter=TOTAL_CHAPTERS-1;
for(const id of ["kael","leyar","noah","cael","valeria","lyra","elara","evelyn"]){
 const key=id+"_34";
 MOMENTS[key]={route:id,chapter:34,title:"Una cita bajo la Cúpula",kind:"pair"};
 STORY["s_"+id+"_34a"].choices[0].memory=key;
 STORY["s_"+id+"_34a"].choices[1].memory=key;
}
