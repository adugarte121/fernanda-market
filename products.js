// ============================================================
//  ESTE ES EL ÚNICO ARCHIVO QUE TENÉS QUE EDITAR.
// ============================================================

const SETTINGS = {
  title: "Fernanda Market",
  subtitle: "Todo usado y bien cuidado. Si algo te interesa, ¡escribime!",
  // Número de WhatsApp en formato internacional, solo dígitos (sin + ni espacios).
  // Dejalo vacío "" para ocultar los botones de WhatsApp.
  whatsapp: "5491166618461",
};

// Un bloque por producto. Las fotos van en la carpeta photos/.
//   name:   qué es
//   price:  precio en pesos argentinos, solo el número (ej. 150000).
//           Si no ponés price, se muestra "Consultar precio".
//   photos: lista de fotos y videos (.mp4) — la primera foto es la portada
//   note:   opcional, descripción corta (estado, medidas, etc.)
//   sold:   opcional, poné true cuando ya se vendió
const PRODUCTS = [
  {
    "name": "Bici de Ruta - Trek Madone 5.2 Pro (Talle S)",
    "price": 1800000,
    "photos": [
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/1.jpg",
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/2.jpg",
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/3.jpg",
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/4.jpg"
    ],
    "note": "Cuadro de carbono Madone, hecho en Waterloo (EE. UU.). Grupo Shimano Ultegra, ruedas Elite. Talle S."
  },
  {
    "name": "Caloventor Liliana",
    "price": 45000,
    "photos": [
      "photos/caloventor-liliana/1.jpg",
      "photos/caloventor-liliana/2.jpg",
      "photos/caloventor-liliana/3.jpg",
      "photos/caloventor-liliana/4.jpg",
      "photos/caloventor-liliana/5.jpg"
    ],
    "note": "Convector Liliana Convectory: 3 potencias (750 / 1250 / 2000 W) y termostato. Con su caja."
  },
  {
    "name": "Heladera Philco",
    "price": 300000,
    "photos": [
      "photos/heladera-philco/1.jpg",
      "photos/heladera-philco/2.jpg",
      "photos/heladera-philco/3.mp4",
      "photos/heladera-philco/4.jpg",
      "photos/heladera-philco/5.jpg",
      "photos/heladera-philco/6.jpg",
      "photos/heladera-philco/7.jpg",
      "photos/heladera-philco/8.jpg",
      "photos/heladera-philco/9.jpg"
    ],
    "note": "Con freezer. Modelo PHCT340B: 247 L de heladera + 79 L de freezer, eficiencia energética A.",
    "sold": true
  },
  {
    "name": "Mesa Ratona",
    "price": 80000,
    "photos": [
      "photos/mesa-ratona/1.jpg",
      "photos/mesa-ratona/2.jpg",
      "photos/mesa-ratona/3.jpg",
      "photos/mesa-ratona/4.jpg"
    ],
    "note": "Tapa elevable (queda a altura para comer o trabajar) y espacio de guardado adentro.",
    "sold": true
  },
  {
    "name": "Microondas Grill Top House",
    "price": 100000,
    "photos": [
      "photos/microondas-grill-top-house/1.jpg",
      "photos/microondas-grill-top-house/2.jpg",
      "photos/microondas-grill-top-house/3.jpg",
      "photos/microondas-grill-top-house/4.jpg"
    ],
    "note": "Con grill. 22 litros, 800 W.",
    "sold": true
  },
  {
    "name": "Rack Organizador",
    "price": 80000,
    "photos": [
      "photos/rack-organizador/1.jpg"
    ],
    "note": "Medidas en cm (en la foto): mueble bajo de 136 de largo × 30 de profundidad; torre de 180 de alto × 40 de ancho × 25 de profundidad."
  },
  {
    "name": "Juguera Ken Brown",
    "price": 70000,
    "photos": [
      "photos/juguera-ken-brown/1.jpg",
      "photos/juguera-ken-brown/2.jpg",
      "photos/juguera-ken-brown/3.mp4",
      "photos/juguera-ken-brown/4.jpg",
      "photos/juguera-ken-brown/5.jpg"
    ],
    "note": "2 velocidades. Incluye la jarra para el jugo."
  },
  {
    "name": "Rollers (Talle 35)",
    "price": 150000,
    "photos": [
      "photos/rollers-talle-35/1.jpg",
      "photos/rollers-talle-35/2.jpg",
      "photos/rollers-talle-35/3.jpg",
      "photos/rollers-talle-35/4.jpg"
    ],
    "note": "Marca Rollerblade."
  },
  {
    "name": "Ventilador de piso Atma",
    "price": 50000,
    "photos": [
      "photos/ventilador-de-piso-atma/1.jpg",
      "photos/ventilador-de-piso-atma/2.jpg",
      "photos/ventilador-de-piso-atma/3.jpg"
    ],
    "sold": true
  },
  {
    "name": "Órgano Teclado Casiotone CT-S100",
    "price": 250000,
    "photos": [
      "photos/organo-teclado-casiotone-ct-s100/1.jpg",
      "photos/organo-teclado-casiotone-ct-s100/2.jpg",
      "photos/organo-teclado-casiotone-ct-s100/3.jpg",
      "photos/organo-teclado-casiotone-ct-s100/4.jpg",
      "photos/organo-teclado-casiotone-ct-s100/5.jpg",
      "photos/organo-teclado-casiotone-ct-s100/6.mp4"
    ],
    "note": "Casio CT-S100. Incluye atril, cargador y manual. Con su caja."
  },
  {
    "name": "Combo Cafetera + Molinillo de café",
    "price": 180000,
    "photos": [
      "photos/cafetera-express-cuk/1.jpg",
      "photos/molinillo-de-cafe-top-house/1.jpg"
    ],
    "note": "Los dos juntos. Cafetera express CUK con espumador de leche y depósito aparte (espresso, capuchino, latte y más) + molinillo eléctrico Top House de acero inoxidable. Por separado: cafetera ARS 160.000, molinillo ARS 25.000.",
    "sold": true
  },
  {
    "name": "Sodera sodaburby",
    "price": 250000,
    "photos": [
      "photos/sodera-sodaburby/1.jpg"
    ],
    "note": "Sodera para hacer agua con gas en casa. Incluye 2 botellas."
  },
  {
    "name": "Combo Escritorio + Silla + Monitor",
    "price": 500000,
    "photos": [
      "photos/combo-escritorio-silla-monitor/1.jpg",
      "photos/combo-escritorio-silla-monitor/2.jpg",
      "photos/combo-escritorio-silla-monitor/3.jpg",
      "photos/combo-escritorio-silla-monitor/4.jpg",
      "photos/combo-escritorio-silla-monitor/5.jpg",
      "photos/combo-escritorio-silla-monitor/6.jpg",
      "photos/combo-escritorio-silla-monitor/7.jpg",
      "photos/combo-escritorio-silla-monitor/8.jpg",
      "photos/combo-escritorio-silla-monitor/9.jpg"
    ],
    "note": "Los tres juntos: escritorio con cajonera de 4 cajones, monitor curvo Samsung y silla ergonómica gamer con apoyacabezas y apoyabrazos regulables. No incluye la notebook ni los accesorios de las fotos.",
    "sold": true
  },
];
