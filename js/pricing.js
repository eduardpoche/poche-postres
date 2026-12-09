/**
 * pricing.js — Cálculo de precios
 * ------------------------------------------------------------
 * Toda la "matemática" de la tienda está aquí, en un solo lugar:
 *  - ¿La oferta flash está activa? ¿Cuánto falta para que termine?
 *  - ¿Cuánto cuesta cada línea del carrito (con descuento flash o por volumen)?
 *  - ¿Cuál es el total, el ahorro y el costo de envío?
 *
 * Tenerlo separado de la interfaz (HTML) facilita revisar que las cuentas
 * estén bien sin mezclarse con el diseño.
 */

import { CONFIG } from './config.js';
import { findItem } from './products.js';

/**
 * Calcula cuándo termina la oferta flash.
 * @param {Date} now
 * @returns {Date}
 */
function getFlashEnd(now) {
  const { mode, endsAt } = CONFIG.flashSale;
  if (mode === 'fixed' && endsAt) return new Date(endsAt);

  // Modo "daily": termina hoy a las 23:59:59.
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end;
}

/**
 * Devuelve el estado actual de la oferta flash.
 * @param {Date} [now] Momento a evaluar (por defecto, ahora mismo).
 */
export function getFlashSaleState(now = new Date()) {
  const sale = CONFIG.flashSale;
  const product = findItem(sale.productId);
  const endsAt = getFlashEnd(now);
  const startsAt = sale.mode === 'fixed' && sale.startsAt ? new Date(sale.startsAt) : null;

  const active =
    sale.enabled && Boolean(product) && now < endsAt && (!startsAt || now >= startsAt);

  const oldPrice = product ? product.price : 0;
  const salePrice = Math.round(oldPrice * (1 - sale.discountPercent / 100));

  return {
    ...sale,
    product,
    active,
    endsAt,
    oldPrice,
    salePrice,
    msLeft: Math.max(0, endsAt - now),
  };
}

/**
 * Cuántas mini donas hay en el carrito (sumando todos los sabores).
 * @param {{id: string, qty: number}[]} items
 */
export function countBulkUnits(items) {
  const { category } = CONFIG.bulkDonuts;
  return items.reduce((sum, item) => {
    const product = findItem(item.id);
    return product?.category === category ? sum + item.qty : sum;
  }, 0);
}

/**
 * ¿Aplica el precio por volumen? (ej. 15 mini donas o más → RD$10 c/u)
 * @param {number} bulkUnits Resultado de countBulkUnits()
 */
export function isBulkActive(bulkUnits) {
  return bulkUnits >= CONFIG.bulkDonuts.minQty;
}

/**
 * Calcula el precio de una línea del carrito.
 * - Oferta flash: solo las primeras `maxPerOrder` unidades llevan descuento.
 * - Precio por volumen: si hay suficientes mini donas en total, cada
 *   mini dona cuesta `CONFIG.bulkDonuts.unitPrice`.
 *
 * @param {{id: string, qty: number}} item
 * @param {object} flash Resultado de getFlashSaleState()
 * @param {boolean} [bulkActive=false] Si aplica el precio por volumen.
 */
export function getLinePricing(item, flash = getFlashSaleState(), bulkActive = false) {
  const product = findItem(item.id);
  if (!product) return null;

  const isBulkLine = bulkActive && product.category === CONFIG.bulkDonuts.category;
  const unitPrice = isBulkLine ? CONFIG.bulkDonuts.unitPrice : product.price;

  const flashUnits =
    flash.active && flash.productId === item.id ? Math.min(item.qty, flash.maxPerOrder) : 0;

  const regularTotal = product.price * item.qty;
  const total = flashUnits * flash.salePrice + (item.qty - flashUnits) * unitPrice;

  return {
    product,
    qty: item.qty,
    flashUnits,
    isBulkLine,
    regularTotal,
    total,
    savings: regularTotal - total,
  };
}

/**
 * Resume el carrito completo.
 * @param {{id: string, qty: number}[]} items
 */
export function getCartSummary(items) {
  const flash = getFlashSaleState();
  const bulkUnits = countBulkUnits(items);
  const bulkActive = isBulkActive(bulkUnits);
  const lines = items.map((item) => getLinePricing(item, flash, bulkActive)).filter(Boolean);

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
    freeDeliveryRemaining: Math.max(0, CONFIG.freeDeliveryFrom - total),
  };
}

/**
 * Costo de envío según el total y el método de entrega.
 * @param {number} total
 * @param {'delivery'|'pickup'} method
 */
export function getDeliveryFee(total, method) {
  if (method !== 'delivery') return 0;
  return total >= CONFIG.freeDeliveryFrom ? 0 : CONFIG.deliveryFee;
}
