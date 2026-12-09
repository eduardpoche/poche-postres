/**
 * site.js — Cosas comunes a todas las páginas
 * ------------------------------------------------------------
 * 1. Rellena en el HTML los datos de config.js (correo, WhatsApp, horario…)
 *    usando atributos data-*. Así el contacto se escribe UNA sola vez.
 * 2. Menú hamburguesa del celular.
 * 3. Sombra del header al hacer scroll y animaciones de aparición.
 *
 * Atributos que entiende applyConfigToPage():
 *   data-config="email"          -> pone el texto de CONFIG.email
 *   data-config-list="hours"     -> crea un <li> por cada elemento de la lista
 *   data-href="whatsapp"         -> enlace a WhatsApp (data-wa-text = mensaje opcional)
 *   data-href="email"            -> enlace mailto:
 *   data-href="instagram"        -> enlace al perfil de Instagram
 */

import { CONFIG } from './config.js';
import { buildWhatsAppUrl } from './whatsapp.js';
import { $, $$ } from './utils.js';

/** Construye el enlace correcto según el tipo. */
function hrefFor(type, element) {
  switch (type) {
    case 'whatsapp':
      return buildWhatsAppUrl(element.dataset.waText || '');
    case 'email':
      return `mailto:${CONFIG.email}`;
    case 'instagram':
      return `https://instagram.com/${CONFIG.instagramHandle}`;
    default:
      return '#';
  }
}

/** Copia los datos de config.js al HTML. */
export function applyConfigToPage() {
  $$('[data-config]').forEach((el) => {
    const value = CONFIG[el.dataset.config];
    if (value !== undefined) el.textContent = value;
  });

  $$('[data-config-list]').forEach((el) => {
    const list = CONFIG[el.dataset.configList] || [];
    el.innerHTML = '';
    list.forEach((entry) => {
      const li = document.createElement('li');
      li.textContent = typeof entry === 'string' ? entry : `${entry.emoji} ${entry.label}`;
      el.append(li);
    });
  });

  $$('[data-href]').forEach((el) => {
    el.href = hrefFor(el.dataset.href, el);
    if (el.dataset.href !== 'email') {
      el.target = '_blank';
      el.rel = 'noopener';
    }
  });

  $$('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/** Menú hamburguesa (solo visible en pantallas pequeñas). */
export function initNav() {
  const toggle = $('.nav-toggle');
  const nav = $('#site-nav');
  const header = $('.site-header');

  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('site-nav--open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle('site-header--scrolled', window.scrollY > 10);
    // Leer scrollY justo al cargar obliga al navegador a calcular el diseño
    // antes de tiempo ("forced reflow"). Esperamos al siguiente fotograma.
    requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
  }
}

/**
 * Animación suave al aparecer las secciones en pantalla.
 * IntersectionObserver avisa cuando un elemento entra en la vista.
 */
export function initReveal() {
  const elements = $$('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  elements.forEach((el) => observer.observe(el));
}

// Marca que JS está activo: el CSS solo oculta elementos para animarlos
// si JS funciona (si no, todo se ve normal).
document.documentElement.classList.add('js');
