// Chaquetas
import chaquetaAlasineImg from "../assets/products/chaqueta-alasine.png";
import chaquetaCieloEnFlorImg from "../assets/products/chaqueta-cielo-en-flor.png";
import chaquetaEsenciaImg from "../assets/products/chaqueta-esencia.png";
import chaquetaRosavivaImg from "../assets/products/chaqueta-rosaviva.png";

// Campera
import camperaGrisImg from "../assets/products/campera-gris.png";

// Accesorios
import accesorioAritoImg from "../assets/products/accesorio-aritos.png";

// Remeras
import remerasArmadaArgentina from "../assets/products/remera-armada-argentina.png"
import remerasDrSimonIriondo from "../assets/products/remera-dr-simon-iriondo.png"
import remerasEESO from "../assets/products/remera-e-e-s-o.png"
import remerasEntreHadasYDuendes from "../assets/products/remera-entre-hadas-y-duendes.png"
import remerasJardinMAternoInfantil from "../assets/products/remera-jardin-materno-infantil.png"
import remerasMAnuelGaete from "../assets/products/remera-manuel-gaete.png"
import remerasMariaMargaritaGervasoni from "../assets/products/remera-maria-margarita-gervasoni.png"

const products = [
  {
    id: 1,
    sku: "AUR-CHA-001",
    brand: "Aura",
    name: "ALASINE",
    description:
      "Chaqueta de diseño exclusivo confeccionada con materiales premium y terminaciones de alta calidad.",

    details: [
      "Diseño exclusivo Aura",
      "Costuras reforzadas",
      "Interior suave al tacto",
      "Ideal para uso diario",
    ],

    price: 89900,
    category: "chaquetas",
    image: chaquetaAlasineImg,

    colors: ["Negro", "Crudo"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Oversize",
    gender: "Unisex",
    material: "Gabardina Premium",

    stock: 15,

    measurements: {
      S: "Ancho 54cm · Largo 64cm",
      M: "Ancho 57cm · Largo 67cm",
      L: "Ancho 60cm · Largo 70cm",
      XL: "Ancho 63cm · Largo 73cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar lavandina",
      "Planchar a baja temperatura",
    ],

    installments: "6 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 2,
    sku: "AUR-CHA-002",
    brand: "Aura",
    name: "CIELO EN FLOR",
    description:
      "Chaqueta urbana de calce relajado con detalles exclusivos y terminaciones premium.",

    details: [
      "Diseño de edición especial",
      "Confección artesanal",
      "Terminaciones premium",
      "Uso urbano y casual",
    ],

    price: 74900,
    category: "chaquetas",
    image: chaquetaCieloEnFlorImg,

    colors: ["Blanco", "Celeste"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Oversize",
    gender: "Unisex",
    material: "Gabardina Premium",

    stock: 12,

    measurements: {
      S: "Ancho 54cm · Largo 64cm",
      M: "Ancho 57cm · Largo 67cm",
      L: "Ancho 60cm · Largo 70cm",
      XL: "Ancho 63cm · Largo 73cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar secadora",
      "Planchar a baja temperatura",
    ],

    installments: "6 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 3,
    sku: "AUR-CHA-003",
    brand: "Aura",
    name: "ESENCIA",
    description:
      "Prenda versátil con diseño moderno y excelente terminación para cualquier ocasión.",

    details: [
      "Diseño exclusivo",
      "Interior confortable",
      "Costuras reforzadas",
      "Calce moderno",
    ],

    price: 119900,
    category: "chaquetas",
    image: chaquetaEsenciaImg,

    colors: ["Negro", "Gris"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "Gabardina Premium",

    stock: 10,

    measurements: {
      S: "Ancho 53cm · Largo 65cm",
      M: "Ancho 56cm · Largo 68cm",
      L: "Ancho 59cm · Largo 71cm",
      XL: "Ancho 62cm · Largo 74cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar lavandina",
      "Secado a la sombra",
    ],

    installments: "9 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: false,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 4,
    sku: "AUR-CHA-004",
    brand: "Aura",
    name: "ROSAVIVA",
    description:
      "Chaqueta de edición especial con diseño distintivo y confección premium.",

    details: [
      "Diseño exclusivo Aura",
      "Detalles bordados",
      "Material resistente",
      "Calce cómodo",
    ],

    price: 119900,
    category: "chaquetas",
    image: chaquetaRosavivaImg,

    colors: ["Rosa", "Crudo"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Oversize",
    gender: "Unisex",
    material: "Gabardina Premium",

    stock: 8,

    measurements: {
      S: "Ancho 54cm · Largo 64cm",
      M: "Ancho 57cm · Largo 67cm",
      L: "Ancho 60cm · Largo 70cm",
      XL: "Ancho 63cm · Largo 73cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar secadora",
      "Planchar del revés",
    ],

    installments: "9 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 5,
    sku: "AUR-CAM-001",
    brand: "Aura",
    name: "GRICOLAR",
    description:
      "Campera cómoda y versátil para complementar cualquier outfit.",

    details: [
      "Frisa premium",
      "Interior suave",
      "Ideal para invierno",
      "Capucha ajustable",
    ],

    price: 54900,
    category: "camperas",
    image: camperaGrisImg,

    colors: ["Gris"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "Frisa Premium",

    stock: 20,

    measurements: {
      S: "Ancho 52cm · Largo 64cm",
      M: "Ancho 55cm · Largo 67cm",
      L: "Ancho 58cm · Largo 70cm",
      XL: "Ancho 61cm · Largo 73cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar lavandina",
      "Secado natural",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: false,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 6,
    sku: "AUR-CAM-002",
    brand: "Aura",
    name: "NEAR",
    description:
      "Campera de estilo urbano confeccionada con materiales de calidad.",

    details: [
      "Diseño minimalista",
      "Capucha integrada",
      "Bolsillos laterales",
      "Uso diario",
    ],

    price: 54900,
    category: "camperas",
    image: camperaGrisImg,

    colors: ["Negro"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "Frisa Premium",

    stock: 16,

    measurements: {
      S: "Ancho 52cm · Largo 64cm",
      M: "Ancho 55cm · Largo 67cm",
      L: "Ancho 58cm · Largo 70cm",
      XL: "Ancho 61cm · Largo 73cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar lavandina",
      "Secado natural",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: false,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 7,
    sku: "AUR-CAM-003",
    brand: "Aura",
    name: "BEIGELAR",
    description:
      "Campera moderna con estilo relajado y excelente comodidad.",

    details: [
      "Diseño urbano",
      "Tela premium",
      "Interior suave",
      "Ideal para media estación",
    ],

    price: 54900,
    category: "camperas",
    image: camperaGrisImg,

    colors: ["Beige"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "Frisa Premium",

    stock: 14,

    measurements: {
      S: "Ancho 52cm · Largo 64cm",
      M: "Ancho 55cm · Largo 67cm",
      L: "Ancho 58cm · Largo 70cm",
      XL: "Ancho 61cm · Largo 73cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar secadora",
      "Planchar a baja temperatura",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 8,
    sku: "AUR-ACC-001",
    brand: "Aura",
    name: "AROSAS",
    description:
      "Accesorio minimalista ideal para complementar cualquier look.",

    details: [
      "Diseño unisex",
      "Terminación brillante",
      "Livianos y cómodos",
      "Uso diario",
    ],

    price: 19900,
    category: "accesorios",
    image: accesorioAritoImg,

    colors: ["Plateado"],
    sizes: ["Único"],

    fit: null,
    gender: "Unisex",
    material: "Acero Quirúrgico",

    stock: 30,

    measurements: {
      unico: "Diámetro 12mm",
    },

    care: [
      "Evitar contacto con perfumes",
      "Guardar en lugar seco",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: false,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 9,
    sku: "AUR-ACC-002",
    brand: "Aura",
    name: "ARODAR",
    description:
      "Diseño elegante y moderno para uso diario o eventos especiales.",

    details: [
      "Terminación premium",
      "Diseño delicado",
      "Livianos",
      "Acabado brillante",
    ],

    price: 19900,
    category: "accesorios",
    image: accesorioAritoImg,

    colors: ["Dorado"],
    sizes: ["Único"],

    fit: null,
    gender: "Unisex",
    material: "Acero Quirúrgico",

    stock: 25,

    measurements: {
      unico: "Diámetro 12mm",
    },

    care: [
      "Evitar humedad excesiva",
      "Limpiar con paño suave",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 10,
    sku: "AUR-ACC-003",
    brand: "Aura",
    name: "AROA",
    description:
      "Accesorio versátil para complementar outfits casuales y urbanos.",

    details: [
      "Diseño exclusivo Aura",
      "Acero resistente",
      "Hipoalergénicos",
      "Terminación premium",
    ],

    price: 19900,
    category: "accesorios",
    image: accesorioAritoImg,

    colors: ["Plateado", "Dorado"],
    sizes: ["Único"],

    fit: null,
    gender: "Unisex",
    material: "Acero Quirúrgico",

    stock: 35,

    measurements: {
      unico: "Diámetro 12mm",
    },

    care: [
      "Evitar químicos abrasivos",
      "Guardar en estuche",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },
  {
    id: 11,
    sku: "AUR-REM-002",
    brand: "Aura",
    name: "ARMADA ARGENTINA",
    description: "Remera urbana con diseño gráfico exclusivo.",

    details: [
      "Estampa de alta calidad",
      "Algodón peinado",
      "Costuras reforzadas",
      "Uso diario",
    ],

    price: 34900,
    category: "remeras",
    image: remerasArmadaArgentina,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 18,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar secadora",
      "Planchar del revés",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: false,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 12,
    sku: "AUR-REM-003",
    brand: "Aura",
    name: "DR. SIMÓN DE IRIONDO",
    description: "Remera de colección con diseño inspirado en la historia regional.",

    details: [
      "Diseño exclusivo",
      "Algodón premium",
      "Tacto suave",
      "Calce regular",
    ],

    price: 34900,
    category: "remeras",
    image: remerasDrSimonIriondo,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 22,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar lavandina",
      "Planchar del revés",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 13,
    sku: "AUR-REM-004",
    brand: "Aura",
    name: "E.E.S.O.",
    description: "Diseño urbano inspirado en símbolos y espacios emblemáticos.",

    details: [
      "Edición especial",
      "Algodón premium",
      "Costuras reforzadas",
      "Unisex",
    ],

    price: 34900,
    category: "remeras",
    image: remerasEESO,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 20,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "Planchar del revés",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 14,
    sku: "AUR-REM-005",
    brand: "Aura",
    name: "ENTRE HADAS Y DUENDES",
    description: "Remera artística con identidad visual única.",

    details: [
      "Diseño exclusivo",
      "Impresión de alta calidad",
      "Algodón premium",
      "Calce cómodo",
    ],

    price: 34900,
    category: "remeras",
    image: remerasEntreHadasYDuendes,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 15,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar secadora",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 15,
    sku: "AUR-REM-006",
    brand: "Aura",
    name: "JARDÍN MATERNO INFANTIL",
    description: "Remera de colección con diseño ilustrado exclusivo.",

    details: [
      "Edición limitada",
      "Algodón premium",
      "Diseño original",
      "Unisex",
    ],

    price: 34900,
    category: "remeras",
    image: remerasJardinMAternoInfantil,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 18,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "Planchar del revés",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: false,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 16,
    sku: "AUR-REM-007",
    brand: "Aura",
    name: "MANUEL GAETE",
    description: "Remera inspirada en figuras representativas de la ciudad.",

    details: [
      "Diseño exclusivo",
      "Algodón premium",
      "Impresión duradera",
      "Calce regular",
    ],

    price: 34900,
    category: "remeras",
    image: remerasMAnuelGaete,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 16,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "No usar lavandina",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: false,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },

  {
    id: 17,
    sku: "AUR-REM-008",
    brand: "Aura",
    name: "MARÍA MARGARITA GERVASONI",
    description: "Remera de colección con diseño exclusivo y terminaciones premium.",

    details: [
      "Edición especial",
      "Algodón premium",
      "Diseño original",
      "Unisex",
    ],

    price: 34900,
    category: "remeras",
    image: remerasMariaMargaritaGervasoni,

    colors: ["Blanco"],
    sizes: ["S", "M", "L", "XL"],

    fit: "Regular",
    gender: "Unisex",
    material: "100% Algodón",

    stock: 14,

    measurements: {
      S: "Ancho 48cm · Largo 68cm",
      M: "Ancho 51cm · Largo 71cm",
      L: "Ancho 54cm · Largo 74cm",
      XL: "Ancho 57cm · Largo 77cm",
    },

    care: [
      "Lavar con agua fría",
      "Planchar del revés",
    ],

    installments: "3 cuotas sin interés",
    shipping: true,
    featured: true,
    newArrival: true,
    returns: "Cambios dentro de los 30 días",
    origin: "Argentina",
    disabled: false,
  },
];

export const getProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (products.length === 0) {
        reject("No hay productos disponibles para mostrar");
      } else {
        resolve(products);
      }
    }, 1500);
  });
};