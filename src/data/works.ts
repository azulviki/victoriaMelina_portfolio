// src/data/works.ts
// Fuente única de la galería de Trabajos.
// video  = id de YouTube (facade: sin iframe hasta el click)
// thumb  = mejor miniatura disponible para ese video (maxresdefault | sddefault | hqdefault)
// photo  = foto local en /public/images
// tags   = herramientas (coinciden con data-tag-tool del hero)
// cats   = categorías (coinciden con data-link-category del hero)

export interface Work {
  id: string;
  title: string;
  tool: string;
  desc: string;
  tags: string[];
  cats: string[];
  video?: string;
  thumb?: string;
  photo?: string;
  alt: string;
}

export const works: Work[] = [
  { id: "una-arana", title: "Una araña", tool: "Touchdesigner", desc: "Composición hecha en Touchdesigner con audioreactividad.", tags: ["touchdesigner"], cats: ["motion"], alt: "Una araña", video: "Ix10dOGvCpU", thumb: "maxresdefault" },
  { id: "una-copa", title: "Una copa", tool: "Touchdesigner / Ableton Live", desc: "Composición hecha en Touchdesigner con audioreactividad relacionada en tiempo real a Ableton Live.", tags: ["touchdesigner", "ableton"], cats: ["motion", "sound"], alt: "Una copa", video: "9Lqg5VdWMFc", thumb: "sddefault" },
  { id: "rosa", title: "Rosa", tool: "Touchdesigner", desc: "Hecho en Touchdesigner con audioreactividad.", tags: ["touchdesigner"], cats: ["motion"], alt: "Rosa", video: "U5XtiDK3hv4", thumb: "maxresdefault" },
  { id: "avion-de-papel", title: "Avión de papel", tool: "Touchdesigner", desc: "Material grabado por mí en Buenos Aires y en Mallín Ahogado, Patagonia Argentina, intervenido en Touchdesigner. La canción que provoca la audioreactividad se llama \"Detrás de una flor\" y es de Mueran Humanos.", tags: ["touchdesigner"], cats: ["motion"], alt: "Avión de papel", video: "2s-LoqNWHKA", thumb: "maxresdefault" },
  { id: "collage-vivas", title: "Collage Vivas", tool: "After Effects / Ableton Live", desc: "Collage digital realizado en After Effects con material de stock y fotos propias. El sonido fue grabado, compuesto y editado por mí con Ableton Live.", tags: ["after-effects", "ableton"], cats: ["motion", "sound"], alt: "Collage Vivas", video: "cATGMBOnstg", thumb: "maxresdefault" },
  { id: "ciencia-al-paso", title: "Ciencia al paso", tool: "After Effects", desc: "Contenido propuesto por mí para las redes de c5n. Animación y edición.", tags: ["after-effects"], cats: ["motion"], alt: "Ciencia al paso", video: "DWfXcvkCjF0", thumb: "maxresdefault" },
  { id: "25-05-2026", title: "25/05/2026", tool: "After Effects / Ableton Live", desc: "Animación de collage digital hecha para las redes de c5n.com. La música fue mezclada en Ableton Live y es un minué con una base de trap.", tags: ["after-effects", "ableton"], cats: ["motion", "sound"], alt: "25/05/2026", video: "E5MTgb11vRE", thumb: "maxresdefault" },
  { id: "17-10-2025", title: "17/10/2025", tool: "After Effects / Ableton Live", desc: "Animación hecha para las redes de c5n.com.", tags: ["after-effects", "ableton"], cats: ["motion", "sound"], alt: "17/10/2025", video: "zf6KSBCjcOE", thumb: "maxresdefault" },
  { id: "documental-por-el-aniversario-del-24m", title: "Documental por el aniversario del 24M", tool: "", desc: "Diseño sonoro.", tags: [], cats: ["sound"], alt: "24/3/2026", video: "FX_TTtfUeFw", thumb: "maxresdefault" },
  { id: "ocular-drift", title: "Ocular Drift", tool: "Ableton Live", desc: "Sonido compuesto para la realización de una de las piezas audiovisuales creadas por Esteban Podestá.", tags: ["ableton"], cats: ["sound"], alt: "Ocular Drift", video: "fcWhVXFErKk", thumb: "maxresdefault" },
  { id: "triangulo", title: "Triángulo", tool: "Resolume Arena", desc: "Visuales en Resolume con audioreactividad. La música es de Ana Helder.", tags: ["resolume"], cats: ["motion", "live"], alt: "Triángulo", video: "4Yr3mRQXjAc", thumb: "maxresdefault" },
  { id: "bud", title: "Bud", tool: "Resolume Arena", desc: "Visuales en Resolume con audioreactividad. La música es de Bud Bunny.", tags: ["resolume"], cats: ["motion", "live"], alt: "Bud", video: "bmroC1YxykA", thumb: "maxresdefault" },
  { id: "n-o", title: "N.O!", tool: "Resolume Arena / Touchdesigner", desc: "Operación de video, creación de contenido en Touchdesigner y mezcla con material de archivo para puesta en escena de la banda N.O!", tags: ["resolume", "touchdesigner"], cats: ["motion", "live"], alt: "N.O!", video: "VJx96WePvO8", thumb: "maxresdefault" },
  { id: "desafio-a-la-noche", title: "Desafío a la noche", tool: "Resolume Arena", desc: "Operación de video y creación de contenido visual para la obra de danza performática Desafío a la noche.", tags: ["resolume"], cats: ["motion", "live"], alt: "Desafío a la noche", video: "qw1nFeT1ivI", thumb: "maxresdefault" },
  { id: "triggear", title: "Triggear", tool: "Resolume Arena", desc: "Operación de video para la obra permormática \"Triggear\" de Damiana Poggi formato sitio específico en centro cultural Nuestros Hijos, ex ESMA.", tags: ["resolume"], cats: ["live"], alt: "Triggear", video: "glIZu9V3bZ8", thumb: "maxresdefault" },
  { id: "vicio-y-fantasia", title: "Vicio y Fantasía", tool: "Resolume Arena", desc: "Operación de video para la fiesta Vicio y Fantasía en la sala inmersiva de U.House.", tags: ["resolume"], cats: ["live"], alt: "Vicio y Fantasía", video: "-lFkNd-_kS8", thumb: "sddefault" },
  { id: "u-house", title: "U.House", tool: "Resolume Arena", desc: "Armado de contenido y operación técnica para la fiesta \"Vicio y fantasía en la sala inmersiva de U.House.", tags: ["resolume"], cats: ["live"], alt: "Operación Técnica", photo: "images/20250411_222226.jpg" },
  { id: "kalabrese", title: "Kalabrese", tool: "Resolume Arena", desc: "Operación de video y armado de contenido para DJ Kalabrese en la sala inmersiva de U.House.", tags: ["resolume"], cats: ["live"], alt: "Kalabrese", video: "GL2Zo4gYW3M", thumb: "sddefault" },
  { id: "u-house-2", title: "U.House", tool: "Resolume Arena", desc: "Operación de video y armado de contenido para fiesta en la sala inmersiva de U.House.", tags: ["resolume"], cats: ["live"], alt: "U.House", video: "S54btWWHD0Y", thumb: "hqdefault" },
  { id: "u-house-3", title: "U.House", tool: "Resolume Arena", desc: "Armado de contenido y operación técnica para fiesta en la sala inmersiva de U.House.", tags: ["resolume"], cats: ["motion", "live"], alt: "Operación Técnica", photo: "images/20250427_050315.jpg" },
  { id: "framesi", title: "Framesi", tool: "After Effects / Resolume Arena", desc: "Operación de video y creación del contenido para evento de la marca Framesi en la sala inmersiva de U.House.", tags: ["after-effects", "resolume"], cats: ["motion", "live"], alt: "Framesi", video: "oif1LGn_nKk", thumb: "sddefault" },
  { id: "spotify", title: "Spotify", tool: "Resolume Arena", desc: "Operación de video y mapping para evento en Casa Spotify.", tags: ["resolume"], cats: ["live"], alt: "Spotify", video: "FXhqO5SlNKw", thumb: "maxresdefault" },
  { id: "casa-spotify", title: "Casa Spotify", tool: "Resolume Arena", desc: "Operación de video y mapping para evento en Casa Spotify.", tags: ["resolume"], cats: ["live"], alt: "Operación Técnica", photo: "images/20241209_185509.jpg" },
  { id: "8m-2026", title: "8M 2026", tool: "Resolume Arena", desc: "Mapeo de medianera en el contexto del Proyectorazo por el 8M.", tags: ["resolume"], cats: ["live"], alt: "8M 2026", video: "wPkzm_w1RUY", thumb: "maxresdefault" },
  { id: "acto-de-campana", title: "Acto de campaña", tool: "After Effects / Resolume Arena", desc: "Creación de contenido y operación de las pantallas para acto de campaña de Axel Kiciloff.", tags: ["after-effects", "resolume"], cats: ["motion", "live"], alt: "Acto de campaña", video: "8wfIIH8S3_k", thumb: "hqdefault" },
  { id: "mermelada-indie", title: "Mermelada Indie", tool: "After Effects / Resolume Arena", desc: "Creación de contenido y operación de pantalla para el evento Mermelada Indie en El Emergente.", tags: ["after-effects", "resolume"], cats: ["motion", "live"], alt: "Mermelada Indie", video: "ECdrr-PC4aw", thumb: "maxresdefault" },
];
