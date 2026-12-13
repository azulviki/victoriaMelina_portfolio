# Galería de Trabajos — "sala de proyección"

Rediseño completo de la sección Trabajos (desktop + mobile). Reemplaza el
carrusel horizontal de slides por **un escenario grande + índice de texto +
riel de miniaturas**.

## Idea

Antes: 26 slides en un track horizontal; en desktop se movía con GSAP y en
mobile con scroll-snap. Un solo slide a la vez, texto debajo del video, flechas
y puntitos.

Ahora: la pieza activa ocupa un **marco 16:9 grande**; a la derecha hay una
columna de texto (herramienta, título, descripción) y abajo un **riel de
miniaturas numeradas** que permite saltar a cualquier pieza. El número de la
pieza aparece gigante y **recortado por el marco** (marca de agua), y hay un
contador `01 / 26` con una línea de progreso.

## Estructura

```
src/data/works.ts        → 26 piezas (fuente única de datos)
src/components/Works.astro → markup + estilos + interacción
```

`works.ts` describe cada pieza:

| campo | uso |
|---|---|
| `id` | slug estable |
| `title`, `tool`, `desc` | textos visibles |
| `tags` | herramientas (`after-effects`, `touchdesigner`, `resolume`, `ableton`) — coincide con `data-tag-tool` del hero |
| `cats` | categorías (`motion`, `live`, `sound`) — coincide con `data-link-category` del hero |
| `video` | id de YouTube (facade: sin iframe hasta el click) |
| `thumb` | mejor miniatura disponible (`maxresdefault` \| `sddefault` \| `hqdefault`, se midió una vez por video) |
| `photo` | foto local en `/public/images` (3 piezas) |
| `alt` | texto alternativo |

Para **agregar una pieza**: sumar un objeto al array. No hay que tocar el
componente. Las miniaturas se calculan probando `maxresdefault` → `hq720` →
`sddefault` → `hqdefault`.

## Interacciones

- Click en miniatura del riel → cambia la pieza.
- Flechas laterales (desktop) y `←` / `→` cuando la sección está en pantalla.
- Swipe horizontal sobre el marco (mobile y desktop táctil), umbral 42px; un
  swipe no dispara el play.
- Click en el marco (facade) → inyecta el iframe de YouTube con autoplay.
  El iframe se crea con **estilos inline** (los estilos con scope de Astro no
  alcanzan a los nodos creados por JS y quedaba en el tamaño por defecto
  300×150) y el marco es **16:9 exacto**, así el video llena todo el contenedor.
- `stopAllPlayers()` corre al cambiar de pieza, filtrar, salir de la sección,
  ocultar la pestaña o cerrar la página: pide pausa por postMessage y **desmonta
  el player**. Sin eso, YouTube ignoraba la pausa (necesita el handshake del
  iframe API) y dos videos podían sonar a la vez en mobile.
- Filtros del encabezado: Todo / Motion / Live / Sonido.
- **La pestaña Live va en orden inverso**: arranca por la última pieza del array
  (Mermelada Indie, 26) y sigue hacia atrás hasta Triángulo (11). El riel se
  reordena en el DOM para mostrar el mismo orden que navega el escenario; el
  resto de los filtros y "Todo" conservan el orden original.
- Los links del hero (`Motion Graphics`, `Live Performances`, `Sound Design`,
  `[ TouchDesigner ]`, etc.) siguen funcionando por los eventos
  `worksFilter` / `worksGoToAll`: filtran y hacen scroll a la sección. Cuando
  el filtro es por herramienta aparece un chip (`RESOLUME ARENA · 16 ✕`) para
  limpiarlo.
- Contador y línea de progreso reflejan la **posición dentro del filtro**; el
  número fantasma muestra el número original de la pieza.

## Layout

| breakpoint | disposición |
|---|---|
| ≥1024px | marco a la izquierda, columna de texto a la derecha, riel abajo |
| 768–1023px | marco arriba a todo el ancho, texto debajo, riel abajo |
| ≤767px | marco 16:9, texto debajo, contador en línea con la barra, riel con máscara; flechas ocultas (swipe + riel) |

Detalles de implementación:

- El escenario es un **grid** de dos columnas; todas las piezas conviven en el
  DOM (bueno para SEO y para el hover/crossfade) y se muestra una sola con
  `data-active`.
- El índice de texto usa `grid-area: 1/1` en todas las piezas: la columna toma
  el alto de la más larga, así el contador no salta al cambiar de pieza.
- La fila de filtros y el riel usan `overflow-x: auto` con la barra oculta y
  `mask-image` para insinuar que hay más.
- Hover solo con puntero real (`@media (hover: hover) and (pointer: fine)`), así
  en táctil no queda nada "pegado" al tocar.
- Animaciones: crossfade 0.45s + `scale(1.045 → 1)` del media, texto con
  `translateY(10px)` escalonado. Todo `opacity`/`transform` (compositor).
  `prefers-reduced-motion` las apaga.
- Tamaños con `svh` (no `dvh`) y el marco con alto acotado por breakpoint para
  que entren marco + texto + riel sin pelear con la barra del navegador.

## Verificación

Chrome con emulación 1440×900, 900×1000 y 390×844, sobre `npm run dev`:

- 26 piezas, 1 sola activa por vez, sin errores de consola.
- Flechas, teclado, riel, swipe y filtros cambian título/contador/número.
- Filtro por categoría: Live → 16 piezas. Filtro por herramienta desde el
  hero: Resolume → 16 + chip; TouchDesigner → 5 + chip.
- Play: inyecta el iframe correcto, **ocupa todo el marco** (353×198 en un
  marco de 355×200 en mobile; 894×502 en 896×504 en desktop) y al avanzar,
  filtrar o salir de la sección quedan **0 iframes** (nunca dos audios).
- Sin desborde horizontal (`scrollWidth == innerWidth`) en 390, 900 y 1440.
- `npm run build` OK.
