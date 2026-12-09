/**
 * flash-sale.js — Venta flash (oferta por tiempo limitado)
 * ------------------------------------------------------------
 * Muestra: producto, precio anterior, precio promocional, % de descuento,
 * cuenta regresiva, unidades restantes y condiciones de la oferta.
 *
 * La cuenta regresiva se actualiza cada segundo con setInterval.
 * Cuando la oferta termina, se avisa al resto de la página (onStatusChange)
 * para que el carrito y el catálogo vuelvan al precio normal.
 */

import { getFlashSaleState } from './pricing.js';
import { thumbHTML } from './templates.js';
import { $, escapeHTML, formatDate, formatPrice } from './utils.js';

// Solo la hora; la fecha se muestra como DD/MM/AAAA con formatDate().
const timeFormatter = new Intl.DateTimeFormat('es-DO', { hour: 'numeric', minute: '2-digit' });

/** Agrega un cero a la izquierda: 5 -> "05". */
const pad = (n) => String(n).padStart(2, '0');

function activeHTML(sale) {
  const { product } = sale;
  const stockPercent = Math.round((sale.unitsLeft / sale.totalUnits) * 100);
  const title = sale.mode === 'daily' ? 'Oferta del día' : 'Oferta flash';

  return `
    <div class="flash">
      <div class="flash__media">
        ${thumbHTML(product, 'thumb--lg')}
        <span class="flash__bubble" aria-hidden="true">-${sale.discountPercent}%</span>
      </div>

      <div class="flash__content">
        <p class="flash__eyebrow">⚡ ${title} · ¡Tiempo limitado!</p>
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
          <p class="stock__text">🔥 ¡Quedan solo <strong>${sale.unitsLeft}</strong> de ${sale.totalUnits} unidades!</p>
          <div class="stock__bar" aria-hidden="true"><span style="width: ${stockPercent}%"></span></div>
        </div>

        <details class="flash__conditions">
          <summary>Condiciones de la oferta</summary>
          <ul>
            <li>Válida hasta el <strong>${formatDate(sale.endsAt)} a las ${timeFormatter.format(sale.endsAt)}</strong> o hasta agotar existencias.</li>
            <li>Descuento del ${sale.discountPercent}% aplicado a un máximo de ${sale.maxPerOrder} unidades por pedido.</li>
            <li>El descuento se aplica automáticamente en el carrito.</li>
            <li>No acumulable con otras promociones o combos.</li>
          </ul>
        </details>

        <div class="flash__actions">
          <button type="button" class="btn btn--primary btn--lg" data-action="add" data-id="${product.id}">
            ⚡ Aprovechar oferta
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
      <p class="flash__eyebrow">⏰ Oferta finalizada</p>
      <h3 class="flash__title">¡Esta oferta ya terminó!</h3>
      <p>Síguenos en redes para enterarte primero de la próxima venta flash.</p>
    </div>`;
}

/** Actualiza solo los números del contador (sin redibujar todo). */
function updateTimer(root, msLeft) {
  const totalSeconds = Math.floor(msLeft / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const set = (key, value) => {
    const el = $(`[data-timer="${key}"]`, root);
    if (el) el.textContent = pad(value);
  };
  set('h', hours);
  set('m', minutes);
  set('s', seconds);
}

/**
 * Inicia la sección de oferta flash.
 * @param {{onStatusChange?: () => void}} [options]
 */
export function initFlashSale({ onStatusChange } = {}) {
  const root = $('#flash-sale-root');
  if (!root) return;

  let wasActive = null;
  let lastEnd = null;

  const tick = () => {
    const sale = getFlashSaleState();
    // En modo "daily" la fecha de cierre cambia a medianoche: la oferta se
    // reinicia sola y la tarjeta se vuelve a dibujar con la fecha nueva,
    // aunque la página haya quedado abierta desde el día anterior.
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
  setInterval(tick, 1000);
}
