const products = [
  {
    id: 1,
    name: "Lip Tint Cherry Velvet",
    category: "labiales",
    price: "$28.000",
    description:
      "Tinta labial de acabado aterciopelado con textura ligera y color modulable.",
    shades: [
      { name: "Cereza Clásico", hex: "#A30B28" },
      { name: "Rosa Pétalo", hex: "#D65A7A" },
      { name: "Vino Intenso", hex: "#6B071B" },
    ],
  },
  {
    id: 2,
    name: "Rubor Líquido Bloom Dew",
    category: "rubores",
    price: "$32.000",
    description:
      "Rubor líquido de fácil difuminado para un efecto fresco y luminoso en mejillas.",
    shades: [
      { name: "Durazno Suave", hex: "#E58A73" },
      { name: "Fresa Dulce", hex: "#D94E6E" },
      { name: "Malva Rosado", hex: "#B85D79" },
    ],
  },
  {
    id: 3,
    name: "Paleta de Sombras Rose Dusk",
    category: "sombras",
    price: "$45.000",
    description:
      "Sombras de alta pigmentación con mates suaves y destellos satinados para looks de día o noche.",
    shades: [
      { name: "Cacao Rosado", hex: "#8C4A54" },
      { name: "Champán Brillo", hex: "#D8A48F" },
      { name: "Ciruela Nocturno", hex: "#5C2438" },
    ],
  },
  {
    id: 4,
    name: "Polvo Compacto Silk Veil",
    category: "rostro",
    price: "$35.000",
    description:
      "Polvo compacto de textura fina que ayuda a controlar el brillo sin resecar el rostro.",
    shades: [
      { name: "Porcelana", hex: "#ECC8B8" },
      { name: "Vainilla Cálida", hex: "#DDA992" },
      { name: "Canela Medio", hex: "#C2846B" },
    ],
  },
];

const selectedShadeIndex = {};
products.forEach((p) => {
  selectedShadeIndex[p.id] = 0;
});

let activeCategory = "todos";

const catalogGrid = document.getElementById("catalogGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalConfirm = document.getElementById("modalConfirm");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalTone = document.getElementById("modalTone");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");

// Algoritmo 1: Filtrar productos según categoría activa y renderizar tarjetas
function renderCatalog() {
  const filtered =
    activeCategory === "todos"
      ? products
      : products.filter((item) => item.category === activeCategory);

  catalogGrid.innerHTML = "";

  filtered.forEach((product) => {
    const shadeIdx = selectedShadeIndex[product.id] ?? 0;
    const currentShade = product.shades[shadeIdx];

    const card = document.createElement("article");
    card.className = "product-card";

    const shadesHtml = product.shades
      .map(
        (shade, idx) => `
        <button
          type="button"
          class="shade-dot ${idx === shadeIdx ? "is-selected" : ""}"
          style="background-color: ${shade.hex};"
          title="${shade.name}"
          aria-label="Seleccionar tono ${shade.name}"
          data-product-id="${product.id}"
          data-shade-index="${idx}"
        ></button>
      `,
      )
      .join("");

    card.innerHTML = `
      <div>
        <div class="swatch-preview" style="background-color: ${currentShade.hex};">
          <span>Tono activo</span>
          <span>${currentShade.name}</span>
        </div>
        <div style="margin-top: 12px;">
          <span class="product-category">${product.category}</span>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-tone-label">Tono: <strong>${currentShade.name}</strong></p>
          <div class="shades-row">${shadesHtml}</div>
        </div>
      </div>
      <div class="product-footer">
        <span class="product-price">${product.price}</span>
        <button type="button" class="btn btn-primary btn-small view-detail-btn" data-product-id="${product.id}">
          Ver detalle
        </button>
      </div>
    `;

    catalogGrid.appendChild(card);
  });
}

// Algoritmo 2: Cambio de estado en botones de categoría
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderCatalog();
  });
});

// Algoritmo 3: Cambio de tono y apertura del modal desde las tarjetas
catalogGrid.addEventListener("click", (event) => {
  const shadeBtn = event.target.closest(".shade-dot");
  if (shadeBtn) {
    const prodId = Number(shadeBtn.dataset.productId);
    const idx = Number(shadeBtn.dataset.shadeIndex);
    selectedShadeIndex[prodId] = idx;
    renderCatalog();
    return;
  }

  const detailBtn = event.target.closest(".view-detail-btn");
  if (detailBtn) {
    const prodId = Number(detailBtn.dataset.productId);
    openProductModal(prodId);
  }
});

// Algoritmo 4: Control del modal de producto
function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const shade = product.shades[selectedShadeIndex[product.id] ?? 0];
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalTone.textContent = `Tono seleccionado: ${shade.name}`;
  modalPrice.textContent = `Precio: ${product.price}`;
  modalDesc.textContent = product.description;

  productModal.classList.add("is-open");
  productModal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  productModal.classList.remove("is-open");
  productModal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeProductModal);
modalConfirm.addEventListener("click", closeProductModal);
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductModal();
});

// Algoritmo 5: Menú desplegable en pantallas pequeñas
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

renderCatalog();

const backToTop = document.getElementById("backToTop");
if (backToTop) {
  backToTop.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  });
}
