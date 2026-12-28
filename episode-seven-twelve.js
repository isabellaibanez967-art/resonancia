/* Escenas originales de los capítulos 7–12; conservan los desenlaces y las decisiones previas. */
const NEXT_EPISODES={
6:[
["Residencia estudiantil","La puerta entreabierta","Un ruido en el pasillo",`No te despertó la alarma. Te despertó un objeto que cayó del mueble del pasillo. Al abrir, encontrás a {{route}} recogiendo hojas de una carpeta que se abrió al tropezar con una alfombra. Algunas están llenas de tachaduras; otras contienen dibujos que no se parecen en nada a los trabajos de clase.

—No era mi plan que alguien viera este desastre.

Una risa se escapa antes de que pueda fingir que no le importa. En lugar de mirar las hojas, te agachás para levantar la carpeta. Hay una fotografía boca abajo. No necesitás verla para saber que es importante.

La puerta de la habitación queda abierta. Desde el interior se oye una ventana golpear suavemente. {{route}} agradece la ayuda y te invita a pasar a la sala común, donde la luz de una lámpara apenas alcanza para iluminar dos tazas.`],
["Residencia estudiantil","La cara que no mostramos","Café en la cocina",`El agua tarda una eternidad en hervir. {{route}} apoya los codos en la encimera, mira el vapor y te pregunta algo que no esperabas: ¿te gusta cómo te ven las demás personas en Resonancia?

La pregunta te hace pensar en tu propio nombre. En cómo sonaba cuando alguien lo pronunciaba por primera vez en el aula, en la diferencia entre presentarte y sentir que te conocen. Hay estudiantes que parecen haber aprendido de memoria su papel antes de entrar en la academia. Otros, como vos, todavía están probando quiénes quieren ser.

—A veces me pasa que digo lo que esperan de mí —admite—. Y después no sé cómo volver a ser yo.

La conversación no tiene una respuesta correcta. Una taza suena contra el plato. El mundo, por unos segundos, parece caber en la cocina.`,[
["Contarle algo que casi nadie sabe de mí.",{trust:2},"{{route}} baja la taza y te escucha. La conversación cambia de tono; ya no se trata de llenar el silencio."],
["Preguntarle cómo quiere que lo conozcan.",{trust:1},"La pregunta le sorprende. Después de pensar unos segundos, responde con una sinceridad inesperada."],
["Mantener una conversación ligera.",{caution:1},"La noche continúa entre bromas tranquilas, sin necesidad de abrir ninguna herida."]]],
["Patio central","La apuesta del amanecer","Una escapada breve",`Apenas asoma la primera luz, una conversación absurda sobre el desayuno termina en una apuesta: llegar a la panadería antes de que se acaben los pastelitos de crema. Los pasillos están vacíos. No necesitan correr tanto, pero corren igual.

Una ráfaga de viento arrastra una servilleta y {{route}} intenta atraparla sin soltar la bolsa. Fracasa de manera espectacular. Por primera vez lo ves completamente fuera de control, no por miedo ni por una anomalía, sino por una tontería. La risa parece contagiosa.

Al final de la escalera, un estudiante les señala el reloj. La panadería ni siquiera abrió todavía. Se miran, respirando agitados, y se ríen de nuevo.

—Bueno. Técnicamente hemos ganado. Somos las primeras personas en perder.

El aire huele a pan recién hecho. Esperan juntos frente a la puerta, con esa clase de silencio que no se siente incómodo.`],
["Patio central","Una decisión pequeña","Un desayuno compartido",`La panadera abre la puerta y les ofrece dos opciones: una mesa cerca de la ventana o una terraza diminuta junto al jardín. El desayuno dura más de lo esperado, porque en algún momento dejan de hablar del tiempo y empiezan a imaginar qué harían si pudieran disponer de un día entero sin horarios.

{{route}} dibuja una idea en una servilleta. Observás la forma en que sostiene el bolígrafo, la predisposición a borrar y volver a intentar. Hay algo íntimo en conocer esos detalles que no aparecen en ningún expediente.

—¿Qué te gustaría hacer conmigo, si pudiéramos elegir?

Entre los platos todavía calientes, descubrís que es más difícil contestar a una pregunta sencilla que resolver un examen.`,[
["Elegir una actividad juntos, sin prisas.",{trust:1},"Acuerdan buscar una tarde que les pertenezca. La idea queda escrita en una esquina de la servilleta."],
["Hacer una broma sobre sus planes imposibles.",{trust:1},"{{route}} suelta una carcajada tan inesperada que la panadera mira hacia su mesa."],
["Decir que también necesito tiempo a solas.",{caution:1},"Te devuelve una sonrisa tranquila. No hace falta compartir cada minuto para querer volver a verse."]]],
["Residencia estudiantil","La libreta cerrada","Antes de regresar a clase",`La carpeta sigue cerrada sobre el mueble cuando volvés a la residencia. Esta vez no te produce curiosidad; te recuerda que todos guardan una parte de su vida fuera de las miradas ajenas.

{{route}} recupera las hojas y coloca la fotografía entre las páginas. Antes de marcharse, se vuelve hacia vos.

—Gracias por esta mañana, {{name}}.

No añade nada. El sonido de la puerta al cerrar te parece diferente al del comienzo de la noche. En la agenda hay una anotación para la próxima práctica de Logos. Por ahora, no dice nada del Protocolo 82, ni del Consejo, ni de ninguna frecuencia extraña. Solo marca una hora y un aula.

Guardás el recuerdo de la carrera absurda, el olor a pan y una conversación que no figuraba en el horario. Algunas personas llegan a cambiar tu vida de maneras diminutas, mucho antes de que puedas ponerles un nombre.`]
],
7:[
["Laboratorio de Logos","La mesa de calibración","El desafío comienza",`La práctica de Logos deja un problema sin resolver: dos pantallas muestran gráficos idénticos, pero una de ellas está reproduciendo una simulación. El ayudante coloca sobre cada mesa un cronómetro y una libreta. El grupo que consiga distinguirlas deberá explicar cómo lo hizo, no solamente señalar una pantalla.

{{route}} observa las curvas. —Si nos equivocamos, que sea por algo que podamos recordar.

La primera vez intentan comparar el color. No funciona. La segunda, el movimiento. Tampoco. Entonces descubren una diferencia: al comenzar una medición, la pantalla izquierda tarda un instante en estabilizarse. La derecha repite siempre exactamente la misma transición.

El ayudante les recuerda que una apariencia convincente no es suficiente para emitir un resultado. Necesitan una prueba que el resto de la clase pueda repetir. La libreta todavía está casi vacía.`],
["Laboratorio de Logos","Tres pruebas","Una hipótesis bajo presión",`Una estudiante del equipo de al lado intenta desconectar un sensor para comprobar cuál de los dos gráficos cambia. El ayudante explica que hay una prueba autorizada en el panel de control; no necesitan tocar el equipo. En la mesa de ustedes, los dos indicadores siguen dibujando ondas.

{{route}} propone comparar tres mediciones realizadas con el mismo procedimiento. Si la señal cambia cuando varían las condiciones de la prueba, eso podría ayudarles a encontrar la procedencia de la lectura. Si ambas pantallas vuelven siempre al mismo dibujo, tendrán que buscar otra forma.

El temporizador marca el final de la primera parte. Hay tiempo para una comprobación adicional.

¿Qué anotás en la hoja de trabajo?`,[
["Repetir la medición y registrar cada resultado.",{clues:2},"El gráfico izquierdo responde con pequeñas variaciones. El derecho conserva intacto su patrón. El ayudante acepta su procedimiento."],
["Pedir a otro equipo que reproduzca nuestra prueba.",{clues:1,trust:1},"Otro equipo realiza la misma comprobación y obtiene una diferencia equivalente. Comparan los cuadernos."],
["Registrar la duda sin atribuir todavía un origen.",{caution:1},"Anotás que aún no hay información suficiente para identificar el dispositivo. La prudencia queda reflejada en el informe."]]],
["Pasillo de Logos","Al otro lado de la puerta","Un resultado incómodo",`Al salir, una estudiante comenta que reconoció una secuencia de cifras de la pantalla. Dice que aparecía también en un antiguo material de clase. Cuando le preguntan de dónde lo recuerda, duda. Tiene una evaluación pendiente y no quiere meterse en una discusión que no puede demostrar.

{{route}} le pregunta si puede indicar solamente el libro o la asignatura. La estudiante escribe una referencia y se marcha antes de que alguien más escuche.

En la hoja hay un número: 82. Podría ser una casualidad, especialmente tratándose de una referencia académica. Pero bajo el número figura una abreviatura desconocida.

Entre las dos personas deciden guardar la nota con la fecha y el lugar en que la recibieron. No necesitan perseguir a quien la entregó. El siguiente paso es averiguar si la referencia existe.`],
["Patio central","Un equipo imperfecto","El descanso después de la prueba",`Los estudiantes salen del laboratorio comparando resultados y dramatizando sus errores. Alguien declara que jamás volverá a confiar en un gráfico demasiado bonito. {{route}} imita la voz solemne del ayudante y vos no podés contener la risa.

En un banco, al fin se sientan. El reloj marca una hora que les habría permitido ir directamente a la biblioteca. Sin embargo, quedarse cinco minutos más parece una pequeña victoria.

—Me gusta cómo trabajamos cuando podemos equivocarnos sin tener que fingir.

Un grupo atraviesa el patio con invitaciones al baile de los Pilares. Una de las tarjetas termina en sus manos, adornada con un símbolo de cada facultad. {{route}} la sostiene entre los dedos, como si no quisiera preguntar demasiado pronto.

—¿Vas a ir?`,[
["Sí, me gustaría verte allí.",{trust:2},"Una sonrisa aparece de inmediato. {{route}} guarda la tarjeta con más cuidado del necesario."],
["Puede ser. Quiero ver qué ropa encuentro.",{trust:1},"Empiezan a discutir colores y estilos; la decisión de asistir queda abierta."],
["Quizá prefiera una noche más tranquila.",{caution:1},"{{route}} deja la invitación a tu alcance, sin convertirla en una obligación."]]]
],
8:[
["Boutique del campus","El color de esta noche","Preparativos del baile",`La tienda parece haber cambiado de personalidad. Las perchas brillan bajo pequeñas lámparas y junto al mostrador improvisaron un rincón para probar combinaciones. Una estudiante sostiene tres cintas de colores distintos y discute consigo misma cuál combina con su chaqueta.

Tu entrada al baile no depende de comprar una prenda. Podés asistir tal como estás, elegir algo que ya tengas en el vestidor o buscar un estilo nuevo. {{route}} observa las decoraciones mientras esperás frente al espejo.

—Que te guste a vos. Con eso alcanza.

La frase te produce una sonrisa. Durante la tarde, probás imaginar cómo te verás bajo las luces del salón. De paso, encontrás una tarjeta olvidada en un estante: lleva dibujada una estrella de nueve puntas. La guardan para consultar más adelante; hoy quieren disfrutar también del baile.`],
["Salón de la academia","Cuando empieza la música","La recepción",`La puerta del salón se abre como si diera a otro mundo. El techo de cristal refleja luces doradas y violetas. Cada mesa está adornada con una pequeña pieza que representa uno de los Pilares. Algunos estudiantes bailan de inmediato; otros se quedan junto a la comida, hablando con nerviosismo.

{{route}} aparece entre las personas que llegan. Por un momento, el bullicio se vuelve lejano. Intercambian una mirada que dura un segundo más de lo habitual.

La música cambia. Alguien golpea sin querer una copa y su acompañante se apresura a salvarla. Se escuchan risas. No hay un baile perfecto ni hace falta que lo haya.

{{route}} extiende una mano y espera, sin dar por sentado lo que vas a hacer.`,[
["Aceptar el baile y acercarme.",{trust:2},"Aceptás la mano. Al principio ambos buscan el ritmo; al encontrarlo, se ríen de sus propios pasos."],
["Pedir una canción más lenta.",{trust:1},"Esperan juntos a que cambie la música. La conversación resulta tan especial como el baile."],
["Proponer que nos quedemos conversando.",{caution:1},"Eligen una mesa apartada. El salón sigue celebrando mientras ustedes encuentran su propio ritmo."]]],
["Salón de la academia","Los pasos que no ensayamos","Entre luces",`La canción termina antes de lo que esperabas. Un nuevo ritmo llena el salón y alguien invita a los asistentes a formar una ronda. El grupo improvisa movimientos y aplausos. {{route}} intenta seguir una combinación demasiado difícil y abandona a mitad de camino con una expresión de derrota teatral.

—Voy a fingir que eso era parte de la coreografía.

La risa te hace olvidar por un instante el expediente 082, las clases, los rumores. Las luces se reflejan en las copas y en los zapatos. Una persona de Nova reparte pequeños sellos con la fecha de la recepción; son recuerdos sencillos, no puntuaciones ni títulos.

Al pasar cerca de una mesa, observás que el sello de nueve puntas que encontraron en la boutique no coincide exactamente con ninguno de los adornos oficiales. La diferencia es evidente, pero no es necesario interrumpir la celebración para resolverla.`],
["Terraza del salón","Más allá del ruido","Un momento bajo el cielo",`En la terraza, el aire frío contrasta con el calor del salón. Desde allí se ven estudiantes que siguen bailando sin saber que detrás de los ventanales hay personas que necesitan descansar.

{{route}} se apoya junto a tu lado y deja escapar un suspiro de alivio. —No sabía que iba a disfrutar tanto de esta noche.

La frase queda suspendida en el aire. Podrías preguntar si habla del baile, de la música o de pasar tiempo con vos. También podrías simplemente disfrutar del momento. De lejos llega el sonido amortiguado de una nueva canción.

Una luz cruza el cielo artificial. Tal vez sea una reflexión de las lámparas, pero su forma recuerda al pequeño símbolo que guardaste. Lo anotás mentalmente. Por esta vez, decidís que no todo tiene que convertirse inmediatamente en una pista.`,[
["Decirle que fue especial compartirlo.",{trust:2},"{{route}} te mira con sorpresa y una sonrisa que tarda en desaparecer. «Para mí también, {{name}}»."],
["Preguntarle qué momento recordará.",{trust:1},"Recuerda un detalle que ni siquiera habías notado: el instante en que se encontraron entre la multitud."],
["Quedarme mirando las luces en silencio.",{caution:1},"El silencio es cómodo. Se quedan un rato hasta que el frío les recuerda que pueden volver adentro."]]],
["Salón de la academia","El último acorde","Fin de la recepción",`La última canción llega acompañada de un anuncio de cierre. Algunos estudiantes protestan por costumbre; otros se apresuran a recoger sus pertenencias. El suelo está sembrado de pequeños trozos de confeti.

A la salida, {{route}} ofrece guardar la tarjeta del baile junto al mapa de la academia. La fecha y los nombres no explican por qué esta noche importó. Pero quizás eso sea parte de su encanto.

Mientras regresan, la luz del salón se apaga detrás de ustedes. Te queda el recuerdo de una mano ofrecida, una respuesta que elegiste libremente y una conversación sobre cómo querías pasar la noche.

No sabés qué ocurrirá cuando vuelva a comenzar la semana. Sí sabés que el recuerdo de este baile ya forma parte de tu propia historia.`]
],
9:[
["Distrito Central","El día sin planes","Una mañana libre",`La primera mañana sin clases parece un error de calendario. Revisás dos veces el horario antes de aceptar que es verdad. No hay evaluaciones, ni citas con la dirección, ni sesiones de investigación obligatorias. {{route}} envía un mensaje breve: «¿Salimos a conocer algo distinto?».

En las calles cercanas a la academia, las cafeterías preparan sus mesas y una tienda de instrumentos coloca un cartel junto a una guitarra. La ciudad no está completamente despierta. Es agradable caminar sin decidir de antemano en qué lugar tienen que terminar.

Un mapa turístico ofrece tres posibilidades: un pequeño mercado de artesanos, una galería de ilustraciones o un paseo por la plaza del reloj. El día es suyo. Hay espacio para cambiar de idea.`,[
["Ir al mercado y probar algo nuevo.",{trust:1},"Recorren los puestos, comparan dulces y descubren una bebida que ninguno de los dos había probado."],
["Visitar la galería de ilustraciones.",{clues:1,trust:1},"Una obra muestra la ciudad antes de la construcción de sus cúpulas. Después conversan sobre los colores que eligió quien la pintó."],
["Pasear sin un destino concreto.",{caution:1},"Pasan delante de tiendas pequeñas y descubren una plaza donde el reloj va siete minutos adelantado."]]],
["Distrito Central","El regalo absurdo","Una competencia amistosa",`En una tienda de recuerdos hay una caja que dice: «Elegí el objeto que mejor describa a tu compañía». No es un concurso oficial. Alguien dejó la caja como una manera de hacer reír a los visitantes.

{{route}} observa un pequeño gato de madera, un marcador de páginas con una luna y una libreta de bolsillo. Después te propone elegir un objeto imaginario para la otra persona sin necesidad de comprarlo.

Te divertís pensando en cuál encajaría mejor. Cuando llega su turno, su explicación te toma por sorpresa: no eligió un objeto por su apariencia, sino por una frase que habías dicho y que recordaba.

Es extraño descubrir que alguien estuvo prestando atención incluso en momentos que para vos parecían insignificantes.`],
["Distrito Central","Una pregunta de verdad","El café junto a la plaza",`El café tiene pocas mesas y una ventana que ocupa toda la pared. Se sientan mirando a las personas que cruzan la plaza. Hay una familia que intenta decidir adónde ir, una artista dibujando transeúntes y dos amistades que discuten cuál es el mejor helado.

{{route}} te mira por encima de la taza. —Si pudieras elegir una cosa que recordaran de vos, ¿qué sería?

La pregunta parece más difícil que cualquier examen. Durante unos segundos escuchás el ruido de la cuchara contra la porcelana. No tenés que dar una respuesta impresionante. Solamente elegir qué deja espacio para ser quien sos.

{{route}} no aparta la mirada, aunque su expresión suaviza la seriedad de la pregunta.`,[
["Que fui alguien con quien se podía ser sincero.",{trust:2},"«Creo que ya lo estás logrando», responde {{route}}. La frase sale tan naturalmente que después parece sorprenderse de haberla dicho."],
["Que tuve el valor de hacer mis propias elecciones.",{trust:1},"{{route}} asiente. Después te cuenta una decisión difícil que recuerda haber tomado."],
["Que aprendí a disfrutar mi vida, sin exigirme tanto.",{caution:1},"Levantás tu taza y brindan por una tarde que no necesita ningún resultado."]]],
["Distrito Central","La despedida que espera","Última parada",`Los semáforos de la plaza cambian de color cuando el sol empieza a bajar. Al volver hacia la academia, pasan junto al escaparate de la tienda de instrumentos. Un reflejo muestra a dos personas caminando juntas. Podrían ser dos amistades, dos personas que empiezan a gustarse, o simplemente alguien que encontró compañía para una tarde especial.

En la entrada, {{route}} se detiene. —Gracias por salir conmigo, {{name}}.

La respuesta puede ser sencilla. No hace falta decidir hoy qué significará la relación mañana. Basta recordar la caminata, las bromas y el momento en que alguien te preguntó algo sin esperar una respuesta perfecta.

El reloj de la academia vuelve a marcar las obligaciones. Pero ahora tenés un lugar al que podrías regresar porque querés hacerlo, no porque figure en tu horario.`]
],
10:[
["Archivo de Legado","El error que nadie corrigió","Consulta del registro",`La hoja de matrícula tiene cuatro líneas tachadas. No presentan el mismo tipo de tinta que el resto del registro. En el margen figura una indicación de traslado, pero no hay ninguna referencia a un destino.

La archivista coloca dos reproducciones autorizadas sobre la mesa. Explica que las tachaduras no permiten asegurar qué sucedió con los estudiantes; podrían responder a un cambio administrativo o a una decisión deliberada de ocultar información. Para resolverlo, necesitan otros documentos.

{{route}} observa el orden de las páginas. La hoja siguiente conserva marcas de presión, como si alguien hubiera escrito una nota sobre ella. No se distingue un nombre completo, pero sí una abreviatura que empieza con N.

Un reloj antiguo marca cada segundo. El archivo no parece un lugar preparado para grandes revelaciones, y justamente por eso lo que encontraron resulta inquietante.`],
["Archivo de Legado","El registro paralelo","Una pista que merece comprobarse",`La archivista localiza un inventario independiente de los cursos de aquel año. En lugar de nombres, contiene números de matrícula y fechas de actividad. Cuatro entradas coinciden con el intervalo de las tachaduras.

{{route}} señala que coincidir en el tiempo no significa que sean las mismas personas. El dato que podrían comprobar es si las referencias cruzadas están registradas en ambos inventarios. La archivista permite una comparación allí mismo.

En una hoja aparte anotan los números de página. Uno de los registros conserva la palabra Nexum en el encabezado de una actividad. No dice si se trataba de una facultad, un programa de investigación o una denominación provisional.

La posibilidad de un noveno Pilar vuelve al centro de la historia. Antes de cerrar la consulta, te toca elegir cómo dejar constancia.`,[
["Registrar las referencias y sus límites.",{clues:2},"La archivista firma la ficha de consulta. Tienen una fuente que podrán citar sin reproducir los expedientes."],
["Consultar si se puede pedir una descripción del programa.",{clues:1,trust:1},"Queda registrada una solicitud formal para localizar información pública sobre Nexum."],
["Guardar la pregunta para otra investigación.",{caution:1},"Dejás los documentos en su sitio y anotás solamente el catálogo consultado."]]],
["Pasillo de Legado","El nombre que importa","Una conversación inesperada",`Una persona del archivo había escuchado parte de la conversación. Se acerca cuando el pasillo está despejado y explica que su familia estudió en Resonancia, pero que no desea participar en una investigación personal.

{{route}} se aparta un poco para dejarle espacio. La persona les agradece que no hayan fotografiado las hojas. Luego les dice que alguna vez escuchó hablar de una estación en el Distrito Central, cerrada después de una auditoría.

No sabe si la estación guarda relación con Nexum. Su información proviene de una historia familiar, y no quiere que se convierta en un rumor sobre sus parientes.

Pueden agradecerle el dato y buscar fuentes públicas por su cuenta. La situación les recuerda que una historia no es solo la secuencia de hechos que aparecen en las páginas: también son las personas que tuvieron que vivirlos.`],
["Residencia estudiantil","Una nota en el margen","El regreso",`La carpeta de investigación tiene ya un separador para documentos verificados y otro para preguntas. Sobre el escritorio, {{route}} escribe la ubicación de la estación en un papel independiente. No guarda ningún nombre.

—¿Te das cuenta de lo lejos que llegamos desde aquella primera noche?

Por primera vez, el misterio parece tener una dirección geográfica. La próxima actividad académica los llevará al Distrito Central. Podrían reconocer el lugar sin entrar en zonas cerradas ni interferir con sus instalaciones.

Antes de levantarse, {{route}} observa tu cuaderno, sonríe y señala un dibujo que hiciste durante un descanso. No todo lo que guardás en esas páginas tiene que ver con una investigación.

Cierran la carpeta y preparan las cosas para mañana. El número 082 sigue sin explicar por qué la terminal mostró tu nombre, pero ahora está conectado a un posible lugar de la ciudad.`]
],
11:[
["Distrito Central","El vidrio y las sombras","Salida académica",`La salida empieza como cualquier visita organizada. Un guía señala los edificios más antiguos, explica cómo funciona el transporte y les pide que se mantengan en las zonas habilitadas. Desde la avenida principal, el vidrio de la Cúpula parece formar parte del horizonte.

{{route}} te señala un detalle que no aparece en las imágenes turísticas: debajo de algunos puentes hay placas que conservan fechas anteriores al diseño urbano actual. Una señala el antiguo recorrido de una línea de transporte.

Cuando llegan a la plaza, reconocés la referencia que habían anotado en el archivo. La estación clausurada se encuentra al final de una calle peatonal. No necesitan entrar. Hay un cartel informativo permitido al público y una vieja fotografía de la inauguración.

El guía anuncia media hora libre para recorrer la plaza. Es una oportunidad para conocer algo más de la ciudad.`],
["Distrito Central","Una estación que recuerda","El exterior del edificio",`El cartel explica que la estación fue cerrada tras una reorganización de servicios. No menciona Nexum. En la fotografía, el edificio conserva una entrada que hoy está cubierta por un panel de vidrio.

{{route}} compara la fecha con la referencia del archivo. No coinciden exactamente, pero pertenecen al mismo período. El cierre pudo haber ocurrido meses después de las actividades de estudio. Necesitan una línea temporal más precisa.

Una trabajadora del pequeño centro de información turística les cuenta que el museo municipal conserva programas de las inauguraciones y anuncios de transporte. Les entrega un mapa con la dirección y los días de apertura.

En el borde del mapa aparece un símbolo parecido al de la terminal, aunque tiene ocho puntas en lugar de nueve. Es una pista sobre el diseño, no todavía sobre lo ocurrido.`,[
["Guardar la referencia del museo y el cartel público.",{clues:2},"La trabajadora indica qué colección consultar. Anotás la información en el cuaderno."],
["Preguntar si hay una exposición abierta sobre la estación.",{clues:1,trust:1},"Les recomienda visitar la galería pública del centro durante la próxima salida."],
["Esperar a contarle al resto del grupo.",{caution:1},"Vuelven hacia la plaza. La estación permanece cerrada y la consulta queda para otro día."]]],
["Distrito Central","El mercado de los recuerdos","Un intervalo para respirar",`El puesto de una artista llama tu atención. Sus dibujos muestran lugares de la ciudad tal como son en días de lluvia, sin retirar los cables, las sombras ni las personas que esperan el transporte. No se parece a la imagen perfecta de las postales oficiales.

{{route}} elige un dibujo y te pregunta qué cambiarías si pudieras diseñar una plaza para la academia. Empiezan hablando de bancos y terminan imaginando una fuente imposible, una sala abierta hasta tarde y un lugar donde nadie tuviera que consumir algo para sentarse.

El vendedor del puesto vecino se ríe de la descripción. Les ofrece dos pequeños papeles para que dibujen su propuesta. Entre trazos torpes y tachaduras inventan un lugar que quizá nunca exista. Aun así, se siente real mientras lo imaginan.

Cuando el grupo empieza a reunirse, doblás tu dibujo. La investigación ya no trata solamente del pasado; también empieza a hacerte pensar en el futuro.`],
["Patio central","La ciudad de mañana","Después de la visita",`El viaje de vuelta transcurre entre estudiantes agotados, bolsas de recuerdos y discusiones sobre qué lugar habría merecido una visita más larga.

{{route}} se sienta cerca de vos y mira el dibujo de la plaza imaginaria. —Me gustaría volver algún día. No como parte de una salida.

La propuesta te hace pensar en lo diferente que es recorrer la misma calle cuando sos libre de elegir el destino. Guardás el mapa, pero también el dibujo. Ambos pertenecen a la jornada, aunque solo uno pueda ayudar a la investigación.

Cuando el campus aparece entre los árboles, la luz de sus ventanas parece más cálida que al comienzo de la mañana. Quizá sea porque al salir descubriste que Resonancia no termina en sus edificios, y que el mundo que existe fuera de las clases también podría formar parte de tu historia.`,[
["Proponer una futura cita en esa plaza.",{trust:2},"{{route}} guarda el dibujo con cuidado y te pregunta qué fin de semana podrías tener libre."],
["Compartir el plano con el resto del grupo.",{trust:1},"Acuerdan comentar las observaciones y organizar una consulta pública al museo."],
["Reservar la tarde para descansar.",{caution:1},"Se despiden en la entrada. El recuerdo del viaje queda intacto."]]]
]};
function nextEpisodeText(t){return s=>t.replaceAll("{{route}}",ROUTES[s.route]?.name||"Tu compañía").replaceAll("{{name}}",s.name||"")}
function attachNextEpisodes(map){
 for(const [raw,entries] of Object.entries(map)){
  const ch=Number(raw),existing=Object.entries(STORY).filter(([id,sc])=>sc.chapter===ch),destinations=new Map();
  function attach(next){if(!next||STORY[next]?.chapter===ch||STORY[next]?.chapter<ch)return next;
   let prefix=destinations.get(next);if(!prefix){
    prefix="episode_exp_ch"+ch+"_"+destinations.size+"_";destinations.set(next,prefix);
    addEpisodeExpansion(ch,entries.map(([place,title,context,t,options])=>[place,title,context,null,nextEpisodeText(t),options?.map(([label,delta,response])=>[label,delta,nextEpisodeText(response)])]),next,prefix);
    for(let i=0;i<entries.length;i++){const scene=STORY[prefix+i];scene.companion=true;scene.episode=true;for(const c of scene.choices||[]){STORY[c.next].companion=true;STORY[c.next].episode=true;if(c.delta.trust>0){const id=Object.keys(ROUTES).find(k=>next.includes("_"+k+"_"));if(id)c.delta[id]=1}}}
   }return prefix+"0";
  }
  for(const [id,sc] of existing){if(sc.next)sc.next=attach(sc.next);if(sc.choices)for(const c of sc.choices)c.next=attach(c.next)}
 }
}
attachNextEpisodes(NEXT_EPISODES);
