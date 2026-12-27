# RESONANCIA

Novela visual de fantasía académica creada por Isa, como proyecto fan independiente y no oficial inspirado en ADOM, de Reah. No representa oficialmente a ADOM ni a su creadora. Proyecto en desarrollo.

- [Jugar a RESONANCIA](https://isabellaibanez967-art.github.io/resonancia/)
- [Política de privacidad](https://isabellaibanez967-art.github.io/resonancia/privacidad.html)

## Revisión técnica

El sitio se publica como aplicación estática en GitHub Pages. No necesita cuentas, servidor de aplicación ni una base de datos de jugadores. El código y los recursos que llegan al navegador son inspeccionables: el motor no intenta ocultar secretos ni imponer controles de seguridad del lado del servidor.

| Archivo | Responsabilidad |
| --- | --- |
| index.html / style.css | Entrada, presentación y navegación |
| app.js | Motor, interfaz y flujo de escenas |
| save-system.js | Formato de guardado, validación, importación y exportación |
| story.js / routes.js / newroutes.js | Historia inicial y rutas |
| expansion.js / semester.js | Capítulos y decisiones |
| early-voices.js | Intervenciones adicionales de los capítulos iniciales y el segundo semestre |
| voice-scenes.js | Intervenciones grabadas del segundo semestre; 36 clips nuevos para 204 escenas con diálogo idéntico |
| continuation-data.js / continuation.js | Capítulos 49–148, ramificaciones, epílogos y recuerdos |
| continuation-campus.js | Diez evaluaciones y diez investigaciones adicionales |
| continuation-voices.js | 100 intervenciones nuevas de 16 personajes, con tiempos de reproducción |
| campus.js | Evaluaciones, investigaciones, inventario y encuentros sociales |
| wardrobe.js | Avatares y colección |
| privacidad.html / privacidad.js | Aviso de privacidad y eliminación local |

El guardado JSON completo tiene formato `resonancia-save`, versión 2 con una suma SHA-256 para comprobar daños accidentales. Se mantienen las importaciones de versión 1. El hash no es una firma ni un mecanismo contra trampas deliberadas. Se valida antes de restaurarse; no se comunica con servicios externos. El progreso local puede ser modificado por quien controla el navegador, por lo que los resultados del juego no son certificaciones ni datos confiables para concursos. No se incluyen credenciales en el código cliente. Las páginas aplican CSP mediante etiquetas meta: scripts del mismo origen, conexiones fetch/XHR bloqueadas, marcos, objetos y envíos de formularios deshabilitados. Se permite CSS inline para el diseño existente; no se permite JavaScript inline. No se afirma que CSP o el hash oculten recursos públicos.

## Doblaje

Los 148 capítulos tienen al menos una intervención grabada. Se añadieron 93 frases originales para los capítulos iniciales y el segundo semestre, con diálogos de vínculo diferenciados entre las doce rutas. Se aseguraron también los recorridos del capítulo 4 y las decisiones finales del 48. Los capítulos 49–148 conservan sus 100 intervenciones originales. La narración y los textos secundarios no grabados se leen en pantalla; no es un doblaje integral.

## Continuación

Tras un final de los primeros 48 capítulos, usá «Continuar · Capítulo 49» con una ruta elegida. El nuevo arco presenta 100 capítulos, tres decisiones por capítulo, diez evaluaciones, diez investigaciones, recuerdos compuestos con el avatar y 14 epílogos adicionales. Los guardados previos conservan su progreso.

## Pruebas de guardados

Con Node.js instalado, ejecutá:

```sh
node tests/save-system.test.cjs
node tests/continuation.test.cjs
```

El archivo prueba la compatibilidad con partidas existentes, los datos inválidos, la restauración, el aislamiento y la recuperación ante errores de escritura usando almacenamiento simulado.

Si vas a revisar el proyecto, procurá evitar divulgar spoilers o vulnerabilidades. Las sugerencias técnicas y problemas de seguridad se pueden comunicar a Isa en privado por Discord. Un repositorio público no supone autorización para reutilizar personajes, guion o recursos audiovisuales; consultá con Isa antes de reutilizar materiales.


## Personalización fotográfica

El vestidor ofrece once apariencias originales, veinte conjuntos, veinticuatro colores de cabello y un selector libre con código hexadecimal. Las variantes de color se dibujan localmente sobre las imágenes, mediante máscaras y Canvas; no se suben imágenes ni datos de los jugadores. Cada recuerdo guarda una copia de las opciones visuales elegidas cuando se desbloqueó. Los recuerdos de cita originales se mantienen con la apariencia original y uniforme; las combinaciones nuevas se montan como una composición fotográfica con el NPC. La descarga usa la misma apariencia guardada. Los archivos de partida anteriores sin color se interpretan como «Natural».

## Vida social

Desde «Pasear» o Campus, se pueden explorar cuatro ubicaciones y conocer doce nuevos estudiantes adultos. Hay 24 encuentros opcionales escritos, con dos respuestas por encuentro, amistades, recompensas únicas y registro de las conversaciones. No sustituyen ni bloquean las veinte rutas románticas; los encuentros y los colores personalizados se guardan localmente y se incluyen en las copias JSON. Los personajes nuevos tienen diálogos escritos sin doblaje ni retratos individuales.

## Ocho nuevas rutas románticas

RESONANCIA cuenta con 20 intereses románticos adultos (diez chicos y diez chicas). Riven Ashford, Malik Evernight, Mireya Nocturne, Aurielle Lark, Hyun Seo, Renzo Vesper, Zaria Lunaris y Celestia Rowan se eligen durante la investigación inicial y tienen escenas personales, confesiones, finales y epílogos propios, además del recorrido de 148 capítulos y recuerdos fotográficos personalizados. Los ocho personajes tienen texto sin doblaje propio; las grabaciones comunes y las de las doce rutas originales no se modifican.

El selector romántico del primer encuentro utiliza tarjetas con retratos, nombres, descripciones y navegación por teclado. La historia muestra los puntos de afinidad y los efectos de las decisiones sin alterar las reglas de progresión.

## Citas y álbum de recuerdos

Cada una de las 20 rutas ofrece dos citas opcionales gratuitas, 40 en total, desbloqueadas en los capítulos 6 y 19. Cada cita tiene dos respuestas escritas, un efecto persistente de afinidad/confianza y un recuerdo compuesto con la apariencia del avatar. Las citas no se pueden repetir para acumular puntos. El álbum permite filtrar por personaje y por recuerdos desbloqueados.
