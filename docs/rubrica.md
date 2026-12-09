# Cumplimiento de la rúbrica — Poche's Postres

Rúbrica analítica: *Diseño de una página web comercial* · Técnicas de Ventas · 10 puntos.

| # | Criterio | Qué tiene la página | Dónde |
|---|---|---|---|
| 1 | **Diseño y organización** | Identidad de marca coherente: logo propio, colores tomados del logo (morado, rosa, crema y chocolate) y la misma tipografía (Chewy). Fotos reales de los productos. Secciones en orden lógico (oferta → menú → combos → asistente → redes → historia → contacto), menú fijo, diseño adaptado a celular, tablet y computadora, y elementos accesibles (teclado, contraste, textos alternativos). | Toda la página · `css/` · `img/` |
| 2 | **Tendencias del e-commerce** (pide ≥2; tiene 5) | **Comercio móvil:** diseño *mobile-first*, botones grandes, barra de carrito fija en el celular. **Comercio conversacional:** todo pedido termina en WhatsApp con el mensaje ya escrito + botón flotante. **Inteligencia artificial (simulada):** asistente Pochi que recomienda productos y combos según la ocasión, el sabor y el número de personas. **Personalización:** "Recomendado para ti" y "Vistos recientemente"; el checkout recuerda los datos del cliente. **Redes sociales:** promoción **"Etiqueta y Gana"** (15 % de descuento por publicar y etiquetar a @poches.postres), galería de Instagram y botones para compartir. | `#asistente`, `#para-ti`, `#redes`, botón verde flotante, `checkout.html` |
| 3 | **Venta cruzada (cross-selling)** | En el detalle de cada producto: "Combina perfecto con…", con **la razón** y un botón para agregar (ej. churro → dip: "un churro sin dip está incompleto"). En el carrito: "¿Le agregas…?" según lo que ya lleva. **7 combos** que juntan productos complementarios según la ocasión (de RD$150 a RD$1,500). **Venta por volumen:** desde 15 mini donas, cada una a RD$10, y el carrito avisa cuántas faltan. Barra de "te faltan RD$X para el envío gratis". | Modal de producto, carrito lateral, `#combos`, banner "¡Más mini, más felicidad!" · `js/cross-sell.js`, `js/pricing.js` |
| 4 | **Venta flash** | "Oferta del día" sobre el **Combo El Antojo**: muestra el **producto**, el **precio anterior** tachado (RD$400), el **precio promocional** (RD$300, −25 %), la **cuenta regresiva** en vivo, las unidades que quedan y las **condiciones** (fecha y hora en que termina, máximo 2 por pedido, no acumulable). El descuento se aplica solo en el carrito. | `#oferta` · `js/flash-sale.js`, `js/config.js` |
| 5 | **Información comercial y orientación al cliente** | Cada producto tiene foto, precio, presentación, ingredientes y alérgenos; cada combo, la lista de lo que incluye y para quién es. Botones **Agregar** y **Consultar** (por WhatsApp). Contacto por WhatsApp, correo e Instagram, horario, zona de entrega, formas de pago y preguntas frecuentes. El checkout valida los datos, acepta el cupón de "Etiqueta y Gana" y envía el pedido. | `#menu`, `#combos`, `#contacto`, `checkout.html` |

## Guion sugerido para la demostración (3–4 min)

1. **Inicio en el celular** (DevTools en modo móvil): mostrar el logo, las fotos reales y el botón de WhatsApp. *(Criterios 1 y 2)*
2. **Oferta flash:** señalar el precio anterior y el nuevo del Combo El Antojo, el contador corriendo y las condiciones. Presionar "Aprovechar oferta". *(Criterio 4)*
3. **Menú:** abrir el Churro Artesanal y mostrar "Combina perfecto con…"; agregar el dip. *(Criterios 3 y 5)*
4. **Venta por volumen:** agregar mini donas y mostrar en el carrito la barra "agrega X más y cada una te sale a RD$10"; completar 15 y ver el descuento aplicado. *(Criterio 3)*
5. **Asistente Pochi:** responder "Fiesta → Un poquito de todo → 7 o más" y ver cómo recomienda El Banquetazo. *(Criterio 2)*
6. **Redes:** mostrar "Etiqueta y Gana". *(Criterio 2)*
7. **Checkout:** enviar el formulario vacío para mostrar la validación, llenarlo con un cupón y enviar: se abre WhatsApp con el pedido completo. *(Criterios 2 y 5)*
