# Entrega · web v2 «Yeyé de Cádiz · noviembre 2026»

Carpeta: `2026-11-yeye-de-cadiz-v2/` (sin mp4). URL tras desplegar: `https://entrevistasmeses.jigretera.com/2026-11-yeye-de-cadiz-v2/`

## Qué es (v3, rehecha tras la crítica de «simple, no responsive»)
Todo en rem con raíz fluida (15 px en móvil, 18 px a 1440, 30 px a 2560) y 3 diseños: escritorio, tablet/móvil vertical (vídeo arriba, texto debajo) y pantallas enormes. Probado sin desbordes horizontales en 2560, 1440, 768, 390 y 360 px.
Novedades: escenario fijo de Orígenes (el scroll cambia de vídeo y texto), titulares que se revelan palabra a palabra, grano de película, barras de cine, paralaje y números gigantes de fondo, cinta de datos con contadores, cinta de repertorio en movimiento, carnet con inclinación 3D, discos 3D, galería horizontal arrastrable, botón grande «Escúchale cantar».

## Detalle
Una sola página de scroll (scrollytelling): 12 escenas con vídeo a pantalla completa que arrancan solas al entrar
(con sonido si el navegador lo permite; si no, mudo y con sonido al primer toque; se ignora «reducir movimiento»),
mapa animado, carnet de 1966, premios, discos, entrevista con capítulos y transcripción sincronizada, YouTube,
galería con ampliación, y el rugido que pasa solo al texto final. Móvil: vídeo arriba (≥44 % de alto) y texto debajo, nunca tapado.

## Vídeos (contrato con la Fase 2)
Todos se nombran solo en `videos.json` (huecos: hero, santa-maria, el-barrio, el-apodo, madrid-1965, matabamos-el-hambre,
tablao-japon, despedida-concierto, sello-propio, molero, noches-ventas, rugido, entrevista). Apuntan a
`https://soniqueteflamenco.jigretera.com/videos/yeye-de-cadiz-<tema>-1080.mp4 / -720.mp4`, es decir, **los mismos mp4 ya publicados**.
No hay que copiar vídeos para esta entrega. Los marcos usan `object-fit: cover`.

## Orden de despliegue
1. Dokploy → Deploy (la carpeta nueva está en `main`). 2. Ctrl+F5.
(`transferir.bat` solo si cambian vídeos.)

## Notas
- Datos del carnet de 1966: dados por buenos; la nota de pendiente se ha quitado de la página.
- Probado con navegador automático (Chrome headless) en 1440×810 y 390×760 con un vídeo de prueba: layout, capítulos, transcripción,
  autoarranque y paso automático del rugido OK. **No probado con los mp4 reales ni en un móvil físico.**
- Los pósters se regeneran siempre desde el vídeo final (Fase 2).
- La web actual no se ha tocado.

## Concierto de despedida (sección 08)
- Sección `#despedida` tras "En directo": reproductor del concierto completo (7 min).
- El vídeo NO va en GitHub (el .gitignore bloquea los .mp4). Va por `transferir.bat` a `/videos/`:
  `d:\tmp\antigraviti\soniqueteflamenco\media_base\videos\yeye-de-cadiz-despedida-completo-1080.mp4` (original 1080p60) y `...-720.mp4` (móvil).
- `videos.json` clave `despedida-completo`; solo el póster va en `media/`.
