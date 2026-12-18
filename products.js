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
//   price:  precio, solo el número (ej. 150000). En pesos argentinos salvo
//           que pongas currency. Si no ponés price, se muestra "Consultar precio".
//   currency: opcional, "USD" para mostrar el precio en dólares. Por defecto ARS.
//   photos: lista de fotos y videos (.mp4) — la primera foto es la portada
//   note:   opcional, descripción corta (estado, medidas, etc.)
//   sold:   opcional, poné true cuando ya se vendió
const PRODUCTS = [
  {
    "name": "Bici de Ruta - Trek Madone 5.2 Pro (Talle S)",
    "price": 1100,
    "currency": "USD",
    "photos": [
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/1.jpg",
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/2.jpg",
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/3.jpg",
      "photos/bici-de-ruta-trek-madone-5-2-pro-talle-s/4.jpg"
    ],
    "note": "Cuadro de carbono Madone, hecho en Waterloo (EE. UU.). Grupo Shimano Ultegra, ruedas Elite. Talle S. Viene con rodillo e inflador."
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
    "name": "Sodera sodaburby",
    "price": 250000,
    "photos": [
      "photos/sodera-sodaburby/1.jpg"
    ],
    "note": "Sodera para hacer agua con gas en casa. Incluye 2 botellas."
  },
  {
    "name": "Sillas de comedor (4 unidades)",
    "price": 80000,
    "photos": [
      "photos/sillas-de-comedor-4-unidades/1.jpg"
    ],
    "note": "Las 4 juntas. Estilo nórdico, asiento y respaldo negros con patas de madera. Usadas, con marcas de uso normales."
  }
];
