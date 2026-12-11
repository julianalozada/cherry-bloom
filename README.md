# Cherry Bloom — Evidencia GA7-220501102-AA1-EV01

Codificación de los elementos y componentes gráficos e interactivos para la tienda web de maquillaje **Cherry Bloom**.

## 1. Elementos y componentes gráficos identificados

- **Encabezado y navegación:** Marca _Cherry Bloom_, enlaces de navegación y botón de menú móvil.
- **Portada (Hero):** Título, mensaje de colección de maquillaje y botón principal (`Explorar catálogo`).
- **Catálogo interactivo:** Botones de filtro por categoría (`Todos`, `Labiales`, `Rubores`, `Sombras`, `Rostro`) y tarjetas de producto con selector de tono y vista de detalle.
- **Sección audiovisual:** Reproductor incrustado con recomendación de aplicación.
- **Ventana modal:** Vista emergente con información ampliada y tono elegido del cosmético.
- **Pie de página:** Cierre con accesos rápidos de navegación.

## 2. Herramienta de programación seleccionada

- **Editor:** Visual Studio Code.
- **Lenguajes:** HTML5, CSS3 y JavaScript.

## 3. Algoritmos de los componentes interactivos

1. **Filtrado por categoría (`renderCatalog`):**
   - Leer la categoría seleccionada (`activeCategory`).
   - Si es `"todos"`, conservar todos los productos; si no, filtrar los que coincidan con `item.category === activeCategory`.
   - Limpiar el contenedor y generar las tarjetas correspondientes con su tono activo.
2. **Selección de tono:**
   - Detectar el clic en un botón de tono (`.shade-dot`), guardar el índice del tono elegido para ese `id` de producto y volver a renderizar la tarjeta para actualizar el swatch y el nombre del tono.
3. **Modal de detalle (`openProductModal` / `closeProductModal`):**
   - Al pulsar `Ver detalle`, buscar el producto por `id`, tomar el tono seleccionado actualmente, llenar los textos del modal y mostrarlo; cerrarlo al pulsar `✕`, `Listo` o el fondo oscuro.
4. **Menú móvil:**
   - Alternar la clase `.is-open` en la navegación al pulsar el botón hamburguesa y cerrarla al elegir un enlace.
