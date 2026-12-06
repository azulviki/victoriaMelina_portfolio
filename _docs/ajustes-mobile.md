# Ajustes mobile — gotas, texto del hero y barra del navegador

Fecha: diciembre 2026 · Alcance: `Hero.astro`, `ScrollToTopArrow.astro`, `Base.astro`,
`Works.astro`, `SobreMi.astro`, `Contacto.astro`, `styles/global.css`.

## 1. Gotas / flechas del hero más visibles

Antes: 3 barras de `1px` pegadas al borde inferior, con glow animado por
`filter: drop-shadow()` (0 → 10px). Se perdían contra las partículas.

Ahora (`#hero-scroll-zone` / `.scroll-bar`):

- Ancho 3px, alto 56px, `border-radius` total (`.scroll-bar` en Hero.astro).
- Gradiente más luminoso: transparente → violeta 55% → `#a855f7` → `#e9d5ff`.
- Punta brillante `.scroll-bar-drop` (radial 9px): hace que se lean como "gotas".
- Halo fijo `drop-shadow(4px) + drop-shadow(12px)` en `.scroll-zone-glow`.
- Latido suave con `opacity` (2.4s) en `.scroll-bar-fill` y `.scroll-bar-drop`:
  se anima solo opacidad/escala → lo resuelve el compositor, no repinta.
- La zona tiene `pb-5`: las gotas ya no quedan pegadas al borde de la pantalla.
- Entrada GSAP: `opacity 0→1`, `scaleY 0.55→1`, `y 10→0`, stagger 0.1 (back.out).
- Respeta `prefers-reduced-motion` (sin latido).

`ScrollToTopArrow.astro` usa el mismo lenguaje visual (3px, punta brillante,
48px de alto, sin pulso) para que no queden como líneas finas sueltas.

## 2. El texto del hero no reacciona mientras se tocan las partículas

Causa: en pantalla táctil Chrome deja el `:hover` **pegado** al elemento tocado,
así que cualquier toque sobre el texto disparaba los efectos hover
(`letter-spacing`, `translateY(-6px)`, cambio de color) y el bloque entero
saltaba/expandiéndose mientras se interactuaba con las partículas.

Cambios:

- Todos los hover del hero están ahora dentro de
  `@media (hover: hover) and (pointer: fine)` (`global.css`):
  `.hero-tool-item`, `.hero-nav-link`, `.hero-tag-item`, `#hero-alias`,
  `#hero-tagline` (+ reacción en cadena de desktop) y `#hero-eyebrow`.
  En el celular esos efectos ya no existen; en desktop sigue igual.
- Mientras el texto no está revelado (mobile), nada de su interior captura
  toques: `#hero-text-container[data-hero-ready="false"] * { pointer-events: none }`.
  El atributo lo pone `Hero.astro` (`false` al cargar, `true` al terminar la
  animación de entrada). Antes el texto invisible bloqueaba toques y podía
  quedar "enganchado" en hover.

## 3. Tirón de la barra del navegador (Android Chrome)

Causa: las secciones se dimensionaban con `dvh` (dynamic viewport height). Cada
vez que la barra del navegador se oculta/muestra, `dvh` cambia → la página entera
se re-layoutea → el contenido salta ~60px y Chrome puede volver a mostrar la
barra: se siente como un tirón que sube y baja de golpe.

Cambios:

- **`dvh` → `svh`** en todas las alturas de viewport (small viewport height, que
  NO cambia cuando la barra se mueve): `Works.astro` (sección, track wrapper,
  slides), `SobreMi.astro`, `Contacto.astro`. Ya no quedan `dvh` en el proyecto.
- **Canvas de partículas**: `height: 100vh/100dvh` → `position: fixed; inset: 0;
  width/height: 100%`. El buffer se dimensiona con `canvas.clientWidth/Height`
  en vez de `window.innerWidth/Height`, así no se re-dimensiona cuando la barra
  anima (y no reinicia partículas).
- **`body { overflow-x: clip }`** en vez de `hidden`: `hidden` convierte el body
  en contenedor de scroll y en Android pelea con el scroll del `html`. `clip`
  recorta igual sin crear un scroller.
- **`html { overscroll-behavior-y: none }`**: sin rebote elástico ni
  pull-to-refresh (otro salto clásico de la barra).
- La animación de glow de las gotas dejó de animar `filter` (repintaba cada
  frame) y pasó a `opacity`: menos trabajo de pintura durante el scroll.

## Verificación

Probado con Chrome (emulación móvil 390×844 y desktop 1440×900) sobre
`npm run dev`:

- Las gotas aparecen a los 2s del primer toque, 3px × 56px, con halo y pulso.
- `data-hero-ready`: `false` al cargar (`pointer-events: none` en todo el texto),
  `true` al terminar la entrada (`pointer-events: auto`, links funcionando:
  click en "Live Performances" filtra y scrollea a Trabajos).
- Desktop intacto: hover en "Motion Graphics" → `translateY(-6px)` + violeta.
- Sin desborde horizontal (`scrollWidth == innerWidth` en 390 y 1440).
- `npm run build` OK.
