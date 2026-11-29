# 🦆 Adviento para Marina

Calendario de adviento con **24 recursos para aprender a usar la IA en el aula de Primaria**,
uno cada día del 1 al 24 de diciembre. Todo lo que aparece se puede usar gratis.

Cada caja trae: qué es, paso a paso, un prompt listo para copiar, una idea para el aula y
el enlace a la herramienta. Al marcar «¡Lo he probado!» se gana un patito.

## Cambiar el contenido

Todo está en [`js/data.js`](js/data.js). Cada día es un bloque `{ dia: N, ... }`.
En los textos, `**así**` sale en negrita y `` `así` `` sale como código.

## Probarlo

Abre `index.html` en el navegador. Para ver todas las cajas antes de tiempo, pon
`todasAbiertas: true` en `js/data.js` (y vuelve a ponerlo en `false` antes de publicar).
`index.html?dia=5` abre directamente el día 5 si ya está abierto.

## Publicarlo

Es una web estática: sirve Netlify Drop (arrastrar la carpeta a https://app.netlify.com/drop),
GitHub Pages o cualquier hosting gratuito.
