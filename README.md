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
| voice-scenes.js | Intervenciones grabadas del segundo semestre; 36 clips nuevos para 204 escenas con diálogo idéntico |
| continuation-data.js / continuation.js | Capítulos 49–148, ramificaciones, epílogos y recuerdos |
| continuation-campus.js | Diez evaluaciones y diez investigaciones adicionales |
| continuation-voices.js | 100 intervenciones nuevas de 16 personajes, con tiempos de reproducción |
| campus.js | Evaluaciones, investigaciones e inventario |
| wardrobe.js | Avatares y colección |
| privacidad.html / privacidad.js | Aviso de privacidad y eliminación local |

El guardado JSON completo tiene formato `resonancia-save`, versión 2 con una suma SHA-256 para comprobar daños accidentales. Se mantienen las importaciones de versión 1. El hash no es una firma ni un mecanismo contra trampas deliberadas. Se valida antes de restaurarse; no se comunica con servicios externos. El progreso local puede ser modificado por quien controla el navegador, por lo que los resultados del juego no son certificaciones ni datos confiables para concursos. No se incluyen credenciales en el código cliente. Las páginas aplican CSP mediante etiquetas meta: scripts del mismo origen, conexiones fetch/XHR bloqueadas, marcos, objetos y envíos de formularios deshabilitados. Se permite CSS inline para el diseño existente; no se permite JavaScript inline. No se afirma que CSP o el hash oculten recursos públicos.

## Doblaje

Hay 1.448 nodos con audio asociado, incluidos 1.200 nodos nuevos que comparten las 100 intervenciones originales de los capítulos 49–148 entre las doce rutas. Las 100 intervenciones están organizadas en 16 archivos MP3 por personaje. La narración, las respuestas y los momentos de vínculo no grabados se leen en pantalla.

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

