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
  var CATEGORIES = [
    { id: "todos", label: "Todos", emoji: "\u2728" },
    { id: "donas", label: "Mini donas", emoji: "\u{1F369}" },
    { id: "churros", label: "Churros", emoji: "\u{1F956}" },
    { id: "brownies", label: "Brownies", emoji: "\u{1F36B}" },
    { id: "extras", label: "Dips", emoji: "\u{1F963}" }
  ];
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
  function showToast(message) {
    let region = $("#toast-region");
    if (!region) {
      region = document.createElement("div");
      region.id = "toast-region";
      region.className = "toast-region";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("popover", "manual");
      document.body.append(region);
    }
    if (region.showPopover) {
      if (region.matches(":popover-open")) region.hidePopover();
      region.showPopover();
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.append(toast);
    while (region.children.length > 3) region.firstElementChild.remove();
    setTimeout(() => {
      toast.classList.add("toast--leaving");
      setTimeout(() => {
        toast.remove();
        if (!region.children.length && region.matches(":popover-open")) region.hidePopover();
      }, 300);
    }, 2600);
  }
  function joinWithY(items2) {
    if (items2.length <= 1) return items2.join("");
    return `${items2.slice(0, -1).join(", ")} y ${items2.at(-1)}`;
  }

  // js/cart.js
  var STORAGE_KEY = "poche_cart_v1";
  var MAX_QTY = 20;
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
  function getQty(id) {
    return items.find((item) => item.id === id)?.qty ?? 0;
  }
  function addItem(id, qty = 1) {
    if (!findItem(id) || qty <= 0) return;
    const existing = items.find((item) => item.id === id);
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + qty);
    } else {
      items.push({ id, qty: Math.min(MAX_QTY, qty) });
    }
    save();
  }
  function setQty(id, qty) {
    if (qty <= 0) return removeItem(id);
    const existing = items.find((item) => item.id === id);
    if (!existing) return;
    existing.qty = Math.min(MAX_QTY, qty);
    save();
  }
  function removeItem(id) {
    items = items.filter((item) => item.id !== id);
    save();
  }
  function clearCart() {
    items = [];
    save();
  }
  function onCartChange(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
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

  // js/whatsapp.js
  function buildWhatsAppUrl(message = "") {
    const base = `https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}`;
    return message ? `${base}&text=${encodeURIComponent(message)}` : base;
  }
  function buildProductInquiry(product) {
    return `\xA1Hola, ${CONFIG.businessName}! \u{1F44B} Me interesa *${product.name}* (${formatPrice(
      product.price
    )}). \xBFEst\xE1 disponible?`;
  }

  // js/templates.js
  var BADGES = {
    bestseller: { label: "\u2B50 M\xE1s vendido", className: "badge--yellow" },
    nuevo: { label: "\u2728 Nuevo", className: "badge--caramel" },
    promo: { label: "\u{1F389} Promo", className: "badge--lilac" }
  };
  function bulkNoteHTML(item) {
    const { category, minQty, unitPrice } = CONFIG.bulkDonuts;
    if (item.category !== category) return "";
    return `<p class="bulk-note">\u{1F369} Desde ${minQty} mini donas: <strong>${formatPrice(unitPrice)} c/u</strong></p>`;
  }
  function thumbHTML(item, extraClass = "") {
    const photo = item.image ? `<img class="thumb__img" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">` : "";
    return `
    <div class="thumb thumb--${item.color} ${item.isCombo ? "thumb--combo" : ""} ${extraClass}">
      <span class="thumb__emoji" aria-hidden="true">${item.emoji}</span>
      ${photo}
    </div>`;
  }
  function badgesHTML(item, flash = getFlashSaleState()) {
    const badges = (item.badges || []).filter((key) => BADGES[key]).map((key) => `<span class="badge ${BADGES[key].className}">${BADGES[key].label}</span>`);
    if (flash.active && flash.productId === item.id) {
      badges.unshift(`<span class="badge badge--flash">\u26A1 -${flash.discountPercent}% hoy</span>`);
    }
    return badges.length ? `<div class="badges">${badges.join("")}</div>` : "";
  }
  function priceHTML(item, flash = getFlashSaleState()) {
    if (flash.active && flash.productId === item.id) {
      return `
      <p class="price">
        <span class="visually-hidden">Antes</span>
        <s class="price__old">${formatPrice(flash.oldPrice)}</s>
        <span class="visually-hidden">Ahora</span>
        <span class="price__current price__current--sale">${formatPrice(flash.salePrice)}</span>
      </p>`;
    }
    if (item.regularPrice && item.regularPrice > item.price) {
      return `
      <p class="price">
        <span class="visually-hidden">Antes</span>
        <s class="price__old">${formatPrice(item.regularPrice)}</s>
        <span class="visually-hidden">Ahora</span>
        <span class="price__current price__current--sale">${formatPrice(item.price)}</span>
      </p>`;
    }
    return `<p class="price"><span class="price__current">${formatPrice(item.price)}</span></p>`;
  }
  function askLinkHTML(item, { label = "\u{1F4AC}", className = "btn btn--ghost btn--icon" } = {}) {
    const url = buildWhatsAppUrl(buildProductInquiry(item));
    return `<a class="${className}" href="${escapeHTML(url)}" target="_blank" rel="noopener"
            aria-label="Consultar por WhatsApp sobre ${escapeHTML(item.name)}" title="Consultar por WhatsApp">${label}</a>`;
  }
  function productCardHTML(item, { reason = "" } = {}) {
    const flash = getFlashSaleState();
    const servings = item.servings > 1 ? ` \xB7 ${item.servings} porciones` : "";
    return `
    <article class="product-card">
      <button type="button" class="product-card__media" data-action="open" data-id="${item.id}"
              aria-label="Ver detalles de ${escapeHTML(item.name)}">
        ${thumbHTML(item)}
        ${badgesHTML(item, flash)}
      </button>
      <div class="product-card__body">
        <h3 class="product-card__title">${escapeHTML(item.name)}</h3>
        <p class="product-card__meta">${escapeHTML(item.size)}${servings}</p>
        <p class="product-card__desc">${escapeHTML(item.description)}</p>
        ${bulkNoteHTML(item)}
        ${reason ? `<p class="product-card__reason">\u{1F4A1} ${escapeHTML(reason)}</p>` : ""}
        <div class="product-card__footer">
          ${priceHTML(item, flash)}
          <div class="product-card__actions">
            ${askLinkHTML(item)}
            <button type="button" class="btn btn--primary btn--sm" data-action="add" data-id="${item.id}">
              Agregar
            </button>
          </div>
        </div>
      </div>
    </article>`;
  }
  function miniCardHTML(item, reason) {
    return `
    <div class="mini-card">
      ${thumbHTML(item, "thumb--sm")}
      <div class="mini-card__info">
        <p class="mini-card__name">${escapeHTML(item.name)}</p>
        <p class="mini-card__reason">${escapeHTML(reason)}</p>
        ${priceHTML(item)}
      </div>
      <button type="button" class="btn btn--secondary btn--sm" data-action="add" data-id="${item.id}"
              aria-label="Agregar ${escapeHTML(item.name)} al carrito">+ Agregar</button>
    </div>`;
  }

  // js/cross-sell.js
  function getPairings(productId) {
    const item = findItem(productId);
    return (item?.pairsWith || []).map((pair) => ({ product: findItem(pair.id), reason: pair.reason })).filter((pair) => pair.product);
  }
  function pairingsHTML(productId) {
    const pairs = getPairings(productId);
    if (!pairs.length) return "";
    return `
    <section class="pairings" aria-labelledby="pairings-title">
      <h3 id="pairings-title" class="pairings__title">\u{1F91D} Combina perfecto con\u2026</h3>
      <div class="pairings__list">
        ${pairs.map((pair) => miniCardHTML(pair.product, pair.reason)).join("")}
      </div>
    </section>`;
  }
  function getCartSuggestions(cartItems, limit = 2) {
    const inCart = new Set(cartItems.map((item) => item.id));
    const suggestions = [];
    cartItems.forEach((item) => {
      getPairings(item.id).forEach((pair) => {
        const alreadyAdded = suggestions.some((s) => s.product.id === pair.product.id);
        if (!inCart.has(pair.product.id) && !alreadyAdded) suggestions.push(pair);
      });
    });
    return suggestions.slice(0, limit);
  }
  function cartSuggestionsHTML(cartItems) {
    const suggestions = getCartSuggestions(cartItems);
    if (!suggestions.length) return "";
    return `
    <section class="cart-suggestions" aria-labelledby="cart-suggestions-title">
      <h3 id="cart-suggestions-title" class="cart-suggestions__title">\u2728 \xBFLe agregas\u2026?</h3>
      ${suggestions.map((s) => miniCardHTML(s.product, s.reason)).join("")}
    </section>`;
  }
  function comboCardHTML(combo) {
    return `
    <article class="combo-card combo-card--${combo.color}">
      <button type="button" class="combo-card__media" data-action="open" data-id="${combo.id}"
              aria-label="Ver detalles de ${escapeHTML(combo.name)}">
        ${thumbHTML(combo)}
        ${badgesHTML(combo)}
      </button>
      <div class="combo-card__body">
        <p class="combo-card__for">${escapeHTML(combo.forWho)}</p>
        <h3 class="combo-card__title">${escapeHTML(combo.name)}</h3>
        <ul class="combo-card__items">
          ${combo.contents.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}
        </ul>
        <div class="combo-card__footer">
          ${priceHTML(combo)}
          <button type="button" class="btn btn--primary" data-action="add" data-id="${combo.id}">
            Agregar combo
          </button>
        </div>
      </div>
    </article>`;
  }
  function initCombos() {
    const grid = $("#combos-grid");
    if (!grid) return;
    grid.innerHTML = COMBOS.map(comboCardHTML).join("");
  }

  // js/cart-ui.js
  var drawer;
  function openCart() {
    if (drawer && !drawer.open) drawer.showModal();
  }
  function lineHTML(line) {
    const { product, qty } = line;
    return `
    <li class="cart-line">
      ${thumbHTML(product, "thumb--sm")}
      <div class="cart-line__info">
        <p class="cart-line__name">${escapeHTML(product.name)}</p>
        ${line.flashUnits ? `<p class="cart-line__note">\u26A1 ${line.flashUnits} con precio flash</p>` : ""}
        ${line.isBulkLine ? `<p class="cart-line__note">\u{1F369} Precio por volumen: ${formatPrice(CONFIG.bulkDonuts.unitPrice)} c/u</p>` : ""}
        <div class="stepper stepper--sm" role="group" aria-label="Cantidad de ${escapeHTML(product.name)}">
          <button type="button" class="stepper__btn" data-action="qty" data-id="${product.id}" data-delta="-1" aria-label="Quitar uno">\u2212</button>
          <span class="stepper__value">${qty}</span>
          <button type="button" class="stepper__btn" data-action="qty" data-id="${product.id}" data-delta="1" aria-label="Agregar uno">+</button>
        </div>
      </div>
      <div class="cart-line__side">
        ${line.savings > 0 ? `<s class="price__old">${formatPrice(line.regularTotal)}</s>` : ""}
        <span class="cart-line__total">${formatPrice(line.total)}</span>
        <button type="button" class="link-btn" data-action="remove" data-id="${product.id}">Quitar</button>
      </div>
    </li>`;
  }
  function freeDeliveryHTML(summary) {
    const progress = Math.min(100, Math.round(summary.total / CONFIG.freeDeliveryFrom * 100));
    const text = summary.freeDeliveryRemaining > 0 ? `Te faltan <strong>${formatPrice(summary.freeDeliveryRemaining)}</strong> para el env\xEDo GRATIS \u{1F6F5}` : "\u{1F389} \xA1Tienes env\xEDo GRATIS!";
    return `
    <div class="progress-card">
      <p>${text}</p>
      <div class="stock__bar stock__bar--lilac" aria-hidden="true"><span style="width:${progress}%"></span></div>
    </div>`;
  }
  function bulkHTML(summary) {
    const { minQty, unitPrice } = CONFIG.bulkDonuts;
    if (summary.bulkUnits === 0) return "";
    const progress = Math.min(100, Math.round(summary.bulkUnits / minQty * 100));
    const text = summary.bulkActive ? `\u{1F389} \xA1Precio por volumen activado! Cada mini dona a <strong>${formatPrice(unitPrice)}</strong>` : `\u{1F369} Agrega <strong>${summary.bulkRemaining} mini donas m\xE1s</strong> y cada una te sale a ${formatPrice(unitPrice)}`;
    return `
    <div class="progress-card progress-card--pink">
      <p>${text}</p>
      <div class="stock__bar stock__bar--pink" aria-hidden="true"><span style="width:${progress}%"></span></div>
    </div>`;
  }
  function renderCart() {
    const items2 = getItems();
    const summary = getCartSummary(items2);
    $$("[data-cart-count]").forEach((el) => {
      el.textContent = summary.count;
      el.hidden = summary.count === 0;
    });
    $$("[data-cart-total]").forEach((el) => {
      el.textContent = formatPrice(summary.total);
    });
    document.body.classList.toggle("has-cart-items", summary.count > 0);
    if (!drawer) return;
    const body = $("#cart-body", drawer);
    const footer = $("#cart-footer", drawer);
    if (!summary.lines.length) {
      body.innerHTML = `
      <div class="cart-empty">
        <p class="cart-empty__emoji" aria-hidden="true">\u{1F6D2}</p>
        <p><strong>Tu carrito est\xE1 vac\xEDo</strong></p>
        <p>\xA1Seguro hay un postre esper\xE1ndote!</p>
        <a href="#menu" class="btn btn--primary" data-action="close-dialog">Ver el men\xFA</a>
      </div>`;
      footer.hidden = true;
      return;
    }
    body.innerHTML = `
    ${freeDeliveryHTML(summary)}
    ${bulkHTML(summary)}
    <ul class="cart-lines">${summary.lines.map(lineHTML).join("")}</ul>
    ${cartSuggestionsHTML(items2)}`;
    footer.hidden = false;
    footer.innerHTML = `
    <dl class="cart-totals">
      ${summary.savings > 0 ? `<div><dt>Precio regular</dt><dd><s>${formatPrice(summary.subtotalRegular)}</s></dd></div>
             <div class="cart-totals__savings"><dt>Tu ahorro</dt><dd>-${formatPrice(summary.savings)}</dd></div>` : ""}
      <div class="cart-totals__total"><dt>Total</dt><dd>${formatPrice(summary.total)}</dd></div>
    </dl>
    <p class="cart-footer__note">El env\xEDo se calcula en el siguiente paso.</p>
    <a href="checkout.html" class="btn btn--primary btn--lg btn--block">Finalizar pedido \u2192</a>
    <button type="button" class="link-btn" data-action="clear-cart">Vaciar carrito</button>`;
  }
  function initCartUI() {
    drawer = $("#cart-drawer");
    renderCart();
    onCartChange(renderCart);
  }

  // js/personalization.js
  var STORAGE_KEY2 = "poche_viewed_v1";
  var MAX_VIEWED = 8;
  var VIEWED_EVENT = "poche:viewed";
  function getViewed() {
    const saved = readStorage(STORAGE_KEY2, []);
    return Array.isArray(saved) ? saved.filter((id) => findItem(id)) : [];
  }
  function recordView(id) {
    const viewed = [id, ...getViewed().filter((v) => v !== id)].slice(0, MAX_VIEWED);
    writeStorage(STORAGE_KEY2, viewed);
    document.dispatchEvent(new CustomEvent(VIEWED_EVENT));
  }
  function getRecommendations(limit = 4) {
    const cartIds = getItems().map((item) => item.id);
    const seeds = [.../* @__PURE__ */ new Set([...cartIds, ...getViewed()])];
    const scores = /* @__PURE__ */ new Map();
    const reasons = /* @__PURE__ */ new Map();
    seeds.forEach((seedId) => {
      const seed = findItem(seedId);
      (seed?.pairsWith || []).forEach((pair) => {
        if (cartIds.includes(pair.id)) return;
        scores.set(pair.id, (scores.get(pair.id) || 0) + 1);
        if (!reasons.has(pair.id)) reasons.set(pair.id, `Porque te interes\xF3 ${seed.name}. ${pair.reason}`);
      });
    });
    const recommended = [...scores.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => ({ product: findItem(id), reason: reasons.get(id) })).filter((rec) => rec.product);
    ALL_ITEMS.filter((p) => p.badges.includes("bestseller")).forEach((product) => {
      const exists = recommended.some((rec) => rec.product.id === product.id);
      if (!exists && !cartIds.includes(product.id)) {
        recommended.push({ product, reason: "De los m\xE1s pedidos por nuestros clientes." });
      }
    });
    return { personalized: seeds.length > 0, items: recommended.slice(0, limit) };
  }
  function render() {
    const grid = $("#recommended-grid");
    if (!grid) return;
    const { personalized, items: items2 } = getRecommendations();
    $("#para-ti-title").textContent = personalized ? "Recomendado para ti" : "Los favoritos de la casa";
    $("#para-ti-lead").textContent = personalized ? "Elegidos seg\xFAn los postres que has mirado y lo que llevas en tu carrito." : "Todav\xEDa no te conocemos: empieza por lo que m\xE1s piden nuestros clientes.";
    grid.innerHTML = items2.map((rec) => productCardHTML(rec.product, { reason: rec.reason })).join("");
    const viewedWrap = $("#viewed-wrap");
    const viewed = getViewed();
    viewedWrap.hidden = viewed.length === 0;
    $("#viewed-list").innerHTML = viewed.map((id) => {
      const item = findItem(id);
      return `<li><button type="button" class="chip" data-action="open" data-id="${id}">
                <span aria-hidden="true">${item.emoji}</span> ${escapeHTML(item.name)}
              </button></li>`;
    }).join("");
  }
  function initPersonalization() {
    render();
    onCartChange(render);
    document.addEventListener(VIEWED_EVENT, render);
  }

  // js/catalog.js
  var activeCategory = "todos";
  function initCatalog() {
    const filters = $("#menu-filters");
    if (!filters) return;
    filters.innerHTML = CATEGORIES.map(
      (cat) => `
      <button type="button" class="chip" data-category="${cat.id}"
              aria-pressed="${cat.id === activeCategory}">
        <span aria-hidden="true">${cat.emoji}</span> ${escapeHTML(cat.label)}
      </button>`
    ).join("");
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      $$("[data-category]", filters).forEach(
        (b) => b.setAttribute("aria-pressed", String(b === button))
      );
      renderGrid();
    });
    renderGrid();
    initProductModal();
  }
  function renderGrid() {
    const grid = $("#product-grid");
    if (!grid) return;
    const visible = activeCategory === "todos" ? PRODUCTS : PRODUCTS.filter((product) => product.category === activeCategory);
    grid.innerHTML = visible.map((product) => productCardHTML(product)).join("");
  }
  function initProductModal() {
    const modal = $("#product-modal");
    if (!modal) return;
    modal.addEventListener("click", (event) => {
      const stepButton = event.target.closest("[data-modal-step]");
      if (!stepButton) return;
      const output = $("[data-modal-qty]", modal);
      const addButton = $('[data-action="add"][data-qty]', modal);
      const next = Math.max(1, Math.min(20, Number(output.textContent) + Number(stepButton.dataset.modalStep)));
      output.textContent = next;
      addButton.dataset.qty = next;
    });
  }
  function openProductModal(id) {
    const modal = $("#product-modal");
    const product = findItem(id);
    if (!modal || !product) return;
    const flash = getFlashSaleState();
    const isFlash = flash.active && flash.productId === product.id;
    const facts = product.isCombo ? `<div><dt>Ideal para</dt><dd>${escapeHTML(product.forWho)}</dd></div>
       <div><dt>Incluye</dt><dd><ul class="facts__list">${product.contents.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ul></dd></div>` : `<div><dt>Presentaci\xF3n</dt><dd>${escapeHTML(product.size)}</dd></div>
       <div><dt>Ingredientes</dt><dd>${escapeHTML(product.ingredients.join(", "))}</dd></div>
       <div><dt>Al\xE9rgenos</dt><dd>${escapeHTML(product.allergens.length ? joinWithY(product.allergens) : "Ninguno conocido")}</dd></div>`;
    $("#product-modal-content").innerHTML = `
    <div class="product-detail">
      ${thumbHTML(product, product.isCombo ? "thumb--poster" : "thumb--lg")}
      <div class="product-detail__info">
        ${badgesHTML(product, flash)}
        <h2 id="product-modal-title" class="product-detail__title">${escapeHTML(product.name)}</h2>
        ${priceHTML(product, flash)}
        <p>${escapeHTML(product.description)}</p>
        ${bulkNoteHTML(product)}
        <dl class="facts">${facts}</dl>
        ${isFlash ? `<p class="note note--flash">\u26A1 Precio flash v\xE1lido para m\xE1ximo ${flash.maxPerOrder} unidades por pedido.</p>` : ""}
        <div class="product-detail__actions">
          <div class="stepper" role="group" aria-label="Cantidad">
            <button type="button" class="stepper__btn" data-modal-step="-1" aria-label="Quitar uno">\u2212</button>
            <output class="stepper__value" data-modal-qty aria-live="polite">1</output>
            <button type="button" class="stepper__btn" data-modal-step="1" aria-label="Agregar uno">+</button>
          </div>
          <button type="button" class="btn btn--primary" data-action="add" data-id="${product.id}" data-qty="1">
            \u{1F6D2} Agregar al carrito
          </button>
          ${askLinkHTML(product, { label: "\u{1F4AC} Consultar", className: "btn btn--ghost" })}
        </div>
      </div>
    </div>
    ${pairingsHTML(product.id)}`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    recordView(product.id);
  }

  // js/flash-sale.js
  var timeFormatter = new Intl.DateTimeFormat("es-DO", { hour: "numeric", minute: "2-digit" });
  var pad = (n) => String(n).padStart(2, "0");
  function activeHTML(sale) {
    const { product } = sale;
    const stockPercent = Math.round(sale.unitsLeft / sale.totalUnits * 100);
    const title = sale.mode === "daily" ? "Oferta del d\xEDa" : "Oferta flash";
    return `
    <div class="flash">
      <div class="flash__media">
        ${thumbHTML(product, "thumb--lg")}
        <span class="flash__bubble" aria-hidden="true">-${sale.discountPercent}%</span>
      </div>

      <div class="flash__content">
        <p class="flash__eyebrow">\u26A1 ${title} \xB7 \xA1Tiempo limitado!</p>
        <h3 class="flash__title">${escapeHTML(product.name)}</h3>
        <p class="flash__desc">${escapeHTML(product.description)}</p>

        <div class="flash__prices">
          <span class="flash__old">Antes <s>${formatPrice(sale.oldPrice)}</s></span>
          <span class="flash__new">Ahora ${formatPrice(sale.salePrice)}</span>
          <span class="badge badge--flash">Ahorras ${formatPrice(sale.oldPrice - sale.salePrice)}</span>
        </div>

        <p class="flash__timer-label">La oferta termina en:</p>
        <div class="timer" role="timer" aria-label="Tiempo restante de la oferta">
          <div class="timer__box"><span data-timer="h">00</span><small>horas</small></div>
          <div class="timer__box"><span data-timer="m">00</span><small>min</small></div>
          <div class="timer__box"><span data-timer="s">00</span><small>seg</small></div>
        </div>

        <div class="stock">
          <p class="stock__text">\u{1F525} \xA1Quedan solo <strong>${sale.unitsLeft}</strong> de ${sale.totalUnits} unidades!</p>
          <div class="stock__bar" aria-hidden="true"><span style="width: ${stockPercent}%"></span></div>
        </div>

        <details class="flash__conditions">
          <summary>Condiciones de la oferta</summary>
          <ul>
            <li>V\xE1lida hasta el <strong>${formatDate(sale.endsAt)} a las ${timeFormatter.format(sale.endsAt)}</strong> o hasta agotar existencias.</li>
            <li>Descuento del ${sale.discountPercent}% aplicado a un m\xE1ximo de ${sale.maxPerOrder} unidades por pedido.</li>
            <li>El descuento se aplica autom\xE1ticamente en el carrito.</li>
            <li>No acumulable con otras promociones o combos.</li>
          </ul>
        </details>

        <div class="flash__actions">
          <button type="button" class="btn btn--primary btn--lg" data-action="add" data-id="${product.id}">
            \u26A1 Aprovechar oferta
          </button>
          <button type="button" class="btn btn--ghost" data-action="open" data-id="${product.id}">
            Ver detalles
          </button>
        </div>
      </div>
    </div>`;
  }
  function endedHTML() {
    return `
    <div class="flash flash--ended">
      <p class="flash__eyebrow">\u23F0 Oferta finalizada</p>
      <h3 class="flash__title">\xA1Esta oferta ya termin\xF3!</h3>
      <p>S\xEDguenos en redes para enterarte primero de la pr\xF3xima venta flash.</p>
    </div>`;
  }
  function updateTimer(root, msLeft) {
    const totalSeconds = Math.floor(msLeft / 1e3);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    const seconds = totalSeconds % 60;
    const set = (key, value) => {
      const el = $(`[data-timer="${key}"]`, root);
      if (el) el.textContent = pad(value);
    };
    set("h", hours);
    set("m", minutes);
    set("s", seconds);
  }
  function initFlashSale({ onStatusChange } = {}) {
    const root = $("#flash-sale-root");
    if (!root) return;
    let wasActive = null;
    let lastEnd = null;
    const tick = () => {
      const sale = getFlashSaleState();
      const endChanged = lastEnd !== null && sale.endsAt.getTime() !== lastEnd;
      if (sale.active !== wasActive || endChanged) {
        root.innerHTML = sale.active ? activeHTML(sale) : endedHTML();
        if (wasActive !== null) onStatusChange?.();
        wasActive = sale.active;
      }
      lastEnd = sale.endsAt.getTime();
      if (sale.active) updateTimer(root, sale.msLeft);
    };
    tick();
    setInterval(tick, 1e3);
  }

  // js/assistant.js
  var QUESTIONS = [
    {
      key: "occasion",
      text: "\xA1Hola! Soy Pochi \u{1F916}\u{1F369} Te ayudo a encontrar tu antojo ideal en 3 preguntas. \xBFPara qu\xE9 ocasi\xF3n es?",
      options: [
        { value: "antojo", label: "\u{1F60B} Un antojo para m\xED" },
        { value: "pareja", label: "\u{1F495} Para compartir en pareja" },
        { value: "reunion", label: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467} Reuni\xF3n con familia o amigos" },
        { value: "fiesta", label: "\u{1F389} Fiesta o celebraci\xF3n" }
      ]
    },
    {
      key: "flavor",
      text: "\xA1Buen\xEDsimo! \xBFQu\xE9 te gusta m\xE1s?",
      options: [
        { value: "chocolate", label: "\u{1F36B} Chocolate" },
        { value: "glaseado", label: "\u{1F369} Donas glaseadas" },
        { value: "crujiente", label: "\u{1F956} Algo crujiente (churros)" },
        { value: "variado", label: "\u{1F381} \xA1Un poquito de todo!" }
      ]
    },
    {
      key: "people",
      text: "\xDAltima pregunta: \xBFpara cu\xE1ntas personas?",
      options: [
        { value: "1", label: "\u{1F64B} Solo para m\xED" },
        { value: "2", label: "\u{1F46B} Para 2" },
        { value: "4", label: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466} De 3 a 6" },
        { value: "12", label: "\u{1F38A} 7 o m\xE1s" }
      ]
    }
  ];
  var FLAVOR_TEXT = {
    chocolate: "tiene el chocolate que te gusta",
    glaseado: "trae las donas glaseadas que te encantan",
    crujiente: "trae churros crujientes",
    variado: "trae un poquito de todo"
  };
  var OCCASION_TEXT = {
    antojo: "darte un gusto",
    pareja: "compartir en pareja",
    reunion: "una reuni\xF3n",
    fiesta: "celebrar en grande"
  };
  function recommend({ occasion, flavor, people }, limit = 3) {
    const groupSize = Number(people);
    return ALL_ITEMS.filter((item) => item.tags.flavors.length > 0).map((item) => {
      const { tags } = item;
      const [min, max] = tags.people;
      let score = 0;
      const why = [];
      if (groupSize >= min && groupSize <= max) {
        score += 3;
        why.push(groupSize === 1 ? "tiene el tama\xF1o perfecto para ti" : "tiene el tama\xF1o justo para tu grupo");
      }
      if (tags.flavors.includes(flavor)) {
        score += 2;
        why.push(FLAVOR_TEXT[flavor]);
      }
      if (tags.occasions.includes(occasion)) {
        score += 2;
        why.push(`es ideal para ${OCCASION_TEXT[occasion]}`);
      }
      if (item.badges.includes("bestseller")) score += 0.5;
      const text = why.length ? `${joinWithY(why)}.` : "es uno de nuestros favoritos.";
      return { product: item, score, reason: text.charAt(0).toUpperCase() + text.slice(1) };
    }).sort((a, b) => b.score - a.score).slice(0, limit);
  }
  var answers = {};
  var step = 0;
  var runId = 0;
  var log;
  var optionsEl;
  var resultsEl;
  var typingDelay = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650;
  function addMessage(text, from = "bot") {
    const li = document.createElement("li");
    li.className = `chat__msg chat__msg--${from}`;
    li.textContent = text;
    log.append(li);
    log.scrollTop = log.scrollHeight;
  }
  function botSays(text, callback) {
    const currentRun = runId;
    const typing = document.createElement("li");
    typing.className = "chat__msg chat__msg--bot chat__msg--typing";
    typing.innerHTML = '<span></span><span></span><span></span><span class="visually-hidden">Pochi est\xE1 escribiendo</span>';
    log.append(typing);
    log.scrollTop = log.scrollHeight;
    setTimeout(() => {
      if (currentRun !== runId) return;
      typing.remove();
      addMessage(text);
      callback?.();
    }, typingDelay());
  }
  function showOptions(question) {
    optionsEl.innerHTML = question.options.map((o) => `<button type="button" class="chip chip--option" data-value="${o.value}">${o.label}</button>`).join("");
  }
  function ask() {
    const question = QUESTIONS[step];
    botSays(question.text, () => showOptions(question));
  }
  function finish() {
    const recs = recommend(answers);
    botSays("\xA1Listo! \u{1F3AF} Analic\xE9 tus respuestas y estas son mis 3 recomendaciones para ti \u{1F447}", () => {
      resultsEl.innerHTML = recs.map((r) => productCardHTML(r.product, { reason: r.reason })).join("");
      resultsEl.hidden = false;
      optionsEl.innerHTML = '<button type="button" class="chip chip--option" data-restart>\u{1F504} Empezar de nuevo</button>';
    });
  }
  function start() {
    runId += 1;
    answers = {};
    step = 0;
    log.innerHTML = "";
    optionsEl.innerHTML = "";
    resultsEl.innerHTML = "";
    resultsEl.hidden = true;
    ask();
  }
  function onOptionClick(event) {
    if (event.target.closest("[data-restart]")) return start();
    const button = event.target.closest("[data-value]");
    if (!button) return;
    answers[QUESTIONS[step].key] = button.dataset.value;
    addMessage(button.textContent.trim(), "user");
    optionsEl.innerHTML = "";
    step += 1;
    if (step < QUESTIONS.length) ask();
    else finish();
  }
  function initAssistant() {
    log = $("#assistant-log");
    optionsEl = $("#assistant-options");
    resultsEl = $("#assistant-results");
    if (!log || !optionsEl || !resultsEl) return;
    optionsEl.addEventListener("click", onOptionClick);
    start();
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
  function initReveal() {
    const elements = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
  }
  document.documentElement.classList.add("js");

  // js/main.js
  async function sharePage() {
    const data = {
      title: CONFIG.businessName,
      text: `\xA1Mira los postres de ${CONFIG.businessName}! \u{1F9C1}`,
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(data.url);
      showToast("\u{1F517} Enlace copiado. \xA1Comp\xE1rtelo con tus amigos!");
    } catch {
      showToast("No se pudo copiar el enlace.");
    }
  }
  function handleAction(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const { action, id } = target.dataset;
    switch (action) {
      case "add": {
        const qty = Number(target.dataset.qty) || 1;
        addItem(id, qty);
        showToast(`\u{1F6D2} ${findItem(id)?.name} agregado al carrito`);
        $$(".cart-button").forEach((btn) => {
          btn.classList.remove("is-bumping");
          void btn.offsetWidth;
          btn.classList.add("is-bumping");
        });
        break;
      }
      case "open":
        openProductModal(id);
        break;
      case "open-cart":
        openCart();
        break;
      case "qty":
        setQty(id, getQty(id) + Number(target.dataset.delta));
        break;
      case "remove":
        removeItem(id);
        break;
      case "clear-cart":
        if (window.confirm("\xBFSeguro que quieres vaciar el carrito?")) clearCart();
        break;
      case "close-dialog":
        target.closest("dialog")?.close();
        break;
      case "share":
        sharePage();
        break;
      case "filter":
        document.querySelector(`[data-category="${id}"]`)?.click();
        document.getElementById("menu-filters")?.scrollIntoView({ behavior: "smooth" });
        break;
      default:
        break;
    }
  }
  function refreshPrices() {
    renderGrid();
    renderCart();
  }
  function init() {
    applyConfigToPage();
    initNav();
    initCatalog();
    initCombos();
    initFlashSale({ onStatusChange: refreshPrices });
    initAssistant();
    initPersonalization();
    initCartUI();
    initReveal();
    document.addEventListener("click", handleAction);
    $$("dialog").forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    });
    document.addEventListener(
      "error",
      (event) => {
        if (event.target.matches?.(".thumb__img")) event.target.remove();
      },
      true
    );
  }
  init();
})();
