// ===================== EDITA AQUÍ =====================
// WhatsApp (formato wa.me: 51 + 9 dígitos). No se muestran escritos en la página.
const PEDIDOS   = { wa: "51970096956" };   // compras / pedidos
const CONSULTAS = { wa: "51918813358" };   // consultas generales

const NEGOCIO = {
  nombre: "Carnaval Cajamarca 2027",
  recojo: "Jr. José Villanueva 380 o cerca a la Plaza de Armas, Cajamarca",
  recojo_en: "Jr. José Villanueva 380 or near the Plaza de Armas, Cajamarca"
};

const PRECIO = 12;          // S/ por polo (preventa)
const ADELANTO = 6;         // S/ por polo al reservar
const KIT_MIN = 12;         // polos mínimos para entrega gratis en Cajamarca
const TALLAS = ["S", "M", "L", "XL"];
const COSTO = { hotel: 6, banos: 10 };

// Los 6 modelos (fotos en assets/productos/modelo1.jpg … modelo6.jpg)
const MODELOS = [1, 2, 3, 4, 5, 6].map(i => ({ id: "m" + i, n: "Modelo " + i, n_en: "Model " + i, img: `assets/productos/modelo${i}.jpg` }));

const GRUPO_WA = "https://chat.whatsapp.com/HYDVTZYAXiELH5pi1CeinH";
const AFICHE = "assets/afiche.jpg";
