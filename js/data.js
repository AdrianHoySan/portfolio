/* ==================================================================
   CONTENIDO DEL PORTFOLIO
   Todo lo que hay que cambiar está en este archivo.

   Fotos: de momento son imágenes de prueba (picsum.photos).
   Para usar las tuyas, guárdalas en la carpeta /fotos y escribe:
       foto("fotos/mareas/01.jpg", 1600, 1067)
   Los dos números son el ancho y el alto de la foto (basta con que
   mantengan la proporción): sirven para que la página no "salte"
   mientras cargan las imágenes.
   ================================================================== */

// Imagen de prueba. Bórralo cuando todas las fotos sean reales.
const prueba = (semilla, w, h, extra = "") =>
  ({ src: `https://picsum.photos/seed/${semilla}/${w}/${h}${extra}`, w, h });

// Foto real: foto("fotos/serie/01.jpg", ancho, alto, "texto alternativo opcional")
const foto = (src, w, h, alt) => ({ src, w, h, alt });

window.SITE = {
  nombre: "Miki",                 // aparece arriba a la izquierda
  disciplina: "Fotografía",

  /* ---------- Inicio: una sola imagen que va cambiando ---------- */
  // Cada entrada apunta a un proyecto y a una de sus fotos (empezando en 0).
  portada: [
    { proyecto: "mareas-bajas", foto: 0 },
    { proyecto: "interiores", foto: 2 },
    { proyecto: "taller", foto: 1 },
    { proyecto: "ruido-blanco", foto: 3 },
  ],

  /* ---------- Proyectos ---------- */
  // tipo: "personal" o "encargo"  (sirve para el filtro de Trabajo)
  proyectos: [
    {
      slug: "mareas-bajas",
      titulo: "Mareas bajas",
      año: 2025,
      tipo: "personal",
      texto: [
        "Una serie sobre la franja de costa que aparece y desaparece dos veces al día. Fotografiada durante un año, siempre en marea baja y a la misma hora.",
        "Texto de ejemplo: aquí va un párrafo breve sobre la idea del proyecto. Dos o tres frases bastan.",
      ],
      ficha: [["Lugar", "Costa norte"], ["Formato", "Medio formato digital"], ["Imágenes", "8"]],
      fotos: [
        prueba("mb1", 1600, 1067), prueba("mb2", 1200, 1500), prueba("mb3", 1600, 1067),
        prueba("mb4", 1600, 1067), prueba("mb5", 1200, 1500), prueba("mb6", 1600, 1000),
        prueba("mb7", 1200, 1500), prueba("mb8", 1600, 1067),
      ],
    },
    {
      slug: "interiores",
      titulo: "Interiores",
      año: 2024,
      tipo: "personal",
      texto: [
        "Habitaciones vacías de casas que estaban a punto de cambiar de dueño.",
        "Texto de ejemplo para explicar el proyecto en pocas líneas.",
      ],
      ficha: [["Formato", "Película 6×7, blanco y negro"], ["Exposición", "Sala de ejemplo, 2024"]],
      fotos: [
        prueba("in1", 1200, 1500, "?grayscale"), prueba("in2", 1600, 1067, "?grayscale"),
        prueba("in3", 1200, 1500, "?grayscale"), prueba("in4", 1200, 1500, "?grayscale"),
        prueba("in5", 1600, 1067, "?grayscale"), prueba("in6", 1200, 1500, "?grayscale"),
      ],
    },
    {
      slug: "ruido-blanco",
      titulo: "Ruido blanco",
      año: 2023,
      tipo: "personal",
      texto: ["Paisajes de carretera de noche. Texto de ejemplo."],
      ficha: [["Formato", "Digital"], ["Publicación", "Fanzine autoeditado, 120 copias"]],
      fotos: [
        prueba("rb1", 1600, 1067), prueba("rb2", 1600, 1067), prueba("rb3", 1200, 1500),
        prueba("rb4", 1600, 900), prueba("rb5", 1600, 1067), prueba("rb6", 1200, 1500),
        prueba("rb7", 1600, 1067),
      ],
    },
    {
      slug: "taller",
      titulo: "Taller de cerámica",
      año: 2025,
      tipo: "encargo",
      texto: ["Reportaje para un estudio de cerámica: proceso, espacio y piezas. Texto de ejemplo."],
      ficha: [["Cliente", "Nombre del cliente"], ["Uso", "Web y catálogo"]],
      fotos: [
        prueba("ta1", 1200, 1500), prueba("ta2", 1600, 1067), prueba("ta3", 1200, 1500),
        prueba("ta4", 1600, 1067), prueba("ta5", 1200, 1500),
      ],
    },
    {
      slug: "retratos",
      titulo: "Retratos",
      año: 2024,
      tipo: "encargo",
      texto: ["Retratos para prensa y editorial. Texto de ejemplo."],
      ficha: [["Cliente", "Revista de ejemplo"]],
      fotos: [
        prueba("re1", 1200, 1500), prueba("re2", 1200, 1500), prueba("re3", 1200, 1500),
        prueba("re4", 1600, 1067), prueba("re5", 1200, 1500), prueba("re6", 1200, 1500),
      ],
    },
    {
      slug: "otono",
      titulo: "Campaña otoño",
      año: 2023,
      tipo: "encargo",
      texto: ["Campaña de moda de temporada. Texto de ejemplo."],
      ficha: [["Cliente", "Marca de ejemplo"], ["Estilismo", "Nombre"]],
      fotos: [
        prueba("ot1", 1600, 1067), prueba("ot2", 1200, 1500), prueba("ot3", 1600, 1067),
        prueba("ot4", 1200, 1500), prueba("ot5", 1600, 1067),
      ],
    },
  ],

  /* ---------- Sobre mí ---------- */
  retrato: prueba("retrato", 960, 1200, "?grayscale"),
  bio: [
    "Miki es fotógrafo. Texto de ejemplo: dos o tres frases sobre quién es, desde dónde trabaja y qué le interesa mirar.",
    "Combina proyectos personales con encargos editoriales y comerciales.",
  ],
  // Trayectoria en forma de listado. Añade o quita apartados libremente.
  cv: [
    {
      apartado: "Exposiciones",
      items: [
        ["2025", "Mareas bajas — Sala de ejemplo, Ciudad"],
        ["2024", "Interiores — Galería de ejemplo, Ciudad (colectiva)"],
      ],
    },
    {
      apartado: "Publicaciones",
      items: [
        ["2024", "Revista de ejemplo, nº 12"],
        ["2023", "Ruido blanco — fanzine autoeditado"],
      ],
    },
    {
      apartado: "Premios y becas",
      items: [["2024", "Beca de ejemplo — finalista"]],
    },
    {
      apartado: "Formación",
      items: [
        ["2022", "Máster en Fotografía — Escuela de ejemplo"],
        ["2020", "Grado en Bellas Artes — Universidad de ejemplo"],
      ],
    },
  ],

  /* ---------- Contacto ---------- */
  contacto: {
    texto: "Disponible para encargos editoriales y comerciales.",
    email: "hola@ejemplo.com",
    instagram: "usuario",          // sin @
    ciudad: "Ciudad, País",
  },
};
