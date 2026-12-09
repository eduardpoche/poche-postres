/**
 * products.js — Catálogo de la tienda
 * ------------------------------------------------------------
 * Aquí se agregan, quitan o editan los productos y combos. Ningún otro
 * archivo tiene productos "escritos a mano": todo se genera desde aquí.
 *
 * Campos de cada producto:
 *  id          Identificador único, sin espacios ni tildes (se usa en el carrito).
 *  name        Nombre visible.
 *  category    Uno de los id de CATEGORIES.
 *  price       Precio en RD$ (número, sin comas).
 *  size        Tamaño o presentación.
 *  emoji       Respaldo si la foto no carga.
 *  color       Color de fondo detrás de la foto: pink | lilac | caramel | cream
 *  image       Ruta a la foto, ej. 'img/products/churros.webp'.
 *  description Texto de venta.
 *  ingredients Lista de ingredientes principales.
 *  allergens   Lista de alérgenos.
 *  badges      Etiquetas: 'bestseller' | 'nuevo' | 'promo'
 *  pairsWith   VENTA CRUZADA: productos o combos complementarios y POR QUÉ.
 *  tags        Usado por el asistente Pochi para recomendar:
 *                flavors:   'chocolate' | 'glaseado' | 'crujiente' | 'variado'
 *                occasions: 'antojo' | 'pareja' | 'reunion' | 'fiesta'
 *                people:    [mínimo, máximo] de personas
 */

export const CATEGORIES = [
  { id: 'todos', label: 'Todos', emoji: '✨' },
  { id: 'donas', label: 'Mini donas', emoji: '🍩' },
  { id: 'churros', label: 'Churros', emoji: '🥖' },
  { id: 'brownies', label: 'Brownies', emoji: '🍫' },
  { id: 'extras', label: 'Dips', emoji: '🥣' },
];

// Ingredientes base compartidos por las mini donas.
// TODO: confirma ingredientes y alérgenos con tu receta real.
const DONUT_BASE = ['Harina de trigo', 'Huevos', 'Leche', 'Mantequilla', 'Azúcar', 'Levadura'];
const DONUT_ALLERGENS = ['Gluten', 'Huevo', 'Lácteos'];

export const PRODUCTS = [
  /* ------------------------------ Mini donas ------------------------------ */
  {
    id: 'mini-dona-azucar',
    name: 'Mini Dona Clásica',
    category: 'donas',
    price: 15,
    size: 'Unidad · espolvoreada con azúcar glass',
    emoji: '🍩',
    color: 'cream',
    image: 'img/products/mini-dona-azucar.webp',
    description:
      'Esponjosa, tibia y espolvoreada con azúcar glass. La de toda la vida: imposible comerse solo una.',
    ingredients: [...DONUT_BASE, 'Azúcar glass'],
    allergens: DONUT_ALLERGENS,
    badges: ['bestseller'],
    pairsWith: [
      { id: 'dip', reason: 'Mójala en dulce de leche, ganache o Nutella: sube de nivel.' },
      { id: 'combo-duo-glaseado', reason: '6 mini donas variadas + 4 brownies por solo RD$250.' },
    ],
    tags: { flavors: ['variado', 'glaseado'], occasions: ['antojo'], people: [1, 1] },
  },
  {
    id: 'mini-dona-rosa',
    name: 'Mini Dona Glaseado Rosa',
    category: 'donas',
    price: 15,
    size: 'Unidad · glaseado rosa con chispas',
    emoji: '🍩',
    color: 'pink',
    image: 'img/products/mini-dona-rosa.webp',
    description: 'Cubierta de un glaseado rosa brillante y chispas de colores. La más fotogénica de la caja.',
    ingredients: [...DONUT_BASE, 'Glaseado rosa', 'Chispas de colores'],
    allergens: DONUT_ALLERGENS,
    badges: ['bestseller'],
    pairsWith: [
      { id: 'mini-dona-chocolate', reason: 'Mitad rosa, mitad chocolate: la caja perfecta.' },
      { id: 'dip', reason: 'Agrégale un dip de Nutella para los más golosos.' },
    ],
    tags: { flavors: ['glaseado'], occasions: ['antojo'], people: [1, 1] },
  },
  {
    id: 'mini-dona-chocolate',
    name: 'Mini Dona de Chocolate',
    category: 'donas',
    price: 15,
    size: 'Unidad · cubierta de chocolate con chispas',
    emoji: '🍩',
    color: 'caramel',
    image: 'img/products/mini-dona-chocolate.webp',
    description: 'Bañada en chocolate y decorada con chispas de colores. Para los que nunca dicen que no al chocolate.',
    ingredients: [...DONUT_BASE, 'Cobertura de chocolate', 'Chispas de colores'],
    allergens: DONUT_ALLERGENS,
    badges: [],
    pairsWith: [
      { id: 'brownie', reason: '¿Fan del chocolate? Súmale un brownie fudgy.' },
      { id: 'combo-cata-pack', reason: '¿Indeciso? Prueba donas, brownies, churros y 3 dips por RD$150.' },
    ],
    tags: { flavors: ['chocolate'], occasions: ['antojo'], people: [1, 1] },
  },
  {
    id: 'mini-dona-dulce-leche',
    name: 'Mini Dona de Dulce de Leche',
    category: 'donas',
    price: 15,
    size: 'Unidad · glaseado de dulce de leche',
    emoji: '🍩',
    color: 'caramel',
    image: 'img/products/mini-dona-dulce-leche.webp',
    description: 'Glaseado cremoso de dulce de leche con trocitos de caramelo. Dulzura en cada bocado.',
    ingredients: [...DONUT_BASE, 'Dulce de leche', 'Trocitos de caramelo'],
    allergens: DONUT_ALLERGENS,
    badges: ['nuevo'],
    pairsWith: [
      { id: 'churro', reason: 'Dulce de leche + churros: un clásico que nunca falla.' },
      { id: 'combo-mix-crujiente', reason: '6 mini donas + 8 churros + topping por RD$300.' },
    ],
    tags: { flavors: ['glaseado'], occasions: ['antojo'], people: [1, 1] },
  },

  /* ------------------------------- Churros -------------------------------- */
  {
    id: 'churro',
    name: 'Churro Artesanal',
    category: 'churros',
    price: 35,
    size: 'Unidad mediana · azúcar y canela',
    emoji: '🥖',
    color: 'caramel',
    image: 'img/products/churros.webp',
    description: 'Crujientes por fuera y suaves por dentro, espolvoreados con azúcar y canela. ¡Perfectos para cualquier antojo!',
    ingredients: ['Harina de trigo', 'Agua', 'Mantequilla', 'Azúcar', 'Canela'],
    allergens: ['Gluten', 'Lácteos'],
    badges: ['bestseller'],
    pairsWith: [
      { id: 'dip', reason: 'Un churro sin dip está incompleto: dulce de leche, ganache o Nutella.' },
      { id: 'combo-duo-tentacion', reason: '6 churros + 4 brownies + 2 dips por RD$350.' },
    ],
    tags: { flavors: ['crujiente'], occasions: ['antojo'], people: [1, 1] },
  },

  /* ------------------------------- Brownies ------------------------------- */
  {
    id: 'brownie',
    name: 'Brownie Fudge',
    category: 'brownies',
    price: 40,
    size: 'Unidad',
    emoji: '🍫',
    color: 'cream',
    image: 'img/products/brownie.webp',
    description:
      'Elaborado con un toque extra de chocolate semiamargo para que el centro quede húmedo y fudgy. ¡Pruébalo por solo 40 pesos!',
    ingredients: ['Chocolate semiamargo', 'Mantequilla', 'Azúcar', 'Huevos', 'Harina de trigo'],
    allergens: ['Gluten', 'Huevo', 'Lácteos'],
    badges: ['bestseller'],
    pairsWith: [
      { id: 'mini-dona-chocolate', reason: 'Doble chocolate: brownie + mini dona de chocolate.' },
      { id: 'combo-cata-pack', reason: '¿Quieres probar de todo? El Cata-Pack es para ti.' },
    ],
    tags: { flavors: ['chocolate'], occasions: ['antojo'], people: [1, 1] },
  },

  /* --------------------------------- Dips --------------------------------- */
  {
    id: 'dip',
    name: 'Dip para Acompañar',
    category: 'extras',
    price: 25, // TODO: confirma el precio real del dip
    size: 'Envase de 2 oz · dulce de leche, ganache o Nutella',
    emoji: '🥣',
    color: 'cream',
    image: 'img/products/dips.webp',
    description:
      'Elige tu sabor: dulce de leche (el clásico infalible), ganache de chocolate oscuro o Nutella. Indícalo en las notas del pedido.',
    ingredients: ['Dulce de leche, ganache de chocolate oscuro o Nutella'],
    allergens: ['Lácteos', 'Frutos secos (Nutella)'],
    badges: [],
    pairsWith: [
      { id: 'churro', reason: 'Un churro con dip de dulce de leche es el dúo perfecto.' },
      { id: 'mini-dona-azucar', reason: 'Una mini dona clásica + dip de Nutella = felicidad.' },
    ],
    tags: { flavors: [], occasions: [], people: [1, 1] },
  },
];

/**
 * COMBOS — Paquetes del menú real de Poche's Postres.
 * contents = lo que incluye la caja (se muestra como lista).
 * forWho   = para quién está pensado.
 */
export const COMBOS = [
  {
    id: 'combo-cata-pack',
    name: 'El Cata-Pack (Degustación)',
    price: 150,
    forWho: 'Degustación individual',
    color: 'caramel',
    image: 'img/combos/cata-pack.webp',
    emoji: '🎁',
    description: '¡No elijas uno, pruébalos todos! Nuestra selección perfecta para los que aman todo.',
    contents: [
      '2 mini donas variadas',
      '2 mini brownies húmedos y fudgy',
      '2 churros artesanales con azúcar y canela',
      '3 dips: dulce de leche, ganache de chocolate oscuro y Nutella',
    ],
    badges: ['nuevo'],
    pairsWith: [{ id: 'combo-el-antojo', reason: '¿Te quedaste con ganas? El Antojo trae mucho más para dos.' }],
    tags: { flavors: ['variado', 'chocolate', 'crujiente', 'glaseado'], occasions: ['antojo'], people: [1, 1] },
  },
  {
    id: 'combo-duo-glaseado',
    name: 'El Dúo Glaseado',
    price: 250,
    forWho: 'Para compartir de a 2 o 3',
    color: 'cream',
    image: 'img/combos/duo-glaseado.webp',
    emoji: '🎁',
    description: 'Texturas que se complementan, sabores que enamoran. El combo perfecto para cualquier ocasión especial.',
    contents: [
      '6 mini donas variadas: 2 de chocolate con chispas, 2 de dulce de leche y 2 clásicas con azúcar glass',
      '4 brownies fudge con centro húmedo',
    ],
    badges: [],
    pairsWith: [{ id: 'dip', reason: 'Agrégale un dip para acompañar las donas.' }],
    tags: { flavors: ['glaseado', 'chocolate'], occasions: ['pareja', 'reunion'], people: [2, 3] },
  },
  {
    id: 'combo-mix-crujiente',
    name: 'El Mix Crujiente',
    price: 300,
    forWho: 'Perfecto para compartir',
    color: 'caramel',
    image: 'img/combos/mix-crujiente.webp',
    emoji: '🎁',
    description: 'Variedad que encanta: mini donas suaves y churros crujientes, ideal para cualquier ocasión.',
    contents: ['6 mini donas', '8 churros', '1 topping (dip a elegir)'],
    badges: [],
    pairsWith: [{ id: 'dip', reason: '8 churros piden más de un dip: agrega otro sabor.' }],
    tags: { flavors: ['crujiente', 'glaseado', 'variado'], occasions: ['pareja', 'reunion'], people: [2, 4] },
  },
  {
    id: 'combo-duo-tentacion',
    name: 'El Dúo Tentación',
    price: 350,
    forWho: 'Para 2 o 3 personas',
    color: 'caramel',
    image: 'img/combos/duo-tentacion.webp',
    emoji: '🎁',
    description: 'Brownies con chocolate semiamargo y churros artesanales, con dos dips para elevar el nivel.',
    contents: [
      '4 mini brownies con chocolate semiamargo',
      '6 churros artesanales medianos con azúcar y canela',
      '2 dips: dulce de leche y ganache de chocolate oscuro o Nutella',
    ],
    badges: [],
    pairsWith: [{ id: 'mini-dona-chocolate', reason: 'Completa la caja con mini donas de chocolate.' }],
    tags: { flavors: ['chocolate', 'crujiente'], occasions: ['pareja', 'antojo'], people: [2, 3] },
  },
  {
    id: 'combo-el-antojo',
    name: 'Combo El Antojo',
    price: 400,
    forWho: 'Individual / parejas',
    color: 'pink',
    image: 'img/combos/el-antojo.webp',
    emoji: '🎁',
    description: 'Un poquito de todo lo que amas en una sola caja: donas, brownie, churros y dip de chocolate.',
    contents: ['6 mini donas', '4 bocaditos de brownie', '4 churros lazo medianos', '1 dip de chocolate'],
    badges: ['bestseller'],
    pairsWith: [{ id: 'dip', reason: 'Agrega un dip de dulce de leche para los churros.' }],
    tags: { flavors: ['variado', 'chocolate', 'crujiente', 'glaseado'], occasions: ['antojo', 'pareja'], people: [1, 2] },
  },
  {
    id: 'combo-compartir-dulce',
    name: 'Compartir Dulce',
    price: 750,
    forWho: 'Combo familiar / amigos',
    color: 'pink',
    image: 'img/combos/compartir-dulce.webp',
    emoji: '🎁',
    description: 'Para la junta con la familia o los amigos: tres cajas llenas de dulzura para compartir.',
    contents: ['12 mini donas variadas', '8 bocaditos de brownie', '8 churros medianos', '2 salsas a elegir'],
    badges: [],
    pairsWith: [{ id: 'combo-banquetazo', reason: '¿Son más de 8? El Banquetazo alcanza para toda la fiesta.' }],
    tags: { flavors: ['variado', 'chocolate', 'crujiente', 'glaseado'], occasions: ['reunion'], people: [4, 8] },
  },
  {
    id: 'combo-banquetazo',
    name: 'El Banquetazo',
    price: 1500,
    forWho: 'Combo fiesta / celebración',
    color: 'lilac',
    image: 'img/combos/banquetazo.webp',
    emoji: '🎉',
    description: 'El combo para celebrar en grande: mini donas, brownies, churros, salsas y toppings para personalizar.',
    contents: [
      '24 mini donas variadas',
      '16 bocaditos de brownie',
      '16 churros medianos',
      '3 salsas a elegir',
      'Toppings para personalizar',
    ],
    badges: [],
    pairsWith: [],
    tags: { flavors: ['variado', 'chocolate', 'crujiente', 'glaseado'], occasions: ['fiesta', 'reunion'], people: [9, 25] },
  },
].map((combo) => ({ ...combo, category: 'combos', isCombo: true, size: combo.forWho }));

/** Todo lo que se puede vender (productos + combos). */
export const ALL_ITEMS = [...PRODUCTS, ...COMBOS];

/**
 * Busca cualquier artículo vendible (producto o combo) por su id.
 * @param {string} id
 * @returns {object|undefined}
 */
export function findItem(id) {
  return ALL_ITEMS.find((item) => item.id === id);
}
