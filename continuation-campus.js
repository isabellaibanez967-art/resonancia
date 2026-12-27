/* Evaluaciones y misiones de la etapa de egresados: 80 puntos para aprobar. */
const FUTURE_TESTS=[
["Legado · Fuentes y procedencia","sello","Sello de la carta","La fecha de la ceremonia no figura en el registro. La tinta pertenece a un lote antiguo.","¿Cuál es el dato verificable?",["La procedencia material de la tinta","La identidad del remitente","La intención del Consejo"],0,[
["Tres mapas comparten escala y discrepan en el origen. ¿Qué se compara primero?",["Los apellidos de sus autores","Coordenadas, ediciones y procedencia","La versión más popular"],1],
["Una carta tiene fecha de una ceremonia inexistente. ¿Qué demuestra?",["Una fecha registrada que necesita contrastarse","Un complot confirmado","Que la carta es falsa necesariamente"],0],
["Una copia y un original difieren. ¿Qué anotás?",["Solo el original","Solo la copia","Ambas variantes y su procedencia"],2],
["Una cláusula exige olvidar declaraciones. ¿Qué derecho debe preservarse?",["El consentimiento de los testigos","La comodidad de la institución","La reputación del archivo"],0],
["El sello indica un lote anterior, ¿permite datar toda la carta?",["Siempre","No; falta determinar reutilización y contexto","Solo si el sello es bonito"],1]]],
["Logos · Calibración y contraste","sensor","Sensor de reserva","Un reloj y un sensor registran intervalos diferentes. Hay un dispositivo de referencia disponible.","¿Qué conviene hacer?",["Promediar sin verificar","Calibrar ambos con una referencia","Descartar el más antiguo"],1,[
["Un reloj falla. ¿Qué dato pierde fiabilidad?",["El intervalo medido","La existencia de todos los objetos","La fecha de todo el archivo"],0],
["Una semilla reacciona a la humedad. ¿Qué condición aislás?",["El nombre del investigador","La posición de los alumnos","Humedad y temperatura controladas"],2],
["Dos equipos no coinciden. ¿Qué registrás?",["Ambos resultados y sus márgenes","El más conveniente","Solo el promedio"],0],
["Una hipótesis no predice la lectura. ¿Qué hacés?",["Revisarla y repetir con controles","Borrar la lectura","Cambiar la unidad después"],0],
["¿Qué diferencia hay entre señal y explicación?",["Ninguna","Una señal observada admite varias explicaciones","La explicación siempre precede a la señal"],1]]],
["Ánima · Testimonios y consentimiento","acta","Acta anonimizada","Dos habitantes recuerdan sucesos diferentes. Uno acepta declarar si no se revela su identidad.","¿Cómo preservás su participación?",["Publicás todo","Pedís que cambie su relato","Registrás su versión con consentimiento y anonimato"],2,[
["Dos recuerdos se contradicen. ¿Cuál es la estrategia más sólida?",["Contrastar con fuentes independientes","Obligar a elegir uno","Decidir por simpatía"],0],
["Un testigo retira su consentimiento. ¿Qué corresponde?",["Revisar el uso de su testimonio y respetar los límites","Exigir que continúe","Exponer públicamente su nombre"],0],
["Una persona acepta declarar solo de forma anónima. ¿Qué conservás?",["Sus datos personales abiertos","Un registro con acceso restringido y consentimiento","Su relato modificado"],1],
["Una declaración causa malestar. ¿Qué priorizás?",["El espectáculo","El plazo del informe","La posibilidad de detenerse y recibir apoyo"],2],
["¿Qué diferencia existe entre acompañar y controlar?",["Acompañar respeta las elecciones de la otra persona","Controlar es una prueba de amor","Son equivalentes"],0]]],
["Umbra · Protección de archivos","custodia","Registro de custodia","Un documento contiene nombres reservados y datos públicos.","¿Qué se publica?",["Todo sin distinguir","Una copia revisada que proteja lo privado","Nada, ni siquiera lo autorizado"],1,[
["Una firma aparece fuera de contexto. ¿Qué investigás?",["La procedencia y el alcance de la autorización","La apariencia del firmante","El apellido más poderoso"],0],
["¿Qué diferencia tiene ocultar y proteger información?",["Ninguna","Proteger exige finalidad, límites y revisión","Ocultar es siempre legítimo"],1],
["Una persona solicita corregir un dato privado. ¿Qué hacés?",["Conservarlo sin escuchar","Difundir la solicitud","Revisar y permitir la corrección según el consentimiento"],2],
["Una copia pública omite datos privados. ¿Qué conserva?",["Trazabilidad de redacciones y contenido autorizado","Las contraseñas privadas","Identidades no necesarias"],0],
["¿Cómo evitás atribuciones falsas?",["Aceptás rumores","Contrastás origen, autorización y versiones","Usás cualquier nombre conocido"],1]]],
["Nova · Patrones y comunicación","partitura","Copia de la partitura","La partitura conserva silencios repetidos junto a una secuencia de marcas.","¿Qué se puede afirmar?",["La identidad del compositor","Que es una profecía","Que existen intervalos medibles que pueden compararse"],2,[
["Un silencio se repite en tres grabaciones. ¿Qué se evalúa?",["Duración, origen y condiciones","La fama del músico","El color del archivo"],0],
["Un patrón aparece en un material natural. ¿Qué sabemos?",["Que alguien lo creó necesariamente","Que se parece a otro, no su causa","Que es una instrucción"],1],
["¿Cómo exponer un testimonio sin apropiarse de él?",["Con autorización y contexto","Con nombres privados","Sin consultar a quien lo dio"],0],
["Una obra se interpreta de dos maneras. ¿Qué conclusión es rigurosa?",["Solo existe una lectura","La interpretación sustituye los hechos","Puede haber divergencias que requieren explicación"],2],
["¿Qué elemento preserva una grabación original?",["Modificarla y borrar la fuente","Conservar una copia original y documentar la edición","Elegir una versión sin fechas"],1]]],
["Aeternum · Umbrales y Resonancia","umbral","Ficha del umbral","La prueba registra un pulso repetible con margen de variación.","¿Cuándo definís el límite de seguridad?",["Antes del experimento","Después de conocer la respuesta","Cuando alguien lo exija"],0,[
["La frecuencia aparece al usar dos instrumentos juntos. ¿Qué falta?",["Un relato emocionante","Una prueba con instrumentos independientes","Un título académico"],1],
["La observación coincide con una visión. ¿Qué demuestra?",["Un destino único","Una orden","Una coincidencia que requiere contraste"],2],
["¿Qué condición permite detener una prueba?",["Un límite previamente acordado y capacidad de parar","La aprobación del patrocinador","La conclusión exitosa"],0],
["Una réplica produce el fenómeno. ¿Demuestra su origen histórico?",["Sí siempre","No; demuestra que puede reproducirse","Solo si se usa el mismo nombre"],1],
["¿Qué significa una incertidumbre registrada?",["Que el equipo ocultó datos","Que toda observación es falsa","Que se reconocen los límites del conocimiento"],2]]],
["Imperium · Acuerdos y responsabilidad","acuerdo","Acuerdo de cooperación","Una comisión propone otorgar a una persona el poder de suspender toda revisión.","¿Qué mejora el acuerdo?",["Revisión compartida y posibilidad de objeción","Más autoridad sin controles","Eliminar actas"],0,[
["Una beca exige apoyo personal al patrocinador. ¿Qué problema existe?",["Una cuestión estética","Un conflicto de interés","Ningún problema"],1],
["Un integrante discrepa del informe. ¿Qué hacés?",["Excluir su postura","Pedirle una firma vacía","Registrar su desacuerdo y sus fundamentos"],2],
["¿Qué permite supervisar una decisión?",["Actas, criterios y revisión independiente","Un juramento secreto","La antigüedad del cargo"],0],
["Una persona abandona voluntariamente la comisión. ¿Qué corresponde?",["Castigarla","Respetar la decisión y revisar responsabilidades","Obligarla a seguir"],1],
["¿Qué caracteriza una cooperación legítima?",["Dependencia de un solo cargo","Ausencia de límites","Participación libre y responsabilidades claras"],2]]],
["Génesis · Conservación y bienestar","muestra","Muestra protegida","El material biológico cambia tras una alteración de luz y humedad.","¿Qué priorizás?",["La rapidez","La conservación y un control ambiental","La exhibición"],1,[
["Una muestra se deteriora al medirla. ¿Qué hacés?",["Suspender y revisar el método","Continuar por la nota","Desechar el registro"],0],
["Un integrante muestra agotamiento. ¿Qué es razonable?",["Aumentar el turno","Pedirle que lo oculte","Redistribuir tareas y ofrecer descanso"],2],
["¿Cómo comparás el efecto de iluminación?",["Cambiar todo a la vez","Controlar las demás condiciones","Usar muestras distintas sin anotar"],1],
["¿Qué debe incluir una ficha de conservación?",["Condiciones, cambios y responsable","Solo una imagen","La conclusión sin evidencia"],0],
["Una intervención tiene beneficio incierto. ¿Qué corresponde?",["Aplicarla sin aviso","Evaluar límites y riesgos antes de proceder","Declararla inocua"],1]]],
["Nexum · Vínculos y límites","nexo","Diagrama Nexum","El mecanismo responde a una cooperación voluntaria y se detiene cuando una persona se retira.","¿Cuál es su condición central?",["Subordinación","Eternidad","Cooperación revisable"],2,[
["Un noveno enlace relaciona datos de ocho pilares. ¿Qué no implica?",["Que una persona deba controlarlos todos","Que exige cooperación","Que merece estudio"],0],
["Una persona quiere detener la sincronización. ¿Qué hacés?",["Conservar la conexión sin permiso","Detenerla y registrar lo ocurrido","Manipular su decisión"],1],
["¿Qué preserva la autonomía de los participantes?",["Una orden irreversible","Un compromiso sin salida","Consentimiento informado y revocable"],2],
["¿Qué permite verificar la cooperación?",["Registros limitados y revisión independiente","Acceso total a la memoria ajena","Un único líder sin controles"],0],
["Un resultado útil tiene consecuencias no previstas. ¿Qué sigue?",["Revisión colectiva y medidas de reparación","Silencio institucional","Declarar el resultado perfecto"],0]]],
["Comisión · Defensa del informe final","informe","Informe de reconstrucción","La comisión reúne pruebas materiales, testimonios y resultados con límites documentados.","¿Qué falta antes de publicar?",["Un título llamativo","Una revisión de contradicciones y privacidad","El nombre de un culpable"],1,[
["El informe contiene una hipótesis no confirmada. ¿Cómo se presenta?",["Como una posibilidad pendiente de prueba","Como una certeza","Como dato eliminado"],0],
["Una fuente falta. ¿Qué hacés?",["Inventás el contenido","Declarás la falta y explicás su efecto","Cerrás toda la investigación"],1],
["¿Qué diferencia permite evaluar una explicación?",["Prestigio","Cantidad de páginas","Correspondencia entre evidencia y conclusión"],2],
["¿Cómo se publica un archivo con datos sensibles?",["Con redacción y autorización pertinentes","Con identificadores privados","Con acceso completo obligatorio"],0],
["¿Qué significa corregir una historia institucional?",["Reemplazar una certeza por otra","Aceptar revisión, límites y nuevas pruebas","Borrar lo que no conviene"],1]]]
];
for(let a=0;a<FUTURE_TESTS.length;a++){
 const [name,id,item,clue,q,opts,right,questions]=FUTURE_TESTS[a],start=48+a*10;
 const examIndex=EXAMS.length;
 EXAMS.push({ch:start+5,name,questions});
 const key="future_"+id;
 QUESTS.push({ch:start+2,id:key,name:item,place:a%4,clue,q,opts,right,item});
 ITEMS[key]=clue;
 CHECKPOINTS.push({at:start+4,quest:key},{at:start+7,exam:examIndex});
}
