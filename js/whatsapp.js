/**
 * whatsapp.js — Comercio conversacional
 * ------------------------------------------------------------
 * Todos los pedidos y consultas terminan en un chat de WhatsApp.
 * WhatsApp permite abrir un chat con un mensaje ya escrito usando:
 *     https://api.whatsapp.com/send?phone=<numero>&text=<mensaje codificado>
 * encodeURIComponent() convierte espacios, tildes y emojis en un formato
 * válido para una URL.
 *
 * Nota: el atajo https://wa.me/ hace una redirección que rompe los emojis
 * "largos" (🧁, 🏠, 🙌 llegaban como "�"); por eso usamos api.whatsapp.com.
 */

import { CONFIG } from './config.js';
import { formatPrice } from './utils.js';

/**
 * Crea el enlace de WhatsApp hacia el negocio.
 * @param {string} [message] Texto que aparecerá escrito en el chat.
 * @returns {string}
 */
export function buildWhatsAppUrl(message = '') {
  const base = `https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}`;
  return message ? `${base}&text=${encodeURIComponent(message)}` : base;
}

/**
 * Mensaje para consultar por un producto (botón "Consultar").
 * @param {object} product
 */
export function buildProductInquiry(product) {
  return `¡Hola, ${CONFIG.businessName}! 👋 Me interesa *${product.name}* (${formatPrice(
    product.price,
  )}). ¿Está disponible?`;
}

/**
 * Mensaje completo del pedido que se envía desde el checkout.
 * Los asteriscos (*texto*) se ven en negrita dentro de WhatsApp.
 *
 * @param {object} summary  Resultado de getCartSummary()
 * @param {object} customer Datos del formulario
 * @param {number} deliveryFee
 */
export function buildOrderMessage(summary, customer, deliveryFee) {
  const productLines = summary.lines.map((line) => {
    let note = '';
    if (line.flashUnits > 0) note = ` (⚡ ${line.flashUnits} con precio flash)`;
    if (line.isBulkLine) note = ` (🍩 precio por volumen)`;
    return `• ${line.qty} x ${line.product.name} — ${formatPrice(line.total)}${note}`;
  });

  const isDelivery = customer.deliveryMethod === 'delivery';
  const lines = [
    `🧁 *NUEVO PEDIDO — ${CONFIG.businessName}*`,
    '',
    `*Cliente:* ${customer.name}`,
    `*Teléfono:* ${customer.phone}`,
    `*Entrega:* ${isDelivery ? '🛵 Delivery a domicilio' : '🏠 Recoger en el local'}`,
  ];

  if (isDelivery) lines.push(`*Dirección:* ${customer.address}`);

  lines.push(
    `*Fecha:* ${customer.dateLabel}`,
    `*Horario:* ${customer.timeSlot}`,
    `*Pago:* ${customer.paymentLabel}`,
    '',
    '*Productos:*',
    ...productLines,
    '',
    `Productos: ${formatPrice(summary.total)}`,
  );

  if (summary.savings > 0) lines.push(`Ahorro aplicado: -${formatPrice(summary.savings)} 🎉`);
  if (isDelivery) lines.push(`Envío: ${deliveryFee === 0 ? 'GRATIS' : formatPrice(deliveryFee)}`);

  lines.push(`*TOTAL: ${formatPrice(summary.total + deliveryFee)}*`);

  // El cupón de "Etiqueta y Gana" lo valida el negocio por WhatsApp
  // (la página no tiene servidor para verificar códigos).
  if (customer.coupon) {
    lines.push(`🎟️ *Cupón Etiqueta y Gana:* ${customer.coupon} (${CONFIG.socialPromo.discountPercent}% por validar)`);
  }

  if (customer.notes) lines.push('', `*Notas:* ${customer.notes}`);

  lines.push('', '¡Gracias! Quedo atento(a) a la confirmación. 🙌');
  return lines.join('\n');
}
