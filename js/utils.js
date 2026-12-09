/**
 * utils.js — Funciones pequeñas reutilizables
 * ------------------------------------------------------------
 * Nada de aquí sabe de postres ni de carritos: son herramientas genéricas
 * (formatear dinero, buscar elementos, guardar en localStorage, avisos).
 */

import { CONFIG } from './config.js';

const numberFormatter = new Intl.NumberFormat(CONFIG.currency.locale, {
  maximumFractionDigits: 0,
});

/**
 * Convierte un número en precio legible: 1850 -> "RD$1,850".
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return `${CONFIG.currency.symbol}${numberFormatter.format(Math.round(amount))}`;
}

/**
 * Formatea una fecha como DD/MM/AAAA (ej. 09/12/2026).
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${date.getFullYear()}`;
}

/**
 * Escapa caracteres especiales para insertar texto dentro de HTML de forma
 * segura (evita que un texto como "<b>" se interprete como etiqueta).
 * @param {string} value
 * @returns {string}
 */
export function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** Atajo de document.querySelector. */
export const $ = (selector, root = document) => root.querySelector(selector);

/** Atajo de querySelectorAll que devuelve un Array normal. */
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/**
 * Lee un valor JSON de localStorage. Si no existe o está dañado, devuelve
 * el valor por defecto (así la página nunca se rompe por datos viejos).
 * @param {string} key
 * @param {*} fallback
 */
export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Guarda un valor en localStorage como JSON.
 * localStorage = pequeña "memoria" del navegador que persiste al recargar.
 * @param {string} key
 * @param {*} value
 */
export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Modo incógnito o almacenamiento lleno: simplemente no guardamos.
  }
}

/**
 * Muestra un aviso flotante ("toast") por unos segundos.
 * Usa una región aria-live para que los lectores de pantalla lo anuncien.
 * @param {string} message
 */
export function showToast(message) {
  let region = $('#toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'toast-region';
    region.className = 'toast-region';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('popover', 'manual');
    document.body.append(region);
  }

  // Volver a abrir el popover lo pone encima de cualquier <dialog> abierto.
  if (region.showPopover) {
    if (region.matches(':popover-open')) region.hidePopover();
    region.showPopover();
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.append(toast);

  // Máximo 3 avisos a la vez: si hay más, se quita el más antiguo.
  while (region.children.length > 3) region.firstElementChild.remove();

  setTimeout(() => {
    toast.classList.add('toast--leaving');
    setTimeout(() => {
      toast.remove();
      if (!region.children.length && region.matches(':popover-open')) region.hidePopover();
    }, 300);
  }, 2600);
}

/**
 * Une una lista en español: ['a','b','c'] -> "a, b y c".
 * @param {string[]} items
 */
export function joinWithY(items) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} y ${items.at(-1)}`;
}
