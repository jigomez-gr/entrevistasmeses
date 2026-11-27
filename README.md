# Artista del mes · Soniquete Flamenco

Archivo de los «artistas del mes» de [soniqueteflamenco.com](https://soniqueteflamenco.jigretera.com/): una landing que va de mes en mes y, para cada mes, una carpeta con sus tres piezas.

```
index.html                     landing: el mes actual a pantalla completa, ‹ mes anterior · mes siguiente ›, la temporada en fila
meses.json                     catálogo de meses (lo único que hay que tocar para añadir un mes a la landing)
widget.js                      tarjeta «Artista del mes» para pegar en la landing general
assets/                        logos, fuentes, favicon y meses.js (la barra «‹ mes anterior · todos los meses · siguiente ›» de cada ficha)
2026-11-yeye-de-cadiz/         Noviembre 2026 · Yeyé de Cádiz
  index.html                   la ficha (pantallas: orígenes, por el mundo, su cante, reconocimientos, discos, entrevista, vídeos, galería)
  recorrido/                   la entrada de un minuto (telón 3D, fotos, su voz); su botón lleva a la ficha
  media/                       vídeo de portada (Wan 2.2 + su cante) y la entrevista
tools/actualizar.py            copia meses.json dentro de index.html y comprueba que existen las rutas
```

## Cómo se unen los meses
- **La landing** (`index.html`) lee `meses.json`. Abre el último mes publicado; las flechas, el teclado (← →), el gesto en el móvil y la fila de la temporada cambian de mes sin recargar. Cada mes tiene su dirección: `.../#2026-11`.
- **Cada ficha** lleva arriba la barra de `assets/meses.js`, que también lee `meses.json`: desde la ficha de un mes se salta a la del anterior o el siguiente, o a la landing.
- **Los meses que aún no tienen artista** van en `meses.json` con `"estado": "proximamente"` y salen como «Próximamente» (telón cerrado).

## Añadir un mes
1. Copia la carpeta de un mes publicado con el nuevo nombre (`2026-12-nombre-del-artista/`) y cambia sus contenidos (las fuentes para regenerar ficha, recorrido y vídeo están en la carpeta de trabajo `_fuentes/`).
2. En `meses.json`, cambia ese mes a `"estado": "publicado"` y rellena `artista`, `nombreLineas`, `disciplina`, `resumen`, `carpeta`, `ficha`, `recorrido`, `entrevista`, `foto`, `video`, `poster` y `credito` como en Noviembre 2026.
3. En la ficha nueva, el script de la barra con su mes: `<script src="../assets/meses.js" data-mes="2026-12" defer></script>`.
4. `python tools/actualizar.py` (comprueba rutas y refresca la copia del catálogo).

## Enlazarlo desde la landing general
- **Botón o menú**: un enlace a esta landing (por ejemplo «Artista del mes»).
- **Tarjeta del mes**: pega esto donde quieras que aparezca; se actualiza sola con el último mes publicado:
  ```html
  <div id="soniquete-artista-del-mes"></div>
  <script src="https://entrevistasmeses.jigretera.com/widget.js" defer></script>
  ```
  Con `data-mes="2026-11"` en el `div` se fija un mes concreto.

## Publicarlo
Se publica con Dokploy (Build Type «Dockerfile», puerto 80) en `https://entrevistasmeses.jigretera.com/`; cada `git push` a `main` redespliega si está activado el autodeploy. Si se sirve desde otra carpeta (p. ej. `/artista-del-mes/`), basta con copiar el repositorio: todas las rutas son relativas. Cambia entonces el `canonical` de cada ficha (`URL=` al regenerar).

Para verlo en local hace falta un servidor (el vídeo de la entrevista necesita poder saltar): `npx http-server -p 8080` en la raíz.

Fotografías: Agustín Verdura, Estela Zatania, Almudena Torres y Archivo Yeyé de Cádiz. Música original sintetizada. three.js (MIT), GSAP (licencia gratuita), fuentes SIL OFL.

## Varias entrevistas en un mismo mes

En `meses.json` cada mes tiene una lista `entrevistas`. Para añadir otra del mismo mes, copia el objeto existente dentro de `entrevistas`
y cambia `id` (único, p. ej. `2026-11-otro-artista`), `artista`, `carpeta`, `ficha`, `recorrido`, `foto`… Luego `python tools/actualizar.py`.
La landing, el widget y la barra de meses recorren las entrevistas una a una; `#2026-11` abre la primera de ese mes.

## Cada entrevista empieza en su recorrido

`<carpeta>/recorrido/` es la puerta de entrada. Su botón central dice **Comenzar** y lleva a `../?cante=1#inicio`: la portada de la ficha con
«Escúchale cantar» ya activado. El botón «Anterior» de la portada vuelve al recorrido. En la cabecera, «Artistas» salta a la portada (`#inicio`)
y «Ver el recorrido» a `#origenes`.

## Vídeos: nunca en git

Ningún `.mp4` va al repositorio (`.gitignore` los excluye). Viven en la carpeta de medios de la web, `media_base/videos/`, con el formato
`Nombre.mp4` + `Nombre-poster.jpg` (≈100 MB máx.). La ficha los lee de la variable `VIDEOS_BASE` al construir
(por defecto `https://soniqueteflamenco.jigretera.com/media/videos/`). Vídeos de Yeyé: `El-Yeye-Despedida_concierto`, `yeye-de-cadiz-entrevista`,
`yeye-de-cadiz-hero-720` y `yeye-de-cadiz-hero-1080`.
