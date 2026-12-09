/**
 * catalog.js — Menú de productos
 * ------------------------------------------------------------
 * - Dibuja los botones de categorías (filtros).
 * - Dibuja la cuadrícula de tarjetas de productos.
 * - Abre la ventana (modal) con el detalle de un producto.
 */

import { CATEGORIES, PRODUCTS, findItem } from './products.js';
import { getFlashSaleState } from './pricing.js';
import { pairingsHTML } from './cross-sell.js';
import { recordView } from './personalization.js';
import { askLinkHTML, badgesHTML, bulkNoteHTML, priceHTML, productCardHTML, thumbHTML } from './templates.js';
import { $, $$, escapeHTML, joinWithY } from './utils.js';

let activeCategory = 'todos';

/** Inicializa filtros y cuadrícula. */
export function initCatalog() {
  const filters = $('#menu-filters');
  if (!filters) return;

  filters.innerHTML = CATEGORIES.map(
    (cat) => `
      <button type="button" class="chip" data-category="${cat.id}"
              aria-pressed="${cat.id === activeCategory}">
        <span aria-hidden="true">${cat.emoji}</span> ${escapeHTML(cat.label)}
      </button>`,
  ).join('');

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    $$('[data-category]', filters).forEach((b) =>
      b.setAttribute('aria-pressed', String(b === button)),
    );
    renderGrid();
  });

  renderGrid();
  initProductModal();
}

/** Dibuja (o vuelve a dibujar) las tarjetas según el filtro activo. */
export function renderGrid() {
  const grid = $('#product-grid');
  if (!grid) return;
  const visible =
    activeCategory === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);
  grid.innerHTML = visible.map((product) => productCardHTML(product)).join('');
}

/* ---------------------------------------------------------------------
 * Modal de detalle
 * Usamos el elemento nativo <dialog>: el navegador ya se encarga de
 * mostrar el fondo oscuro, cerrar con la tecla Esc y atrapar el foco.
 * ------------------------------------------------------------------- */

function initProductModal() {
  const modal = $('#product-modal');
  if (!modal) return;

  // Botones − / + de cantidad dentro del modal.
  modal.addEventListener('click', (event) => {
    const stepButton = event.target.closest('[data-modal-step]');
    if (!stepButton) return;
    const output = $('[data-modal-qty]', modal);
    const addButton = $('[data-action="add"][data-qty]', modal);
    const next = Math.max(1, Math.min(20, Number(output.textContent) + Number(stepButton.dataset.modalStep)));
    output.textContent = next;
    addButton.dataset.qty = next;
  });
}

/**
 * Abre el detalle de un producto.
 * @param {string} id
 */
export function openProductModal(id) {
  const modal = $('#product-modal');
  const product = findItem(id);
  if (!modal || !product) return;

  const flash = getFlashSaleState();
  const isFlash = flash.active && flash.productId === product.id;
  // Los combos muestran su lista de contenido; los productos, sus ingredientes.
  const facts = product.isCombo
    ? `<div><dt>Ideal para</dt><dd>${escapeHTML(product.forWho)}</dd></div>
       <div><dt>Incluye</dt><dd><ul class="facts__list">${product.contents
         .map((line) => `<li>${escapeHTML(line)}</li>`)
         .join('')}</ul></dd></div>`
    : `<div><dt>Presentación</dt><dd>${escapeHTML(product.size)}</dd></div>
       <div><dt>Ingredientes</dt><dd>${escapeHTML(product.ingredients.join(', '))}</dd></div>
       <div><dt>Alérgenos</dt><dd>${escapeHTML(product.allergens.length ? joinWithY(product.allergens) : 'Ninguno conocido')}</dd></div>`;

  $('#product-modal-content').innerHTML = `
    <div class="product-detail">
      ${thumbHTML(product, product.isCombo ? 'thumb--poster' : 'thumb--lg')}
      <div class="product-detail__info">
        ${badgesHTML(product, flash)}
        <h2 id="product-modal-title" class="product-detail__title">${escapeHTML(product.name)}</h2>
        ${priceHTML(product, flash)}
        <p>${escapeHTML(product.description)}</p>
        ${bulkNoteHTML(product)}
        <dl class="facts">${facts}</dl>
        ${
          isFlash
            ? `<p class="note note--flash">⚡ Precio flash válido para máximo ${flash.maxPerOrder} unidades por pedido.</p>`
            : ''
        }
        <div class="product-detail__actions">
          <div class="stepper" role="group" aria-label="Cantidad">
            <button type="button" class="stepper__btn" data-modal-step="-1" aria-label="Quitar uno">−</button>
            <output class="stepper__value" data-modal-qty aria-live="polite">1</output>
            <button type="button" class="stepper__btn" data-modal-step="1" aria-label="Agregar uno">+</button>
          </div>
          <button type="button" class="btn btn--primary" data-action="add" data-id="${product.id}" data-qty="1">
            🛒 Agregar al carrito
          </button>
          ${askLinkHTML(product, { label: '💬 Consultar', className: 'btn btn--ghost' })}
        </div>
      </div>
    </div>
    ${pairingsHTML(product.id)}`;

  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  recordView(product.id);
}
