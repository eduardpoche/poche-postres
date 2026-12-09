/**
 * templates.js — Piezas de HTML reutilizables
 * ------------------------------------------------------------
 * Funciones que reciben un producto y devuelven un texto HTML.
 * Las usan el catálogo, la venta cruzada, el asistente y las
 * recomendaciones, así todas las tarjetas se ven iguales.
 *
 * Importante: todo texto que venga de datos pasa por escapeHTML().
 */

import { CONFIG } from './config.js';
import { escapeHTML, formatPrice } from './utils.js';
import { getFlashSaleState } from './pricing.js';
import { buildProductInquiry, buildWhatsAppUrl } from './whatsapp.js';

/** Etiquetas visuales que se pueden usar en products.js -> badges. */
export const BADGES = {
  bestseller: { label: '⭐ Más vendido', className: 'badge--yellow' },
  nuevo: { label: '✨ Nuevo', className: 'badge--caramel' },
  promo: { label: '🎉 Promo', className: 'badge--lilac' },
};

/** Aviso del precio por volumen (solo en productos de la categoría de mini donas). */
export function bulkNoteHTML(item) {
  const { category, minQty, unitPrice } = CONFIG.bulkDonuts;
  if (item.category !== category) return '';
  return `<p class="bulk-note">🍩 Desde ${minQty} mini donas: <strong>${formatPrice(unitPrice)} c/u</strong></p>`;
}

/**
 * Imagen del producto: emoji sobre fondo de color y, si existe, la foto encima.
 * @param {object} item
 * @param {string} [extraClass]
 */
export function thumbHTML(item, extraClass = '') {
  const photo = item.image
    ? `<img class="thumb__img" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">`
    : '';
  return `
    <div class="thumb thumb--${item.color} ${item.isCombo ? 'thumb--combo' : ''} ${extraClass}">
      <span class="thumb__emoji" aria-hidden="true">${item.emoji}</span>
      ${photo}
    </div>`;
}

/** Badges del producto (+ badge de oferta flash si aplica). */
export function badgesHTML(item, flash = getFlashSaleState()) {
  const badges = (item.badges || [])
    .filter((key) => BADGES[key])
    .map((key) => `<span class="badge ${BADGES[key].className}">${BADGES[key].label}</span>`);

  if (flash.active && flash.productId === item.id) {
    badges.unshift(`<span class="badge badge--flash">⚡ -${flash.discountPercent}% hoy</span>`);
  }
  return badges.length ? `<div class="badges">${badges.join('')}</div>` : '';
}

/**
 * Precio con descuento tachado cuando aplica (oferta flash o combo).
 * @param {object} item
 */
export function priceHTML(item, flash = getFlashSaleState()) {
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

/** Enlace "Consultar por WhatsApp" para un producto. */
export function askLinkHTML(item, { label = '💬', className = 'btn btn--ghost btn--icon' } = {}) {
  const url = buildWhatsAppUrl(buildProductInquiry(item));
  return `<a class="${className}" href="${escapeHTML(url)}" target="_blank" rel="noopener"
            aria-label="Consultar por WhatsApp sobre ${escapeHTML(item.name)}" title="Consultar por WhatsApp">${label}</a>`;
}

/**
 * Tarjeta completa de producto (catálogo, asistente, recomendaciones).
 * @param {object} item
 * @param {{reason?: string}} [options] reason = texto "por qué te lo recomendamos"
 * El nombre del botón de la foto va en texto oculto (no en aria-label) para
 * que incluya también el texto visible de los badges (regla de accesibilidad).
 */
export function productCardHTML(item, { reason = '' } = {}) {
  const flash = getFlashSaleState();
  const servings = item.servings > 1 ? ` · ${item.servings} porciones` : '';
  return `
    <article class="product-card">
      <button type="button" class="product-card__media" data-action="open" data-id="${item.id}">
        <span class="visually-hidden">Ver detalles de ${escapeHTML(item.name)}</span>
        ${thumbHTML(item)}
        ${badgesHTML(item, flash)}
      </button>
      <div class="product-card__body">
        <h3 class="product-card__title">${escapeHTML(item.name)}</h3>
        <p class="product-card__meta">${escapeHTML(item.size)}${servings}</p>
        <p class="product-card__desc">${escapeHTML(item.description)}</p>
        ${bulkNoteHTML(item)}
        ${reason ? `<p class="product-card__reason">💡 ${escapeHTML(reason)}</p>` : ''}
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

/**
 * Tarjeta pequeña para venta cruzada ("Combina perfecto con…").
 * @param {object} item
 * @param {string} reason Por qué combina con el producto principal.
 */
export function miniCardHTML(item, reason) {
  return `
    <div class="mini-card">
      ${thumbHTML(item, 'thumb--sm')}
      <div class="mini-card__info">
        <p class="mini-card__name">${escapeHTML(item.name)}</p>
        <p class="mini-card__reason">${escapeHTML(reason)}</p>
        ${priceHTML(item)}
      </div>
      <button type="button" class="btn btn--secondary btn--sm" data-action="add" data-id="${item.id}"
              aria-label="Agregar ${escapeHTML(item.name)} al carrito">+ Agregar</button>
    </div>`;
}
