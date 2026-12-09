/**
 * config.js — Datos del negocio
 * ------------------------------------------------------------
 * Este es el archivo MÁS IMPORTANTE para editar la tienda sin tocar la lógica.
 * Todo lo que es "información del negocio" (contacto, horario, oferta flash,
 * costo de envío...) vive aquí. El resto de los archivos JS lo lee desde aquí.
 *
 * Regla de oro: si quieres cambiar un TEXTO o un NÚMERO del negocio,
 * búscalo primero en este archivo o en products.js.
 */

export const CONFIG = {
  businessName: "Poche's Postres",
  slogan: 'Mini donas para enamorarte',

  // --- Contacto ---------------------------------------------------------
  // WhatsApp en formato internacional, SOLO números (1 = código de R.D.).
  // Se usa para construir los enlaces https://api.whatsapp.com/send?phone=18097028180
  whatsapp: '18097028180',
  whatsappDisplay: '809-702-8180', // Cómo se muestra al cliente
  email: 'pochepostres@gmail.com',

  // Usuario de Instagram (sin @), tomado de la promo "Etiqueta y Gana".
  instagramHandle: 'pochespostres',

  // TODO: ajusta tu zona y dirección reales.
  location: 'Santo Domingo, República Dominicana',
  deliveryZone: 'Delivery en el Distrito Nacional y Santo Domingo Este. Otras zonas, consúltanos.',

  // TODO: ajusta tu horario real.
  hours: [
    'Lunes a viernes: 9:00 a.m. – 7:00 p.m.',
    'Sábados: 9:00 a.m. – 5:00 p.m.',
    'Domingos: solo pedidos por encargo',
  ],

  paymentMethods: [
    { id: 'efectivo', label: 'Efectivo al recibir', emoji: '💵' },
    { id: 'transferencia', label: 'Transferencia bancaria', emoji: '🏦' },
    { id: 'tarjeta', label: 'Tarjeta al recibir (POS)', emoji: '💳' },
  ],

  // Horarios que el cliente puede elegir en el checkout.
  timeSlots: [
    '9:00 a.m. – 12:00 p.m.',
    '12:00 p.m. – 3:00 p.m.',
    '3:00 p.m. – 6:00 p.m.',
    '6:00 p.m. – 7:00 p.m.',
  ],

  // --- Moneda ------------------------------------------------------------
  currency: { locale: 'es-DO', symbol: 'RD$' },

  // --- Envío ---------------------------------------------------------------
  // Técnica de ventas: "envío gratis a partir de X" motiva a agregar un
  // producto más al carrito para llegar al mínimo (aumenta el ticket promedio).
  // TODO: confirma tu costo de envío real.
  deliveryFee: 100,
  freeDeliveryFrom: 1000,

  // --- Precio por volumen de mini donas ("¡Más mini, más felicidad!") -----
  // A partir de `minQty` mini donas (sumando todos los sabores), cada una
  // cuesta `unitPrice` en vez de su precio normal.
  bulkDonuts: {
    category: 'donas',
    minQty: 15,
    unitPrice: 10,
  },

  // --- Promo de redes sociales "Etiqueta y Gana" --------------------------
  socialPromo: {
    discountPercent: 15,
    hashtag: '#PochesPostres',
  },

  // --- Oferta flash (venta por tiempo limitado) ---------------------------
  flashSale: {
    enabled: true,
    productId: 'combo-el-antojo', // Debe existir en products.js
    discountPercent: 25,

    // mode: 'daily' -> "Oferta del día": termina hoy a las 11:59 p.m. y se
    //                  renueva cada día (nunca aparece vencida).
    // mode: 'fixed' -> termina en la fecha exacta de endsAt (y opcionalmente
    //                  empieza en startsAt). Ej: '2026-12-24T18:00:00'
    mode: 'daily',
    startsAt: null,
    endsAt: null,

    maxPerOrder: 2, // Unidades con descuento por pedido
    totalUnits: 20, // Unidades disponibles en la promoción
    unitsLeft: 7, // Unidades restantes (genera sentido de urgencia)
  },
};
