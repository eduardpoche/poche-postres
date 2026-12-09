/**
 * cross-sell.js — Venta cruzada (cross-selling)
 * ------------------------------------------------------------
 * Venta cruzada = ofrecer productos COMPLEMENTARIOS al que el cliente ya
 * quiere comprar, explicando por qué combinan. Aquí se usa en 3 lugares:
 *   1. En el detalle de un producto: "Combina perfecto con…"
 *   2. Dentro del carrito: "¿Le agregas…?"
 *   3. En la sección de Combos: cajas que juntan productos que combinan.
 *
 * Las relaciones vienen de products.js -> pairsWith.
 */

import { COMBOS, findItem } from './products.js';
import { badgesHTML, miniCardHTML, priceHTML, thumbHTML } from './templates.js';
import { $, escapeHTML } from './utils.js';

/**
 * Productos que combinan con uno dado.
 * @param {string} productId
 * @returns {{product: object, reason: string}[]}
 */
export function getPairings(productId) {
  const item = findItem(productId);
  return (item?.pairsWith || [])
    .map((pair) => ({ product: findItem(pair.id), reason: pair.reason }))
    .filter((pair) => pair.product);
}

/** Bloque "Combina perfecto con…" para el modal de producto. */
export function pairingsHTML(productId) {
  const pairs = getPairings(productId);
  if (!pairs.length) return '';
  return `
    <section class="pairings" aria-labelledby="pairings-title">
      <h3 id="pairings-title" class="pairings__title">🤝 Combina perfecto con…</h3>
      <div class="pairings__list">
        ${pairs.map((pair) => miniCardHTML(pair.product, pair.reason)).join('')}
      </div>
    </section>`;
}

/**
 * Sugerencias para el carrito: complementos de lo que ya hay en él,
 * sin repetir productos que el cliente ya agregó.
 * @param {{id: string}[]} cartItems
 * @param {number} [limit=2]
 */
export function getCartSuggestions(cartItems, limit = 2) {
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

/** HTML de la lista de sugerencias dentro del carrito. */
export function cartSuggestionsHTML(cartItems) {
  const suggestions = getCartSuggestions(cartItems);
  if (!suggestions.length) return '';
  return `
    <section class="cart-suggestions" aria-labelledby="cart-suggestions-title">
      <h3 id="cart-suggestions-title" class="cart-suggestions__title">✨ ¿Le agregas…?</h3>
      ${suggestions.map((s) => miniCardHTML(s.product, s.reason)).join('')}
    </section>`;
}

/* ----------------------------- Combos ------------------------------ */

// El nombre del botón de la foto va en texto oculto (no en aria-label) para que
// incluya también el texto visible de los badges (regla de accesibilidad).
function comboCardHTML(combo) {
  return `
    <article class="combo-card combo-card--${combo.color}">
      <button type="button" class="combo-card__media" data-action="open" data-id="${combo.id}">
        <span class="visually-hidden">Ver detalles de ${escapeHTML(combo.name)}</span>
        ${thumbHTML(combo)}
        ${badgesHTML(combo)}
      </button>
      <div class="combo-card__body">
        <p class="combo-card__for">${escapeHTML(combo.forWho)}</p>
        <h3 class="combo-card__title">${escapeHTML(combo.name)}</h3>
        <ul class="combo-card__items">
          ${combo.contents.map((line) => `<li>${escapeHTML(line)}</li>`).join('')}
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

/** Dibuja la sección de combos. */
export function initCombos() {
  const grid = $('#combos-grid');
  if (!grid) return;
  grid.innerHTML = COMBOS.map(comboCardHTML).join('');
}
