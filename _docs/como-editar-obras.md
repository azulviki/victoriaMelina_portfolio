# Cómo editar las obras de la galería

Todos los datos de la sección **Trabajos** viven en un solo archivo:

```
src/data/works.ts
```

Es un array de 26 objetos, uno por pieza. Cada objeto está en **una línea**:

```ts
{ id: "una-arana", title: "Una araña", tool: "Touchdesigner", desc: "Composición hecha en Touchdesigner con audioreactividad.", tags: ["touchdesigner"], cats: ["motion"], alt: "Una araña", video: "Ix10dOGvCpU", thumb: "maxresdefault" },
```

## Campos

| Campo | Qué es | Ejemplo |
|---|---|---|
| `id` | Identificador interno (slug). **Hoy no se muestra ni se usa para nada visible** | `"una-arana"` |
| `title` | Título de la pieza (el H3 grande) | `"Una araña"` |
| `tool` | Herramienta/s, en violeta arriba del título | `"Touchdesigner / Ableton Live"` |
| `desc` | Descripción | `"Composición hecha en Touchdesigner…"` |
| `tags` | Herramientas en clave, para el filtro del hero | `["touchdesigner", "ableton"]` |
| `cats` | Categoría/s, para los botones Motion / Live / Sonido | `["motion", "live"]` |
| `video` | ID de YouTube (lo que va después de `watch?v=`) | `"Ix10dOGvCpU"` |
| `thumb` | Calidad de la miniatura de YouTube | `"maxresdefault"` / `"sddefault"` / `"hqdefault"` |
| `photo` | Foto local (alternativa a `video`) | `"images/20250411_222226.jpg"` |
| `alt` | Texto alternativo de la imagen | `"Operación Técnica"` |

Claves válidas de `tags`: `after-effects`, `touchdesigner`, `resolume`, `ableton`.
Claves válidas de `cats`: `motion`, `live`, `sound`.

Una pieza lleva **`video` o `photo`**, no las dos.

## El `id` y el número que se ve en pantalla

Son dos cosas distintas:

- **`id`** (`id: "una-arana"`): etiqueta interna. Se puede cambiar sin que se rompa
  nada (minúsculas, sin espacios ni acentos). Si dos piezas repiten `id`, tampoco
  pasa nada hoy porque el sitio no lo usa para identificar nada.
- **El número** (`01`, `02`, … `26`) **no está escrito en los datos**: se calcula
  con la **posición del objeto en el array** (`pad(i + 1)`). Aparece en el número
  gigante dentro del marco y en el riel. El contador `01 / 16` es la posición
  dentro del filtro activo.

Para cambiar el número de una pieza, **movés ese objeto de lugar** dentro del array
(no hay que tocar ningún otro archivo). Todo lo que está debajo se renumera solo.

El orden de cada pestaña (incluida **Live**) es el del array: si querés que Live
arranque por otra pieza, movés esa línea más arriba o más abajo.

## Agregar una pieza

1. Copiá una línea existente y pegalá debajo (en la posición donde la querés).
2. Cambiá `id`, `title`, `tool`, `desc`, `tags`, `cats`, `alt`.
3. Poné `video: "ID_DE_YOUTUBE"` y `thumb: "maxresdefault"` (si el video no tiene
   maxres, usá `sddefault` o `hqdefault`), **o** `photo: "images/archivo.jpg"`
   (el archivo va en `public/images/`).
4. La coma al final de la línea no se toca.

## Ver el cambio

- **En local**: `npm run dev` → http://localhost:4321 (se refresca solo al guardar).
- **Publicado**: `git add -A && git commit -m "..." && git push` → GitHub Actions
  compila y publica en ~50 segundos (rama `master`).
