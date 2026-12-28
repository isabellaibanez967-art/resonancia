/* Edición narrativa de la primera temporada. Escenas nuevas sin reemplazar identificadores anteriores. */
const ORIENTATION_EXPANSION=[
["Patio central","La plaza de los ocho","Después de la ceremonia",null,`El sonido del aula sigue resonando en tus oídos cuando cruzás el umbral. Afuera, un camino de piedra atraviesa un patio lleno de árboles. Cada uno tiene una cinta del color de uno de los Pilares. Alguien dejó una cinta blanca sin inscripción atada a la rama más baja.

Te entregan un mapa de la academia. En el centro figura la Cúpula y, alrededor, los edificios conectados por caminos que se cruzan de maneras inesperadas. Un estudiante discute con una compañera: asegura que la salida norte lleva al mismo lugar que la este. Ella señala que eso no puede ser posible porque una de las escaleras está clausurada.

Te encontrás ante la primera decisión del día. No es un examen, ni nadie te está evaluando. Sin embargo, el modo en que te acercás a este lugar desconocido podría determinar mucho de lo que venga después. En una fuente cercana, el agua dibuja círculos sobre una inscripción gastada. Al lado, alguien escribió con tiza: «No todo lo que falta está perdido».`,
[["Ayudar a resolver la discusión del mapa",{trust:1},"Comparan los símbolos y descubren que el norte tiene una entrada distinta, aunque ambos caminos terminan en el mismo patio. La compañera te agradece la ayuda y anota la diferencia para que nadie vuelva a confundirse."],["Examinar la inscripción de la fuente",{clues:1},"La piedra es más antigua que los edificios que la rodean. No podés leer toda la inscripción, pero reconocés un símbolo parecido al de la ceremonia. Dibujás su forma para recordarla."],["Recorrer el patio antes de acercarte",{caution:1},"Elegís observar antes de intervenir. Identificás la entrada principal, la enfermería y tres caminos con carteles claros. Ahora sabés cómo volver si te perdés."]]],
["Biblioteca de Legado","Una bienvenida entre libros","La primera visita", "elias",`Adelante. No hace falta que tengas preguntas extraordinarias para entrar en esta biblioteca. Con que tengas curiosidad es suficiente.

Vas a encontrar un catálogo, una mesa de trabajo y un archivador donde conservamos documentos deteriorados. No son secretos; sencillamente, algunos papeles necesitan protección. Cuando alguien te diga que una página tiene prohibido verse, preguntá por qué. Puede ser una razón tan sencilla como que la tinta se desprende.

Vení, quiero mostrarte algo.

Elías te conduce hasta una vitrina con tres cuadernos. El primero tiene una cubierta de tela azul y contiene listas de estudiantes. El segundo guarda dibujos de los edificios antiguos. El tercero parece nuevo, aunque sus bordes están oscurecidos.

Los tres describen la fundación de Resonancia de manera diferente. Uno asegura que comenzó con una ceremonia; otro menciona una biblioteca improvisada; el último habla de estudiantes que todavía no tenían un nombre común para sus dones. No hay necesidad de que elijas inmediatamente cuál es verdadero. Una historia puede conservar fragmentos de puntos de vista diferentes.

Antes de salir, Elías toma una tarjeta en blanco y te invita a formular tu primera pregunta para la biblioteca.`,
[["¿Qué queda de los primeros estudiantes?",{clues:2},"Elías escribe la pregunta y te muestra dónde están los registros que se pueden consultar. Te promete que podrás volver cuando tengas tiempo para aprender a leerlos."],["¿Quién decide qué se conserva?",{trust:1,clues:1},"Elías reconoce que durante años esa decisión estuvo en manos de muy pocas personas. Hoy intenta que los archivos expliquen sus criterios y que los estudiantes puedan hacer preguntas."],["¿Puedo dejar mi pregunta para otro día?",{caution:1},"El profesor te entrega la tarjeta. No hay obligación de devolverla antes de una fecha. A veces, dice, una buena pregunta necesita que uno viva un poco primero."]]],
["Biblioteca de Legado","El libro prestado","Un pequeño descubrimiento",null,`Al fondo del corredor encontrás una mesa donde se permite intercambiar libros de lectura libre. Hay una novela de aventuras con la esquina doblada, un manual de jardinería lleno de apuntes y un cuaderno de recetas cuya última página está manchada de chocolate.

Elegís hojeando despacio. El cuaderno de recetas contiene un mensaje dedicado a alguien que nunca vino a buscarlo: «Si un día llegás y no sabés con quién sentarte, dejá una taza extra en la mesa».

No tiene relación con la ceremonia ni con la frecuencia extraña. Precisamente por eso te llama la atención. La academia no es únicamente una colección de misterios y expedientes. Alguien, mucho antes que vos, necesitó encontrar su lugar aquí. Tal vez había llegado con miedo, con una familia distante o con el deseo de comenzar de nuevo.

Devolvés los libros a su sitio y mirás el espacio reservado para devolver los préstamos. Una nota enumera tres reglas: cuidar lo que se recibe, preguntar antes de llevarse algo y no arrancar páginas aunque una frase nos guste demasiado. Te parece una buena manera de entender otras cosas, no solo los libros.`],
["Jardín de Génesis","El invernadero bajo el cristal","Primer paseo",null,`El jardín exterior parece un mundo aparte. El aire huele a tierra húmeda y las hojas se superponen como pequeñas ventanas verdes. Una manguera descansa en un banco junto a varias macetas numeradas. No hay nadie vigilando la entrada, pero un cartel explica que el invernadero pertenece a todo el alumnado y que cualquiera puede colaborar.

Una de las plantas está inclinada. La tierra luce seca en la superficie y hay un trozo de papel atrapado debajo del recipiente. Cerca se encuentra una regadera y una bandeja con herramientas.

Cuando movés ligeramente la maceta para liberar el papel, descubrís que no es una nota secreta. Es una ficha de cuidados, con el nombre de la especie y una advertencia: esta planta se riega únicamente cuando la tierra está seca a cierta profundidad. La ficha también dice que las hojas se inclinan durante las horas de mucho sol.

Por un instante pensaste que había una emergencia. Ahora entendés que mirar algo no siempre basta para saber qué necesita. Podés comprobarlo, pedir ayuda o simplemente seguir tu paseo.`,
[["Leer la ficha y comprobar la tierra",{clues:1,caution:1},"La tierra está todavía húmeda. Dejás la planta donde está y colocás la ficha a la vista. Tu primera investigación del día no encuentra un peligro, sino una explicación."],["Dejar una nota para quien cuida las plantas",{trust:2},"Anotás lo que observaste sin afirmar que la planta esté enferma. Alguien podrá revisar tu advertencia sin que hayas alterado nada."],["No tocar lo que no conocés",{caution:2},"Acomodás la ficha sin mover más la maceta. Respetar una tarea ajena también puede ser una forma de cuidar el jardín."]]],
["Laboratorio de Nova","Una luz diferente","El recorrido de orientación","adrian",`Llegaste justo a tiempo. Hoy no vamos a utilizar instrumentos complejos. Solo quiero que observes este pequeño experimento.

Sobre una mesa hay tres lámparas transparentes. Las dos primeras parpadean al mismo ritmo; la tercera lo hace con una pausa distinta. Debajo de cada una hay un interruptor y una etiqueta. Parece evidente que la tercera está fallando, pero no hay que confundir una diferencia con un error.

Adrian activa un reloj y las luces vuelven a parpadear. Tras varios ciclos, el destello de la tercera lámpara coincide con el de las otras dos. Después deja de coincidir.

Lo que acabás de ver no requiere ninguna explicación sobrenatural. Si dos ritmos poseen duraciones diferentes, en algún momento se encuentran y luego se separan. Es posible establecer un patrón sin saber todavía para qué se instaló el dispositivo.

El profesor se vuelve hacia vos y espera unos segundos. Tiene la expresión de alguien que prefiere una respuesta pensada a una respuesta que suene brillante. Te pide que le expliques qué observaste, no qué creés que él espera escuchar.`,
[["Vi dos ritmos diferentes que a veces coinciden.",{clues:2},"«Exacto. Observación antes de explicación.» Adrian anota tu respuesta. La primera conclusión es pequeña, pero puede comprobarse."],["Quizá la tercera lámpara fue instalada para probar algo.",{clues:1,trust:1},"«Una hipótesis interesante. Ahora necesitás una forma de distinguirla de otras.» No descarta tu idea, pero te pide conservar la duda."],["No estoy seguro; quisiera repetir la prueba.",{caution:2},"El profesor vuelve a activar el reloj. «Esa es una respuesta perfectamente válida. No todo tiene que resolverse en el primer intento.»"]]],
["Patio central","La mesa que queda libre","Una pausa para respirar",null,`A media tarde, el patio cambia de aspecto. Los uniformes se mezclan con abrigos de colores, alguien prueba un instrumento detrás de una ventana y varias mesas están ocupadas por grupos que todavía se están formando. Caminás con la bandeja de merienda buscando un lugar.

Dos estudiantes debaten si conviene inscribirse en un club durante la primera semana. Otra persona está cosiendo un botón que perdió durante la ceremonia. En un banco bajo un árbol hay un asiento libre y un cuaderno abierto, pero nadie parece haberlo reservado.

Te sentás cerca y observás el movimiento. La sensación de ser la única persona nueva desaparece un poco: otras manos también tiemblan al sostener un vaso, otras miradas buscan una cara amable. No sabés qué historia trae cada persona, pero no necesitás saberlo para compartir una tarde tranquila.

Cuando te levantás, descubrís una pequeña tarjeta en la bandeja de anuncios. «Intercambio de habilidades. No hace falta ser excelente en nada. Traé algo que quieras aprender». Guardás la idea. Tal vez una actividad sencilla termine siendo la primera oportunidad de conocer a alguien sin las formalidades de las clases.`],
["Patio central","El mensaje de orientación","Antes de la residencia","seraphine",`Antes de que vayas a instalarte, me gustaría hablar contigo un momento. Vi a varias personas intentando comprenderlo todo de golpe, como si ingresar significara demostrar inmediatamente que merecen estar aquí.

La academia es grande. Tiene espacios que te gustarán y otros donde quizá no te sientas a gusto. No vamos a poder elegir eso en tu lugar. Podés conocer a alguien y decidir que preferís mantener cierta distancia. Podés participar en una conversación y luego cambiar de opinión cuando tengas más información.

Seraphine mira hacia los edificios y sonríe, cansada pero sincera.

Cuando yo empecé a estudiar, pensaba que debía encontrar una respuesta correcta para cada emoción. Aprendí que algunas emociones no necesitan una respuesta inmediata; solo un lugar seguro donde existir.

Hay una oficina de acompañamiento junto al jardín. Si alguna vez necesitás ayuda con algo, incluso algo que te parezca pequeño, podés acercarte. No necesitás una emergencia para pedirla.

Ahora, pensá qué clase de experiencia te gustaría construir en Resonancia. No tiene que ser una promesa para toda tu vida. Solo una intención para comenzar el primer día.`,
[["Quiero encontrar personas con las que pueda ser yo.",{trust:2},"«Entonces empezá por darles a otras personas la libertad de ser ellas mismas». Seraphine no intenta decirte con quién vas a conectar."],["Quiero descubrir quién soy y qué puedo aprender.",{clues:1,trust:1},"«Reservá espacio para cambiar de opinión». Te invita a aprender sin convertir cada error en una condena."],["Quiero vivir a mi ritmo y no sentirme presionado.",{caution:2},"«Una intención excelente». Seraphine señala que las decisiones sobre tus vínculos te pertenecen."]]],
["Residencia estudiantil","La llave con una cinta","Atardece en Resonancia",null,`El recorrido termina frente a la residencia. La encargada revisa tu carta, te entrega una llave y te indica dónde está el tablón de avisos. El número de tu habitación está escrito en una cinta de papel. Junto a la puerta hay un banco para dejar las maletas mientras se busca el equipaje.

Por el pasillo se oyen pasos, una puerta que se cierra y la risa breve de alguien que acaba de tropezar con una caja. En una ventana del segundo piso se refleja el cielo, de un violeta cada vez más oscuro. La academia parece menos imponente ahora que hay lámparas encendidas y voces del otro lado de las paredes.

Volvés a mirar el mapa. En la parte inferior, una línea invita a cada estudiante a escribir su nombre y la fecha de llegada. Tenés ganas de dejar constancia de este momento, aunque no sepas todavía cómo recordarlo.

Te queda una noche por delante. No conocés a las personas que compartirán tu residencia, no sabés qué harán mañana los profesores y todavía guardás aquella pregunta de la ceremonia. Pero la llave está en tu mano. Las decisiones siguientes van a ser tuyas.`]
];
const RESIDENCE_EXPANSION=[
["Residencia estudiantil","Una habitación para empezar","Deshacer las maletas",null,`La puerta de tu habitación se abre lentamente. Hay una cama junto a la ventana, un escritorio con dos cajones, un espejo y una estantería que aún no contiene nada tuyo. El edificio es antiguo, pero alguien ha cambiado las cortinas hace poco. La tela deja pasar la luz de última hora de la tarde.

Dejás la maleta encima de la cama y elegís qué acomodar primero. Una fotografía, un libro, una prenda cómoda. Las cosas pequeñas hacen que una habitación desconocida empiece a parecerse a un lugar donde quedarse. En el escritorio encontrás una hoja con instrucciones: los espacios comunes se comparten, las visitas se anuncian y cada residente tiene derecho a cerrar su puerta.

Por debajo de ella se desliza una nota escrita con letra inclinada: «La cocina está abierta. Si alguien se terminó el té, existe una caja de emergencia detrás de las tazas. No me delaten».

No sabés si fue Leyar o si alguien más tiene su mismo sentido del humor. La guardás por curiosidad. Afuera va cayendo la noche, y por primera vez tenés la oportunidad de elegir cómo pasar tu tiempo sin que nadie te esté indicando el camino.`,
[["Preparar un espacio para estudiar.",{clues:1},"Armás un rincón con el mapa y un cuaderno. Dejás una página libre para registrar preguntas que merezcan una respuesta."],["Preparar una merienda para compartir.",{trust:1},"Encontrás unas galletas y las colocás en un plato. No es una obligación de hacer amistades, simplemente una invitación amable para quien tenga ganas."],["Ordenar y descansar unos minutos.",{caution:1},"Cerrás la puerta, acomodás la almohada y te permitís estar a solas. El silencio de tu habitación es diferente al silencio de un sitio desconocido: ahora podés elegirlo."]]],
["Residencia estudiantil","La cocina de medianoche","Un encuentro inesperado","leyar",`¡Ah, recién llegado del mundo de las cajas! Te presento la cocina. La taza azul está sana; la amarilla tiene una rajadura; y esa de ahí es propiedad de alguien que jamás admite ser sentimental. No preguntes quién porque arruinaríamos la mística.

Leyar está preparando una bebida caliente. Sobre la mesa hay tres tazas vacías, un montón de sobres de té y un pequeño instrumento de cuerda apoyado contra una silla. Tararea una melodía que interrumpe cada vez que se acuerda de algo.

No tenés que quedarte a conversar si preferís hacer otra cosa. Solo pensé que sería buena idea que nos conociéramos un poquito antes de que las clases nos conviertan en personas que únicamente saben hablar de apuntes y plazos.

Desliza una taza hacia tu lado de la mesa y pregunta qué tipo de música te gusta. Entonces comienza a contar una anécdota sobre una vez que organizó un ensayo y terminó con cuatro personas intentando tocar canciones completamente diferentes. Asegura que el resultado fue tan malo que nadie pudo dejar de reír.

Por un instante parece que el extraño ruido de la academia quedó lejos. Hay una cocina, una conversación y alguien que está dispuesto a escucharte.`,
[["Elegir juntos algo de música.",{leyar:2,trust:1},"Leyar hace una reverencia exagerada. «Excelente. Nuestro próximo desastre musical será elegido democráticamente». Te pregunta qué estilo preferís antes de intentar nada."],["Preguntarle por su primer día en la academia.",{leyar:1,trust:1},"Baja un poco la voz. «Me perdí dos veces. Después fingí que estaba explorando». Se ríe, y esta vez no parece necesitar hacer un espectáculo de ello."],["Tomar la bebida y volver a mi habitación.",{caution:1},"«Claro. Descansá. Mañana la cocina seguirá existiendo, salvo que Kael decida declararle la guerra a la tetera». No insiste en que te quedes."]]],
["Residencia estudiantil","El acuerdo de convivencia","Una conversación sincera","kael",`¿Tenés un minuto? Prometo que no es otra charla de orientación. Simplemente vivimos en el mismo edificio y hay cosas que conviene aclarar antes de que aparezca la primera discusión absurda.

Kael aparece junto al marco de la puerta con un cuaderno en una mano. Lleva el uniforme algo desordenado, como si hubiera pasado el día moviendo muebles. Deja el cuaderno sobre la mesa.

Alguien había escrito una lista de normas de convivencia, pero la mitad eran bromas y la otra mitad parecían órdenes imposibles. Quiero que cada persona pueda proponer algo, no que tengamos que obedecer una lista que no hicimos.

Kael señala tres situaciones. Una: alguien quiere poner música mientras otra persona estudia. Dos: una caja llega con el nombre equivocado. Tres: una persona invita a otras sin avisar.

No pretende que resolvás todos los conflictos ahora. Solo quiere saber qué harías. En su tono hay una seriedad que podría resultar distante a primera vista, pero su intención es bastante clara. Prefiere que la gente pueda expresar lo que necesita antes de que la convivencia se vuelva una batalla silenciosa.`,
[["Hablar de horarios y acordar espacios compartidos.",{kael:2,trust:1},"Kael escribe tu propuesta en el margen. «Me gusta. Si cualquiera puede opinar, no hay que adivinar qué necesita el resto»."],["Preguntar qué cosas le molestan a él.",{kael:1,trust:2},"Se queda pensando. «Que alguien abra mis cosas sin preguntar. Por lo demás, podemos hablarlo». Agradece que le hayas preguntado directamente."],["Preferiría pensarlo antes de fijar normas.",{caution:1},"Asiente. «Entiendo. No estás obligado a decidir todo la primera noche». Deja el cuaderno a tu alcance por si querés escribir algo más adelante."]]],
["Patio central","El camino de las farolas","Salir a conocer los alrededores",null,`Después de acomodarte decidís recorrer el camino de los dormitorios hasta el centro del campus. La encargada explicó que las zonas exteriores permanecen abiertas hasta cierta hora, aunque los laboratorios se cierran cuando termina la supervisión.

Las farolas se encienden antes de que desaparezca del todo la luz natural. A un lado del camino hay un mural donde los grupos de estudiantes anuncian actividades: un club de música, uno de lectura, una reunión para organizar juegos de mesa y un grupo que estudia el cielo. Cada aviso tiene una fecha, un lugar y una forma de preguntar antes de asistir.

Buscás alguna actividad que realmente te interese. No hace falta apuntarte a todas para aprovechar la academia. Podrías pasar una tarde observando o participar cuando te sientas listo. En el borde del mural hay una pequeña zona de mensajes personales. Alguien escribió: «Encontré un guante. Lo dejé cerca del comedor». Otro agradece a un desconocido por devolverle un lápiz.

En el bolsillo llevás todavía tu llave. Girarla entre los dedos te hace recordar que, por encima de cualquier misterio, ahora tenés un sitio al que regresar. Decidís caminar un poco más antes de volver.`],
["Jardín de Génesis","La conversación junto al banco","Un momento sin clases","leyar",`¡Te encontré! No, no te estaba siguiendo. Vine a recuperar una cosa que dejé aquí antes de la cena. Si te digo que era importante, prometé no reírte cuando la veas.

Leyar señala un banco. Debajo del respaldo hay una libreta con esquinas dobladas. La sacude y revisa si todavía tiene todas sus páginas. Contiene letras, dibujos, acordes y frases escritas a medias. Al verlo, se queda extrañamente callado.

A veces tengo ideas muy buenas a horas demasiado malas para escribirlas. Después las leo por la mañana y me pregunto quién fue la persona que creyó que rimar «universo» con «almuerzo» era una gran decisión.

Se ríe, abre la libreta por una página vacía y te muestra una frase que acaba de escribir sobre el atardecer. No parece estar buscando una opinión técnica ni una crítica perfecta. Quiere compartir el instante.

Cerca del sendero, el viento sacude las cintas de los árboles. Leyar levanta la cabeza cuando una se suelta y cae en el césped. Dice que, si pudiera guardar el primer día en una canción, probablemente incluiría el sonido de las puertas de la residencia y la sensación de no saber todavía qué personas terminarán siendo importantes.`,
[["Decirle qué momento te gustaría recordar.",{leyar:2,trust:1},"Te escucha y escribe unas palabras, sin poner tu nombre en la página. «Cuando termine esto, si querés, te mostraré una versión»."],["Preguntar si suele escribir sobre sus amistades.",{leyar:1,clues:1},"«Cuando algo me importa, termina entrando en mis canciones. Pero no siempre sabes exactamente de qué estoy hablando». Sonríe antes de guardar la libreta."],["Ayudarlo a recoger la cinta sin hablar más.",{caution:1},"Levantan la cinta caída y la dejan donde pueda encontrarla el personal del jardín. A veces la compañía no necesita una conversación larga."]]],
["Biblioteca de Legado","El papel entre las páginas","Un detalle sin explicación",null,`Cuando pasás junto a la biblioteca, la puerta principal sigue abierta, aunque la sala de archivos ya está cerrada. El mostrador tiene un cartel que permite devolver libros y mapas hasta el final del día. Recordás la tarjeta que te entregó Elías y decidís acercarte.

En la mesa de orientación encontrás varias hojas informativas, con una lista de lugares donde el alumnado puede realizar consultas. Una de ellas está doblada y sobresale del resto. No tiene tu nombre ni parece pertenecer a nadie en particular. Al abrirla, distinguís una lista de números junto al dibujo de una puerta semicircular.

Alguien ha tachado varias entradas. La primera figura junto a la palabra «cerrada». La segunda dice «sin confirmar». Una tercera conserva únicamente tres cifras: 082. No sabés qué significan, ni si están relacionadas con la academia moderna. Podría ser un apunte de clase, un código de inventario o el resto de algún ejercicio.

La hoja está pegada a la información pública y no contiene nombres de estudiantes. Antes de decidir qué hacer, volvés a mirar la mesa. El personal está ocupado cerrando las ventanas y guardando ejemplares. Podés dejar la hoja, pedir ayuda o registrar lo que viste sin llevarte el documento.`,
[["Anotar únicamente las tres cifras y el símbolo.",{clues:2,caution:1},"Copiás los datos en tu cuaderno y dejás el papel donde estaba. Tenés una referencia que podrás comprobar sin haber retirado nada."],["Preguntar al personal por la hoja.",{trust:1,clues:1},"La encargada la observa y dice que no reconoce el formato. La separa de las hojas de orientación para consultarlo mañana. Te agradece que no la hayas tirado."],["Dejarla en su sitio; no parece urgente.",{caution:2},"No necesitás convertir cualquier papel extraño en una investigación. La devolvés a su sitio y continuás el camino."]]],
["Observatorio","El cielo sobre la cúpula","Una última visita",null,`El sendero hacia el observatorio desemboca en una terraza desde la que se ve casi todo el campus. Las ventanas de los edificios parecen constelaciones diminutas y el cristal de la Cúpula refleja los colores del cielo. No podés entrar en la sala de instrumentos, pero la terraza está abierta y cuenta con un panel informativo sobre las estrellas visibles durante esta época.

Te apoyás en la baranda y levantás la mirada. El día avanzó tan rápido que todavía te cuesta creer que hace unas horas estabas del otro lado de la entrada. Pensás en cómo se formaron tus primeras impresiones: el profesor de los archivos, la conversación junto a la mesa, las bromas de Leyar, la manera en que Kael prefirió aclarar las cosas directamente.

Cada persona que conociste tenía algo que decir y también algo que no dijo. Eso no convierte a nadie en un enigma que tenés obligación de resolver. Algunas historias se comparten cuando existe confianza; otras se quedan en silencio.

En un extremo de la terraza hay una placa con ocho símbolos. Un espacio vacío separa los dos últimos. No es una prueba de nada: puede ser una decisión del diseño. Sin embargo, te resulta familiar. El símbolo que viste durante la ceremonia y la hoja de orientación vuelven a tu memoria.

El campus no está tan silencioso como parecía al llegar. Desde abajo llegan las conversaciones de estudiantes que salen de los clubes y el rumor constante de una instalación eléctrica. Te quedás un momento más, observando cómo la academia parece respirar bajo la noche.`],
["Residencia estudiantil","El corredor de vuelta","Regreso al dormitorio","kael",`Ahí estás. Estaba cerrando una ventana porque el viento no dejaba de moverla. ¿Te gustó recorrer el campus?

Kael tiene el cuaderno de convivencia que dejó antes. En la lista hay varias anotaciones nuevas y un dibujo de Leyar que convierte una tetera en una especie de monstruo. Lo mira, intenta conservar la seriedad y finalmente se le escapa una sonrisa.

Supongo que ya sabés dónde se pierde la gente, qué edificio parece una iglesia y en qué esquina venden las mejores meriendas. Lo que todavía no sabés es cómo cambia este lugar cuando se apagan las luces.

Hace unos días escuché un ruido en la sala de estudio. Pensé que era una vibración normal del edificio. La encargada también lo escuchó, pero no supo decir de dónde venía. No me preocupa que existan ruidos raros; me preocupa que nadie sepa si alguien ya los revisó.

Kael deja la ventana asegurada y te pregunta si escuchaste algo durante la ceremonia. No exige que le cuentes una historia que todavía estás intentando entender. Te da la opción de responder, de preguntar más o de dejar el asunto para mañana.`,
[["Compartir lo que te llamó la atención de la ceremonia.",{kael:2,trust:1,clues:1},"Escucha sin interrumpirte. «Entonces no fui el único que notó algo». No adelanta una conclusión, pero acepta que merece una segunda mirada."],["Preguntarle cuándo oyó el ruido.",{kael:1,clues:2},"Kael recuerda que fue bastante tarde, después de que cerraran los laboratorios. Te explica que no estaba mirando ningún reloj, así que no puede darte una hora exacta."],["Decir que preferís descansar y hablar mañana.",{caution:1},"«Está bien. No tenemos que solucionar la academia esta noche». Se despide y deja libre el pasillo para que puedas entrar a tu habitación."]]],
["Residencia estudiantil","El silencio antes de medianoche","El momento de descansar",null,`Volvés a tu habitación. La luz del escritorio ilumina el mapa, el cuaderno y la carta de admisión. Afuera las voces se hacen menos frecuentes. Una puerta se cierra, alguien ríe en voz baja y las tuberías antiguas dejan escapar un sonido que podría confundirse con pasos.

Antes de apagar la lámpara, escribís unas líneas sobre tu primer día. Podés recordar a una persona, una conversación, una idea o simplemente la sensación de haber logrado llegar hasta aquí. No es una historia que tengas que entregar a nadie. Es un recuerdo para vos.

Al guardar el cuaderno, descubrís que el reloj del escritorio tiene una pequeña aguja auxiliar. Está quieta, pero cuando levantás la vista a la ventana, jurarías que se movió ligeramente. Esperás unos segundos. Nada sucede.

Salís a buscar un vaso de agua. El pasillo está más oscuro y la sala de estudio tiene la puerta entreabierta. Desde el interior llega una luz tenue, aunque no se oyen voces. Quizá alguien se olvidó de apagar una pantalla. Sin embargo, hay una vibración suave que no recordás haber escuchado antes.

Todavía estás a tiempo de regresar a la habitación. También podés acercarte y comprobar qué sucede. Lo único seguro es que mañana no será exactamente igual a hoy.`]
];
function addEpisodeExpansion(ch,entries,finish,prefix){
 for(let i=0;i<entries.length;i++){
  const [place,title,context,speaker,text,options]=entries[i],id=prefix+i,next=i+1<entries.length?prefix+(i+1):finish;
  const sc={chapter:ch,place,title,context,text,long:true};
  if(speaker)sc.speaker=speaker;
  if(options){sc.choices=options.map(([label,delta,response],j)=>{const responseId=id+"_r"+j;STORY[responseId]={chapter:ch,place,title,context:"Tu decisión",text:response,next};return C(label,responseId,delta)})}
  else sc.next=next;
  STORY[id]=sc;
 }
}
addEpisodeExpansion(0,ORIENTATION_EXPANSION,"residence","season1_c0_extra_");
addEpisodeExpansion(1,RESIDENCE_EXPANSION,"night","season1_c1_extra_");
for(const c of STORY.after_ceremony.choices)if(c.next==="residence")c.next="season1_c0_extra_0";
for(const c of STORY.leyar_intro.choices)if(c.next==="night")c.next="season1_c1_extra_0";
