/* =====================================================================
   🦆 ADVIENTO PARA MARINA · CONTENIDO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar.
   Cada día tiene: titulo, intro, herramientas (botones con enlace),
   gratis, explicacion, pasos, prompt (se puede copiar con un botón),
   extra, aula y truco. Todos son opcionales menos el título.
   En los textos, **así** sale en negrita y `así` sale como código.

   Para ver todas las cajas antes de tiempo: pon  todasAbiertas: true
   (solo para probar; vuelve a ponerlo en false antes de publicar).
   ===================================================================== */

// Las IA gratuitas con las que se crean los HTML (se repiten en muchos días)
const CREAR = [
  { nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' },
  { nombre: 'Claude', url: 'https://claude.ai' },
  { nombre: 'ChatGPT', url: 'https://chatgpt.com' },
];
const GRATIS = 'Gratis. Con la versión gratuita de Gemini (activa **Canvas**), Claude o ChatGPT.';

window.ADVIENTO = {
  anio: 2026,
  subtitulo: '24 días creando **juegos y recursos interactivos** para tu alumnado con IA gratis. Una caja cada día.',

  // ⚠️ Déjalo en false: cada caja solo se abre en su día de diciembre.
  todasAbiertas: false,

  // Mensaje que sale la primera vez que se entra (y con el botón de abajo del calendario)
  bienvenida: {
    titulo: '¡Hola, Marina! 👋',
    texto: `Este es tu calendario de adviento: 24 cajas, una para cada día hasta Nochebuena.

En cada una encontrarás un juego o recurso interactivo para tu clase, con todo lo necesario para crearlo con IA gratis, aunque nunca hayas programado.

Las cajas se abren a partir del 1 de diciembre, una cada día. ¡Que lo disfrutes! 🦆`,
  },

  frasesPato: [
    '¡Cuac!',
    'Hola, Marina 👋',
    '¿Ya has abierto la caja de hoy? 👀',
    'Un juego nuevo cada día. ¡En enero tienes una ludoteca! 🎲',
    'Nada de nombres de alumnos en la IA, ¿eh? 🔒',
    'Si el juego no sale a la primera, pídeselo otra vez y mejor',
    'Prueba siempre el juego tú antes que la clase 🕵️',
    'Llevo el gorro porque es Navidad, no por moda',
    'Todo lo de aquí es gratis. Palabra de pato 🦆',
    'Letra grande y botones grandes: la pizarra lo agradece',
  ],

  dias: [
    /* ------------------------------------------------------------ 1 */
    {
      dia: 1,
      titulo: 'Tu primera página web hecha con IA 🌐',
      intro: 'Este mes vas a crear juegos y recursos interactivos para tu clase sin saber programar. Hoy, el primero: una web que se abre con doble clic.',
      herramientas: CREAR,
      gratis: 'Gratis. En Gemini, activa el botón **Canvas** que hay debajo de donde escribes: así ves la página funcionando al lado del chat.',
      explicacion: [
        'Una página web es un archivo **HTML**: un archivo de texto con instrucciones que el navegador (Chrome, Safari, Edge…) convierte en una página con botones, colores y juegos.',
        'Tú describes lo que quieres y la IA escribe el HTML. Lo pruebas, le pides cambios y lo guardas. Todo cabe en **un solo archivo** que funciona en el ordenador de clase, en la pizarra digital y en tablets.',
      ],
      pasos: [
        'Abre Gemini, pulsa **Canvas** y pega el prompt de abajo (cambia lo que va entre [corchetes]).',
        'Verás la página funcionando. Pruébala y pide cambios en el chat: «pon los botones más grandes», «cambia los colores a tonos verdes».',
        'Para guardarla, usa el botón de **descargar** del Canvas. Si no aparece, copia todo el código.',
        'Si copias el código a mano: en Windows, abre el **Bloc de notas**, pega y guarda como `mi-pagina.html` eligiendo «Todos los archivos». En Mac, en **TextEdit** ve a Formato → Convertir a texto sin formato, pega y guarda como `mi-pagina.html`.',
        'Haz doble clic en el archivo: ¡se abre tu página en el navegador! 🎉',
      ],
      prompt: `Crea una página web en un único archivo HTML (con el CSS y el JavaScript dentro del mismo archivo) para mi clase de [curso] de Primaria.
Que sea la pantalla de bienvenida de cada mañana: título grande «¡Buenos días, [nombre de la clase]!», la fecha de hoy escrita con letras, el tiempo que hace (botones con ☀️ 🌧️ ☁️ ❄️ para que un alumno elija) y una frase motivadora distinta cada día.
Diseño alegre, colores suaves, letra grande y redondeada, que se vea bien en la pizarra digital. Todo en español.`,
      aula: 'Proyéctala al empezar el día y que el encargado elija el tiempo que hace. Es tu primer recurso interactivo, ¡y lo has hecho tú!',
      truco: 'Si algo no funciona, díselo tal cual: «al pulsar el sol no pasa nada». La IA lo arregla.',
    },

    /* ------------------------------------------------------------ 2 */
    {
      dia: 2,
      titulo: 'La receta del prompt perfecto (y las normas de oro) 📝',
      intro: 'Antes de lanzarnos a hacer juegos, la plantilla que vas a usar todo el mes y lo que no hay que hacer nunca.',
      herramientas: CREAR,
      gratis: 'Esto no cuesta nada, pero vale oro.',
      explicacion: [
        'Para que la IA te haga un buen recurso, dile siempre: **qué tipo de juego**, **para qué curso**, **el contenido** (preguntas, palabras…), **cómo debe funcionar** y **cómo se tiene que ver**. Y la frase mágica: «en un único archivo HTML».',
        '**Normas de oro:** nunca metas en la IA datos de alumnos (nombres, fotos, notas, informes). La IA la usas tú para crear; los niños juegan con lo que tú has creado. Y **prueba siempre el juego** antes de llevarlo a clase: a veces la IA se equivoca en una respuesta.',
      ],
      pasos: [
        'Guarda la plantilla de abajo en un documento: la usarás muchísimo.',
        'Pruébala hoy con un juego cualquiera que se te ocurra.',
        'Fíjate en lo que sale mejor o peor y ve afinando tu plantilla.',
      ],
      prompt: `Crea un [tipo de juego o recurso] en un único archivo HTML (con el CSS y el JavaScript dentro) para alumnos de [curso] de Primaria.
CONTENIDO: [preguntas, palabras, operaciones… o «invéntalo tú sobre el tema X»]
CÓMO FUNCIONA: [reglas, qué pasa al acertar y al fallar, puntuación, final]
CÓMO SE VE: alegre, colores suaves, letra muy grande y botones grandes para la pizarra digital y tablets. Que funcione con el dedo y con el ratón.
EXTRAS: sonidos con botón para silenciarlos, confeti al terminar y botón de volver a jugar.
Pon todos los textos y el contenido al principio del código, para que yo pueda cambiarlos fácilmente. Todo en español y que funcione sin internet.`,
      aula: 'Esta plantilla sirve para todos los días que vienen. Cuando domines la receta, inventarás tus propios juegos.',
      truco: 'La frase «pon todos los textos al principio del código» es oro: así puedes cambiar las preguntas tú misma abriendo el archivo con el Bloc de notas, sin volver a la IA.',
    },

    /* ------------------------------------------------------------ 3 */
    {
      dia: 3,
      titulo: 'El concurso de preguntas por equipos 🏆',
      intro: 'Un concurso tipo test con marcador y equipos, para repasar cualquier tema en la pizarra digital.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Pega el prompt en Gemini con Canvas (o en Claude).',
        'Juega una partida tú primero para comprobar que las respuestas correctas están bien.',
        'Guárdalo. Para otro tema, pídele: «cambia las preguntas por 10 sobre [nuevo tema]».',
      ],
      prompt: `Crea un juego en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria: un concurso de 10 preguntas tipo test sobre [tema].
- Una pregunta cada vez, con 3 o 4 respuestas en botones grandes de colores.
- Al pulsar, que diga si está bien o mal con una explicación muy corta, un sonido alegre o de error y un botón «Siguiente».
- Al principio, elegir jugar solos o con 2 equipos (rojo y azul) que se turnan, cada uno con su marcador.
- Barra de progreso arriba.
- Pantalla final con confeti, el resultado y un botón «Jugar otra vez» que baraje las preguntas y las respuestas.
- Letra muy grande para la pizarra digital. Todo en español. Que funcione sin internet.
Pon las preguntas al principio del código para que yo pueda cambiarlas.`,
      aula: 'Úsalo para repasar al final del tema. Mejor aún: que cada grupo invente 2 preguntas y tú las metes en el juego. ¡Repasan dos veces!',
    },

    /* ------------------------------------------------------------ 4 */
    {
      dia: 4,
      titulo: 'Memory de parejas 🧠',
      intro: 'El clásico juego de encontrar parejas, con el contenido que estéis trabajando.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Las parejas no tienen por qué ser iguales: pueden ser **palabra y dibujo**, **operación y resultado**, **palabra en inglés y en español** o **animal y su hábitat**. Así el juego sirve para cualquier asignatura.',
      pasos: [
        'Decide qué tipo de parejas quieres y escríbelas en el prompt.',
        'Pégalo, pruébalo y guárdalo.',
        'Pide una versión fácil (6 parejas) y otra difícil (12 parejas) para atender a distintos niveles.',
      ],
      prompt: `Crea un juego de memoria (parejas) en un único archivo HTML con CSS y JavaScript dentro, para niños de [curso] de Primaria.
Parejas (cada pareja son dos cartas distintas que van juntas):
[por ejemplo:
🐶 – dog
🐱 – cat
🐦 – bird
🐟 – fish
🐴 – horse
🐮 – cow]
- Cartas grandes boca abajo con un dorso bonito; al girar, animación de volteo.
- Si las dos cartas son pareja se quedan descubiertas con un brillo; si no, se vuelven a girar.
- Contador de intentos y cronómetro.
- Selector de dificultad: 6, 8 o 12 parejas.
- Mensaje de enhorabuena al terminar y botón para volver a jugar (barajando).
- Que funcione con el dedo en tablet y en pizarra digital. Todo en español.`,
      aula: 'Perfecto para un rincón de tablets o para jugar en gran grupo: cada niño sale a levantar dos cartas.',
    },

    /* ------------------------------------------------------------ 5 */
    {
      dia: 5,
      titulo: 'Adivina la palabra (el muñeco de nieve) ⛄',
      intro: 'El juego del ahorcado, pero en versión Primaria: un muñeco de nieve que se derrite con cada fallo.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Escribe tu lista de palabras con una pista para cada una.',
        'Pega el prompt y prueba que las tildes y la Ñ funcionan bien.',
        'Guárdalo y cámbiale las palabras cada vez que empecéis un tema.',
      ],
      prompt: `Crea un juego en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria: adivinar palabras letra a letra. En vez de un ahorcado, un muñeco de nieve dibujado que se va derritiendo con cada fallo (7 fallos).
Palabras del juego, cada una con su pista:
[por ejemplo:
VOLCÁN – Montaña que expulsa lava
GLACIAR – Gran masa de hielo que se mueve muy despacio
ARCHIPIÉLAGO – Grupo de islas]
- Teclado en pantalla con letras grandes (incluida la Ñ). Las tildes no cuentan: si pulsan A, se descubren también las Á.
- Botón de pista.
- Al acertar la palabra, confeti y botón para la siguiente. Si se derrite, que enseñe la palabra.
- Marcador de palabras acertadas.
Todo en español. Pon las palabras al principio del código.`,
      aula: 'Juego por equipos en la pizarra: cada equipo dice una letra por turno. Ideal para el vocabulario nuevo del tema.',
    },

    /* ------------------------------------------------------------ 6 */
    {
      dia: 6,
      titulo: 'Sopa de letras interactiva e imprimible 🔤',
      intro: 'Una sopa de letras que se genera sola: se juega en la tablet o se imprime para los que acaban antes.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Pon tus palabras en el prompt (mejor sin tildes, o pide que las quite).',
        'Pruébala arrastrando el dedo o el ratón.',
        'Prueba el botón de imprimir: cada vez que pulses «Nueva sopa» sale distinta.',
      ],
      prompt: `Crea una sopa de letras en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria.
Palabras: [por ejemplo: SOL, LUNA, TIERRA, MARTE, ESTRELLA, COMETA, PLANETA, GALAXIA]
- Que se genere sola en una cuadrícula de [12x12], con palabras en horizontal, vertical y diagonal (en nivel fácil solo horizontal y vertical).
- Se marcan arrastrando el dedo o el ratón de la primera a la última letra. Al acertar, la palabra se pinta de un color y se tacha en la lista.
- Botón «Nueva sopa» que la vuelva a generar distinta.
- Botón «Imprimir» que la saque bonita en un folio, en blanco y negro, con la lista de palabras y un hueco para el nombre.
- Confeti al encontrarlas todas. Letras grandes. Todo en español.`,
      aula: 'Imprime varias distintas: así no se copian las soluciones entre compañeros. 😉',
    },

    /* ------------------------------------------------------------ 7 */
    {
      dia: 7,
      titulo: 'Arrastra y clasifica 🗂️',
      intro: 'Arrastrar tarjetas a la caja correcta: uno de los juegos más útiles para cualquier asignatura.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Clasificar es una forma estupenda de aprender: **vertebrados e invertebrados**, **sustantivos, adjetivos y verbos**, **números pares e impares**, **seres vivos e inertes**, **reciclaje** (amarillo, azul, verde)…',
      pasos: [
        'Elige las categorías y escribe qué va en cada una.',
        'Pega el prompt y prueba a arrastrar con el ratón y, si puedes, con el dedo en una tablet.',
        'Pide que las tarjetas tengan emojis: así funciona también con los más pequeños que aún no leen bien.',
      ],
      prompt: `Crea un juego de arrastrar y clasificar en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria.
Categorías y elementos:
[por ejemplo:
🟡 Contenedor amarillo: lata, brik, botella de plástico, bolsa de plástico
🔵 Contenedor azul: periódico, caja de cartón, revista
🟢 Contenedor verde: botella de cristal, tarro de mermelada]
- Las tarjetas aparecen mezcladas abajo, cada una con su emoji y su nombre.
- Arriba, una caja grande para cada categoría con su color.
- Se arrastran con el ratón y con el dedo (que funcione bien en tablets y pizarra digital).
- Si la sueltan en la caja correcta, se queda dentro con un sonido alegre; si no, vuelve a su sitio temblando.
- Contador de aciertos y confeti al terminar. Botón para volver a jugar barajando.
Todo en español. Pon las categorías y los elementos al principio del código.`,
      aula: 'En la pizarra digital, que cada alumno salga a clasificar una tarjeta y explique por qué la pone ahí.',
    },

    /* ------------------------------------------------------------ 8 */
    {
      dia: 8,
      titulo: 'Ordena la frase 🧩',
      intro: 'Palabras desordenadas que hay que colocar para formar una frase. Para lengua, inglés o para ordenar los pasos de un proceso.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Con el mismo juego puedes **ordenar palabras** para formar oraciones, **ordenar las sílabas** de una palabra, **ordenar los pasos** de un experimento o **ordenar hechos** en una línea del tiempo.',
      pasos: [
        'Escribe tus frases (o pasos) en el orden correcto: el juego las desordena solo.',
        'Pega el prompt y comprueba que se pueden mover las palabras tocándolas.',
        'Pide una versión para ordenar sílabas para los más pequeños.',
      ],
      prompt: `Crea un juego de ordenar frases en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria.
Frases (escritas en el orden correcto; el juego las desordena):
[por ejemplo:
El perro de mi vecina ladra por las noches.
Los osos polares viven en el Ártico.
Mañana iremos al museo con la clase.]
- Las palabras aparecen desordenadas en fichas grandes. Al tocar una ficha, se coloca en la línea de la frase; al tocarla otra vez, vuelve abajo.
- Botón «Comprobar»: si está bien, la frase se pone verde con sonido y confeti; si no, marca en rojo las palabras mal colocadas.
- Botón de pista que coloca la primera palabra.
- Una frase cada vez, con contador «Frase 2 de 10».
Todo en español, letra grande. Pon las frases al principio del código.`,
      aula: 'En inglés funciona genial para el orden de las palabras (adjetivo antes del nombre). Y en ciencias, para los pasos de un experimento.',
    },

    /* ------------------------------------------------------------ 9 */
    {
      dia: 9,
      titulo: 'Cuento interactivo: elige tu propia aventura 📖',
      intro: 'Un cuento en el que la clase decide qué hace el protagonista, con varios finales posibles.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Los cuentos interactivos enganchan muchísimo a la lectura: en cada página hay dos o tres opciones y la historia cambia según lo que elijan. Puedes esconder dentro **preguntas del tema** para poder avanzar.',
      pasos: [
        'Pega el prompt: la IA inventa la historia y la convierte en web.',
        '**Léelo entero** antes de usarlo en clase y pide cambios si algo no te encaja.',
        'Pídele que añada ilustraciones hechas con emojis grandes en cada página.',
      ],
      prompt: `Crea un cuento interactivo de «elige tu propia aventura» en un único archivo HTML (CSS y JavaScript dentro) para niños de [curso] de Primaria.
Tema: [por ejemplo: un viaje por el sistema solar / una aventura en el bosque para aprender los animales].
- Unas 10 páginas, cada una con un texto corto (3 o 4 frases), una ilustración hecha con emojis grandes y 2 o 3 botones para decidir qué pasa.
- 3 finales distintos, todos positivos, y uno de ellos «el gran final».
- En algunas páginas, para avanzar hay que acertar una pregunta del tema.
- Botón para que el texto se lea en voz alta (con la voz del navegador, en español).
- Botón «Volver a empezar» y un mapa de los finales descubiertos.
Lenguaje sencillo, letra grande. Todo en español.`,
      aula: 'Léelo en gran grupo y votad a mano alzada cada decisión. Luego, en el rincón de tablets, que busquen los finales que faltan.',
    },

    /* ------------------------------------------------------------ 10 */
    {
      dia: 10,
      titulo: 'Carrera de cálculo mental 🏎️',
      intro: 'Operaciones contrarreloj con niveles, para que cada niño practique a su ritmo.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Ajusta en el prompt las operaciones de tu curso.',
        'Pruébalo con el teclado de números en pantalla (para tablets).',
        'Pide los niveles que necesites: «nivel 1 sumas hasta 10, nivel 2 hasta 20…».',
      ],
      prompt: `Crea un juego de cálculo mental en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria.
- Al empezar, se elige el nivel: [por ejemplo: sumas hasta 20, restas hasta 20, tablas del 2, 5 y 10, todas las tablas].
- Las operaciones salen al azar en grande. Se responde con un teclado de números grande en pantalla (y también con el teclado del ordenador).
- Un coche avanza por una carretera con cada acierto; hay que llegar a la meta (15 aciertos) antes de que acabe el tiempo (2 minutos).
- Al fallar, enseña la respuesta correcta un momento y sigue.
- Al final: aciertos, fallos, las operaciones que ha fallado para repasarlas y el récord guardado en el navegador.
Colores alegres, todo en español.`,
      aula: 'Cada niño intenta superar su propio récord, no el de los demás. Así compiten consigo mismos y nadie se queda atrás.',
      truco: 'Pídele un «modo pizarra»: dos coches, dos equipos y dos teclados en la misma pantalla.',
    },

    /* ------------------------------------------------------------ 11 */
    {
      dia: 11,
      titulo: 'El reloj interactivo ⏰',
      intro: 'Aprender la hora moviendo las agujas: un recurso que cuesta encontrar y que hoy te haces en un minuto.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Pega el prompt y prueba a mover las agujas con el ratón y con el dedo.',
        'Comprueba que las horas «y cuarto», «y media» y «menos cuarto» se dicen bien.',
        'Proyéctalo en la pizarra digital: es aún mejor que un reloj de cartulina.',
      ],
      prompt: `Crea un reloj interactivo para aprender la hora en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria.
- Un reloj analógico grande y bonito, con números, en el que se pueden arrastrar las agujas (con el ratón y con el dedo). La aguja de las horas se mueve sola un poco al mover la de los minutos, como en un reloj de verdad.
- Debajo, la hora en digital y escrita en palabras, como se dice en España («las tres y cuarto», «las cinco menos diez»).
- Modo práctica: la web dice una hora («Pon las ocho y media») y el alumno mueve las agujas y pulsa «Comprobar».
- Modo adivina: el reloj marca una hora y hay que elegir entre 3 opciones.
- Niveles: en punto, y media, y cuarto/menos cuarto, de 5 en 5 minutos.
Todo en español, colores alegres, letra grande.`,
      aula: 'Haz preguntas de la vida diaria: «Salimos al recreo a las once y media, ponlo en el reloj».',
    },

    /* ------------------------------------------------------------ 12 */
    {
      dia: 12,
      titulo: 'Dibujo interactivo con etiquetas 🌱',
      intro: 'Un dibujo en el que se tocan sus partes para descubrir cómo se llaman: la planta, el cuerpo humano, el ojo, un volcán…',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'La IA puede **dibujar con código** (en un formato que se llama SVG) dibujos sencillos y bonitos con partes que se pueden tocar. Así no necesitas buscar imágenes.',
      pasos: [
        'Pega el prompt con el dibujo que quieras.',
        'Si el dibujo sale raro, pide: «haz el dibujo más sencillo y más bonito, estilo infantil».',
        'Prueba los tres modos: explorar, examen y etiquetas.',
      ],
      prompt: `Crea una actividad interactiva en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria: un dibujo de [por ejemplo: una planta] hecho con SVG dentro del propio archivo, estilo infantil y colorido.
Partes que se pueden tocar: [por ejemplo: raíz, tallo, hojas, flor, fruto].
- Modo explorar: al tocar una parte, se ilumina y aparece su nombre y una frase sencilla de para qué sirve, y se lee en voz alta.
- Modo examen: la web pide «Toca el tallo» y el alumno tiene que tocar la parte correcta. Marcador de aciertos.
- Modo etiquetas: arrastrar los nombres a su sitio en el dibujo.
Que funcione con el dedo en tablets y en pizarra digital. Todo en español.`,
      aula: 'Empieza el tema en modo explorar en la pizarra y termínalo con el modo examen por parejas en las tablets.',
    },

    /* ------------------------------------------------------------ 13 */
    {
      dia: 13,
      titulo: 'Arreglar y mejorar tus HTML 🔧',
      intro: 'Llevas ya un montón de juegos. Hoy aprendes a pedir cambios como una profesional y a no perder nunca lo que funciona.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Lo que más se tarda no es crear el juego, sino ajustarlo. La clave: **explica lo que ves y lo que querrías ver**, un cambio cada vez.',
      pasos: [
        'Vuelve al chat donde creaste el juego (los chats se guardan en el menú) y pide los cambios ahí.',
        'Si empiezas un chat nuevo, **pega el código completo** y debajo lo que quieres cambiar.',
        'Si algo deja de funcionar: «Antes funcionaba el botón X y ahora no. Arréglalo sin cambiar nada más».',
        'Guarda una copia cada vez que algo funcione bien (`juego-v1.html`, `juego-v2.html`…). Así siempre puedes volver atrás.',
      ],
      prompt: `Este es el código de mi juego:
[pega aquí todo el código]

Quiero estos cambios, sin tocar nada más:
1. [por ejemplo: que la letra sea todavía más grande, porque los de atrás no la ven]
2. [por ejemplo: que se vea bien también en el móvil y en tablet]
3. [por ejemplo: añade un botón para poner la pantalla completa]
Dame el archivo completo actualizado.`,
      extra: {
        titulo: '🪄 Frases mágicas para pedir cambios',
        texto: [
          '«Que se vea bien en tablet, en móvil y en pizarra digital.»',
          '«Hazlo más accesible: buen contraste, letra grande y que se pueda usar con teclado.»',
          '«Añade un botón para que lea los textos en voz alta.»',
          '«Que guarde el progreso en el navegador para que no se pierda al cerrar.»',
          '«Añade un modo para dos equipos.»',
          '«Pon todos los textos al principio del código para que yo pueda cambiarlos fácilmente.»',
        ],
      },
      aula: 'Repasa los juegos de los días anteriores y mejora el que más hayáis usado. ¡Tus alumnos te dirán qué le falta!',
    },

    /* ------------------------------------------------------------ 14 */
    {
      dia: 14,
      titulo: 'Kit de aula: ruleta, temporizador y semáforo ⏱️',
      intro: 'Herramientas interactivas para el día a día de la clase, que usarás a todas horas.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Pega el prompt: te hará las tres herramientas en una sola página con pestañas.',
        'Los nombres de la ruleta los escribes tú **en la propia página**, una vez abierta en tu ordenador: así no pasan por la IA.',
        'Guárdala en el escritorio del ordenador de clase para tenerla siempre a mano.',
      ],
      prompt: `Crea una página web en un único archivo HTML (CSS y JavaScript dentro) con 3 herramientas para el aula de Primaria, cada una en una pestaña:
1. Ruleta: una caja de texto donde escribo nombres o tareas (uno por línea), botón «Girar» y una ruleta de colores que gira con sonido y muestra el elegido en grande. Opción de quitar al que ya ha salido. Que guarde la lista en el navegador.
2. Temporizador: botones rápidos de 1, 3, 5 y 10 minutos, una cuenta atrás enorme y un círculo que se va vaciando. Que avise con un sonido suave al terminar.
3. Semáforo de trabajo: tres botones (verde: trabajo en silencio, amarillo: hablamos en voz baja, rojo: atención a la maestra) que ponen toda la pantalla de ese color con un icono grande.
Diseño alegre, botones grandes, letra muy legible en pizarra digital. Todo en español.`,
      aula: 'La ruleta da mucho juego: quién lee, quién reparte, el orden de las exposiciones o qué pregunta del repaso toca. El temporizador visual ayuda mucho a los que se agobian con el tiempo.',
    },

    /* ------------------------------------------------------------ 15 */
    {
      dia: 15,
      titulo: 'El tablero de repaso con dado 🎲',
      intro: 'Un juego de tablero digital tipo «oca» para repasar por equipos: tiras el dado, caes en una casilla y respondes.',
      herramientas: CREAR,
      gratis: GRATIS,
      pasos: [
        'Escribe en el prompt las preguntas de repaso (o pide que las invente sobre tu tema).',
        'Pruébalo con 2 o 3 equipos.',
        'Pide casillas especiales con tu toque: «casilla de baile», «casilla de trabalenguas»…',
      ],
      prompt: `Crea un juego de tablero de repaso en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria, para jugar en la pizarra digital por equipos.
- Tablero con forma de camino de 30 casillas de colores, con dibujos de emojis, sobre el tema [tema].
- De 2 a 4 equipos, cada uno con su ficha de un color. Se turnan.
- Botón «Tirar el dado» con un dado grande animado.
- Al caer en una casilla, sale una pregunta del tema. Si aciertan, se quedan; si fallan, retroceden 2 casillas. (La maestra pulsa «Correcta» o «Incorrecta».)
- Casillas especiales: ⭐ tira otra vez, 🌀 vuelve a la salida, 🎵 cantad una canción, 🔁 cambia el sitio con otro equipo.
- Al llegar a la meta, pantalla de ganador con confeti.
Preguntas: [escribe tus preguntas, o «inventa 30 preguntas sobre el tema»]
Todo en español. Pon las preguntas al principio del código.`,
      aula: 'Perfecto para el último día antes de las vacaciones o para repasar antes de un examen. ¡Nadie querrá que suene el timbre!',
    },

    /* ------------------------------------------------------------ 16 */
    {
      dia: 16,
      titulo: 'Escape room digital 🔐',
      intro: 'Retos encadenados con candados: cada reto resuelto da un código que abre el siguiente. ¡Uno de los recursos favoritos del alumnado!',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Un escape room engancha porque hay **una historia y una misión**: «el Grinch ha escondido los regalos de la clase», «un científico se ha dejado el laboratorio cerrado»… Cada candado es un reto del tema.',
      pasos: [
        'Elige la historia y los retos (o deja que la IA los invente).',
        'Pega el prompt y **juégalo tú entero** antes, para comprobar que todos los códigos funcionan.',
        'Pide una versión imprimible de las pistas para trabajar en equipos con papel.',
      ],
      prompt: `Crea un escape room digital en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria, para jugar por equipos.
Historia: [por ejemplo: el Grinch ha escondido los regalos de la clase en una caja fuerte con 5 candados].
- Una pantalla de inicio con la historia, ilustrada con emojis, y un cronómetro de 30 minutos.
- 5 retos sobre [tema], uno tras otro: un acertijo, unas operaciones, una palabra escondida, un código de colores y una pregunta final. Cada reto da un número o una palabra.
- Cada candado se abre escribiendo el código correcto (con animación del candado abriéndose y sonido). Si se equivocan, el candado tiembla.
- Botón de pista en cada reto (resta 1 minuto).
- Final con los regalos rescatados, confeti y el tiempo que han tardado.
Todo en español, letra grande. Pon los retos y los códigos al principio del código.`,
      aula: 'Cada equipo en una tablet o por turnos en la pizarra. Imprime un «diploma de escapistas» para el equipo ganador.',
    },

    /* ------------------------------------------------------------ 17 */
    {
      dia: 17,
      titulo: 'Fichas que se corrigen solas ✅',
      intro: 'Ejercicios de rellenar huecos y elegir la opción, que se corrigen al momento y también se pueden imprimir.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'Coge una ficha que ya uses y conviértela en interactiva: el alumno sabe al instante qué ha hecho bien y qué no, y tú ahorras tiempo corrigiendo.',
      pasos: [
        'Copia en el prompt el texto de una ficha que ya uses (sin datos de alumnos).',
        'Prueba a rellenarla bien y mal para ver cómo corrige.',
        'Pide el botón de imprimir para tener también la versión en papel.',
      ],
      prompt: `Convierte esta ficha en una ficha interactiva que se corrija sola, en un único archivo HTML (CSS y JavaScript dentro), para alumnos de [curso] de Primaria:
[pega aquí tu ficha, marcando las respuestas correctas entre *asteriscos*, por ejemplo: «El *sol* es una estrella»]
- Los huecos se rellenan escribiendo (sin tener en cuenta mayúsculas ni tildes) o eligiendo en un desplegable.
- Botón «Corregir»: las respuestas bien se ponen en verde y las mal en rojo, con la nota en forma de estrellas.
- Botón «Ver soluciones» con contraseña para la maestra: [la que tú quieras].
- Botón «Imprimir» con la ficha en blanco, bonita y con hueco para el nombre.
Letra grande, todo en español.`,
      aula: 'Úsala como «ficha de salida» al final de la clase: en 5 minutos ves quién lo ha entendido.',
      truco: 'La contraseña de soluciones es solo para que los niños no miren: alguien que sepa abrir el código podría verla. Para un control importante, mejor en papel.',
    },

    /* ------------------------------------------------------------ 18 */
    {
      dia: 18,
      titulo: 'Juegos que hablan y escuchan 🗣️',
      intro: 'Los navegadores pueden leer en voz alta y entender lo que dices. Perfecto para dictados, pronunciación en inglés y lectura.',
      herramientas: CREAR,
      gratis: 'Gratis. Leer en voz alta funciona en casi todos los navegadores. Lo de escuchar (reconocimiento de voz) funciona mejor en **Chrome** y necesita internet y permiso para el micrófono.',
      explicacion: 'No hace falta grabar nada: el propio navegador tiene una voz en español y en inglés. Así puedes hacer un **dictado que se repite solo**, un **juego de pronunciación** o que los cuentos se lean en voz alta.',
      pasos: [
        'Pega el prompt del dictado y prueba a escuchar las palabras.',
        'Prueba el juego de pronunciación en Chrome: te pedirá permiso para el micrófono.',
        'Ajusta la velocidad de la voz para los más pequeños.',
      ],
      prompt: `Crea un dictado interactivo en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria.
Palabras o frases: [por ejemplo: palabras con B y V, o con G y J]
- Botón grande 🔊 que lee la palabra en voz alta con la voz del navegador (en español de España), con control de velocidad (lenta, normal).
- El alumno la escribe y pulsa «Comprobar». Si está mal, le enseña en qué letra se ha equivocado.
- Al final, resumen con las palabras falladas para repasarlas.

Y en otro archivo aparte, un juego de pronunciación en inglés: sale un dibujo con emoji y la palabra, el alumno pulsa el micrófono y la dice; si el navegador la reconoce, gana una estrella. Que tenga también un botón para escuchar cómo se pronuncia.`,
      aula: 'El dictado es ideal para el rincón de tablets con auriculares: cada niño va a su ritmo y puede repetir las palabras las veces que quiera.',
    },

    /* ------------------------------------------------------------ 19 */
    {
      dia: 19,
      titulo: 'El termómetro de las emociones 💛',
      intro: 'Un recurso interactivo para empezar el día hablando de cómo se sienten.',
      herramientas: CREAR,
      gratis: GRATIS,
      explicacion: 'La educación emocional también se puede trabajar con recursos interactivos: un **panel de emociones** para expresar cómo se sienten, una **ruleta de la calma** con ideas para tranquilizarse o un **juego de reconocer emociones**.',
      pasos: [
        'Pega el prompt y prueba las tres partes.',
        'Ajusta las ideas de calma a las que uséis en clase.',
        'Recuerda: el panel no guarda nombres, solo cuántos niños eligen cada emoción.',
      ],
      prompt: `Crea un recurso de educación emocional en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria, con 3 pestañas:
1. ¿Cómo me siento hoy?: 6 emociones grandes con emoji (alegría, tristeza, enfado, miedo, calma, sorpresa). Al tocar una, sale una frase amable y se suma a un gráfico de barras anónimo de toda la clase (sin nombres). Botón para reiniciar el día.
2. Rincón de la calma: una burbuja que se hincha y deshincha despacio para respirar al ritmo («Toma aire… suelta…») y una ruleta con ideas para calmarse (beber agua, contar hasta 10, dibujar…).
3. Adivina la emoción: situaciones cortas («Se le ha caído el helado…») y hay que elegir cómo se siente la persona.
Colores suaves y tranquilos, letra grande. Todo en español.`,
      aula: 'Úsalo en la asamblea de la mañana. El gráfico anónimo te da una pista rápida del ánimo del grupo sin señalar a nadie.',
    },

    /* ------------------------------------------------------------ 20 */
    {
      dia: 20,
      titulo: 'Imágenes para tus juegos 🎨',
      intro: 'Cómo poner ilustraciones bonitas en tus HTML: hechas con IA, con emojis o dibujadas con código.',
      herramientas: [
        { nombre: 'Microsoft Designer', url: 'https://designer.microsoft.com' },
        { nombre: 'Gemini', url: 'https://gemini.google.com' },
      ],
      gratis: 'Microsoft Designer es gratis con una cuenta de Microsoft (con un número de imágenes al día). Gemini también crea imágenes en su versión gratuita.',
      explicacion: [
        'Tienes tres opciones: **emojis** (lo más fácil, funcionan siempre), **dibujos con código SVG** (la IA los dibuja dentro del HTML, como el día 12) o **imágenes hechas con IA**.',
        'Si usas imágenes de IA, guárdalas en la **misma carpeta** que tu HTML y dile a la IA cómo se llaman (por ejemplo, `leon.png`). Al publicar (día 21) sube la carpeta entera.',
      ],
      pasos: [
        'Crea las imágenes con el prompt de abajo en Microsoft Designer o Gemini y descárgalas.',
        'Ponles nombres sencillos, sin espacios ni tildes: `leon.png`, `jirafa.png`…',
        'Mételas en la carpeta de tu juego y pídele a la IA: «usa las imágenes leon.png, jirafa.png… que están en la misma carpeta».',
      ],
      prompt: `Ilustración infantil, estilo dibujo animado suave y colores alegres, de [por ejemplo: un león simpático sentado].
Fondo blanco liso, sin texto, centrado, para usar como tarjeta en un juego de Primaria.`,
      extra: {
        titulo: '🖍️ Bonus: todas con el mismo estilo',
        texto: 'Para que todas las imágenes de un juego pegen entre sí, usa siempre la misma frase de estilo y cambia solo el animal u objeto. Y pide siempre «sin texto»: la IA no escribe bien dentro de las imágenes.',
      },
      aula: 'Mejora el memory del día 4 con dibujos de verdad: ¡parecerá un juego comprado!',
    },

    /* ------------------------------------------------------------ 21 */
    {
      dia: 21,
      titulo: 'Publica tus juegos gratis en internet 🚀',
      intro: 'Hasta ahora tus juegos viven en tu ordenador. Hoy les das una dirección web para abrirlos desde cualquier tablet, la pizarra o casa.',
      herramientas: [{ nombre: 'Netlify Drop', url: 'https://app.netlify.com/drop' }],
      gratis: 'Netlify tiene un plan gratuito más que suficiente. Crea una cuenta gratis para que tus juegos no se borren.',
      explicacion: 'Netlify Drop es la forma más fácil de publicar: **arrastras una carpeta y te da un enlace**. Con un enlace, tus alumnos pueden jugar desde las tablets o desde casa, y lo puedes compartir con otros docentes.',
      pasos: [
        'Crea una carpeta, por ejemplo `concurso-animales`, y mete dentro tu HTML (y sus imágenes, si tiene).',
        '**Cambia el nombre del HTML a** `index.html` (así se abre solo).',
        'Entra en Netlify Drop, crea tu cuenta gratis y **arrastra la carpeta** a la zona punteada.',
        'En unos segundos tendrás un enlace del tipo `algo-raro-123.netlify.app`. En los ajustes del sitio puedes cambiarle el nombre por uno bonito, como `concurso-animales.netlify.app`.',
        'Para actualizarlo, en tu sitio de Netlify ve a **Deploys** y vuelve a arrastrar la carpeta.',
      ],
      prompt: `Voy a publicar este juego en internet para que mis alumnos lo usen desde tablets.
Revisa el código y dime si hay algo que no funcionaría en internet (por ejemplo, archivos que estén en mi ordenador) y arréglalo.
Añade en el <head> un título bonito y un icono con un emoji para la pestaña del navegador, y que se vea bien en tablets y móviles.
[pega aquí el código]`,
      aula: 'Convierte el enlace en un **código QR** (busca «generador de QR gratis») y pégalo en la mesa del rincón de tablets: escanean y juegan.',
    },

    /* ------------------------------------------------------------ 22 */
    {
      dia: 22,
      titulo: 'Tu blog de recursos con los juegos dentro 📝',
      intro: '¡El gran día! Tu blog para compartir los juegos con tus alumnos, sus familias y otros docentes, y que se jueguen sin salir del blog.',
      herramientas: [
        { nombre: 'Blogger', url: 'https://www.blogger.com' },
        { nombre: 'Google Sites', url: 'https://sites.google.com' },
      ],
      gratis: 'Los dos son gratis con tu cuenta de Google.',
      explicacion: [
        '**Blogger** es un blog clásico: publicas entradas por fecha («Juego: los animales vertebrados»). Ideal para ir compartiendo recursos poco a poco.',
        '**Google Sites** es una web con páginas fijas («Lengua», «Mates», «Juegos»). Ideal para tenerlo todo ordenado por asignaturas.',
        'En los dos puedes **meter tus juegos dentro** con el enlace que conseguiste ayer.',
      ],
      pasos: [
        'Elige Blogger o Google Sites y crea tu blog. Ponle un nombre con gancho.',
        'Para meter un juego en **Blogger**: crea una entrada nueva, cambia a la **vista HTML** (icono del lápiz arriba a la izquierda o el de `< >`) y pega el código de abajo con el enlace de tu juego.',
        'Para meter un juego en **Google Sites**: Insertar → **Insertar** → «Por URL» y pega el enlace de tu juego. O «Insertar código» y pega el código de abajo.',
        'Publica y comprueba que el juego se ve y se juega bien desde una tablet y un móvil.',
      ],
      prompt: `<iframe src="https://TU-JUEGO.netlify.app" width="100%" height="650" style="border:0; border-radius:16px;" allowfullscreen></iframe>`,
      extra: {
        titulo: '🤖 Que la IA te ayude a escribir cada entrada',
        texto: 'Pídele: «Escribe la entrada de un blog de recursos educativos presentando un juego de [tema] para [curso]: para qué sirve, cómo se juega y una idea para usarlo en clase. Tono cercano, unas 150 palabras». ¡Y luego le pones tu toque!',
      },
      aula: 'No publiques fotos de alumnos sin autorización de las familias y del centro. Para ilustrar las entradas, usa capturas de tus juegos.',
      truco: 'El «prompt» de hoy no es para la IA: es el código que se pega en el blog. Cambia `TU-JUEGO.netlify.app` por el enlace de tu juego.',
    },

    /* ------------------------------------------------------------ 23 */
    {
      dia: 23,
      titulo: 'Webs interactivas ya hechas para tu alumnado 🤖',
      intro: 'Tres webs gratuitas para que tus alumnos jueguen con la IA y entiendan cómo funciona.',
      herramientas: [
        { nombre: 'Quick, Draw!', url: 'https://quickdraw.withgoogle.com' },
        { nombre: 'AutoDraw', url: 'https://www.autodraw.com' },
        { nombre: 'Teachable Machine', url: 'https://teachablemachine.withgoogle.com' },
      ],
      gratis: 'Las tres son gratis y no necesitan cuenta.',
      explicacion: [
        '**Quick, Draw!**: dibujas algo en 20 segundos y una IA intenta adivinarlo mientras dibujas. Aprendió viendo millones de dibujos de gente de todo el mundo.',
        '**AutoDraw**: haces un garabato y te propone dibujos bien hechos que se parecen. Ideal para que los alumnos ilustren sus trabajos.',
        '**Teachable Machine**: con la cámara le enseñas a un ordenador a reconocer objetos (por ejemplo, frutas y no frutas). La mejor forma de entender que **la IA aprende de los ejemplos que le damos**. Las imágenes se procesan en tu propio ordenador.',
      ],
      pasos: [
        'Proyecta Quick, Draw! en la pizarra y que salgan los alumnos a dibujar por turnos.',
        'En Teachable Machine: «Empezar» → **Proyecto de imagen**. Crea dos clases, haz unas 30 fotos de objetos de cada una con la webcam y pulsa **Entrenar modelo**.',
        'Prueba con objetos nuevos y, cuando falle, pregunta a la clase: ¿por qué se habrá equivocado?',
      ],
      aula: 'En Teachable Machine, usa tú la cámara y que los niños elijan y muestren objetos (no sus caras). Saldrá sola la conversación más importante: las máquinas solo saben lo que les enseñamos.',
    },

    /* ------------------------------------------------------------ 24 */
    {
      dia: 24,
      titulo: 'Tu portal de juegos y tu fábrica de HTML 🎄',
      intro: '¡Último día! Juntas todos tus juegos en una sola web para tu clase y te creas un asistente que te hace HTML a tu gusto.',
      herramientas: [{ nombre: 'Gemini (Gems)', url: 'https://gemini.google.com' }, ...CREAR.slice(1)],
      gratis: 'Gratis. Las **Gems** de Gemini (asistentes con instrucciones fijas) están en la versión gratuita.',
      explicacion: [
        '**El portal**: una página de inicio con un botón para cada juego que has creado este mes, ordenados por asignaturas. La publicas como el día 21 y es la web de tu clase.',
        '**La fábrica**: una Gem es un Gemini que ya sabe cómo te gustan los juegos (letra grande, un solo archivo, en español…). Solo le dices «un memory de los planetas» y lo hace a tu manera.',
      ],
      pasos: [
        'Mete todos tus juegos en una carpeta, cada uno con un nombre sencillo (`memory-animales.html`, `reloj.html`…).',
        'Pide el portal con el prompt de abajo, guárdalo como `index.html` en esa carpeta y publícala entera en Netlify Drop.',
        'Después, en Gemini ve a **Gems** → **Nueva Gem** y pega como instrucciones tu receta del día 2. Ponle de nombre «Fábrica de juegos».',
        'Comparte el enlace del portal en tu blog. ¡Feliz Navidad! 🦆',
      ],
      prompt: `Crea la página de inicio de los juegos de mi clase en un único archivo HTML (CSS y JavaScript dentro), para alumnos de [curso] de Primaria.
Título: «Los juegos de [nombre de la clase]».
Juegos (cada uno es un archivo de la misma carpeta):
[por ejemplo:
Mates – Carrera de cálculo – calculo.html – 🏎️
Mates – El reloj – reloj.html – ⏰
Lengua – Ordena la frase – frases.html – 🧩
Ciencias – Arrastra y clasifica – reciclaje.html – ♻️
Inglés – Memory de animales – memory.html – 🐶]
- Pestañas o secciones por asignatura, con un botón grande de color para cada juego (con su emoji).
- Al pulsar un botón se abre el juego; dentro de cada juego no hace falta tocar nada.
- Un buscador sencillo y un apartado «Juego del día» al azar.
Diseño alegre, letra grande, que se vea bien en tablets. Todo en español.`,
      aula: 'Este mes has creado más de 20 recursos interactivos: juegos, herramientas de aula, fichas que se corrigen solas, cuentos y escape rooms. ¡Feliz Navidad, Marina! 🎄',
    },
  ],
};
