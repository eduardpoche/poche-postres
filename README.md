# 🧁 Poche's Postres — Tienda online

Tienda web de postres hecha con **HTML, CSS y JavaScript puro** (sin frameworks, sin instalar nada).
Proyecto del módulo *Técnicas de Ventas* (5.º de Secundaria).

Los pedidos se arman en la página (carrito + datos del cliente) y se envían por **WhatsApp**.

---

## ▶️ Cómo abrir la página

Abre `index.html` con doble clic. Las páginas usan versiones compiladas de los módulos
JavaScript para que funcionen también con `file://`.

Después de editar cualquier archivo de `js/` o `css/` (incluidos `config.js` y `products.js`),
regenera las versiones compiladas con Node.js:

1. Ejecuta `npm install` una vez en la carpeta del proyecto.
2. Ejecuta `npm run build` después de cada cambio y recarga la página.

También puedes usar **Live Server** en VS Code para abrir la página mediante HTTP.
El comportamiento de `localStorage` con `file://` depende del navegador; si el carrito
no se comparte con la página de checkout, usa Live Server.

---

## 📁 Estructura

```
poche-postres/
├── index.html          Página principal (todas las secciones)
├── checkout.html       Formulario de datos del pedido → WhatsApp
├── css/
│   ├── main.css        Une todos los CSS (lo usa npm run build)
│   ├── styles.min.css  CSS final minificado que carga la página (generado, no editar)
│   ├── fonts.css       Fuentes propias (@font-face → carpeta fonts/)
│   ├── variables.css   🎨 Colores, fuentes, tamaños (edita aquí el look)
│   ├── base.css        Reset, tipografía y utilidades
│   ├── components.css  Botones, tarjetas, modal, carrito, chat, formularios
│   └── sections.css    Estilos de cada sección + diseño responsive
├── js/
│   ├── config.js       ⚙️ Datos del negocio (WhatsApp, correo, horario, oferta flash, envío)
│   ├── products.js     🍰 Catálogo de productos y combos
│   ├── main.js         Arranque de index.html y manejo de clics
│   ├── checkout.js     Arranque de checkout.html (validación y envío)
│   ├── site.js         Lo común a ambas páginas (menú, datos de contacto)
│   ├── cart.js         Datos del carrito (guardado en localStorage)
│   ├── cart-ui.js      Dibujo del carrito lateral
│   ├── pricing.js      Toda la matemática: descuentos, totales, envío
│   ├── catalog.js      Menú, filtros y ventana de detalle
│   ├── cross-sell.js   Venta cruzada: "Combina perfecto con…" y combos
│   ├── flash-sale.js   Oferta flash con cuenta regresiva
│   ├── personalization.js  "Recomendado para ti" y "Vistos recientemente"
│   ├── assistant.js    Asistente Pochi (recomendador por preguntas)
│   ├── whatsapp.js     Crea los enlaces y mensajes de WhatsApp
│   ├── templates.js    HTML reutilizable de las tarjetas
│   ├── utils.js        Herramientas pequeñas (formato de precio, avisos…)
│   └── dist/           Archivos generados por npm run build (no editar)
├── img/
│   ├── logo.png        Logo (exportado del diseño de Canva, fondo transparente)
│   ├── favicon.png     Ícono de la pestaña del navegador
│   ├── products/       Fotos de cada producto (.webp)
│   ├── combos/         Volantes de cada combo
│   ├── promos/         Volantes de promociones
│   └── brand/          Ilustraciones de las fundadoras
└── docs/rubrica.md     Cómo la página cumple cada criterio de la rúbrica
```

**Idea clave:** los *datos* (productos, contacto, oferta) están separados de la *lógica*.
Para cambiar casi cualquier cosa del negocio solo tocas `config.js` o `products.js`.

---

## ✏️ Tareas comunes

### Cambiar el contacto, horario o zona
Abre `js/config.js`. El WhatsApp, el correo y el Instagram (`@poches.postres`) ya son los reales.
Busca los comentarios `TODO`: la **zona de entrega**, el **horario** y el **costo de envío** son de
ejemplo y debes confirmarlos. También en `js/products.js` hay `TODO` en el **precio del dip** y en
los **ingredientes/alérgenos** (escritos de forma general: verifícalos con tu receta).
El HTML no tiene estos datos escritos: se rellenan solos con los atributos `data-config` y `data-href`.

### Agregar un producto
En `js/products.js`, copia un producto completo `{ ... },` dentro de `PRODUCTS`, y cambia:
- `id` (único, sin espacios ni tildes, ej. `'mini-dona-oreo'`)
- `name`, `price`, `size`, `description`, `image`, etc.
- `pairsWith`: con qué productos o combos combina y **por qué** (venta cruzada).
- `tags`: para que el asistente Pochi lo pueda recomendar.

### Cambiar o agregar fotos
1. Guarda la foto en `img/products/` (idealmente cuadrada, de unos 800 px y menos de 200 KB;
   el formato `.webp` pesa menos que `.png` o `.jpg`).
2. En `products.js`, en ese producto: `image: 'img/products/mi-foto.webp'`.
Si la foto no carga, se muestra el emoji del producto como respaldo.

### Cambiar el precio por volumen de las mini donas
En `js/config.js` → `bulkDonuts`: `minQty` (desde cuántas) y `unitPrice` (precio de cada una).
El carrito lo aplica solo y le muestra al cliente cuántas le faltan para llegar.

### Cambiar la oferta flash
En `js/config.js` → `flashSale`:
- `productId`: el id del producto en oferta.
- `discountPercent`: porcentaje de descuento.
- `mode: 'daily'` = "oferta del día" que vence hoy a las 11:59 p.m. (se renueva cada día).
- `mode: 'fixed'` + `endsAt: '2026-12-24T18:00:00'` = termina en una fecha exacta.
- `maxPerOrder`, `totalUnits`, `unitsLeft`: condiciones y urgencia.

### Cambiar colores o fuentes
`css/variables.css`. La paleta sale del logo (morado, rosa, crema y chocolate) y los títulos usan
**Chewy**, la misma fuente del logo. Por ejemplo, cambia `--color-primary` para el color de los botones.

### Agregar un combo
En `products.js` → `COMBOS`: copia un combo y cambia `name`, `price`, `forWho` (para quién es),
`contents` (lo que trae la caja), `image` (su volante en `img/combos/`) y `tags`.

---

## 🧠 Conceptos que vale la pena estudiar en este código

| Concepto | Dónde verlo |
|---|---|
| Módulos ES (`import`/`export`) | Todos los archivos de `js/` |
| Delegación de eventos (`data-action`) | `js/main.js` → `handleAction()` |
| Guardar datos en el navegador (`localStorage`) | `js/cart.js`, `js/utils.js` |
| Patrón suscripción (avisar cambios) | `js/cart.js` → `onCartChange()` |
| Plantillas con *template literals* | `js/templates.js` |
| Temporizadores (`setInterval`) | `js/flash-sale.js` |
| Validación de formularios HTML5 | `checkout.html` + `js/checkout.js` |
| Elemento `<dialog>` (modales accesibles) | `index.html`, `js/catalog.js` |
| Variables CSS | `css/variables.css` |
| Diseño *mobile-first* y `@media` | final de `css/sections.css` |
| CSS Grid con `auto-fill` / `minmax` | `.product-grid` en `css/sections.css` |

---

## 🌐 Publicar gratis

- **GitHub Pages:** sube la carpeta a un repositorio → *Settings* → *Pages* → rama `main`.
- **Netlify Drop:** arrastra la carpeta a <https://app.netlify.com/drop>.

Ambos sirven la página por `https://`. Regenera `js/dist/` antes de publicar cambios en `js/`.

---

## ⚠️ Notas

- Las **reseñas** de la sección "Opiniones" son de ejemplo: reemplázalas por opiniones reales.
- El asistente **Pochi** no es una IA real: es un sistema de reglas por puntos (ver `assistant.js`).
- No hay pagos en línea: el pedido se confirma por WhatsApp.
