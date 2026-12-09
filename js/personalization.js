/**
 * personalization.js — Personalización
 * ------------------------------------------------------------
 * Tendencia del e-commerce: mostrar a cada cliente productos según SU
 * comportamiento. Aquí guardamos (en el navegador del cliente) qué postres
 * ha mirado y qué tiene en el carrito, y con eso armamos:
 *   - "Vistos recientemente"
 *   - "Recomendado para ti" (complementos de lo que le interesó)
 * Si todavía no hay historial, mostramos los más vendidos.
 */

import { ALL_ITEMS, findItem } from './products.js';
import { getItems, onCartChange } from './cart.js';
import { productCardHTML } from './templates.js';
import { $, escapeHTML, readStorage, writeStorage } from './utils.js';

const STORAGE_KEY = 'poche_viewed_v1';
const MAX_VIEWED = 8;
const VIEWED_EVENT = 'poche:viewed';

/** Lista de ids vistos, del más reciente al más antiguo. */
export function getViewed() {
  const saved = readStorage(STORAGE_KEY, []);
  return Array.isArray(saved) ? saved.filter((id) => findItem(id)) : [];
}

/**
 * Registra que el cliente vio un producto.
 * @param {string} id
 */
export function recordView(id) {
  const viewed = [id, ...getViewed().filter((v) => v !== id)].slice(0, MAX_VIEWED);
  writeStorage(STORAGE_KEY, viewed);
  document.dispatchEvent(new CustomEvent(VIEWED_EVENT));
}

/**
 * Calcula recomendaciones personalizadas.
 * Cada producto relacionado (pairsWith) con lo visto o en el carrito suma
 * un punto; se ordenan por puntos. Se completan con los más vendidos.
 * @param {number} [limit=4]
 */
export function getRecommendations(limit = 4) {
  const cartIds = getItems().map((item) => item.id);
  const seeds = [...new Set([...cartIds, ...getViewed()])];
  const scores = new Map();
  const reasons = new Map();

  seeds.forEach((seedId) => {
    const seed = findItem(seedId);
    (seed?.pairsWith || []).forEach((pair) => {
      if (cartIds.includes(pair.id)) return;
      scores.set(pair.id, (scores.get(pair.id) || 0) + 1);
      if (!reasons.has(pair.id)) reasons.set(pair.id, `Porque te interesó ${seed.name}. ${pair.reason}`);
    });
  });

  const recommended = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => ({ product: findItem(id), reason: reasons.get(id) }))
    .filter((rec) => rec.product);

  ALL_ITEMS.filter((p) => p.badges.includes('bestseller')).forEach((product) => {
    const exists = recommended.some((rec) => rec.product.id === product.id);
    if (!exists && !cartIds.includes(product.id)) {
      recommended.push({ product, reason: 'De los más pedidos por nuestros clientes.' });
    }
  });

  return { personalized: seeds.length > 0, items: recommended.slice(0, limit) };
}

function render() {
  const grid = $('#recommended-grid');
  if (!grid) return;

  const { personalized, items } = getRecommendations();
  $('#para-ti-title').textContent = personalized ? 'Recomendado para ti' : 'Los favoritos de la casa';
  $('#para-ti-lead').textContent = personalized
    ? 'Elegidos según los postres que has mirado y lo que llevas en tu carrito.'
    : 'Todavía no te conocemos: empieza por lo que más piden nuestros clientes.';

  grid.innerHTML = items.map((rec) => productCardHTML(rec.product, { reason: rec.reason })).join('');

  const viewedWrap = $('#viewed-wrap');
  const viewed = getViewed();
  viewedWrap.hidden = viewed.length === 0;
  $('#viewed-list').innerHTML = viewed
    .map((id) => {
      const item = findItem(id);
      return `<li><button type="button" class="chip" data-action="open" data-id="${id}">
                <span aria-hidden="true">${item.emoji}</span> ${escapeHTML(item.name)}
              </button></li>`;
    })
    .join('');
}

/** Dibuja la sección y la mantiene actualizada. */
export function initPersonalization() {
  render();
  onCartChange(render);
  document.addEventListener(VIEWED_EVENT, render);
}
