/**
 * cart-ui.js — Carrito lateral (interfaz)
 * ------------------------------------------------------------
 * cart.js guarda los DATOS del carrito; este archivo solo los DIBUJA:
 * lista de productos, cantidades, ahorro, barra de envío gratis,
 * sugerencias de venta cruzada y botón para finalizar el pedido.
 */

import { CONFIG } from './config.js';
import { getItems, onCartChange } from './cart.js';
import { getCartSummary } from './pricing.js';
import { cartSuggestionsHTML } from './cross-sell.js';
import { thumbHTML } from './templates.js';
import { $, $$, escapeHTML, formatPrice } from './utils.js';

let drawer;

/** Abre el carrito lateral. */
export function openCart() {
  if (drawer && !drawer.open) drawer.showModal();
}

/** Cierra el carrito lateral. */
export function closeCart() {
  drawer?.close();
}

function lineHTML(line) {
  const { product, qty } = line;
  return `
    <li class="cart-line">
      ${thumbHTML(product, 'thumb--sm')}
      <div class="cart-line__info">
        <p class="cart-line__name">${escapeHTML(product.name)}</p>
        ${line.flashUnits ? `<p class="cart-line__note">⚡ ${line.flashUnits} con precio flash</p>` : ''}
        ${line.isBulkLine ? `<p class="cart-line__note">🍩 Precio por volumen: ${formatPrice(CONFIG.bulkDonuts.unitPrice)} c/u</p>` : ''}
        <div class="stepper stepper--sm" role="group" aria-label="Cantidad de ${escapeHTML(product.name)}">
          <button type="button" class="stepper__btn" data-action="qty" data-id="${product.id}" data-delta="-1" aria-label="Quitar uno">−</button>
          <span class="stepper__value">${qty}</span>
          <button type="button" class="stepper__btn" data-action="qty" data-id="${product.id}" data-delta="1" aria-label="Agregar uno">+</button>
        </div>
      </div>
      <div class="cart-line__side">
        ${line.savings > 0 ? `<s class="price__old">${formatPrice(line.regularTotal)}</s>` : ''}
        <span class="cart-line__total">${formatPrice(line.total)}</span>
        <button type="button" class="link-btn" data-action="remove" data-id="${product.id}">Quitar</button>
      </div>
    </li>`;
}

function freeDeliveryHTML(summary) {
  const progress = Math.min(100, Math.round((summary.total / CONFIG.freeDeliveryFrom) * 100));
  const text =
    summary.freeDeliveryRemaining > 0
      ? `Te faltan <strong>${formatPrice(summary.freeDeliveryRemaining)}</strong> para el envío GRATIS 🛵`
      : '🎉 ¡Tienes envío GRATIS!';
  return `
    <div class="progress-card">
      <p>${text}</p>
      <div class="stock__bar stock__bar--lilac" aria-hidden="true"><span style="width:${progress}%"></span></div>
    </div>`;
}

/**
 * Venta por volumen: si el cliente lleva algunas mini donas, le mostramos
 * cuántas le faltan para que cada una le salga más barata.
 */
function bulkHTML(summary) {
  const { minQty, unitPrice } = CONFIG.bulkDonuts;
  if (summary.bulkUnits === 0) return '';
  const progress = Math.min(100, Math.round((summary.bulkUnits / minQty) * 100));
  const text = summary.bulkActive
    ? `🎉 ¡Precio por volumen activado! Cada mini dona a <strong>${formatPrice(unitPrice)}</strong>`
    : `🍩 Agrega <strong>${summary.bulkRemaining} mini donas más</strong> y cada una te sale a ${formatPrice(unitPrice)}`;
  return `
    <div class="progress-card progress-card--pink">
      <p>${text}</p>
      <div class="stock__bar stock__bar--pink" aria-hidden="true"><span style="width:${progress}%"></span></div>
    </div>`;
}

/** Dibuja el contenido del carrito y actualiza los contadores del menú. */
export function renderCart() {
  const items = getItems();
  const summary = getCartSummary(items);

  $$('[data-cart-count]').forEach((el) => {
    el.textContent = summary.count;
    el.hidden = summary.count === 0;
  });
  $$('[data-cart-total]').forEach((el) => {
    el.textContent = formatPrice(summary.total);
  });
  document.body.classList.toggle('has-cart-items', summary.count > 0);

  if (!drawer) return;
  const body = $('#cart-body', drawer);
  const footer = $('#cart-footer', drawer);

  if (!summary.lines.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <p class="cart-empty__emoji" aria-hidden="true">🛒</p>
        <p><strong>Tu carrito está vacío</strong></p>
        <p>¡Seguro hay un postre esperándote!</p>
        <a href="#menu" class="btn btn--primary" data-action="close-dialog">Ver el menú</a>
      </div>`;
    footer.hidden = true;
    return;
  }

  body.innerHTML = `
    ${freeDeliveryHTML(summary)}
    ${bulkHTML(summary)}
    <ul class="cart-lines">${summary.lines.map(lineHTML).join('')}</ul>
    ${cartSuggestionsHTML(items)}`;

  footer.hidden = false;
  footer.innerHTML = `
    <dl class="cart-totals">
      ${
        summary.savings > 0
          ? `<div><dt>Precio regular</dt><dd><s>${formatPrice(summary.subtotalRegular)}</s></dd></div>
             <div class="cart-totals__savings"><dt>Tu ahorro</dt><dd>-${formatPrice(summary.savings)}</dd></div>`
          : ''
      }
      <div class="cart-totals__total"><dt>Total</dt><dd>${formatPrice(summary.total)}</dd></div>
    </dl>
    <p class="cart-footer__note">El envío se calcula en el siguiente paso.</p>
    <a href="checkout.html" class="btn btn--primary btn--lg btn--block">Finalizar pedido →</a>
    <button type="button" class="link-btn" data-action="clear-cart">Vaciar carrito</button>`;
}

/** Prepara el carrito lateral. */
export function initCartUI() {
  drawer = $('#cart-drawer');
  renderCart();
  onCartChange(renderCart);
}
