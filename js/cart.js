/**
 * cart.js — Estado del carrito
 * ------------------------------------------------------------
 * El carrito es una lista simple: [{ id: 'brownie-fudge', qty: 2 }, ...]
 * Se guarda en localStorage para que NO se pierda al recargar la página
 * ni al pasar de index.html a checkout.html.
 *
 * Patrón "suscripción": otros módulos llaman onCartChange(fn) y su función
 * se ejecuta cada vez que el carrito cambia. Así el contador del menú, el
 * carrito lateral y las recomendaciones se actualizan solos.
 */

import { findItem } from './products.js';
import { readStorage, writeStorage } from './utils.js';

const STORAGE_KEY = 'poche_cart_v1';
const MAX_QTY = 20;

/** Lee el carrito guardado y descarta productos que ya no existen. */
function loadItems() {
  const saved = readStorage(STORAGE_KEY, []);
  if (!Array.isArray(saved)) return [];
  return saved.filter((item) => findItem(item.id) && item.qty > 0);
}

let items = loadItems();
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener(getItems()));
}

function save() {
  writeStorage(STORAGE_KEY, items);
  notify();
}

/** Copia del contenido del carrito (copia para que nadie lo modifique "por fuera"). */
export function getItems() {
  return items.map((item) => ({ ...item }));
}

/** Cantidad de un producto en el carrito (0 si no está). */
export function getQty(id) {
  return items.find((item) => item.id === id)?.qty ?? 0;
}

/** Total de unidades en el carrito. */
export function getCount() {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

/**
 * Agrega unidades de un producto.
 * @param {string} id
 * @param {number} [qty=1]
 */
export function addItem(id, qty = 1) {
  if (!findItem(id) || qty <= 0) return;
  const existing = items.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(MAX_QTY, existing.qty + qty);
  } else {
    items.push({ id, qty: Math.min(MAX_QTY, qty) });
  }
  save();
}

/**
 * Cambia la cantidad exacta. Si es 0 o menos, elimina el producto.
 * @param {string} id
 * @param {number} qty
 */
export function setQty(id, qty) {
  if (qty <= 0) return removeItem(id);
  const existing = items.find((item) => item.id === id);
  if (!existing) return;
  existing.qty = Math.min(MAX_QTY, qty);
  save();
}

/** Elimina un producto del carrito. */
export function removeItem(id) {
  items = items.filter((item) => item.id !== id);
  save();
}

/** Vacía el carrito. */
export function clearCart() {
  items = [];
  save();
}

/**
 * Registra una función que se ejecuta cada vez que cambia el carrito.
 * @param {(items: object[]) => void} listener
 * @returns {() => void} Función para cancelar la suscripción.
 */
export function onCartChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Si el cliente tiene la tienda abierta en dos pestañas, mantenemos
// ambas sincronizadas (el evento "storage" avisa de cambios en otra pestaña).
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) {
    items = loadItems();
    notify();
  }
});
