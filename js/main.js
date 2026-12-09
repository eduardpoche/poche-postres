/**
 * main.js — Punto de entrada de index.html
 * ------------------------------------------------------------
 * Este archivo solo "arranca" cada módulo y maneja los clics.
 *
 * Delegación de eventos: en vez de poner un addEventListener en cada botón
 * (¡hay decenas y se redibujan!), escuchamos los clics en todo el documento
 * y revisamos el atributo data-action del botón presionado:
 *
 *   <button data-action="add" data-id="brownie-fudge">Agregar</button>
 *
 * Para agregar una acción nueva, añade un "case" en handleAction().
 */

import { CONFIG } from './config.js';
import { findItem } from './products.js';
import { addItem, clearCart, getQty, removeItem, setQty } from './cart.js';
import { initCartUI, openCart, renderCart } from './cart-ui.js';
import { initCatalog, openProductModal, renderGrid } from './catalog.js';
import { initCombos } from './cross-sell.js';
import { initFlashSale } from './flash-sale.js';
import { initPersonalization } from './personalization.js';
import { initAssistant } from './assistant.js';
import { applyConfigToPage, initNav, initReveal } from './site.js';
import { $$, showToast } from './utils.js';

/** Compartir la tienda (redes sociales). */
async function sharePage() {
  const data = {
    title: CONFIG.businessName,
    text: `¡Mira los postres de ${CONFIG.businessName}! 🧁`,
    url: window.location.href,
  };
  // Web Share API: abre el menú nativo de compartir del celular.
  if (navigator.share) {
    try {
      await navigator.share(data);
    } catch {
      /* El usuario canceló: no hacemos nada. */
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(data.url);
    showToast('🔗 Enlace copiado. ¡Compártelo con tus amigos!');
  } catch {
    showToast('No se pudo copiar el enlace.');
  }
}

/** Reacciona a cualquier clic en un elemento con data-action. */
function handleAction(event) {
  const target = event.target.closest('[data-action]');
  if (!target) return;

  const { action, id } = target.dataset;

  switch (action) {
    case 'add': {
      const qty = Number(target.dataset.qty) || 1;
      addItem(id, qty);
      showToast(`🛒 ${findItem(id)?.name} agregado al carrito`);
      $$('.cart-button').forEach((btn) => {
        btn.classList.remove('is-bumping');
        void btn.offsetWidth; // Reinicia la animación
        btn.classList.add('is-bumping');
      });
      break;
    }
    case 'open':
      openProductModal(id);
      break;
    case 'open-cart':
      openCart();
      break;
    case 'qty':
      setQty(id, getQty(id) + Number(target.dataset.delta));
      break;
    case 'remove':
      removeItem(id);
      break;
    case 'clear-cart':
      if (window.confirm('¿Seguro que quieres vaciar el carrito?')) clearCart();
      break;
    case 'close-dialog':
      target.closest('dialog')?.close();
      break;
    case 'share':
      sharePage();
      break;
    case 'filter':
      // Activa un filtro del menú y baja hasta los productos.
      document.querySelector(`[data-category="${id}"]`)?.click();
      document.getElementById('menu-filters')?.scrollIntoView({ behavior: 'smooth' });
      break;
    default:
      break;
  }
}

/** Si cambia el estado de la oferta flash, se recalculan los precios. */
function refreshPrices() {
  renderGrid();
  renderCart();
}

function init() {
  applyConfigToPage();
  initNav();
  initCatalog();
  initCombos();
  initFlashSale({ onStatusChange: refreshPrices });
  initAssistant();
  initPersonalization();
  initCartUI();
  initReveal();

  document.addEventListener('click', handleAction);

  // Cerrar cualquier <dialog> al hacer clic en el fondo oscuro.
  $$('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  // Si una foto de producto no carga, se oculta y queda el emoji de respaldo.
  document.addEventListener(
    'error',
    (event) => {
      if (event.target.matches?.('.thumb__img')) event.target.remove();
    },
    true,
  );
}

init();
