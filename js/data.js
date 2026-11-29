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

window.ADVIENTO = {
  anio: 2026,
  subtitulo: '24 días para aprender a usar la **IA en el aula**. Una caja cada día, todo gratis.',

  // ⚠️ Déjalo en false: cada caja solo se abre en su día de diciembre.
  todasAbiertas: false,

  frasesPato: [
    '¡Cuac!',
    'Hola, Marina 👋',
    '¿Ya has abierto la caja de hoy? 👀',
    'La IA ayuda, pero la maestra eres tú 👩‍🏫',
    'Nada de nombres de alumnos en la IA, ¿eh? 🔒',
    'Si no te gusta lo que sale, pídeselo otra vez y mejor',
    'Revisa siempre lo que dice la IA: a veces se inventa cosas 🤥',
    'Llevo el gorro porque es Navidad, no por moda',
    'Todo lo de aquí es gratis. Palabra de pato 🦆',
    'Un recurso al día y en enero eres la reina del claustro 👑',
  ],

  dias: [
    /* ------------------------------------------------------------ 1 */
    {
      dia: 1,
      titulo: 'Tu primera conversación con una IA 💬',
      intro: 'Empezamos por lo básico: qué es un chat de IA y cómo pedirle las cosas para que te dé lo que quieres.',
      herramientas: [
        { nombre: 'Gemini', url: 'https://gemini.google.com' },
        { nombre: 'ChatGPT', url: 'https://chatgpt.com' },
        { nombre: 'Copilot', url: 'https://copilot.microsoft.com' },
        { nombre: 'Claude', url: 'https://claude.ai' },
      ],
      gratis: 'Los cuatro tienen versión gratuita. Solo necesitas una cuenta (por ejemplo, la de Google para Gemini).',
      explicacion: [
        'Un chat de IA es como un ayudante al que le escribes lo que necesitas y te responde al momento: te prepara una ficha, te inventa un cuento, te explica algo o te da ideas.',
        'Lo que le escribes se llama **prompt**. Cuanto mejor explicas lo que quieres, mejor te sale. Una fórmula que funciona muy bien: **quién es + qué quieres + para quién + cómo lo quieres**.',
      ],
      pasos: [
        'Entra en uno de los chats (te recomiendo **Gemini**, porque luego lo usaremos mucho) y crea tu cuenta.',
        'Copia el prompt de abajo, cambia lo que va entre [corchetes] y pégalo.',
        'Lee la respuesta y **sigue la conversación**: «hazlo más corto», «añade dibujos con emojis», «ponlo para 2.º en vez de 4.º». No hace falta empezar de cero.',
      ],
      prompt: `Eres una maestra de Primaria con mucha experiencia y muy creativa.
Necesito 5 ideas de actividades para empezar la clase (5 minutos cada una) sobre [tema, por ejemplo: los animales vertebrados] para alumnos de [curso, por ejemplo: 3.º de Primaria].
Que sean dinámicas, que no necesiten material especial y que se puedan hacer en el aula.
Preséntalas en una lista con: nombre de la actividad, cómo se hace y qué aprenden.`,
      aula: 'Úsalo para preparar los primeros minutos de clase de mañana. Si alguna idea no te convence, dile: «cambia la 3 por algo con movimiento».',
      truco: 'Si la respuesta no te gusta, no pasa nada: pulsa en **regenerar** o dile qué cambiar. Hablar con la IA es ir afinando poco a poco.',
    },

    /* ------------------------------------------------------------ 2 */
    {
      dia: 2,
      titulo: 'Las normas de oro: privacidad y sentido crítico 🔒',
      intro: 'Antes de lanzarnos, lo más importante: qué no hay que hacer nunca con la IA cuando trabajas con niños.',
      gratis: 'Esto no cuesta nada, pero vale oro.',
      explicacion: [
        '**1. Nunca metas datos personales de alumnos**: ni nombres, ni fotos, ni notas, ni informes, ni datos de salud o de familias. Lo que escribes en la IA sale de tu ordenador y se guarda en servidores de otras empresas.',
        '**2. La IA la usas tú, no los niños.** La mayoría de estas herramientas piden tener al menos 13 años (o 18) para usarlas solo. En Primaria, la IA es una herramienta de la maestra: tú preparas y proyectas.',
        '**3. Revisa siempre lo que te da.** La IA a veces se equivoca o se inventa datos con total seguridad (se llama «alucinar»). Tú eres la experta: comprueba fechas, cifras y contenidos antes de llevarlos a clase.',
        '**4. Consulta lo que dice tu centro y tu comunidad** sobre el uso de IA y de plataformas digitales con alumnado.',
      ],
      pasos: [
        'Cuando necesites hablar de un caso concreto, **cambia los datos**: «un alumno de 8 años con dificultades en la lectura», no su nombre.',
        'Usa el prompt de abajo para pedirle a la IA que te ayude a quitar datos personales de un texto antes de trabajar con él.',
      ],
      prompt: `Te voy a pegar un texto. Antes de hacer nada más, reescríbelo quitando o cambiando cualquier dato personal: nombres de personas (cámbialos por «Alumno A», «Alumno B»…), nombres del colegio, direcciones, teléfonos, fechas de nacimiento y cualquier dato que permita saber de quién se habla.
Devuélveme solo el texto anonimizado.

[Aquí pegas el texto, pero mejor si ya lo has anonimizado tú antes 😉]`,
      aula: 'Puedes hablar de esto con tus alumnos: «Las máquinas pueden equivocarse, por eso siempre comprobamos». Es una forma estupenda de trabajar el pensamiento crítico.',
      truco: 'En Gemini y ChatGPT puedes desactivar en los ajustes que tus conversaciones se usen para entrenar la IA. Busca «Actividad» o «Controles de datos».',
    },

    /* ------------------------------------------------------------ 3 */
    {
      dia: 3,
      titulo: 'Programar una situación de aprendizaje 📅',
      intro: 'La IA no hace la programación por ti, pero te da un primer borrador en un minuto para que tú lo ajustes.',
      herramientas: [{ nombre: 'Gemini', url: 'https://gemini.google.com' }, { nombre: 'ChatGPT', url: 'https://chatgpt.com' }],
      gratis: 'Con la versión gratuita de cualquier chat de IA.',
      explicacion: 'Las situaciones de aprendizaje (LOMLOE) llevan su tiempo: reto, actividades, criterios, evaluación… La IA es muy buena dándote una estructura de partida y muchas ideas de actividades.',
      pasos: [
        'Copia el prompt y rellena los [corchetes] con tu curso, tu tema y el tiempo que tienes.',
        'Cuando te dé el borrador, pídele cambios: «añade una actividad cooperativa», «la sesión 3 es demasiado larga», «añade una adaptación para un alumno con TDAH».',
        '**Revisa los criterios y competencias** con el currículo oficial de tu comunidad: la IA puede mezclar normativas.',
      ],
      prompt: `Actúa como experta en didáctica de Primaria y en la LOMLOE.
Diseña una situación de aprendizaje para [curso] sobre [tema], de [número] sesiones de [duración] minutos.
Incluye:
1. Título atractivo y reto o pregunta inicial que enganche a los niños.
2. Objetivos en lenguaje sencillo.
3. Secuencia de sesiones: qué se hace en cada una, agrupamientos y materiales.
4. Al menos una actividad cooperativa y una manipulativa.
5. Producto final.
6. Cómo evaluar (instrumentos sencillos).
7. Medidas de atención a la diversidad (DUA).
Preséntalo con títulos claros y en tablas cuando sea útil.`,
      aula: 'Cuando la tengas, pídele: «Escríbeme el reto inicial como si fuera una carta misteriosa para leerla en clase». ¡Así empiezas la unidad con intriga!',
    },

    /* ------------------------------------------------------------ 4 */
    {
      dia: 4,
      titulo: 'Una ficha, tres niveles 🪜',
      intro: 'Cada clase es un mundo. Hoy aprendes a adaptar la misma actividad para que todos puedan participar.',
      herramientas: [{ nombre: 'Gemini', url: 'https://gemini.google.com' }, { nombre: 'Copilot', url: 'https://copilot.microsoft.com' }],
      gratis: 'Con la versión gratuita de cualquier chat de IA.',
      explicacion: 'Adaptar una ficha a distintos niveles a mano lleva mucho tiempo. La IA puede hacer en segundos una versión de apoyo, una estándar y una de ampliación, o convertir un texto en **lectura fácil**.',
      pasos: [
        'Copia el texto o la actividad que ya usas (sin datos de alumnos).',
        'Usa el prompt de abajo para generar los tres niveles.',
        'Pídele después: «pásalo a una tabla para copiarlo en Word o Google Docs».',
      ],
      prompt: `Tengo esta actividad para [curso] de Primaria:
[pega aquí tu actividad o texto]

Hazme tres versiones:
🟢 Nivel apoyo: frases cortas, vocabulario sencillo, pistas y ejemplos resueltos.
🟡 Nivel estándar: la actividad tal y como está, mejorada si hace falta.
🔴 Nivel reto: preguntas que hagan pensar más (relacionar, opinar, inventar).
Mantén el mismo tema en las tres, para que toda la clase trabaje lo mismo a la vez.`,
      extra: {
        titulo: '📖 Bonus: lectura fácil',
        texto: 'Prueba también: «Reescribe este texto en lectura fácil para un alumno de [edad] años: frases cortas, una idea por frase y sin palabras difíciles». Muy útil para alumnado con dificultades lectoras o que está aprendiendo español.',
      },
      aula: 'Imprime los tres niveles con un símbolo discreto (círculo, cuadrado, triángulo) en lugar de colores o números, para que nadie se sienta etiquetado.',
    },

    /* ------------------------------------------------------------ 5 */
    {
      dia: 5,
      titulo: 'Cuentos a medida para tu clase 📚',
      intro: 'Un cuento inventado sobre lo que estáis aprendiendo engancha muchísimo. Hoy creas el primero.',
      herramientas: [{ nombre: 'Gemini', url: 'https://gemini.google.com' }],
      gratis: 'Gratis con tu cuenta de Google.',
      explicacion: 'Puedes pedirle a la IA un cuento con los personajes, valores o contenidos que quieras: un cuento para trabajar las fracciones, un conflicto del patio o el vocabulario de inglés. En Gemini puedes incluso crear **libros ilustrados**: busca la opción «Storybook» (libro de cuentos) en el apartado de Gems.',
      pasos: [
        'Abre Gemini y pega el prompt de abajo.',
        'Si aparece la opción de libro ilustrado (Storybook), pruébala: te hará un cuento con dibujos página a página, que puedes proyectar en la pizarra.',
        'Lee el cuento entero antes de usarlo en clase y ajusta lo que no te encaje.',
      ],
      prompt: `Escribe un cuento para niños de [edad] años que ayude a entender [contenido, por ejemplo: que las plantas necesitan luz, agua y aire].
Protagonista: [un personaje, por ejemplo: una semilla curiosa llamada Pipa].
Que dure unos 4 minutos leído en voz alta, con frases sencillas, algún diálogo divertido y un final que invite a hacer una pregunta a la clase.
Al final, añade 3 preguntas de comprensión y 1 pregunta para debatir.`,
      aula: 'Lee el cuento y para justo antes del final: que los niños inventen cómo acaba, en grupos. Después leéis el final de la IA y comparáis.',
      truco: 'Pídele que use los nombres de personajes que elijan tus alumnos (inventados, nunca sus nombres reales): se sentirán coautores.',
    },

    /* ------------------------------------------------------------ 6 */
    {
      dia: 6,
      titulo: 'Imágenes para tus materiales 🎨',
      intro: 'Ilustraciones a medida para fichas, carteles y presentaciones, sin buscar durante horas en internet.',
      herramientas: [
        { nombre: 'Microsoft Designer', url: 'https://designer.microsoft.com' },
        { nombre: 'Gemini', url: 'https://gemini.google.com' },
      ],
      gratis: 'Microsoft Designer es gratis con una cuenta de Microsoft (tiene un número de imágenes al día). Gemini también crea imágenes en su versión gratuita.',
      explicacion: 'Describe con palabras la imagen que quieres y la IA la dibuja. Funciona mejor si dices el **estilo** (dibujo infantil, acuarela, dibujo para colorear…), el **contenido** y el **fondo**.',
      pasos: [
        'Entra en Microsoft Designer (o pídeselo directamente a Gemini en el chat).',
        'Copia el prompt y cambia el tema.',
        'Descarga la que más te guste. Si algo sale raro (manos extrañas, letras sin sentido), pide otra.',
      ],
      prompt: `Ilustración infantil, estilo dibujo animado suave y colores alegres, de [lo que quieres, por ejemplo: un erizo bibliotecario ordenando libros en una estantería].
Fondo blanco liso, sin texto, apta para una ficha de Primaria.`,
      extra: {
        titulo: '🖍️ Bonus: dibujos para colorear',
        texto: 'Cambia el estilo por: «dibujo para colorear, solo contornos negros gruesos, sin sombras ni colores, fondo blanco». ¡Fichas de colorear del tema que quieras!',
      },
      aula: 'Haz un cartel con las normas de clase ilustradas, o una imagen «misteriosa» para empezar el tema: ¿qué creéis que vamos a aprender hoy?',
      truco: 'La IA no escribe bien textos dentro de las imágenes. Pide siempre «sin texto» y añade tú las palabras después en Canva o en Word.',
    },

    /* ------------------------------------------------------------ 7 */
    {
      dia: 7,
      titulo: 'Canva para Educación: tu taller de diseño 🖌️',
      intro: 'Presentaciones, fichas, carteles y vídeos bonitos con plantillas y herramientas de IA dentro.',
      herramientas: [{ nombre: 'Canva para Educación', url: 'https://www.canva.com/education/' }],
      gratis: 'Canva para Educación es **gratis para docentes** de centros educativos. Hay que verificar que eres maestra (con tu correo del centro o un documento).',
      explicacion: 'Canva tiene miles de plantillas educativas y, con la cuenta de docente, incluye funciones de pago gratis y herramientas de IA: escribir textos, crear imágenes o convertir un documento en presentación.',
      pasos: [
        'Entra en Canva para Educación y regístrate como docente. La verificación puede tardar unos días, pero mientras puedes usar Canva gratis.',
        'Busca una plantilla: «ficha de lectura», «presentación ciencias», «diploma infantil»…',
        'Prueba las funciones de IA de Canva (busca el botón de **Magic** o **Canva IA**): pídele un texto o una imagen dentro de tu diseño.',
      ],
      prompt: `Crea el texto para una presentación de 6 diapositivas sobre [tema] para [curso] de Primaria.
Para cada diapositiva dame: un título corto, 2 o 3 frases muy sencillas y una idea de imagen.
La última diapositiva, una pregunta para que los niños piensen.`,
      aula: 'Haz tú la presentación con este texto (pégalo en Canva o en el chat de Canva IA) y proyéctala. Para los diplomas de fin de trimestre, Canva es imbatible.',
      truco: 'Desde Canva puedes descargar en PDF para imprimir o compartir un enlace de solo lectura para las familias.',
    },

    /* ------------------------------------------------------------ 8 */
    {
      dia: 8,
      titulo: 'NotebookLM: la IA que lee tus documentos 📓',
      intro: 'Sube tus apuntes, el libro o una guía, y la IA responde solo con lo que hay en ellos. Incluso te hace un «podcast».',
      herramientas: [{ nombre: 'NotebookLM', url: 'https://notebooklm.google.com' }],
      gratis: 'Gratis con tu cuenta de Google.',
      explicacion: 'A diferencia de un chat normal, NotebookLM trabaja **solo con las fuentes que tú le das** (PDF, documentos, páginas web, vídeos de YouTube). Así se inventa mucho menos y te dice de dónde saca cada cosa.',
      pasos: [
        'Entra en NotebookLM y crea un cuaderno nuevo.',
        'Sube un documento: el tema del libro en PDF, un artículo sobre una metodología, el decreto del currículo…',
        'Pídele un resumen, una guía de estudio, preguntas tipo test o un esquema.',
        'Prueba el **Resumen en audio**: genera una conversación tipo podcast sobre tus documentos. Puedes pedirlo en español.',
      ],
      prompt: `A partir de las fuentes, crea:
1. Un resumen del tema en 10 frases sencillas para niños de [curso].
2. 10 preguntas tipo test con 3 opciones (marca la correcta).
3. 5 palabras clave con su definición para un glosario de clase.`,
      aula: 'Sube el decreto de currículo de tu comunidad y pregúntale: «¿Qué criterios de evaluación de 3.º tienen que ver con la lectura en voz alta?». Te ahorra muchas búsquedas.',
      truco: 'Recuerda la norma del día 2: sube materiales, no documentos con datos de tus alumnos.',
    },

    /* ------------------------------------------------------------ 9 */
    {
      dia: 9,
      titulo: 'Rúbricas en un minuto 📊',
      intro: 'Evaluar con criterios claros es más justo y más fácil de explicar a los niños y a las familias.',
      herramientas: [{ nombre: 'Gemini', url: 'https://gemini.google.com' }, { nombre: 'ChatGPT', url: 'https://chatgpt.com' }],
      gratis: 'Con la versión gratuita de cualquier chat de IA.',
      explicacion: 'Una rúbrica es una tabla con lo que vas a valorar y los niveles de logro. La IA te la prepara en segundos, y puedes pedirle también una versión con dibujos para que la entiendan los propios alumnos.',
      pasos: [
        'Copia el prompt y di qué tarea vas a evaluar.',
        'Pídele que la ajuste: «solo 3 niveles», «añade un criterio de trabajo en equipo».',
        'Copia la tabla en Word o Google Docs (se pega con formato de tabla).',
      ],
      prompt: `Crea una rúbrica para evaluar [tarea, por ejemplo: una exposición oral sobre un animal] en [curso] de Primaria.
Tabla con 4 criterios y 4 niveles (Excelente, Bien, Regular, Hay que mejorar).
Descripciones cortas y concretas.
Después, haz una versión para los alumnos (autoevaluación) con frases en primera persona del tipo «Hablo alto y claro» y caritas 😃 🙂 😐 ☹️.`,
      aula: 'Enseña la rúbrica de autoevaluación **antes** de la tarea: los niños saben qué se espera de ellos y se autoevalúan al terminar.',
    },

    /* ------------------------------------------------------------ 10 */
    {
      dia: 10,
      titulo: 'Escribir a las familias sin agobios ✉️',
      intro: 'Circulares, avisos, notas de excursión o mensajes delicados: la IA te ayuda a encontrar el tono.',
      herramientas: [{ nombre: 'Gemini', url: 'https://gemini.google.com' }, { nombre: 'Copilot', url: 'https://copilot.microsoft.com' }],
      gratis: 'Con la versión gratuita de cualquier chat de IA.',
      explicacion: 'La IA es muy buena redactando: le das la idea en dos líneas y te devuelve un mensaje claro, amable y bien escrito. También lo puede traducir para familias que no hablan español.',
      pasos: [
        'Escribe lo esencial: qué pasa, cuándo y qué tienen que hacer las familias.',
        '**Nada de nombres ni datos concretos** de alumnos: los añades tú al final, fuera de la IA.',
        'Pídele una versión más corta para WhatsApp o la app del cole, y una traducción si la necesitas.',
      ],
      prompt: `Redacta una circular para las familias de [curso] con un tono cercano y claro.
Información: [por ejemplo: el viernes 12 vamos al teatro, salimos a las 9:30 y volvemos a las 13:00; hay que traer almuerzo y la autorización firmada antes del miércoles].
Máximo 10 líneas. Después, haz una versión de 3 líneas para enviar por mensaje y tradúcela también al [idioma].`,
      aula: 'Para mensajes delicados, prueba: «Ayúdame a decir esto de forma empática y constructiva: [situación general sin datos]». Te da un punto de partida tranquilo.',
    },

    /* ------------------------------------------------------------ 11 */
    {
      dia: 11,
      titulo: 'Tu primera página web hecha con IA 🌐',
      intro: '¡Día importante! Hoy descubres que puedes crear páginas web y juegos sin saber programar. La IA escribe el código por ti.',
      herramientas: [
        { nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' },
        { nombre: 'Claude', url: 'https://claude.ai' },
        { nombre: 'ChatGPT', url: 'https://chatgpt.com' },
      ],
      gratis: 'Gratis. En Gemini, activa el botón **Canvas** que hay debajo de donde escribes: así ves la página funcionando al lado del chat.',
      explicacion: [
        'Una página web es un archivo **HTML**: un archivo de texto con instrucciones que el navegador (Chrome, Safari, Edge…) convierte en una página con botones, colores y juegos.',
        'No necesitas aprender a programar: describes lo que quieres y la IA escribe el HTML. Tú lo pruebas, le pides cambios y lo guardas. Todo cabe en **un solo archivo** que se abre con doble clic.',
      ],
      pasos: [
        'Abre Gemini, pulsa **Canvas** y pega el prompt de abajo.',
        'Verás la página funcionando. Pruébala y pide cambios: «pon los botones más grandes», «cambia los colores a tonos verdes».',
        'Para guardarla: usa el botón de **descargar** o **compartir** del Canvas. Si no aparece, copia todo el código y pégalo en un documento de texto nuevo.',
        'Si copias el código a mano: en Windows, abre el **Bloc de notas**, pega y guarda como `mi-pagina.html` eligiendo «Todos los archivos». En Mac, en **TextEdit** ve a Formato → Convertir a texto sin formato, pega y guarda como `mi-pagina.html`.',
        'Haz doble clic en el archivo: ¡se abre tu página en el navegador! 🎉',
      ],
      prompt: `Crea una página web en un único archivo HTML (con el CSS y el JavaScript dentro del mismo archivo) para mi clase de [curso] de Primaria.
Que sea la portada de nuestra clase: título grande «La clase de los [nombre de la clase]», un dibujo hecho con emojis, la fecha de hoy, y 4 botones grandes: «Normas», «Horario», «Rincón de lectura» y «Juegos». Al pulsar cada botón, que aparezca debajo un texto de ejemplo que yo pueda cambiar luego.
Diseño alegre, colores suaves, letra grande y redondeada, que se vea bien en la pizarra digital y en tablet. Todo en español.`,
      aula: 'Proyecta tu página como «pantalla de bienvenida» cada mañana. En los próximos días vamos a llenarla de juegos.',
      truco: 'Si algo no funciona, díselo tal cual: «al pulsar Horario no pasa nada». La IA lo arregla. El día 16 vemos más trucos para mejorar tus páginas.',
    },

    /* ------------------------------------------------------------ 12 */
    {
      dia: 12,
      titulo: 'Juego HTML: el concurso de preguntas 🏆',
      intro: 'Tu primer juego de verdad: un concurso tipo test con marcador, para jugar en la pizarra digital.',
      herramientas: [{ nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' }, { nombre: 'Claude', url: 'https://claude.ai' }],
      gratis: 'Gratis, igual que ayer.',
      explicacion: 'Con un buen prompt la IA te crea un concurso completo. Lo mejor: lo reutilizas para cualquier tema cambiando solo las preguntas.',
      pasos: [
        'Abre Gemini con **Canvas** (o Claude) y pega el prompt.',
        'Juega una partida tú primero para comprobar que las respuestas correctas están bien.',
        'Guárdalo como en el día 11. Para otro tema, pídele: «cambia las preguntas por 10 sobre [nuevo tema]».',
      ],
      prompt: `Crea un juego en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria: un concurso de 10 preguntas tipo test sobre [tema].
- Una pregunta cada vez, con 3 o 4 respuestas en botones grandes de colores.
- Al pulsar, que diga si está bien o mal con una explicación muy corta, un sonido alegre o de error y un botón «Siguiente».
- Marcador de aciertos arriba y barra de progreso.
- Modo equipos: que se pueda elegir jugar con 2 equipos (rojo y azul) que se turnan, cada uno con su marcador.
- Pantalla final con confeti, el resultado y un botón «Jugar otra vez» que baraje las preguntas.
- Letra muy grande para la pizarra digital. Todo en español. Que funcione sin internet.`,
      aula: 'Úsalo para repasar antes de un examen o al final del tema, por equipos. Los niños pueden inventar preguntas y tú se las pides a la IA para meterlas en el juego.',
    },

    /* ------------------------------------------------------------ 13 */
    {
      dia: 13,
      titulo: 'Juego HTML: memory de parejas 🧠',
      intro: 'El clásico juego de encontrar parejas, con el vocabulario que estéis trabajando.',
      herramientas: [{ nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' }, { nombre: 'Claude', url: 'https://claude.ai' }],
      gratis: 'Gratis.',
      explicacion: 'Las parejas no tienen por qué ser iguales: pueden ser **palabra y dibujo**, **operación y resultado**, **palabra en inglés y en español** o **animal y su hábitat**. Así el juego sirve para cualquier asignatura.',
      pasos: [
        'Decide qué tipo de parejas quieres y escríbelas en el prompt.',
        'Pega el prompt en Gemini con Canvas o en Claude.',
        'Pruébalo y guárdalo. Pide versiones fáciles (6 parejas) y difíciles (12 parejas).',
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
- Mensaje de enhorabuena al terminar y botón para volver a jugar (barajando).
- Que funcione con el dedo en tablet y en pizarra digital. Todo en español.`,
      aula: 'Perfecto para un rincón de tablets o para jugar en gran grupo: cada niño sale a levantar dos cartas.',
    },

    /* ------------------------------------------------------------ 14 */
    {
      dia: 14,
      titulo: 'Herramientas HTML para el día a día ⏱️',
      intro: 'No todo son juegos: hoy creas pequeñas herramientas que te salvan la clase.',
      herramientas: [{ nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' }, { nombre: 'Claude', url: 'https://claude.ai' }],
      gratis: 'Gratis.',
      explicacion: 'Una ruleta para elegir quién sale a la pizarra, un temporizador visual para las tareas, un semáforo del ruido… Son páginas sencillas que la IA te hace en un minuto y que usarás todos los días.',
      pasos: [
        'Elige una herramienta del prompt (o pide las tres en una misma página con pestañas).',
        'Los nombres de la ruleta los escribes tú **en la propia página**, una vez abierta en tu ordenador: así no pasan por la IA.',
        'Guárdala en el escritorio del ordenador de clase para tenerla siempre a mano.',
      ],
      prompt: `Crea una página web en un único archivo HTML (CSS y JavaScript dentro) con 3 herramientas para el aula de Primaria, cada una en una pestaña:
1. Ruleta: una caja de texto donde escribo nombres (uno por línea), botón «Girar» y una ruleta de colores que gira con sonido y muestra el elegido en grande. Opción de quitar al que ya ha salido. Que se guarde la lista en el navegador.
2. Temporizador: botones rápidos de 1, 3, 5 y 10 minutos, una cuenta atrás enorme y un círculo que se va vaciando. Que avise con un sonido suave al terminar.
3. Semáforo de trabajo: tres botones (verde: trabajo en silencio, amarillo: hablamos en voz baja, rojo: atención a la maestra) que ponen toda la pantalla de ese color con un icono grande.
Diseño alegre, botones grandes, letra muy legible en pizarra digital. Todo en español.`,
      aula: 'La ruleta da mucho juego: elegir quién lee, quién reparte o el orden de las exposiciones. Y el temporizador visual ayuda muchísimo a los que se agobian con el tiempo.',
    },

    /* ------------------------------------------------------------ 15 */
    {
      dia: 15,
      titulo: 'Juegos de palabras: ahorcado y sopa de letras 🔤',
      intro: 'Dos clásicos que encantan, con las palabras de tu tema.',
      herramientas: [{ nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' }, { nombre: 'Claude', url: 'https://claude.ai' }],
      gratis: 'Gratis.',
      explicacion: 'Con el mismo truco de los días anteriores, puedes tener tu propio ahorcado (con un dibujo que no sea un ahorcado, ¡que somos de Primaria!) y una sopa de letras que se genera sola y se puede imprimir.',
      pasos: [
        'Escribe tu lista de palabras en el prompt.',
        'Pégalo en Gemini con Canvas o en Claude. Primero un juego y luego el otro, para que no se líe.',
        'Prueba la opción de imprimir de la sopa de letras.',
      ],
      prompt: `Crea un juego en un único archivo HTML (CSS y JavaScript dentro) para alumnos de [curso] de Primaria: un juego de adivinar palabras tipo «ahorcado», pero en vez de un ahorcado, con un muñeco de nieve que se va derritiendo con cada fallo (7 fallos).
Palabras del juego, cada una con su pista:
[por ejemplo:
VOLCÁN – Montaña que expulsa lava
GLACIAR – Gran masa de hielo que se mueve muy despacio
...]
- Teclado en pantalla con letras grandes (incluida la Ñ), las tildes no cuentan.
- Al acertar la palabra, confeti y botón para la siguiente.
- Al final, cuántas ha acertado.
Todo en español.

Después, en otro archivo HTML aparte, una sopa de letras con esas mismas palabras: que se genere sola, que se puedan marcar las palabras arrastrando el dedo o el ratón, y con un botón «Imprimir» que la saque bonita en un folio.`,
      aula: 'El ahorcado en la pizarra digital por equipos, y la sopa impresa para los que terminan antes. ¡Mismas palabras, dos formas de repasar!',
    },

    /* ------------------------------------------------------------ 16 */
    {
      dia: 16,
      titulo: 'Arreglar y mejorar tus HTML 🔧',
      intro: 'Tus páginas no saldrán perfectas a la primera, y no pasa nada. Hoy aprendes a pedir cambios como una profesional.',
      herramientas: [{ nombre: 'Gemini (Canvas)', url: 'https://gemini.google.com' }, { nombre: 'Claude', url: 'https://claude.ai' }],
      gratis: 'Gratis.',
      explicacion: 'Lo que más se tarda no es crear la página, sino ajustarla. La clave: **explica lo que ves y lo que querrías ver**, un cambio cada vez.',
      pasos: [
        'Abre de nuevo el chat donde la creaste (los chats se guardan a la izquierda) y pide los cambios ahí.',
        'Si empiezas un chat nuevo, **pega el código completo** de tu página y debajo lo que quieres cambiar.',
        'Si algo deja de funcionar, dile: «Antes funcionaba el botón X y ahora no. Arréglalo sin cambiar nada más».',
        'Guarda una copia cada vez que algo funcione bien (`juego-v1.html`, `juego-v2.html`…). Así siempre puedes volver atrás.',
      ],
      prompt: `Este es el código de mi página:
[pega aquí todo el código]

Quiero estos cambios, sin tocar nada más:
1. [por ejemplo: que la letra sea todavía más grande, porque los de atrás no la ven en la pizarra]
2. [por ejemplo: que se vea bien también en el móvil]
3. [por ejemplo: añade un botón para poner la pantalla completa]
Dame el archivo completo actualizado.`,
      extra: {
        titulo: '🪄 Frases mágicas para pedir cambios',
        texto: [
          '«Que se vea bien en tablet, en móvil y en pizarra digital.»',
          '«Hazlo más accesible: buen contraste, letra grande, que se pueda usar con teclado.»',
          '«Añade sonidos, pero con un botón para silenciarlos.»',
          '«Que guarde el progreso en el navegador para que no se pierda al cerrar.»',
          '«Pon todos los textos al principio del código para que yo pueda cambiarlos fácilmente.»',
        ],
      },
      aula: 'Esta última frase es oro: así puedes cambiar las preguntas o las palabras de tus juegos tú misma, abriendo el archivo con el Bloc de notas, sin volver a la IA.',
    },

    /* ------------------------------------------------------------ 17 */
    {
      dia: 17,
      titulo: 'Publica tus páginas gratis en internet 🚀',
      intro: 'Hasta ahora tus juegos viven en tu ordenador. Hoy les das una dirección web para abrirlos desde cualquier sitio.',
      herramientas: [{ nombre: 'Netlify Drop', url: 'https://app.netlify.com/drop' }],
      gratis: 'Netlify tiene un plan gratuito más que suficiente para tus páginas. Crea una cuenta gratis para que no se borren.',
      explicacion: 'Netlify Drop es la forma más fácil de publicar: **arrastras una carpeta y te da un enlace**. Lo puedes abrir en la pizarra, en las tablets o compartirlo con otros docentes.',
      pasos: [
        'Crea una carpeta en tu ordenador, por ejemplo `concurso-animales`.',
        'Mete dentro tu archivo HTML y **cámbiale el nombre a** `index.html` (así se abre solo).',
        'Entra en Netlify Drop, crea tu cuenta gratis y **arrastra la carpeta** a la zona punteada.',
        'En unos segundos tendrás un enlace del tipo `algo-raro-123.netlify.app`. En los ajustes del sitio puedes cambiarle el nombre por uno bonito, como `concurso-animales.netlify.app`.',
        'Para actualizarlo, en tu sitio de Netlify ve a **Deploys** y vuelve a arrastrar la carpeta.',
      ],
      prompt: `Tengo un juego en un archivo HTML y lo voy a publicar en internet para usarlo en clase.
Revisa el código y dime si hay algo que no funcionaría en internet (por ejemplo, archivos que estén en mi ordenador) y arréglalo.
Añade también en el <head> un título bonito y un icono con un emoji, para que se vea bien en la pestaña del navegador.
[pega aquí el código]`,
      aula: 'Convierte el enlace en un **código QR** (busca «generador QR gratis» o pídelo en Canva) y pégalo en la mesa del rincón de tablets: escanean y juegan.',
      truco: 'Mañana aprendes a meter estos juegos dentro de tu blog. ¡Guarda los enlaces!',
    },

    /* ------------------------------------------------------------ 18 */
    {
      dia: 18,
      titulo: 'Crea tu blog de recursos 📝',
      intro: '¡El gran día! Tu blog para compartir todo lo que estás creando con familias, alumnos y compañeros.',
      herramientas: [
        { nombre: 'Blogger', url: 'https://www.blogger.com' },
        { nombre: 'Google Sites', url: 'https://sites.google.com' },
      ],
      gratis: 'Los dos son gratis con tu cuenta de Google y no tienen anuncios obligatorios.',
      explicacion: [
        '**Blogger** es un blog clásico: publicas entradas por fecha (por ejemplo, «Juego de los animales vertebrados»). Ideal para ir compartiendo recursos poco a poco.',
        '**Google Sites** es una web con páginas fijas (por ejemplo, «Lengua», «Mates», «Juegos»). Ideal para tenerlo todo ordenado por asignaturas.',
        'En los dos puedes **meter tus juegos HTML dentro** para que se jueguen sin salir del blog.',
      ],
      pasos: [
        'Elige Blogger o Google Sites y crea tu blog. Ponle un nombre con gancho.',
        'Para meter un juego en **Blogger**: crea una entrada nueva, cambia a la **vista HTML** (el icono del lápiz arriba a la izquierda, o el de `< >`) y pega el código de abajo con el enlace de tu juego del día 17.',
        'Para meter un juego en **Google Sites**: Insertar → **Insertar** → «Por URL» y pega el enlace de tu juego. O «Insertar código» y pega el código de abajo.',
        'Publica y comprueba que se ve bien también desde el móvil.',
      ],
      prompt: `<iframe src="https://TU-JUEGO.netlify.app" width="100%" height="650" style="border:0; border-radius:16px;" allowfullscreen></iframe>`,
      extra: {
        titulo: '🤖 Que la IA te ayude a escribir el blog',
        texto: 'Pídele: «Escribe la entrada de un blog de recursos educativos presentando un juego de [tema] para [curso]: para qué sirve, cómo se juega y una idea para usarlo en clase. Tono cercano, unas 150 palabras». ¡Y luego le pones tu toque!',
      },
      aula: 'Cuidado con las fotos: no publiques imágenes de alumnos sin la autorización de las familias y del centro. Para ilustrar, usa las imágenes que creaste el día 6.',
      truco: 'El «prompt» de hoy no es para la IA: es el código que se pega en el blog. Cambia `TU-JUEGO.netlify.app` por el enlace de tu juego.',
    },

    /* ------------------------------------------------------------ 19 */
    {
      dia: 19,
      titulo: 'Teachable Machine: enseña a una máquina a aprender 🤖',
      intro: 'Para que tus alumnos entiendan qué es la IA, no hay nada mejor que entrenar una delante de ellos.',
      herramientas: [{ nombre: 'Teachable Machine', url: 'https://teachablemachine.withgoogle.com' }],
      gratis: 'Gratis y sin cuenta. Funciona en el navegador, y las imágenes de la cámara se procesan en tu propio ordenador.',
      explicacion: 'Teachable Machine es una web de Google en la que, con la cámara, le enseñas ejemplos a un ordenador (por ejemplo, objetos de dos colores) y aprende a reconocerlos. Es la mejor forma de explicar que **la IA aprende de los ejemplos que le damos**.',
      pasos: [
        'Entra, pulsa «Empezar» y elige **Proyecto de imagen**.',
        'Crea dos clases, por ejemplo «Fruta» y «No es fruta». Con la webcam, haz unas 30 fotos de cada una mostrando objetos.',
        'Pulsa **Entrenar modelo** y espera unos segundos.',
        'Prueba con objetos nuevos: ¡la máquina adivina! Y cuando falle, pregunta a la clase: ¿por qué se habrá equivocado?',
      ],
      prompt: `Prepárame una sesión de 45 minutos para explicar qué es la inteligencia artificial a niños de [curso] de Primaria usando Teachable Machine (la web de Google para entrenar un modelo con la cámara).
Incluye: una pregunta inicial para despertar la curiosidad, una explicación con un ejemplo de la vida real que entiendan, la actividad paso a paso (la hago yo con mi cámara y ellos me traen los objetos), preguntas para reflexionar cuando la máquina se equivoque y un cierre sobre por qué no hay que creerse todo lo que dice una máquina.`,
      aula: 'Entrena la máquina con objetos de clase y luego «engáñala» con objetos raros. Saldrá solo la conversación más importante: las máquinas solo saben lo que les enseñamos.',
      truco: 'Hazlo tú con tu cámara y que los niños elijan y muestren objetos (no sus caras).',
    },

    /* ------------------------------------------------------------ 20 */
    {
      dia: 20,
      titulo: 'Quick, Draw! y AutoDraw: jugar a adivinar dibujos ✏️',
      intro: 'Dos juegos de Google para ver cómo «mira» una IA, y una herramienta para hacer dibujos bonitos aunque dibujes fatal.',
      herramientas: [
        { nombre: 'Quick, Draw!', url: 'https://quickdraw.withgoogle.com' },
        { nombre: 'AutoDraw', url: 'https://www.autodraw.com' },
      ],
      gratis: 'Gratis y sin cuenta.',
      explicacion: [
        '**Quick, Draw!**: la web te pide que dibujes algo (un gato, una bicicleta…) en 20 segundos, y una IA intenta adivinarlo mientras dibujas. Aprendió viendo millones de dibujos de gente de todo el mundo.',
        '**AutoDraw**: haces un garabato y te propone dibujos bien hechos que se parecen. Ideal para fichas y carteles.',
      ],
      pasos: [
        'Juega tú una partida de Quick, Draw!.',
        'Proyéctalo en la pizarra digital y que salgan los alumnos a dibujar por turnos.',
        'Prueba AutoDraw: dibuja una casa torcida y elige el dibujo que te sugiere.',
      ],
      prompt: `Quiero hacer una actividad con el juego Quick, Draw! (una IA que adivina dibujos) en [curso] de Primaria.
Dame 8 preguntas para comentar con los niños después de jugar, para que piensen en cómo aprende una máquina. Por ejemplo: ¿por qué ha adivinado tan rápido el sol y no la jirafa?
Y una actividad de plástica para hacer a continuación, sin ordenador.`,
      aula: 'Al terminar, pregunta: ¿cómo creéis que ha aprendido a adivinar? Así se entiende que la IA aprende de muchos ejemplos hechos por personas.',
    },

    /* ------------------------------------------------------------ 21 */
    {
      dia: 21,
      titulo: 'Canciones con IA para aprender 🎵',
      intro: 'Las tablas, los ríos de España o los verbos irregulares… ¡con una canción pegadiza se aprenden solos!',
      herramientas: [
        { nombre: 'Suno', url: 'https://suno.com' },
        { nombre: 'Gemini', url: 'https://gemini.google.com' },
      ],
      gratis: 'Suno tiene un plan gratuito con unos cuantos créditos cada día (suficiente para varias canciones). Las canciones gratuitas son para uso no comercial, como en clase.',
      explicacion: 'Primero le pides a un chat de IA la letra de la canción, la revisas tú y después Suno le pone música y voz en el estilo que quieras: pop, rap, rumba, villancico…',
      pasos: [
        'Pide la letra con el prompt de abajo y revisa que el contenido sea correcto.',
        'Entra en Suno, crea tu cuenta y busca la opción de escribir tu propia letra (modo «Custom» o «Personalizado»).',
        'Pega la letra y escribe el estilo, por ejemplo: `pop infantil alegre, voz clara, ritmo lento`.',
        'Escucha las dos versiones que te hace y descarga la que más te guste.',
      ],
      prompt: `Escribe la letra de una canción infantil, pegadiza y fácil de memorizar, para que niños de [curso] aprendan [contenido, por ejemplo: la tabla del 7].
Estructura: estrofa – estribillo – estrofa – estribillo. Frases cortas que rimen, y un estribillo muy repetitivo.
Comprueba que todos los datos son correctos.`,
      aula: 'Poned la canción al empezar la clase durante una semana. Luego, por grupos, que inventen otra estrofa: ¡también es escritura creativa!',
      truco: 'Escucha siempre la canción entera antes de ponerla en clase: a veces la IA pronuncia mal alguna palabra.',
    },

    /* ------------------------------------------------------------ 22 */
    {
      dia: 22,
      titulo: 'MagicSchool: herramientas de IA hechas para docentes 🪄',
      intro: 'Una web con decenas de herramientas de IA ya preparadas para profes: solo rellenas un formulario.',
      herramientas: [{ nombre: 'MagicSchool', url: 'https://www.magicschool.ai' }],
      gratis: 'Tiene un plan gratuito para docentes con la mayoría de herramientas. Puedes pedirle los resultados en español.',
      explicacion: 'En lugar de escribir el prompt, eliges una herramienta (generador de rúbricas, de preguntas, de textos por niveles, de ideas para una clase…) y rellenas los campos. Está en inglés, pero responde perfectamente en español.',
      pasos: [
        'Regístrate gratis como docente (puedes entrar con tu cuenta de Google).',
        'Explora las herramientas. Para empezar, prueba **Text Leveler** (adapta un texto a otro nivel) y **Multiple Choice Quiz** (preguntas tipo test).',
        'En los campos escribe en español y añade: «Responde en español de España».',
        'Compara con lo que te daba Gemini: elige la herramienta con la que te sientas más cómoda.',
      ],
      prompt: `(Para pegar en el campo de detalles de cualquier herramienta de MagicSchool)
Responde en español de España. Alumnado de [curso] de Primaria, [edad] años. Tema: [tema]. Lenguaje sencillo y cercano, con ejemplos de la vida cotidiana de un niño.`,
      aula: 'Las preguntas tipo test que te genere puedes pegarlas en el concurso del día 12: «cambia las preguntas de mi juego por estas».',
      truco: 'MagicSchool también avisa sobre la privacidad: igual que siempre, nada de datos de alumnos.',
    },

    /* ------------------------------------------------------------ 23 */
    {
      dia: 23,
      titulo: 'Wordwall: la IA te da el contenido, Wordwall el juego 🎡',
      intro: 'Una de las webs favoritas de los profes: ruletas, cuestionarios, emparejar, laberintos… con tu contenido.',
      herramientas: [{ nombre: 'Wordwall', url: 'https://wordwall.net/es' }],
      gratis: 'El plan gratuito de Wordwall permite crear varias actividades (unas 5) y usar las plantillas básicas. Puedes borrar las viejas para hacer nuevas.',
      explicacion: 'Wordwall convierte una lista de preguntas o palabras en juegos interactivos. Y con el mismo contenido cambias de juego con un clic: lo que era un cuestionario se convierte en una ruleta o en un juego de emparejar.',
      pasos: [
        'Pídele a la IA el contenido con el prompt de abajo.',
        'Entra en Wordwall, crea tu cuenta gratis y pulsa **Crear actividad**.',
        'Elige una plantilla (por ejemplo, «Une las parejas» o «Cuestionario») y pega el contenido.',
        'Juega y luego prueba a cambiar la plantilla en el panel de la derecha. ¡Mismo contenido, otro juego!',
      ],
      prompt: `Crea el contenido para un juego de Wordwall de [curso] de Primaria sobre [tema].
Dame 12 parejas (concepto – definición corta) en este formato, una por línea, sin numerar:
concepto | definición
Que las definiciones tengan menos de 10 palabras y sean muy claras.`,
      aula: 'Wordwall también tiene muchísimas actividades ya hechas por otros docentes: busca tu tema antes de crear la tuya.',
    },

    /* ------------------------------------------------------------ 24 */
    {
      dia: 24,
      titulo: 'Tu asistente de aula personal 🎄',
      intro: '¡Último día! Hoy creas una IA a tu medida que ya sabe quién eres, cómo es tu clase y cómo te gusta trabajar.',
      herramientas: [{ nombre: 'Gemini (Gems)', url: 'https://gemini.google.com' }],
      gratis: 'Las **Gems** de Gemini son gratis con tu cuenta de Google.',
      explicacion: [
        'Una **Gem** es un Gemini con instrucciones fijas: le explicas una vez cómo es tu trabajo y ya no tienes que repetirlo en cada conversación.',
        'Por ejemplo, una Gem «Mi ayudante de 3.º» que siempre responde pensando en niños de 8 años, con tu estilo, siguiendo la LOMLOE y proponiendo adaptaciones.',
      ],
      pasos: [
        'Entra en Gemini, abre el menú y busca **Gems** → **Nueva Gem**.',
        'Ponle un nombre y pega en las instrucciones el texto de abajo, cambiando los [corchetes].',
        'Guárdala. A partir de ahora, cuando abras tu Gem, solo tienes que decirle: «mañana toca fracciones» y ella ya sabe el resto.',
        'Repasa los 24 días y apunta en tu blog tus prompts favoritos: ese es tu **banco de prompts**. ¡Será el primer recurso que compartas! 🦆',
      ],
      prompt: `Eres mi ayudante para preparar clases. Soy maestra de Primaria en España y doy clase en [curso] ([edad] años). Mi grupo es [cómo es tu clase en general, sin datos personales: por ejemplo, muy movido, les encanta jugar en equipo y hay varios niveles de lectura].
Cuando te pida algo:
- Propón actividades prácticas, cortas y con movimiento o juego.
- Usa un lenguaje adaptado a su edad en todo lo que sea para ellos.
- Ten en cuenta la LOMLOE (situaciones de aprendizaje, competencias) y el DUA.
- Ofrece siempre una adaptación para quien necesita apoyo y otra para quien va más rápido.
- Si te pido un juego o página web, hazlo en un único archivo HTML con CSS y JavaScript dentro, con letra grande para la pizarra digital y en español.
- Si no estás seguro de un dato, dímelo.
- Nunca me pidas datos personales de mis alumnos.`,
      aula: 'Con todo lo de este mes ya puedes: preparar unidades, adaptar fichas, crear cuentos, imágenes, canciones y tus propios juegos web, y compartirlo todo en tu blog. ¡Feliz Navidad, Marina! 🎄',
    },
  ],
};
