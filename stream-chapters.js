/* Ampliación narrativa de la beta: capítulos 3 a 6. Las escenas originales y sus decisiones permanecen intactas. */
const STREAM_EPISODES={
2:[
["Patio central","El rumor de la mañana","Una noticia empieza a circular",`Al salir del edificio, descubrís que el incidente de la noche anterior tiene tantas versiones como personas que lo cuentan. Una estudiante asegura que se apagaron todas las luces. Otro insiste en que la consola pronunció una palabra. Una tercera persona solo quiere llegar a tiempo a clase y pide que dejen de bloquear la escalera.

En un banco, {{route}} te hace espacio junto a los apuntes. No intenta sacar una conclusión por vos. Miran el cartel de las actividades de la semana y descubren que el horario de mantenimiento fue modificado a mano. Una fecha está tachada, pero el nuevo horario está firmado por la misma oficina.

—Antes de que esto se convierta en un rumor infinito, necesitamos separar lo que vimos de lo que escuchamos —propone.

El viento arranca una esquina del cartel. La sujetás antes de que termine en la fuente. La fecha original es legible. Anotarla no demuestra culpabilidad, pero significa que ahora poseen una pregunta concreta para presentar a quien corresponda.`],
["Biblioteca de Legado","Dos versiones","Una consulta discreta",`La biblioteca tiene una sala pequeña donde los estudiantes pueden pedir ayuda sin interrumpir a quienes estudian. La encargada les entrega dos fichas de consulta. Una corresponde al registro de mantenimiento; la otra, a las interrupciones de las instalaciones.

No coinciden. En una, la sala estaba cerrada. En la otra, estaba abierta para una revisión extraordinaria. La encargada les explica que las fichas provienen de departamentos distintos y que una diferencia no demuestra que alguien haya mentido. Si tienen una observación directa, pueden dejar una solicitud formal para revisar los documentos.

{{route}} mira los espacios vacíos de la segunda ficha. Hay una hora sin especificar y una anotación que remite a un libro que ya no está en la estantería. No hace falta robarlo ni acceder a un archivo prohibido. La encargada ofrece localizar el número de inventario.

Te pide que elijas cómo registrar la consulta.`,[["Anotar únicamente lo que podemos verificar.",{clues:1},"La encargada agradece la precisión. Tu solicitud queda registrada sin señalar culpables."],["Escribir también por qué nos preocupa.",{trust:1},"La encargada distingue tu preocupación del informe de hechos. Ambas cosas quedan registradas."],["Pedir primero cómo protege la academia estos datos.",{caution:1},"Te explica que la consulta no autoriza a copiar nombres de otros estudiantes. Anotás solo la referencia pública."]]],
["Residencia estudiantil","El cuaderno compartido","Poner las ideas en orden",`De vuelta en la sala común, hay un plato con galletas que alguien dejó junto a una nota: «No todas las reuniones tienen que parecer exámenes». Abrís el cuaderno encima de la mesa y dibujás tres columnas: hechos, dudas y posibles explicaciones.

{{route}} escucha mientras escribís. En un momento, te propone dibujar un signo de interrogación en lugar de una flecha. Una flecha parece decir que una cosa causa la otra, y todavía no saben si es así. La observación es pequeña, pero cambia todo el esquema.

Cuando terminan, el cuaderno no contiene una gran revelación. Tiene algo más útil: preguntas que podrían responderse. Queda pendiente descubrir quién autorizó la revisión, por qué el nombre apareció en pantalla y qué significa el número 082.

La mesa está llena de tazas y el sol empieza a esconderse. {{route}} te pregunta si siempre organizás tus pensamientos así o si hoy necesitabas poner orden en algo que te había asustado. Podés responder con sinceridad, sin convertir la conversación en una prueba.`],
["Jardín de invierno","Una pausa elegida","Algo que no trata del misterio",`La tarde termina en el jardín. Un grupo ensaya una presentación debajo de una galería de cristal. Alguien sostiene una hoja al revés y sus compañeros se ríen, no de la persona, sino del pequeño desastre colectivo.

{{route}} señala un lugar libre junto a las plantas. Por primera vez desde el incidente, tienen unos minutos en los que nadie espera una respuesta. El silencio deja espacio para hablar de cualquier cosa: canciones, comidas favoritas, un recuerdo de antes de la academia o una asignatura que pensaban odiar y terminaron disfrutando.

No todas las conexiones aparecen porque dos personas guardan un secreto. A veces se forman cuando alguien recuerda cómo preferís el té o se acuerda de dejarte el lado menos frío del banco.

{{route}} ofrece acompañarte de regreso. El misterio seguirá allí mañana. Hoy podés decidir qué clase de cercanía te resulta cómoda.`,[["Quedarme un poco más para conversar.",{trust:1},"La conversación encuentra su propio ritmo. Ninguna respuesta se convierte en una obligación."],["Agradecer la compañía y descansar.",{caution:1},"Se despiden sin convertir el descanso en una distancia definitiva."],["Proponer que nos encontremos otro día.",{"trust":1},"Acuerdan buscar un momento en el que ambos tengan ganas y tiempo."]]],
["Residencia estudiantil","Una promesa razonable","La investigación continúa",`Antes de dormir, volvés a abrir el cuaderno. El número 082 está rodeado de signos de interrogación, no de nombres. Guardás la referencia de la biblioteca y la fecha del cartel. No compartís información privada de otros estudiantes.

Un mensaje de {{route}} llega cuando estás por apagar la luz: «No hace falta que resolvamos esto hoy. Mañana podemos averiguar cuál es el siguiente paso».

Mirás la pantalla durante un instante antes de responder. No hay una declaración dramática, pero sí un recordatorio de que alguien aceptó caminar a tu lado sin exigir que le entregues todas tus respuestas. Eso también importa.

Desde la ventana, las luces de la Cúpula parecen inmóviles. Durante unos segundos te preguntás cuántas historias están comenzando en los dormitorios vecinos. Después cerrás el cuaderno. La investigación acaba de comenzar, y tu vida en Resonancia también.`]
],
3:[
["Aula magna","La pregunta incómoda","Una reunión de estudiantes",`El aula está organizada en círculo. No hay una tarima ni una mesa principal. La responsable de la reunión empieza por explicar que nadie tiene que compartir detalles de una experiencia personal para participar.

Sobre una pizarra aparecen dos preguntas: ¿qué información necesitamos para comprender una anomalía? ¿Qué información pertenece únicamente a las personas involucradas?

Al principio parecen fáciles. Después, una estudiante pregunta qué ocurre si el dato privado de alguien es también la única pista disponible. Otro propone que siempre se entregue todo a la dirección. Una compañera le recuerda que entregar datos sin contexto también puede causar daño.

{{route}} se queda cerca mientras escuchás. La discusión no se parece a una competición: cuando alguien cambia de opinión, nadie lo celebra como una derrota del otro. La responsable anota tres propuestas y pide que cada persona pueda explicar su posición sin interrupciones.

Te toca intervenir.`,[["Defender que la información personal necesita límites.",{trust:1},"La reunión incorpora una regla de consentimiento para las consultas."],["Pedir que cada afirmación tenga una fuente.",{clues:1},"La responsable añade una columna de referencias al acta."],["Escuchar todas las posiciones antes de opinar.",{caution:1},"Tomás notas y encontrás una diferencia que vale la pena preguntar más tarde."]]],
["Biblioteca de Legado","El permiso de consultar","Una respuesta inesperada",`La solicitud que dejaste recibe una respuesta. No han localizado aún el documento completo, pero el inventario confirma que hubo una revisión extraordinaria. La autorización fue concedida a un equipo técnico, no a un estudiante.

Eso descarta una de las versiones que circulaban por el patio. No explica todo lo que ocurrió, y la diferencia es importante.

La encargada coloca una carpeta de consulta encima de la mesa. Dentro hay referencias a otros documentos públicos, una hoja de cambios de instalaciones y un formulario para pedir una entrevista. Les explica que no necesitan examinar expedientes personales para investigar un problema de mantenimiento.

{{route}} revisa la lista sin arrancar ninguna hoja. —Podríamos pedir una entrevista. O empezar por comprobar si alguna otra instalación registró el mismo pulso.

La primera opción llevaría a una conversación oficial. La segunda permitiría reunir evidencia independiente. Las dos son legítimas, y ninguna exige que se pongan en riesgo.`],
["Pasillo de Legado","Una conversación interrumpida","Cerca, pero sin presiones",`En el corredor, una puerta se abre de golpe y un grupo pasa hablando de la reunión. Durante un instante, todas las voces parecen formar una sola. {{route}} espera a que el pasillo vuelva a quedar tranquilo antes de seguir hablando.

—No me gustaría que esto se convirtiera en lo único que hacemos cuando nos vemos.

La frase te toma por sorpresa. Hasta ahora el misterio había sido una forma de encontrarse, pero también podía ocupar todo el espacio de la relación. Entre los horarios, los documentos y las dudas, casi no había tiempo para saber qué le gustaba hacer a la otra persona cuando no tenía nada que demostrar.

Se detienen junto a una ventana. En el piso de abajo hay estudiantes con instrumentos, libros y cajas de materiales para distintos clubes. Una chica reparte invitaciones para un taller de fin de semana.

{{route}} te ofrece una de las invitaciones. «Podríamos ir por gusto. Sin investigar nada».

No tenés que dar una respuesta inmediata. La invitación no es una condición para seguir colaborando.`,[["Me gustaría hacer algo fuera de la investigación.",{trust:1},"La invitación queda guardada entre tus apuntes, sin fecha obligatoria."],["Preguntar qué actividad preferiría.",{trust:1},"Comparan las actividades y dejan la decisión abierta."],["Decir que hoy necesitás tiempo para vos.",{caution:1},"La respuesta es aceptada. La colaboración no depende de que estén juntos todo el tiempo."]]],
["Patio central","La versión que elige quedarse","Un rumor cambia de dirección",`En el patio, el rumor de ayer ha perdido fuerza. Algunas personas reconocen que no vieron nada directamente; otras siguen contando lo que creen que ocurrió. No podés controlar todas las versiones, pero sí elegir qué aportás a la conversación.

Una estudiante se acerca para preguntarte si es cierto que alguien fue sancionado. No hay evidencia de eso. Le aclarás que se está revisando una anomalía y que todavía no conocen la explicación. La estudiante asiente, aparentemente decepcionada por la falta de una historia espectacular, y se marcha.

{{route}} se queda mirando la fuente. —No era la respuesta que quería, pero era la respuesta honesta.

A lo lejos se oye la campana. El grupo de la reunión vuelve a dispersarse entre los edificios. Cierra el día sin una confesión ni un gran enfrentamiento. En cambio, han logrado crear una forma de investigar que no convierte a las personas en sospechosas por el solo hecho de ser diferentes.`],
["Residencia estudiantil","El peso de una verdad","Últimas palabras de la jornada",`La página de hoy termina con dos anotaciones. Una tiene que ver con la investigación: la revisión extraordinaria está confirmada, pero falta comprender su resultado. La otra es personal: no querés perder tu vida cotidiana buscando una explicación para todo.

Guardás la carpeta de consulta donde puedas encontrarla mañana. La academia tiene clases, amistades y lugares que todavía no conocen. Si el misterio ocupa cada momento, quizá terminen olvidando por qué querían estar aquí en primer lugar.

{{route}} envía una última nota: «Gracias por escuchar. Mañana también podemos hablar de cosas normales».

La Cúpula refleja el color de la ciudad bajo una luz que nunca termina de parecer natural. Por primera vez, pensás que tal vez lo más importante no sea descubrir una verdad en solitario, sino decidir qué hacés con ella cuando alguien confía en vos.`]
],
4:[
["Aula de orientación","El horario imposible","Tu primera mañana de clases",`El primer horario oficial parece elaborado por alguien que jamás tuvo que caminar entre los edificios. Hay diez minutos entre dos asignaturas separadas por una galería, un patio y una escalera que algunos llaman «la eterna». Alguien ha dibujado un mapa alternativo en el margen y otra persona ha agregado una advertencia: no confiar en la puerta del segundo piso.

{{route}} te encuentra comparando el mapa con el reloj. En lugar de decirte que conoce todos los atajos, propone comprobar uno de ellos. El camino termina en una sala de ensayo y deben regresar por donde vinieron. La experiencia no mejora el horario, pero sí les arranca una risa.

Finalmente llegan al aula, donde un profesor ha dejado una pregunta escrita en la pizarra: ¿qué esperan aprender aquí que no podrían aprender solos?`],
["Aula de orientación","Un trabajo en pareja","Aprender sin competir",`La actividad consiste en presentar una idea de alguien más sin cambiar su significado. Cada estudiante escucha durante dos minutos, toma notas y después repite lo que entendió. Si se equivoca, la otra persona puede corregirlo.

{{route}} te cuenta una motivación para estar en Resonancia. No es necesario que coincida con la tuya. Cuando llega tu turno, podés hablar de curiosidad, de independencia o del deseo de comprender algo que en otro lugar nadie sabía explicar.

El profesor recorre las mesas. No busca respuestas brillantes ni discursos perfectos. Quiere comprobar que el grupo puede escuchar sin interrumpir. En una mesa cercana, una pareja discute porque una persona convirtió la presentación en una broma. El profesor les pide que vuelvan a empezar.

Cuando revisan las notas, {{route}} descubre que recordaste un detalle que parecía insignificante.`,[["Explicar lo que entendí y preguntar si es correcto.",{trust:1},"Tu compañero corrige un pequeño matiz y agradece que hayas preguntado."],["Compartir lo que yo espero aprender.",{trust:1},"Las dos motivaciones pueden coexistir sin competir."],["Aclarar una duda antes de presentar.",{clues:1},"El intercambio gana precisión y termina sin confusiones."]]],
["Patio central","Una mesa libre","El almuerzo",`El comedor es un lugar distinto del que imaginaste: las mesas largas obligan a compartir espacio, pero hay rincones para quienes necesitan tranquilidad. Una persona que no conocés ofrece una silla libre. Otra pregunta si alguien quiere repartir una bandeja.

{{route}} busca dos lugares donde puedan conversar sin hablar demasiado alto. El menú es más sencillo de lo que sugiere el edificio, y la fila para el postre se convierte en una pequeña aventura. En medio del ruido, notás que varias personas ya parecen haber formado grupos.

No significa que hayas llegado tarde a ninguna amistad. Los vínculos no siguen el horario de las clases. Algunas personas tardan más en encontrar su lugar, otras necesitan aprender a estar solas sin sentir que fracasaron.

Cuando terminan, alguien menciona los clubes que abrirán inscripciones. La academia parece inmensa, pero el día acaba de empezar.`],
["Residencia estudiantil","Un día que sí fue tuyo","Regreso",`Al regresar, el horario tiene anotaciones nuevas. Marcaste un camino que evita la escalera eterna, una mesa tranquila del comedor y un punto donde suele reunirse el grupo de orientación. Son descubrimientos diminutos, pero vuelven la academia un poco menos ajena.

{{route}} se despide después de comprobar que mañana tienen al menos un descanso en común. No hace falta inventar una excusa para volver a verse.

Antes de cerrar el cuaderno, escribís la respuesta a la pregunta de la mañana. Quizá no tengas todavía una meta definitiva. La experiencia de hoy te permitió recordar que aprender en compañía es diferente de intentar impresionar a todo el mundo.

Mañana habrá nuevas dificultades. Hoy, al menos, lograste atravesar el primer día de clases con una pequeña colección de lugares y personas que empiezan a resultarte familiares.`]
],
5:[
["Biblioteca de Legado","La caja de correspondencia","Una colección rescatada",`En la biblioteca, una caja de cartas antiguas ocupa el centro de una mesa. Las cartas no pueden salir de la sala. Algunas tienen sobres sin nombre y otras llevan anotaciones de entrega cancelada. La encargada explica que llegaron desde una residencia clausurada y que todavía están clasificándolas.

{{route}} observa una carta que tiene dibujado un símbolo parecido al que viste durante la ceremonia. No es una prueba de relación con el protocolo, pero es una coincidencia digna de anotarse.

La encargada ofrece mostrarles únicamente los documentos autorizados para consulta. Entre ellos hay una carta de alguien que esperaba reencontrarse con una amistad después de las vacaciones. No hay nombres completos; solo iniciales y una frase: «Si vuelvo tarde, dejame una nota donde siempre».

La historia de una persona desconocida puede conmover sin que necesiten invadir su privacidad. La encargada les pregunta si prefieren ayudar a catalogar o continuar con la consulta.`,[["Ayudar a registrar las referencias de la caja.",{clues:1},"Clasificás tres documentos sin fotografiar datos personales."],["Preguntar por la historia del edificio.",{clues:1},"La encargada ofrece una referencia pública sobre la antigua residencia."],["Dejar las cartas cerradas y respetar su intimidad.",{caution:1},"Anotás solo la información disponible en el inventario."]]],
["Residencia estudiantil","Una carta de ahora","Una invitación diferente",`La caja de correspondencia hace que pienses en las cosas que nunca escribiste. En la residencia, {{route}} deja papel sobre la mesa y propone un ejercicio que no necesita entregarse a nadie: escribir una nota destinada al futuro.

Puede contener una promesa pequeña, una pregunta o una descripción de cómo te sentís ahora. No importa que no tenga una firma bonita ni una frase memorable. Si querés, podés guardarla sin mostrarla.

Mientras escribís, escuchás el sonido del bolígrafo ajeno. Es extraño compartir ese silencio: no obliga a explicar cada pensamiento, y tampoco hace falta fingir que las palabras salen fácilmente.

{{route}} dobla su hoja y la deja dentro de un sobre. «No quiero que esto se convierta en un examen. Si algún día queremos abrirlas, elegimos ese día».

Colocás tu sobre junto al cuaderno. De repente entendés por qué una carta puede importar incluso si no llega a destino.`],
["Jardín de invierno","El buzón de las pequeñas cosas","Una idea de los estudiantes",`En el jardín han instalado un buzón para mensajes anónimos de ánimo. No acepta secretos, rumores ni declaraciones que puedan incomodar a alguien; únicamente frases amables para quien necesite leerlas.

Una nota dice: «No vas tarde a tu propia historia». Otra: «Si hoy solo pudiste continuar, también cuenta». {{route}} lee una sonrisa pequeña entre los mensajes. Propone escribir una frase que habría querido recibir durante un día difícil.

Hay una mesa con tarjetas, lápices y cintas. Elegís una tarjeta sin saber quién la encontrará. Tal vez la lea alguien que ya tiene amigos, alguien que acaba de llegar o alguien que está pasando por una semana complicada.

La pequeña actividad no resuelve nada de la investigación. Pero permite que la academia se parezca un poco más al lugar que ustedes quieren construir.`],
["Residencia estudiantil","Una carta que sí llega","Fin del día",`De regreso, encontrás una nota junto a la puerta: la encargada de la biblioteca ha localizado la referencia del edificio antiguo. La próxima consulta podrá hacerse con permiso y sin acceder a ningún expediente privado.

La noticia se mezcla con el recuerdo de las cartas de hoy. Algunas esperas terminaron sin respuesta. Otras duraron años. La historia de la academia está hecha de hechos que deberían conservarse, pero también de decisiones que pertenecieron solo a quienes las vivieron.

{{route}} te pregunta si querés continuar mañana. Le respondés a tu manera. Lo importante es que la respuesta es tuya.

Guardás la carta destinada al futuro en un rincón donde no se pierda. Quizá un día la leas y te sorprenda descubrir cuánto cambió todo desde esta primera semana.`]
]};
function streamNarration(text){return s=>text.replaceAll("{{route}}",ROUTES[s.route]?.name||"Tu compañía")}
for(const [key,entries] of Object.entries(STREAM_EPISODES)){
 const ch=Number(key),existing=Object.entries(STORY).filter(([id,sc])=>sc.chapter===ch),destinations=new Map();
 function attach(next){if(!next||STORY[next]?.chapter===ch)return next;if(STORY[next]&&STORY[next].chapter<ch)return next;let prefix=destinations.get(next);if(!prefix){prefix="stream_exp_ch"+ch+"_"+destinations.size+"_";destinations.set(next,prefix);addEpisodeExpansion(ch,entries.map(([place,title,context,text,options])=>[place,title,context,null,streamNarration(text),options]),next,prefix)}return prefix+"0"}
 for(const [id,sc] of existing){if(sc.next)sc.next=attach(sc.next);if(sc.choices)for(const c of sc.choices)c.next=attach(c.next)}
}
