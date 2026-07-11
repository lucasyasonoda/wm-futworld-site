const whatsappNumber = "";
const instagramUrl = "https://www.instagram.com/wmfutworld01/";

const products = [
  {
    id: "rubro-classic",
    name: "Manto Rubro WM",
    category: "jogo",
    label: "Linha jogo",
    image: "assets/camisa-rubro.png",
    price: 79.9,
    oldPrice: 129.9,
    badge: "mais pedido",
    tags: ["dry fit", "leve", "pronta entrega"],
    sizes: ["P", "M", "G", "GG"],
    fabric: 96,
    finish: 92,
    description: "Listras rubro-negras com tecido leve, toque macio e acabamento reforçado."
  },
  {
    id: "azul-central",
    name: "Azul FutWorld",
    category: "torcedor",
    label: "Linha torcedor",
    image: "assets/camisa-azul.png",
    price: 89.9,
    oldPrice: 139.9,
    badge: "nova coleção",
    tags: ["conforto", "dia a dia", "respirável"],
    sizes: ["P", "M", "G", "GG", "XG"],
    fabric: 91,
    finish: 90,
    description: "Azul forte com faixa central branca, ideal para usar no jogo e no dia a dia."
  },
  {
    id: "verde-sash",
    name: "Verde Torcida",
    category: "retro",
    label: "Linha retrô",
    image: "assets/camisa-verde.png",
    price: 99.9,
    oldPrice: 149.9,
    badge: "visual retrô",
    tags: ["textura", "coleção", "acabamento premium"],
    sizes: ["M", "G", "GG"],
    fabric: 94,
    finish: 95,
    description: "Faixa diagonal verde e amarela com textura geométrica para visual mais clássico."
  },
  {
    id: "branca-minimal",
    name: "Branca Arquibancada",
    category: "torcedor",
    label: "Linha torcedor",
    image: "assets/camisa-branca.png",
    price: 84.9,
    oldPrice: 124.9,
    badge: "camisa limpa",
    tags: ["versátil", "macia", "costura dupla"],
    sizes: ["P", "M", "G", "GG"],
    fabric: 89,
    finish: 93,
    description: "Modelo branco com frisos escuros e detalhe vermelho, fácil de combinar."
  },
  {
    id: "rubro-infantil",
    name: "Rubro Kids WM",
    category: "infantil",
    label: "Linha infantil",
    image: "assets/camisa-rubro.png",
    price: 69.9,
    oldPrice: 109.9,
    badge: "infantil",
    tags: ["leve", "resistente", "conforto"],
    sizes: ["P", "M", "G"],
    fabric: 88,
    finish: 89,
    description: "Versão infantil com o mesmo visual marcante e tecido confortável."
  },
  {
    id: "azul-pro",
    name: "Azul Pro WM",
    category: "jogo",
    label: "Linha jogo",
    image: "assets/camisa-azul.png",
    price: 109.9,
    oldPrice: 169.9,
    badge: "tecido pro",
    tags: ["performance", "secagem rápida", "leve"],
    sizes: ["M", "G", "GG", "XG"],
    fabric: 97,
    finish: 94,
    description: "Corte mais esportivo, tecido de secagem rápida e presença forte na vitrine."
  },
  {
    id: "verde-torcida",
    name: "Verde Popular",
    category: "torcedor",
    label: "Linha torcedor",
    image: "assets/camisa-verde.png",
    price: 79.9,
    oldPrice: 119.9,
    badge: "bom preço",
    tags: ["oferta", "respiro", "conforto"],
    sizes: ["P", "M", "G", "GG"],
    fabric: 90,
    finish: 87,
    description: "Modelo de torcida com cores vivas, bom caimento e preço de entrada."
  },
  {
    id: "branca-retro",
    name: "Branca Retrô WM",
    category: "retro",
    label: "Linha retrô",
    image: "assets/camisa-branca.png",
    price: 94.9,
    oldPrice: 139.9,
    badge: "retrô clean",
    tags: ["clássica", "colecionável", "macia"],
    sizes: ["P", "M", "G"],
    fabric: 92,
    finish: 91,
    description: "Camisa clara com acabamento clássico para quem prefere um manto discreto."
  }
];

const state = {
  filter: "todos",
  size: "todos",
  search: "",
  selectedProductId: products[0].id,
  coupon: false,
  cart: []
};

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const sizeFilter = document.querySelector("#sizeFilter");
const filterButtons = document.querySelectorAll("[data-filter]");
const spotlightImage = document.querySelector("#spotlightImage");
const spotlightCategory = document.querySelector("#spotlightCategory");
const spotlightName = document.querySelector("#spotlightName");
const spotlightDescription = document.querySelector("#spotlightDescription");
const fabricScore = document.querySelector("#fabricScore");
const finishScore = document.querySelector("#finishScore");
const spotlightAdd = document.querySelector("#spotlightAdd");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartScrim = document.querySelector("[data-cart-close].cart-scrim");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const checkoutLink = document.querySelector("[data-checkout-link]");
const cartCouponLine = document.querySelector("[data-coupon-line]");
const couponStatus = document.querySelector("[data-coupon-status]");
const featureAdd = document.querySelector("[data-feature-add]");
const shootButton = document.querySelector("[data-shoot]");
const penaltyField = document.querySelector(".penalty-field");
const penaltyResult = document.querySelector("[data-penalty-result]");

function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getFilteredProducts() {
  const search = normalize(state.search.trim());

  return products.filter((product) => {
    const matchesFilter = state.filter === "todos" || product.category === state.filter;
    const matchesSize = state.size === "todos" || product.sizes.includes(state.size);
    const searchable = normalize(`${product.name} ${product.label} ${product.tags.join(" ")}`);
    const matchesSearch = !search || searchable.includes(search);

    return matchesFilter && matchesSize && matchesSearch;
  });
}

function renderProducts() {
  const visibleProducts = getFilteredProducts();

  if (!visibleProducts.length) {
    productGrid.innerHTML = `
      <div class="no-results">
        <strong>Nenhuma camisa encontrada.</strong>
        <p>Tente outro tamanho, coleção ou termo de busca.</p>
      </div>
    `;
    return;
  }

  if (!visibleProducts.some((product) => product.id === state.selectedProductId)) {
    renderSpotlight(visibleProducts[0]);
  }

  productGrid.innerHTML = visibleProducts
    .map((product) => {
      const sizes = product.sizes
        .map(
          (size, index) => `
            <button
              class="size-option ${index === 0 ? "is-active" : ""}"
              type="button"
              data-size="${size}"
              aria-label="Selecionar tamanho ${size}"
            >${size}</button>
          `
        )
        .join("");

      const tags = product.tags.map((tag) => `<span>${tag}</span>`).join("");

      return `
        <article class="product-card" data-product-id="${product.id}">
          <span class="product-badge">${product.badge}</span>
          <button class="product-visual details-button-reset" type="button" data-details aria-label="Ver detalhes de ${product.name}">
            <img src="${product.image}" alt="Camisa ${product.name}" loading="lazy" />
          </button>
          <div class="product-info">
            <div class="product-title-row">
              <div>
                <h3>${product.name}</h3>
                <small>${product.label}</small>
              </div>
              <div class="price">
                <strong>${formatPrice(product.price)}</strong>
                <del>${formatPrice(product.oldPrice)}</del>
              </div>
            </div>
            <div class="product-tags">${tags}</div>
            <div class="size-row" aria-label="Tamanhos disponíveis">${sizes}</div>
            <div class="product-actions">
              <button class="details-button" type="button" data-details>Ver no destaque</button>
              <button class="add-button" type="button" data-add aria-label="Adicionar ${product.name} ao carrinho">+</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSpotlight(product) {
  spotlightImage.src = product.image;
  spotlightImage.alt = `Camisa ${product.name}`;
  spotlightCategory.textContent = product.label;
  spotlightName.textContent = product.name;
  spotlightDescription.textContent = product.description;
  fabricScore.textContent = `${product.fabric}%`;
  finishScore.textContent = `${product.finish}%`;
  fabricScore.nextElementSibling.style.setProperty("--score", `${product.fabric}%`);
  finishScore.nextElementSibling.style.setProperty("--score", `${product.finish}%`);
  state.selectedProductId = product.id;
}

function getCardSelection(card) {
  return card.querySelector(".size-option.is-active")?.dataset.size;
}

function addToCart(productId, size) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const selectedSize = size || product.sizes[0];
  const existing = state.cart.find((item) => item.id === productId && item.size === selectedSize);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, size: selectedSize, qty: 1 });
  }

  renderCart();
  openCart();
}

function updateCartItem(productId, size, delta) {
  const item = state.cart.find((cartItem) => cartItem.id === productId && cartItem.size === size);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((cartItem) => !(cartItem.id === productId && cartItem.size === size));
  }

  renderCart();
}

function renderCart() {
  const totalQuantity = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotalValue = state.cart.reduce((sum, item) => {
    const product = products.find((current) => current.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discountValue = state.coupon ? subtotalValue * 0.05 : 0;
  const totalValue = subtotalValue - discountValue;

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(totalValue);
  cartEmpty.hidden = state.cart.length > 0;
  cartCouponLine.hidden = !(state.coupon && state.cart.length);
  updateCouponStatus();

  cartItems.innerHTML = state.cart
    .map((item) => {
      const product = products.find((current) => current.id === item.id);
      if (!product) return "";

      return `
        <article class="cart-item">
          <img src="${product.image}" alt="Camisa ${product.name}" />
          <div class="cart-item-info">
            <strong>${product.name}</strong>
            <span>Tamanho ${item.size} · ${formatPrice(product.price)}</span>
          </div>
          <div class="qty-controls" aria-label="Quantidade">
            <button type="button" data-qty="-1" data-product-id="${product.id}" data-size="${item.size}">−</button>
            <strong>${item.qty}</strong>
            <button type="button" data-qty="1" data-product-id="${product.id}" data-size="${item.size}">+</button>
          </div>
        </article>
      `;
    })
    .join("");

  const messageLines = state.cart.length
    ? [
        "Olá! Quero fechar este pedido na WM FutWorld:",
        ...state.cart.map((item) => {
          const product = products.find((current) => current.id === item.id);
          return product
            ? `- ${item.qty}x ${product.name} tamanho ${item.size} (${formatPrice(product.price)})`
            : "";
        }),
        state.coupon ? `Cupom desafio: -${formatPrice(discountValue)}` : "",
        `Total: ${formatPrice(totalValue)}`
      ].filter(Boolean)
    : ["Olá! Quero conhecer o catálogo da WM FutWorld."];
  const message = encodeURIComponent(messageLines.join("\n"));

  checkoutLink.href = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${message}` : instagramUrl;
  checkoutLink.classList.toggle("is-disabled", !state.cart.length);
  checkoutLink.setAttribute("aria-disabled", String(!state.cart.length));
}

function updateCouponStatus() {
  if (!couponStatus) return;

  couponStatus.textContent = state.coupon ? "WMGOL -5%" : "bloqueado";
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartScrim.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartScrim.hidden = true;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((current) => current.classList.remove("is-active"));
    button.classList.add("is-active");
    state.filter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

sizeFilter.addEventListener("change", (event) => {
  state.size = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-product-id]");
  if (!card) return;

  const product = products.find((item) => item.id === card.dataset.productId);
  if (!product) return;

  if (event.target.matches("[data-size]")) {
    card.querySelectorAll(".size-option").forEach((button) => button.classList.remove("is-active"));
    event.target.classList.add("is-active");
    return;
  }

  if (event.target.closest("[data-details]")) {
    renderSpotlight(product);
    document.querySelector(".spotlight").scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  if (event.target.closest("[data-add]")) {
    addToCart(product.id, getCardSelection(card));
  }
});

spotlightAdd.addEventListener("click", () => {
  const product = products.find((item) => item.id === state.selectedProductId);
  addToCart(product.id, product.sizes[0]);
});

if (featureAdd) {
  featureAdd.addEventListener("click", () => {
    addToCart(products[0].id, products[0].sizes[0]);
  });
}

shootButton.addEventListener("click", () => {
  const outcomes = [
    {
      className: "goal-left",
      goal: true,
      text: "Golaço no canto. Cupom WMGOL ativo: 5% no carrinho."
    },
    {
      className: "goal-right",
      goal: true,
      text: "Bateu firme. Cupom WMGOL ativo: 5% no carrinho."
    },
    {
      className: "save",
      goal: false,
      text: "Defesa do goleiro. Bate de novo para tentar liberar o cupom."
    }
  ];
  const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

  shootButton.disabled = true;
  penaltyField.className = "penalty-field";
  penaltyResult.textContent = "Na corrida...";

  window.setTimeout(() => {
    penaltyField.classList.add(outcome.className);
    if (outcome.goal) {
      state.coupon = true;
    }
    penaltyResult.textContent = state.coupon && !outcome.goal ? "Defendeu, mas o cupom WMGOL continua ativo." : outcome.text;
    renderCart();
    shootButton.disabled = false;
  }, 120);
});

document.querySelectorAll("[data-cart-toggle]").forEach((button) => {
  button.addEventListener("click", openCart);
});

document.querySelectorAll("[data-cart-close]").forEach((button) => {
  button.addEventListener("click", closeCart);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;

  updateCartItem(button.dataset.productId, button.dataset.size, Number(button.dataset.qty));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

renderProducts();
renderSpotlight(products[0]);
renderCart();
updateCouponStatus();
