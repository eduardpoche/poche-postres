(() => {
  // js/config.js
  var CONFIG = {
    businessName: "Poche's Postres",
    slogan: "Mini donas para enamorarte",
    // --- Contacto ---------------------------------------------------------
    // WhatsApp en formato internacional, SOLO números (1 = código de R.D.).
    // Se usa para construir los enlaces https://api.whatsapp.com/send?phone=18097028180
    whatsapp: "18097028180",
    whatsappDisplay: "809-702-8180",
    // Cómo se muestra al cliente
    email: "pochepostres@gmail.com",
    // Usuario de Instagram (sin @), tomado de la promo "Etiqueta y Gana".
    instagramHandle: "pochespostres",
    // TODO: ajusta tu zona y dirección reales.
    location: "Santo Domingo, Rep\xFAblica Dominicana",
    deliveryZone: "Delivery en el Distrito Nacional y Santo Domingo Este. Otras zonas, cons\xFAltanos.",
    // TODO: ajusta tu horario real.
    hours: [
      "Lunes a viernes: 9:00 a.m. \u2013 7:00 p.m.",
      "S\xE1bados: 9:00 a.m. \u2013 5:00 p.m.",
      "Domingos: solo pedidos por encargo"
    ],
    paymentMethods: [
      { id: "efectivo", label: "Efectivo al recibir", emoji: "\u{1F4B5}" },
      { id: "transferencia", label: "Transferencia bancaria", emoji: "\u{1F3E6}" },
      { id: "tarjeta", label: "Tarjeta al recibir (POS)", emoji: "\u{1F4B3}" }
    ],
    // Horarios que el cliente puede elegir en el checkout.
    timeSlots: [
      "9:00 a.m. \u2013 12:00 p.m.",
      "12:00 p.m. \u2013 3:00 p.m.",
      "3:00 p.m. \u2013 6:00 p.m.",
      "6:00 p.m. \u2013 7:00 p.m."
    ],
    // --- Moneda ------------------------------------------------------------
    currency: { locale: "es-DO", symbol: "RD$" },
    // --- Envío ---------------------------------------------------------------
    // Técnica de ventas: "envío gratis a partir de X" motiva a agregar un
    // producto más al carrito para llegar al mínimo (aumenta el ticket promedio).
    // TODO: confirma tu costo de envío real.
    deliveryFee: 100,
    freeDeliveryFrom: 1e3,
    // --- Precio por volumen de mini donas ("¡Más mini, más felicidad!") -----
    // A partir de `minQty` mini donas (sumando todos los sabores), cada una
    // cuesta `unitPrice` en vez de su precio normal.
    bulkDonuts: {
      category: "donas",
      minQty: 15,
      unitPrice: 10
    },
    // --- Promo de redes sociales "Etiqueta y Gana" --------------------------
    socialPromo: {
      discountPercent: 15,
      hashtag: "#PochesPostres"
    },
    // --- Oferta flash (venta por tiempo limitado) ---------------------------
    flashSale: {
      enabled: true,
      productId: "combo-el-antojo",
      // Debe existir en products.js
      discountPercent: 25,
      // mode: 'daily' -> "Oferta del día": termina hoy a las 11:59 p.m. y se
      //                  renueva cada día (nunca aparece vencida).
      // mode: 'fixed' -> termina en la fecha exacta de endsAt (y opcionalmente
      //                  empieza en startsAt). Ej: '2026-12-24T18:00:00'
      mode: "daily",
      startsAt: null,
      endsAt: null,
      maxPerOrder: 2,
      // Unidades con descuento por pedido
      totalUnits: 20,
      // Unidades disponibles en la promoción
      unitsLeft: 7
      // Unidades restantes (genera sentido de urgencia)
    }
  };

  // js/products.js
  var DONUT_BASE = ["Harina de trigo", "Huevos", "Leche", "Mantequilla", "Az\xFAcar", "Levadura"];
  var DONUT_ALLERGENS = ["Gluten", "Huevo", "L\xE1cteos"];
  var PRODUCTS = [
    /* ------------------------------ Mini donas ------------------------------ */
    {
      id: "mini-dona-azucar",
      name: "Mini Dona Cl\xE1sica",
      category: "donas",
      price: 15,
      size: "Unidad \xB7 espolvoreada con az\xFAcar glass",
      emoji: "\u{1F369}",
      color: "cream",
      image: "img/products/mini-dona-azucar.webp",
      description: "Esponjosa, tibia y espolvoreada con az\xFAcar glass. La de toda la vida: imposible comerse solo una.",
      ingredients: [...DONUT_BASE, "Az\xFAcar glass"],
      allergens: DONUT_ALLERGENS,
      badges: ["bestseller"],
      pairsWith: [
        { id: "dip", reason: "M\xF3jala en dulce de leche, ganache o Nutella: sube de nivel." },
        { id: "combo-duo-glaseado", reason: "6 mini donas variadas + 4 brownies por solo RD$250." }
      ],
      tags: { flavors: ["variado", "glaseado"], occasions: ["antojo"], people: [1, 1] }
    },
    {
      id: "mini-dona-rosa",
      name: "Mini Dona Glaseado Rosa",
      category: "donas",
      price: 15,
      size: "Unidad \xB7 glaseado rosa con chispas",
      emoji: "\u{1F369}",
      color: "pink",
      image: "img/products/mini-dona-rosa.webp",
      description: "Cubierta de un glaseado rosa brillante y chispas de colores. La m\xE1s fotog\xE9nica de la caja.",
      ingredients: [...DONUT_BASE, "Glaseado rosa", "Chispas de colores"],
      allergens: DONUT_ALLERGENS,
      badges: ["bestseller"],
      pairsWith: [
        { id: "mini-dona-chocolate", reason: "Mitad rosa, mitad chocolate: la caja perfecta." },
        { id: "dip", reason: "Agr\xE9gale un dip de Nutella para los m\xE1s golosos." }
      ],
      tags: { flavors: ["glaseado"], occasions: ["antojo"], people: [1, 1] }
    },
    {
      id: "mini-dona-chocolate",
      name: "Mini Dona de Chocolate",
      category: "donas",
      price: 15,
      size: "Unidad \xB7 cubierta de chocolate con chispas",
      emoji: "\u{1F369}",
      color: "caramel",
      image: "img/products/mini-dona-chocolate.webp",
      description: "Ba\xF1ada en chocolate y decorada con chispas de colores. Para los que nunca dicen que no al chocolate.",
      ingredients: [...DONUT_BASE, "Cobertura de chocolate", "Chispas de colores"],
      allergens: DONUT_ALLERGENS,
      badges: [],
      pairsWith: [
        { id: "brownie", reason: "\xBFFan del chocolate? S\xFAmale un brownie fudgy." },
        { id: "combo-cata-pack", reason: "\xBFIndeciso? Prueba donas, brownies, churros y 3 dips por RD$150." }
      ],
      tags: { flavors: ["chocolate"], occasions: ["antojo"], people: [1, 1] }
    },
    {
      id: "mini-dona-dulce-leche",
      name: "Mini Dona de Dulce de Leche",
      category: "donas",
      price: 15,
      size: "Unidad \xB7 glaseado de dulce de leche",
      emoji: "\u{1F369}",
      color: "caramel",
      image: "img/products/mini-dona-dulce-leche.webp",
      description: "Glaseado cremoso de dulce de leche con trocitos de caramelo. Dulzura en cada bocado.",
      ingredients: [...DONUT_BASE, "Dulce de leche", "Trocitos de caramelo"],
      allergens: DONUT_ALLERGENS,
      badges: ["nuevo"],
      pairsWith: [
        { id: "churro", reason: "Dulce de leche + churros: un cl\xE1sico que nunca falla." },
        { id: "combo-mix-crujiente", reason: "6 mini donas + 8 churros + topping por RD$300." }
      ],
      tags: { flavors: ["glaseado"], occasions: ["antojo"], people: [1, 1] }
    },
    /* ------------------------------- Churros -------------------------------- */
    {
      id: "churro",
      name: "Churro Artesanal",
      category: "churros",
      price: 35,
      size: "Unidad mediana \xB7 az\xFAcar y canela",
      emoji: "\u{1F956}",
      color: "caramel",
      image: "img/products/churros.webp",
      description: "Crujientes por fuera y suaves por dentro, espolvoreados con az\xFAcar y canela. \xA1Perfectos para cualquier antojo!",
      ingredients: ["Harina de trigo", "Agua", "Mantequilla", "Az\xFAcar", "Canela"],
      allergens: ["Gluten", "L\xE1cteos"],
      badges: ["bestseller"],
      pairsWith: [
        { id: "dip", reason: "Un churro sin dip est\xE1 incompleto: dulce de leche, ganache o Nutella." },
        { id: "combo-duo-tentacion", reason: "6 churros + 4 brownies + 2 dips por RD$350." }
      ],
      tags: { flavors: ["crujiente"], occasions: ["antojo"], people: [1, 1] }
    },
    /* ------------------------------- Brownies ------------------------------- */
    {
      id: "brownie",
      name: "Brownie Fudge",
      category: "brownies",
      price: 40,
      size: "Unidad",
      emoji: "\u{1F36B}",
      color: "cream",
      image: "img/products/brownie.webp",
      description: "Elaborado con un toque extra de chocolate semiamargo para que el centro quede h\xFAmedo y fudgy. \xA1Pru\xE9balo por solo 40 pesos!",
      ingredients: ["Chocolate semiamargo", "Mantequilla", "Az\xFAcar", "Huevos", "Harina de trigo"],
      allergens: ["Gluten", "Huevo", "L\xE1cteos"],
      badges: ["bestseller"],
      pairsWith: [
        { id: "mini-dona-chocolate", reason: "Doble chocolate: brownie + mini dona de chocolate." },
        { id: "combo-cata-pack", reason: "\xBFQuieres probar de todo? El Cata-Pack es para ti." }
      ],
      tags: { flavors: ["chocolate"], occasions: ["antojo"], people: [1, 1] }
    },
    /* --------------------------------- Dips --------------------------------- */
    {
      id: "dip",
      name: "Dip para Acompa\xF1ar",
      category: "extras",
      price: 25,
      // TODO: confirma el precio real del dip
      size: "Envase de 2 oz \xB7 dulce de leche, ganache o Nutella",
      emoji: "\u{1F963}",
      color: "cream",
      image: "img/products/dips.webp",
      description: "Elige tu sabor: dulce de leche (el cl\xE1sico infalible), ganache de chocolate oscuro o Nutella. Ind\xEDcalo en las notas del pedido.",
      ingredients: ["Dulce de leche, ganache de chocolate oscuro o Nutella"],
      allergens: ["L\xE1cteos", "Frutos secos (Nutella)"],
      badges: [],
      pairsWith: [
        { id: "churro", reason: "Un churro con dip de dulce de leche es el d\xFAo perfecto." },
        { id: "mini-dona-azucar", reason: "Una mini dona cl\xE1sica + dip de Nutella = felicidad." }
      ],
      tags: { flavors: [], occasions: [], people: [1, 1] }
    }
  ];
  var COMBOS = [
    {
      id: "combo-cata-pack",
      name: "El Cata-Pack (Degustaci\xF3n)",
      price: 150,
      forWho: "Degustaci\xF3n individual",
      color: "caramel",
      image: "img/combos/cata-pack.webp",
      emoji: "\u{1F381}",
      description: "\xA1No elijas uno, pru\xE9balos todos! Nuestra selecci\xF3n perfecta para los que aman todo.",
      contents: [
        "2 mini donas variadas",
        "2 mini brownies h\xFAmedos y fudgy",
        "2 churros artesanales con az\xFAcar y canela",
        "3 dips: dulce de leche, ganache de chocolate oscuro y Nutella"
      ],
      badges: ["nuevo"],
      pairsWith: [{ id: "combo-el-antojo", reason: "\xBFTe quedaste con ganas? El Antojo trae mucho m\xE1s para dos." }],
      tags: { flavors: ["variado", "chocolate", "crujiente", "glaseado"], occasions: ["antojo"], people: [1, 1] }
    },
    {
      id: "combo-duo-glaseado",
      name: "El D\xFAo Glaseado",
      price: 250,
      forWho: "Para compartir de a 2 o 3",
      color: "cream",
      image: "img/combos/duo-glaseado.webp",
      emoji: "\u{1F381}",
      description: "Texturas que se complementan, sabores que enamoran. El combo perfecto para cualquier ocasi\xF3n especial.",
      contents: [
        "6 mini donas variadas: 2 de chocolate con chispas, 2 de dulce de leche y 2 cl\xE1sicas con az\xFAcar glass",
        "4 brownies fudge con centro h\xFAmedo"
      ],
      badges: [],
      pairsWith: [{ id: "dip", reason: "Agr\xE9gale un dip para acompa\xF1ar las donas." }],
      tags: { flavors: ["glaseado", "chocolate"], occasions: ["pareja", "reunion"], people: [2, 3] }
    },
    {
      id: "combo-mix-crujiente",
      name: "El Mix Crujiente",
      price: 300,
      forWho: "Perfecto para compartir",
      color: "caramel",
      image: "img/combos/mix-crujiente.webp",
      emoji: "\u{1F381}",
      description: "Variedad que encanta: mini donas suaves y churros crujientes, ideal para cualquier ocasi\xF3n.",
      contents: ["6 mini donas", "8 churros", "1 topping (dip a elegir)"],
      badges: [],
      pairsWith: [{ id: "dip", reason: "8 churros piden m\xE1s de un dip: agrega otro sabor." }],
      tags: { flavors: ["crujiente", "glaseado", "variado"], occasions: ["pareja", "reunion"], people: [2, 4] }
    },
    {
      id: "combo-duo-tentacion",
      name: "El D\xFAo Tentaci\xF3n",
      price: 350,
      forWho: "Para 2 o 3 personas",
      color: "caramel",
      image: "img/combos/duo-tentacion.webp",
      emoji: "\u{1F381}",
      description: "Brownies con chocolate semiamargo y churros artesanales, con dos dips para elevar el nivel.",
      contents: [
        "4 mini brownies con chocolate semiamargo",
        "6 churros artesanales medianos con az\xFAcar y canela",
        "2 dips: dulce de leche y ganache de chocolate oscuro o Nutella"
      ],
      badges: [],
      pairsWith: [{ id: "mini-dona-chocolate", reason: "Completa la caja con mini donas de chocolate." }],
      tags: { flavors: ["chocolate", "crujiente"], occasions: ["pareja", "antojo"], people: [2, 3] }
    },
    {
      id: "combo-el-antojo",
      name: "Combo El Antojo",
      price: 400,
      forWho: "Individual / parejas",
      color: "pink",
      image: "img/combos/el-antojo.webp",
      emoji: "\u{1F381}",
      description: "Un poquito de todo lo que amas en una sola caja: donas, brownie, churros y dip de chocolate.",
      contents: ["6 mini donas", "4 bocaditos de brownie", "4 churros lazo medianos", "1 dip de chocolate"],
      badges: ["bestseller"],
      pairsWith: [{ id: "dip", reason: "Agrega un dip de dulce de leche para los churros." }],
      tags: { flavors: ["variado", "chocolate", "crujiente", "glaseado"], occasions: ["antojo", "pareja"], people: [1, 2] }
    },
    {
      id: "combo-compartir-dulce",
      name: "Compartir Dulce",
      price: 750,
      forWho: "Combo familiar / amigos",
      color: "pink",
      image: "img/combos/compartir-dulce.webp",
      emoji: "\u{1F381}",
      description: "Para la junta con la familia o los amigos: tres cajas llenas de dulzura para compartir.",
      contents: ["12 mini donas variadas", "8 bocaditos de brownie", "8 churros medianos", "2 salsas a elegir"],
      badges: [],
      pairsWith: [{ id: "combo-banquetazo", reason: "\xBFSon m\xE1s de 8? El Banquetazo alcanza para toda la fiesta." }],
      tags: { flavors: ["variado", "chocolate", "crujiente", "glaseado"], occasions: ["reunion"], people: [4, 8] }
    },
    {
      id: "combo-banquetazo",
      name: "El Banquetazo",
      price: 1500,
      forWho: "Combo fiesta / celebraci\xF3n",
      color: "lilac",
      image: "img/combos/banquetazo.webp",
      emoji: "\u{1F389}",
      description: "El combo para celebrar en grande: mini donas, brownies, churros, salsas y toppings para personalizar.",
      contents: [
        "24 mini donas variadas",
        "16 bocaditos de brownie",
        "16 churros medianos",
        "3 salsas a elegir",
        "Toppings para personalizar"
      ],
      badges: [],
      pairsWith: [],
      tags: { flavors: ["variado", "chocolate", "crujiente", "glaseado"], occasions: ["fiesta", "reunion"], people: [9, 25] }
    }
  ].map((combo) => ({ ...combo, category: "combos", isCombo: true, size: combo.forWho }));
  var ALL_ITEMS = [...PRODUCTS, ...COMBOS];
  function findItem(id) {
    return ALL_ITEMS.find((item) => item.id === id);
  }

  // js/utils.js
  var numberFormatter = new Intl.NumberFormat(CONFIG.currency.locale, {
    maximumFractionDigits: 0
  });
  function formatPrice(amount) {
    return `${CONFIG.currency.symbol}${numberFormatter.format(Math.round(amount))}`;
  }
  function formatDate(date) {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    return `${dd}/${mm}/${date.getFullYear()}`;
  }
  function escapeHTML(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  }
  var $ = (selector, root = document) => root.querySelector(selector);
  var $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }

  // js/cart.js
  var STORAGE_KEY = "poche_cart_v1";
  function loadItems() {
    const saved = readStorage(STORAGE_KEY, []);
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => findItem(item.id) && item.qty > 0);
  }
  var items = loadItems();
  var listeners = /* @__PURE__ */ new Set();
  function notify() {
    listeners.forEach((listener) => listener(getItems()));
  }
  function save() {
    writeStorage(STORAGE_KEY, items);
    notify();
  }
  function getItems() {
    return items.map((item) => ({ ...item }));
  }
  function clearCart() {
    items = [];
    save();
  }
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      items = loadItems();
      notify();
    }
  });

  // js/pricing.js
  function getFlashEnd(now) {
    const { mode, endsAt } = CONFIG.flashSale;
    if (mode === "fixed" && endsAt) return new Date(endsAt);
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    return end;
  }
  function getFlashSaleState(now = /* @__PURE__ */ new Date()) {
    const sale = CONFIG.flashSale;
    const product = findItem(sale.productId);
    const endsAt = getFlashEnd(now);
    const startsAt = sale.mode === "fixed" && sale.startsAt ? new Date(sale.startsAt) : null;
    const active = sale.enabled && Boolean(product) && now < endsAt && (!startsAt || now >= startsAt);
    const oldPrice = product ? product.price : 0;
    const salePrice = Math.round(oldPrice * (1 - sale.discountPercent / 100));
    return {
      ...sale,
      product,
      active,
      endsAt,
      oldPrice,
      salePrice,
      msLeft: Math.max(0, endsAt - now)
    };
  }
  function countBulkUnits(items2) {
    const { category } = CONFIG.bulkDonuts;
    return items2.reduce((sum, item) => {
      const product = findItem(item.id);
      return product?.category === category ? sum + item.qty : sum;
    }, 0);
  }
  function isBulkActive(bulkUnits) {
    return bulkUnits >= CONFIG.bulkDonuts.minQty;
  }
  function getLinePricing(item, flash = getFlashSaleState(), bulkActive = false) {
    const product = findItem(item.id);
    if (!product) return null;
    const isBulkLine = bulkActive && product.category === CONFIG.bulkDonuts.category;
    const unitPrice = isBulkLine ? CONFIG.bulkDonuts.unitPrice : product.price;
    const flashUnits = flash.active && flash.productId === item.id ? Math.min(item.qty, flash.maxPerOrder) : 0;
    const regularTotal = product.price * item.qty;
    const total = flashUnits * flash.salePrice + (item.qty - flashUnits) * unitPrice;
    return {
      product,
      qty: item.qty,
      flashUnits,
      isBulkLine,
      regularTotal,
      total,
      savings: regularTotal - total
    };
  }
  function getCartSummary(items2) {
    const flash = getFlashSaleState();
    const bulkUnits = countBulkUnits(items2);
    const bulkActive = isBulkActive(bulkUnits);
    const lines = items2.map((item) => getLinePricing(item, flash, bulkActive)).filter(Boolean);
    const subtotalRegular = lines.reduce((sum, line) => sum + line.regularTotal, 0);
    const total = lines.reduce((sum, line) => sum + line.total, 0);
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    return {
      lines,
      count,
      subtotalRegular,
      savings: subtotalRegular - total,
      total,
      bulkUnits,
      bulkActive,
      bulkRemaining: Math.max(0, CONFIG.bulkDonuts.minQty - bulkUnits),
      freeDeliveryRemaining: Math.max(0, CONFIG.freeDeliveryFrom - total)
    };
  }
  function getDeliveryFee(total, method) {
    if (method !== "delivery") return 0;
    return total >= CONFIG.freeDeliveryFrom ? 0 : CONFIG.deliveryFee;
  }

  // js/whatsapp.js
  function buildWhatsAppUrl(message = "") {
    const base = `https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}`;
    return message ? `${base}&text=${encodeURIComponent(message)}` : base;
  }
  function buildOrderMessage(summary, customer, deliveryFee) {
    const productLines = summary.lines.map((line) => {
      let note = "";
      if (line.flashUnits > 0) note = ` (\u26A1 ${line.flashUnits} con precio flash)`;
      if (line.isBulkLine) note = ` (\u{1F369} precio por volumen)`;
      return `\u2022 ${line.qty} x ${line.product.name} \u2014 ${formatPrice(line.total)}${note}`;
    });
    const isDelivery = customer.deliveryMethod === "delivery";
    const lines = [
      `\u{1F9C1} *NUEVO PEDIDO \u2014 ${CONFIG.businessName}*`,
      "",
      `*Cliente:* ${customer.name}`,
      `*Tel\xE9fono:* ${customer.phone}`,
      `*Entrega:* ${isDelivery ? "\u{1F6F5} Delivery a domicilio" : "\u{1F3E0} Recoger en el local"}`
    ];
    if (isDelivery) lines.push(`*Direcci\xF3n:* ${customer.address}`);
    lines.push(
      `*Fecha:* ${customer.dateLabel}`,
      `*Horario:* ${customer.timeSlot}`,
      `*Pago:* ${customer.paymentLabel}`,
      "",
      "*Productos:*",
      ...productLines,
      "",
      `Productos: ${formatPrice(summary.total)}`
    );
    if (summary.savings > 0) lines.push(`Ahorro aplicado: -${formatPrice(summary.savings)} \u{1F389}`);
    if (isDelivery) lines.push(`Env\xEDo: ${deliveryFee === 0 ? "GRATIS" : formatPrice(deliveryFee)}`);
    lines.push(`*TOTAL: ${formatPrice(summary.total + deliveryFee)}*`);
    if (customer.coupon) {
      lines.push(`\u{1F39F}\uFE0F *Cup\xF3n Etiqueta y Gana:* ${customer.coupon} (${CONFIG.socialPromo.discountPercent}% por validar)`);
    }
    if (customer.notes) lines.push("", `*Notas:* ${customer.notes}`);
    lines.push("", "\xA1Gracias! Quedo atento(a) a la confirmaci\xF3n. \u{1F64C}");
    return lines.join("\n");
  }

  // js/templates.js
  function thumbHTML(item, extraClass = "") {
    const photo = item.image ? `<img class="thumb__img" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">` : "";
    return `
    <div class="thumb thumb--${item.color} ${item.isCombo ? "thumb--combo" : ""} ${extraClass}">
      <span class="thumb__emoji" aria-hidden="true">${item.emoji}</span>
      ${photo}
    </div>`;
  }

  // js/site.js
  function hrefFor(type, element) {
    switch (type) {
      case "whatsapp":
        return buildWhatsAppUrl(element.dataset.waText || "");
      case "email":
        return `mailto:${CONFIG.email}`;
      case "instagram":
        return `https://instagram.com/${CONFIG.instagramHandle}`;
      default:
        return "#";
    }
  }
  function applyConfigToPage() {
    $$("[data-config]").forEach((el) => {
      const value = CONFIG[el.dataset.config];
      if (value !== void 0) el.textContent = value;
    });
    $$("[data-config-list]").forEach((el) => {
      const list = CONFIG[el.dataset.configList] || [];
      el.innerHTML = "";
      list.forEach((entry) => {
        const li = document.createElement("li");
        li.textContent = typeof entry === "string" ? entry : `${entry.emoji} ${entry.label}`;
        el.append(li);
      });
    });
    $$("[data-href]").forEach((el) => {
      el.href = hrefFor(el.dataset.href, el);
      if (el.dataset.href !== "email") {
        el.target = "_blank";
        el.rel = "noopener";
      }
    });
    $$("[data-year]").forEach((el) => {
      el.textContent = (/* @__PURE__ */ new Date()).getFullYear();
    });
  }
  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    const header = $(".site-header");
    if (toggle && nav) {
      const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("site-nav--open", open);
      };
      toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
      nav.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setOpen(false);
      });
    }
    if (header) {
      const onScroll = () => header.classList.toggle("site-header--scrolled", window.scrollY > 10);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }
  document.documentElement.classList.add("js");

  // js/checkout.js
  var CUSTOMER_KEY = "poche_customer_v1";
  var form = $("#checkout-form");
  function todayISO() {
    const now = /* @__PURE__ */ new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 6e4);
    return local.toISOString().slice(0, 10);
  }
  function getDeliveryMethod() {
    return form.elements.deliveryMethod.value || "delivery";
  }
  function renderSummary() {
    const summary = getCartSummary(getItems());
    const fee = getDeliveryFee(summary.total, getDeliveryMethod());
    $("#summary-lines").innerHTML = summary.lines.map(
      (line) => `
      <li class="summary-line">
        ${thumbHTML(line.product, "thumb--sm")}
        <div>
          <p class="summary-line__name">${line.qty} \xD7 ${escapeHTML(line.product.name)}</p>
          ${line.flashUnits ? `<p class="cart-line__note">\u26A1 ${line.flashUnits} con precio flash</p>` : ""}
          ${line.isBulkLine ? '<p class="cart-line__note">\u{1F369} Precio por volumen</p>' : ""}
        </div>
        <span class="summary-line__total">${formatPrice(line.total)}</span>
      </li>`
    ).join("");
    const feeText = getDeliveryMethod() === "pickup" ? "No aplica" : fee === 0 ? "GRATIS \u{1F389}" : formatPrice(fee);
    $("#summary-totals").innerHTML = `
    <div><dt>Productos</dt><dd>${formatPrice(summary.total)}</dd></div>
    ${summary.savings > 0 ? `<div class="cart-totals__savings"><dt>Ahorro aplicado</dt><dd>-${formatPrice(summary.savings)}</dd></div>` : ""}
    <div><dt>Env\xEDo</dt><dd>${feeText}</dd></div>
    <div class="cart-totals__total"><dt>Total</dt><dd>${formatPrice(summary.total + fee)}</dd></div>`;
    return { summary, fee };
  }
  function errorMessageFor(field) {
    const v = field.validity;
    if (v.valueMissing) return field.dataset.errorRequired || "Este campo es obligatorio.";
    if (v.tooShort) return `Escribe al menos ${field.minLength} caracteres.`;
    if (v.patternMismatch) return field.dataset.errorPattern || "El formato no es v\xE1lido.";
    if (v.rangeUnderflow) return "Elige una fecha a partir de hoy.";
    return "Revisa este campo.";
  }
  function validateField(field) {
    const wrapper = field.closest(".field");
    const errorEl = wrapper?.querySelector(".field__error");
    const valid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!valid));
    if (errorEl) errorEl.textContent = valid ? "" : errorMessageFor(field);
    return valid;
  }
  function toggleAddress() {
    const isDelivery = getDeliveryMethod() === "delivery";
    const address = form.elements.address;
    $("#address-field").hidden = !isDelivery;
    address.required = isDelivery;
    if (!isDelivery) validateField(address);
  }
  function buildDynamicFields() {
    $("#payment-options").innerHTML = CONFIG.paymentMethods.map(
      (method, index) => `
      <label class="option-card">
        <input type="radio" name="payment" value="${method.id}" ${index === 0 ? "checked" : ""} required>
        <span>${method.emoji} ${escapeHTML(method.label)}</span>
      </label>`
    ).join("");
    const select = form.elements.timeSlot;
    CONFIG.timeSlots.forEach((slot) => select.add(new Option(slot, slot)));
    form.elements.date.min = todayISO();
  }
  function prefillCustomer() {
    const saved = readStorage(CUSTOMER_KEY, null);
    if (!saved) return;
    ["name", "phone", "address"].forEach((key) => {
      if (saved[key]) form.elements[key].value = saved[key];
    });
  }
  function readCustomer() {
    const data = Object.fromEntries(new FormData(form));
    const payment = CONFIG.paymentMethods.find((m) => m.id === data.payment);
    const date = /* @__PURE__ */ new Date(`${data.date}T00:00:00`);
    return {
      name: data.name.trim(),
      phone: data.phone.trim(),
      deliveryMethod: data.deliveryMethod,
      address: (data.address || "").trim(),
      dateLabel: formatDate(date),
      timeSlot: data.timeSlot,
      paymentLabel: payment ? payment.label : data.payment,
      coupon: (data.coupon || "").trim().toUpperCase(),
      notes: (data.notes || "").trim()
    };
  }
  function onSubmit(event) {
    event.preventDefault();
    const fields = $$("input, select, textarea", form).filter((f) => f.name && f.type !== "radio");
    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    const { summary, fee } = renderSummary();
    if (!summary.lines.length) return;
    const customer = readCustomer();
    writeStorage(CUSTOMER_KEY, { name: customer.name, phone: customer.phone, address: customer.address });
    const url = buildWhatsAppUrl(buildOrderMessage(summary, customer, fee));
    window.open(url, "_blank", "noopener");
    $("#checkout-layout").hidden = true;
    const confirmation = $("#confirmation");
    confirmation.hidden = false;
    $("#confirmation-wa").href = url;
    $("#confirmation-name").textContent = customer.name.split(" ")[0];
    confirmation.focus();
  }
  function init() {
    applyConfigToPage();
    initNav();
    if (!getItems().length) {
      $("#checkout-layout").hidden = true;
      $("#checkout-empty").hidden = false;
      return;
    }
    buildDynamicFields();
    prefillCustomer();
    toggleAddress();
    renderSummary();
    form.addEventListener("change", (event) => {
      if (event.target.name === "deliveryMethod") {
        toggleAddress();
        renderSummary();
      }
    });
    form.addEventListener("focusout", (event) => {
      if (event.target.matches('input:not([type="radio"]), select, textarea')) validateField(event.target);
    });
    form.addEventListener("submit", onSubmit);
    $("#confirmation-done").addEventListener("click", () => {
      clearCart();
      window.location.href = "index.html";
    });
  }
  init();
})();
