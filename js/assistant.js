/**
 * assistant.js — Asistente "Pochi"
 * ------------------------------------------------------------
 * Simula un asistente inteligente tipo chat (tendencias: inteligencia
 * artificial + comercio conversacional + personalización).
 *
 * Cómo "piensa": NO usa una IA real. Hace 3 preguntas y le da puntos a cada
 * producto o combo según coincida con las respuestas (sabor, ocasión, cantidad de
 * personas). Los 3 con más puntos son la recomendación. Es un "sistema de
 * reglas", la forma más simple de un motor de recomendaciones.
 */

import { ALL_ITEMS } from './products.js';
import { productCardHTML } from './templates.js';
import { $, joinWithY } from './utils.js';

const QUESTIONS = [
  {
    key: 'occasion',
    text: '¡Hola! Soy Pochi 🤖🍩 Te ayudo a encontrar tu antojo ideal en 3 preguntas. ¿Para qué ocasión es?',
    options: [
      { value: 'antojo', label: '😋 Un antojo para mí' },
      { value: 'pareja', label: '💕 Para compartir en pareja' },
      { value: 'reunion', label: '👨‍👩‍👧 Reunión con familia o amigos' },
      { value: 'fiesta', label: '🎉 Fiesta o celebración' },
    ],
  },
  {
    key: 'flavor',
    text: '¡Buenísimo! ¿Qué te gusta más?',
    options: [
      { value: 'chocolate', label: '🍫 Chocolate' },
      { value: 'glaseado', label: '🍩 Donas glaseadas' },
      { value: 'crujiente', label: '🥖 Algo crujiente (churros)' },
      { value: 'variado', label: '🎁 ¡Un poquito de todo!' },
    ],
  },
  {
    key: 'people',
    text: 'Última pregunta: ¿para cuántas personas?',
    options: [
      { value: '1', label: '🙋 Solo para mí' },
      { value: '2', label: '👫 Para 2' },
      { value: '4', label: '👨‍👩‍👧‍👦 De 3 a 6' },
      { value: '12', label: '🎊 7 o más' },
    ],
  },
];

const FLAVOR_TEXT = {
  chocolate: 'tiene el chocolate que te gusta',
  glaseado: 'trae las donas glaseadas que te encantan',
  crujiente: 'trae churros crujientes',
  variado: 'trae un poquito de todo',
};
const OCCASION_TEXT = {
  antojo: 'darte un gusto',
  pareja: 'compartir en pareja',
  reunion: 'una reunión',
  fiesta: 'celebrar en grande',
};

/**
 * Motor de recomendación por puntos.
 * Cada artículo (producto o combo) suma puntos si coincide con:
 *  - la cantidad de personas (+3) — lo más importante para elegir tamaño,
 *  - el sabor favorito (+2),
 *  - la ocasión (+2).
 *
 * @param {{occasion: string, flavor: string, people: string}} answers
 * @param {number} [limit=3]
 */
export function recommend({ occasion, flavor, people }, limit = 3) {
  const groupSize = Number(people);

  return ALL_ITEMS.filter((item) => item.tags.flavors.length > 0) // los dips son complementos
    .map((item) => {
      const { tags } = item;
      const [min, max] = tags.people;
      let score = 0;
      const why = [];

      if (groupSize >= min && groupSize <= max) {
        score += 3;
        why.push(groupSize === 1 ? 'tiene el tamaño perfecto para ti' : 'tiene el tamaño justo para tu grupo');
      }
      if (tags.flavors.includes(flavor)) {
        score += 2;
        why.push(FLAVOR_TEXT[flavor]);
      }
      if (tags.occasions.includes(occasion)) {
        score += 2;
        why.push(`es ideal para ${OCCASION_TEXT[occasion]}`);
      }
      if (item.badges.includes('bestseller')) score += 0.5;

      const text = why.length ? `${joinWithY(why)}.` : 'es uno de nuestros favoritos.';
      return { product: item, score, reason: text.charAt(0).toUpperCase() + text.slice(1) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/* ------------------------- Interfaz de chat ------------------------- */

let answers = {};
let step = 0;
let runId = 0; // Evita mensajes "atrasados" si el cliente reinicia rápido.
let log;
let optionsEl;
let resultsEl;

const typingDelay = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650;

function addMessage(text, from = 'bot') {
  const li = document.createElement('li');
  li.className = `chat__msg chat__msg--${from}`;
  li.textContent = text;
  log.append(li);
  log.scrollTop = log.scrollHeight;
}

/** Muestra "Pochi está escribiendo…" y luego ejecuta callback. */
function botSays(text, callback) {
  const currentRun = runId;
  const typing = document.createElement('li');
  typing.className = 'chat__msg chat__msg--bot chat__msg--typing';
  typing.innerHTML = '<span></span><span></span><span></span><span class="visually-hidden">Pochi está escribiendo</span>';
  log.append(typing);
  log.scrollTop = log.scrollHeight;

  setTimeout(() => {
    if (currentRun !== runId) return;
    typing.remove();
    addMessage(text);
    callback?.();
  }, typingDelay());
}

function showOptions(question) {
  optionsEl.innerHTML = question.options
    .map((o) => `<button type="button" class="chip chip--option" data-value="${o.value}">${o.label}</button>`)
    .join('');
}

function ask() {
  const question = QUESTIONS[step];
  botSays(question.text, () => showOptions(question));
}

function finish() {
  const recs = recommend(answers);
  botSays('¡Listo! 🎯 Analicé tus respuestas y estas son mis 3 recomendaciones para ti 👇', () => {
    resultsEl.innerHTML = recs.map((r) => productCardHTML(r.product, { reason: r.reason })).join('');
    resultsEl.hidden = false;
    optionsEl.innerHTML =
      '<button type="button" class="chip chip--option" data-restart>🔄 Empezar de nuevo</button>';
  });
}

function start() {
  runId += 1;
  answers = {};
  step = 0;
  log.innerHTML = '';
  optionsEl.innerHTML = '';
  resultsEl.innerHTML = '';
  resultsEl.hidden = true;
  ask();
}

function onOptionClick(event) {
  if (event.target.closest('[data-restart]')) return start();

  const button = event.target.closest('[data-value]');
  if (!button) return;

  answers[QUESTIONS[step].key] = button.dataset.value;
  addMessage(button.textContent.trim(), 'user');
  optionsEl.innerHTML = '';
  step += 1;

  if (step < QUESTIONS.length) ask();
  else finish();
}

/** Inicia el asistente en la sección #asistente. */
export function initAssistant() {
  log = $('#assistant-log');
  optionsEl = $('#assistant-options');
  resultsEl = $('#assistant-results');
  if (!log || !optionsEl || !resultsEl) return;

  optionsEl.addEventListener('click', onOptionClick);

  // Rendimiento: la conversación arranca cuando el cliente se acerca a la
  // sección (no al cargar la página). Así no hacemos trabajo que nadie ve
  // y Pochi "empieza a escribir" justo cuando el cliente llega.
  if (!('IntersectionObserver' in window)) return start();
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      start();
    },
    { rootMargin: '200px' },
  );
  observer.observe(log);
}
