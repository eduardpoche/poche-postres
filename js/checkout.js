/**
 * checkout.js — Punto de entrada de checkout.html
 * ------------------------------------------------------------
 * 1. Muestra el resumen del pedido (leído del carrito en localStorage).
 * 2. Valida el formulario de datos del cliente.
 * 3. Arma el mensaje y abre WhatsApp con el pedido listo para enviar.
 *
 * Validación: usamos la validación nativa de HTML (required, pattern,
 * minlength, min…) y solo personalizamos los mensajes en español.
 */

import { CONFIG } from './config.js';
import { clearCart, getItems } from './cart.js';
import { getCartSummary, getDeliveryFee } from './pricing.js';
import { thumbHTML } from './templates.js';
import { buildOrderMessage, buildWhatsAppUrl } from './whatsapp.js';
import { applyConfigToPage, initNav } from './site.js';
import { $, $$, escapeHTML, formatDate, formatPrice, readStorage, writeStorage } from './utils.js';

const CUSTOMER_KEY = 'poche_customer_v1';
const form = $('#checkout-form');

/** Fecha de hoy en formato AAAA-MM-DD (hora local), para el atributo min. */
function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

/** Método de entrega elegido: 'delivery' o 'pickup'. */
function getDeliveryMethod() {
  return form.elements.deliveryMethod.value || 'delivery';
}

/* ---------------------------- Resumen ----------------------------- */

function renderSummary() {
  const summary = getCartSummary(getItems());
  const fee = getDeliveryFee(summary.total, getDeliveryMethod());

  $('#summary-lines').innerHTML = summary.lines
    .map(
      (line) => `
      <li class="summary-line">
        ${thumbHTML(line.product, 'thumb--sm')}
        <div>
          <p class="summary-line__name">${line.qty} × ${escapeHTML(line.product.name)}</p>
          ${line.flashUnits ? `<p class="cart-line__note">⚡ ${line.flashUnits} con precio flash</p>` : ''}
          ${line.isBulkLine ? '<p class="cart-line__note">🍩 Precio por volumen</p>' : ''}
        </div>
        <span class="summary-line__total">${formatPrice(line.total)}</span>
      </li>`,
    )
    .join('');

  const feeText = getDeliveryMethod() === 'pickup' ? 'No aplica' : fee === 0 ? 'GRATIS 🎉' : formatPrice(fee);

  $('#summary-totals').innerHTML = `
    <div><dt>Productos</dt><dd>${formatPrice(summary.total)}</dd></div>
    ${summary.savings > 0 ? `<div class="cart-totals__savings"><dt>Ahorro aplicado</dt><dd>-${formatPrice(summary.savings)}</dd></div>` : ''}
    <div><dt>Envío</dt><dd>${feeText}</dd></div>
    <div class="cart-totals__total"><dt>Total</dt><dd>${formatPrice(summary.total + fee)}</dd></div>`;

  return { summary, fee };
}

/* ---------------------- Formulario y validación ---------------------- */

/** Mensaje de error en español según el tipo de problema. */
function errorMessageFor(field) {
  const v = field.validity;
  if (v.valueMissing) return field.dataset.errorRequired || 'Este campo es obligatorio.';
  if (v.tooShort) return `Escribe al menos ${field.minLength} caracteres.`;
  if (v.patternMismatch) return field.dataset.errorPattern || 'El formato no es válido.';
  if (v.rangeUnderflow) return 'Elige una fecha a partir de hoy.';
  return 'Revisa este campo.';
}

/** Muestra u oculta el error de un campo. Devuelve true si es válido. */
function validateField(field) {
  const wrapper = field.closest('.field');
  const errorEl = wrapper?.querySelector('.field__error');
  const valid = field.checkValidity();
  field.setAttribute('aria-invalid', String(!valid));
  if (errorEl) errorEl.textContent = valid ? '' : errorMessageFor(field);
  return valid;
}

/** La dirección solo es obligatoria si el cliente eligió delivery. */
function toggleAddress() {
  const isDelivery = getDeliveryMethod() === 'delivery';
  const address = form.elements.address;
  $('#address-field').hidden = !isDelivery;
  address.required = isDelivery;
  if (!isDelivery) validateField(address);
}

/** Crea los radio buttons de pago y las opciones de horario desde config.js. */
function buildDynamicFields() {
  $('#payment-options').innerHTML = CONFIG.paymentMethods
    .map(
      (method, index) => `
      <label class="option-card">
        <input type="radio" name="payment" value="${method.id}" ${index === 0 ? 'checked' : ''} required>
        <span>${method.emoji} ${escapeHTML(method.label)}</span>
      </label>`,
    )
    .join('');

  const select = form.elements.timeSlot;
  CONFIG.timeSlots.forEach((slot) => select.add(new Option(slot, slot)));

  form.elements.date.min = todayISO();
}

/** Rellena el formulario con los datos de la última compra (personalización). */
function prefillCustomer() {
  const saved = readStorage(CUSTOMER_KEY, null);
  if (!saved) return;
  ['name', 'phone', 'address'].forEach((key) => {
    if (saved[key]) form.elements[key].value = saved[key];
  });
}

/** Lee los datos del formulario en un objeto. */
function readCustomer() {
  const data = Object.fromEntries(new FormData(form));
  const payment = CONFIG.paymentMethods.find((m) => m.id === data.payment);
  const date = new Date(`${data.date}T00:00:00`);
  return {
    name: data.name.trim(),
    phone: data.phone.trim(),
    deliveryMethod: data.deliveryMethod,
    address: (data.address || '').trim(),
    dateLabel: formatDate(date),
    timeSlot: data.timeSlot,
    paymentLabel: payment ? payment.label : data.payment,
    coupon: (data.coupon || '').trim().toUpperCase(),
    notes: (data.notes || '').trim(),
  };
}

function onSubmit(event) {
  event.preventDefault();

  const fields = $$('input, select, textarea', form).filter((f) => f.name && f.type !== 'radio');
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
  window.open(url, '_blank', 'noopener');

  // Pantalla de confirmación
  $('#checkout-layout').hidden = true;
  const confirmation = $('#confirmation');
  confirmation.hidden = false;
  $('#confirmation-wa').href = url;
  $('#confirmation-name').textContent = customer.name.split(' ')[0];
  confirmation.focus();
}

function init() {
  applyConfigToPage();
  initNav();

  if (!getItems().length) {
    $('#checkout-layout').hidden = true;
    $('#checkout-empty').hidden = false;
    return;
  }

  buildDynamicFields();
  prefillCustomer();
  toggleAddress();
  renderSummary();

  form.addEventListener('change', (event) => {
    if (event.target.name === 'deliveryMethod') {
      toggleAddress();
      renderSummary();
    }
  });
  // Valida cada campo al salir de él (blur) para dar retroalimentación inmediata.
  form.addEventListener('focusout', (event) => {
    if (event.target.matches('input:not([type="radio"]), select, textarea')) validateField(event.target);
  });
  form.addEventListener('submit', onSubmit);

  $('#confirmation-done').addEventListener('click', () => {
    clearCart();
    window.location.href = 'index.html';
  });
}

init();
