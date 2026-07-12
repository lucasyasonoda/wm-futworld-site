const whatsappNumber = "";
const instagramUrl = "https://www.instagram.com/wmfutworld01/";

const products = [
  makeProduct("corinthians-2025", "Corinthians I 2025", "Corinthians", "Brasil", "torcedor", 99.9, "mais buscada", ["brasileirao", "preto e branco"], ["P", "M", "G", "GG"], "white", "black", "black", "pinstripe", "10"),
  makeProduct("palmeiras-2025", "Palmeiras I 2025", "Palmeiras", "Brasil", "torcedor", 99.9, "verde classico", ["brasileirao", "torcida"], ["P", "M", "G", "GG"], "#0b6f3a", "white", "#d6b45f", "solid", "10"),
  makeProduct("flamengo-2025", "Flamengo I 2025", "Flamengo", "Brasil", "torcedor", 99.9, "rubro-negra", ["brasileirao", "listrada"], ["P", "M", "G", "GG", "XG"], "#d71920", "#101010", "white", "horizontal", "10"),
  makeProduct("atletico-mg-2025", "Atletico Mineiro I 2025", "Atletico MG", "Brasil", "torcedor", 94.9, "galo", ["brasileirao", "preto e branco"], ["P", "M", "G", "GG"], "white", "black", "#d6b45f", "vertical", "7"),
  makeProduct("cruzeiro-2025", "Cruzeiro I 2025", "Cruzeiro", "Brasil", "torcedor", 94.9, "azul celeste", ["brasileirao", "azul"], ["P", "M", "G", "GG"], "#0b55c5", "white", "white", "solid", "10"),
  makeProduct("gremio-2025", "Gremio I 2025", "Gremio", "Brasil", "torcedor", 94.9, "tricolor sul", ["brasileirao", "listrada"], ["P", "M", "G", "GG"], "#62b5e5", "black", "white", "vertical", "7"),
  makeProduct("inter-2025", "Internacional I 2025", "Internacional", "Brasil", "torcedor", 94.9, "colorada", ["brasileirao", "vermelha"], ["P", "M", "G", "GG"], "#c8102e", "white", "white", "solid", "9"),
  makeProduct("sao-paulo-2025", "Sao Paulo I 2025", "Sao Paulo", "Brasil", "torcedor", 99.9, "tricolor", ["brasileirao", "classica"], ["P", "M", "G", "GG"], "white", "#d71920", "black", "chest-band", "10"),
  makeProduct("santos-2025", "Santos I 2025", "Santos", "Brasil", "torcedor", 89.9, "alvinegra", ["brasileirao", "clean"], ["P", "M", "G", "GG"], "white", "black", "black", "solid", "11"),
  makeProduct("vasco-2025", "Vasco I 2025", "Vasco", "Brasil", "torcedor", 99.9, "faixa diagonal", ["brasileirao", "sash"], ["P", "M", "G", "GG"], "black", "white", "#d71920", "sash", "10"),
  makeProduct("botafogo-2025", "Botafogo I 2025", "Botafogo", "Brasil", "torcedor", 94.9, "listrada", ["brasileirao", "preto e branco"], ["P", "M", "G", "GG"], "black", "white", "white", "vertical", "7"),
  makeProduct("fluminense-2025", "Fluminense I 2025", "Fluminense", "Brasil", "torcedor", 99.9, "tricolor", ["brasileirao", "grena"], ["P", "M", "G", "GG"], "#7a263a", "#006b3f", "white", "vertical", "9"),

  makeProduct("barcelona-2025", "Barcelona Home 2025", "Barcelona", "Europa", "jogo", 119.9, "europeu", ["laliga", "azul grena"], ["P", "M", "G", "GG"], "#004d98", "#a50044", "#edbb00", "vertical", "10"),
  makeProduct("real-madrid-2025", "Real Madrid Home 2025", "Real Madrid", "Europa", "jogo", 119.9, "campea", ["laliga", "branca"], ["P", "M", "G", "GG", "XG"], "white", "#111111", "#d4af37", "solid", "9"),
  makeProduct("liverpool-2025", "Liverpool Home 2025", "Liverpool", "Europa", "jogo", 109.9, "red", ["premier league", "vermelha"], ["P", "M", "G", "GG"], "#c8102e", "white", "#f5c542", "solid", "8"),
  makeProduct("man-united-2025", "Manchester United Home 2025", "Manchester United", "Europa", "jogo", 109.9, "old trafford", ["premier league", "vermelha"], ["P", "M", "G", "GG"], "#da291c", "black", "white", "solid", "7"),
  makeProduct("man-city-2025", "Manchester City Home 2025", "Manchester City", "Europa", "jogo", 109.9, "sky blue", ["premier league", "azul"], ["P", "M", "G", "GG"], "#6cabdd", "white", "#1c2c5b", "solid", "17"),
  makeProduct("arsenal-2025", "Arsenal Home 2025", "Arsenal", "Europa", "jogo", 109.9, "londres", ["premier league", "vermelha"], ["P", "M", "G", "GG"], "#ef0107", "white", "#023474", "sleeves", "10"),
  makeProduct("chelsea-2025", "Chelsea Home 2025", "Chelsea", "Europa", "jogo", 109.9, "blue", ["premier league", "azul"], ["P", "M", "G", "GG"], "#034694", "white", "#d1d5db", "solid", "20"),
  makeProduct("bayern-2025", "Bayern Home 2025", "Bayern Munique", "Europa", "jogo", 109.9, "baviera", ["bundesliga", "vermelha"], ["P", "M", "G", "GG"], "#dc052d", "white", "#0066b2", "diagonal", "9"),
  makeProduct("psg-2025", "PSG Home 2025", "Paris Saint-Germain", "Europa", "jogo", 109.9, "paris", ["ligue 1", "azul"], ["P", "M", "G", "GG"], "#004170", "#da291c", "white", "center-stripe", "10"),
  makeProduct("juventus-2025", "Juventus Home 2025", "Juventus", "Europa", "jogo", 109.9, "bianconera", ["serie a", "preto e branco"], ["P", "M", "G", "GG"], "white", "black", "#f5c542", "vertical", "10"),
  makeProduct("milan-2025", "Milan Home 2025", "Milan", "Europa", "jogo", 109.9, "rossonera", ["serie a", "listrada"], ["P", "M", "G", "GG"], "#fb090b", "black", "white", "vertical", "10"),
  makeProduct("inter-milan-2025", "Inter de Milao Home 2025", "Inter de Milao", "Europa", "jogo", 109.9, "nerazzurra", ["serie a", "azul preta"], ["P", "M", "G", "GG"], "#0068a8", "black", "white", "vertical", "9"),
  makeProduct("dortmund-2025", "Dortmund Home 2025", "Borussia Dortmund", "Europa", "jogo", 104.9, "amarela", ["bundesliga", "amarela"], ["P", "M", "G", "GG"], "#fde100", "black", "black", "solid", "11"),
  makeProduct("ajax-2025", "Ajax Home 2025", "Ajax", "Europa", "jogo", 104.9, "amsterdam", ["eredivisie", "branca"], ["P", "M", "G", "GG"], "white", "#d2122e", "black", "center-stripe", "14"),

  makeProduct("brasil-ronaldo-2002", "Brasil 2002 Ronaldo 9", "Brasil", "Selecoes", "retro", 129.9, "retro 2002", ["selecao", "ronaldo 9"], ["P", "M", "G", "GG"], "#ffdf00", "#009c3b", "#002776", "solid", "9"),
  makeProduct("franca-zidane-2006", "Franca 2006 Zidane 10", "Franca", "Selecoes", "retro", 129.9, "zidane 10", ["selecao", "retro"], ["P", "M", "G", "GG"], "#1f4aa8", "white", "#ed2939", "solid", "10"),
  makeProduct("portugal-cr7-2006", "Portugal Cristiano 7", "Portugal", "Selecoes", "retro", 124.9, "cr7", ["selecao", "retro"], ["P", "M", "G", "GG"], "#c8102e", "#006b3f", "#ffcc00", "half", "7"),
  makeProduct("argentina-messi-10", "Argentina Messi 10", "Argentina", "Selecoes", "retro", 124.9, "messi 10", ["selecao", "listrada"], ["P", "M", "G", "GG"], "#74acdf", "white", "#f6b40e", "vertical", "10"),
  makeProduct("holanda-1988", "Holanda Retro 1988", "Holanda", "Selecoes", "retro", 119.9, "laranja", ["selecao", "retro"], ["P", "M", "G", "GG"], "#f36c21", "white", "black", "geometric", "12"),
  makeProduct("alemanha-1990", "Alemanha Retro 1990", "Alemanha", "Selecoes", "retro", 119.9, "classica", ["selecao", "retro"], ["P", "M", "G", "GG"], "white", "black", "#dd0000", "chevron", "10"),
  makeProduct("italia-2006", "Italia 2006 10", "Italia", "Selecoes", "retro", 119.9, "azzurra", ["selecao", "retro"], ["P", "M", "G", "GG"], "#0066b3", "white", "#008c45", "solid", "10"),
  makeProduct("inglaterra-2002", "Inglaterra Retro 2002", "Inglaterra", "Selecoes", "retro", 114.9, "white lions", ["selecao", "retro"], ["P", "M", "G", "GG"], "white", "#cf142b", "#00247d", "cross", "7"),
  makeProduct("neymar-barcelona-2015", "Barcelona 2015 Neymar 11", "Barcelona", "Europa", "retro", 134.9, "neymar 11", ["barcelona", "retro"], ["P", "M", "G", "GG"], "#004d98", "#a50044", "#edbb00", "vertical", "11"),
  makeProduct("cr7-united-2008", "United 2008 Cristiano 7", "Manchester United", "Europa", "retro", 134.9, "cristiano 7", ["united", "retro"], ["P", "M", "G", "GG"], "#da291c", "white", "black", "solid", "7")
];

function makeProduct(id, name, team, collection, category, price, badge, tags, sizes, base, secondary, accent, pattern, number) {
  const labelMap = {
    jogo: "Linha jogo",
    torcedor: "Linha torcedor",
    retro: "Linha retro",
    infantil: "Linha infantil"
  };

  return {
    id,
    name,
    team,
    collection,
    category,
    label: labelMap[category] || "Linha torcedor",
    price,
    oldPrice: price + 50,
    badge,
    tags: [collection.toLowerCase(), team.toLowerCase(), ...tags],
    sizes,
    fabric: category === "jogo" ? 96 : category === "retro" ? 92 : 90,
    finish: category === "jogo" ? 94 : category === "retro" ? 91 : 89,
    description: `${name} com visual inspirado nas cores historicas de ${team}. Mockup sem escudos oficiais, pronto para substituir por foto real do estoque.`,
    kit: { base, secondary, accent, pattern, number }
  };
}

function getProductImage(product) {
  if (!product.kit) return product.image;

  const svg = buildJerseySvg(product);
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildJerseySvg(product) {
  const { base, secondary, accent, pattern, number } = product.kit;
  const team = product.team.toUpperCase().slice(0, 16);
  const name = product.name.toUpperCase().slice(0, 22);
  const patternMarkup = getPatternMarkup(pattern, base, secondary, accent);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 460" role="img" aria-label="${escapeSvg(product.name)}">
      <defs>
        <clipPath id="shirt">
          <path d="M118 58 L166 32 C178 50 194 60 210 60 C226 60 242 50 254 32 L302 58 L370 116 L326 178 L300 158 L300 400 Q300 420 280 420 L140 420 Q120 420 120 400 L120 158 L94 178 L50 116 Z"/>
        </clipPath>
        <linearGradient id="cloth" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="rgba(255,255,255,.24)"/>
          <stop offset=".45" stop-color="rgba(255,255,255,0)"/>
          <stop offset="1" stop-color="rgba(0,0,0,.16)"/>
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#05070d" flood-opacity=".18"/>
        </filter>
      </defs>
      <rect width="420" height="460" rx="34" fill="#f7f9ff"/>
      <g filter="url(#shadow)">
        <path d="M118 58 L166 32 C178 50 194 60 210 60 C226 60 242 50 254 32 L302 58 L370 116 L326 178 L300 158 L300 400 Q300 420 280 420 L140 420 Q120 420 120 400 L120 158 L94 178 L50 116 Z" fill="${base}"/>
        <g clip-path="url(#shirt)">${patternMarkup}</g>
        <path d="M118 58 L166 32 C178 50 194 60 210 60 C226 60 242 50 254 32 L302 58 L370 116 L326 178 L300 158 L300 400 Q300 420 280 420 L140 420 Q120 420 120 400 L120 158 L94 178 L50 116 Z" fill="url(#cloth)"/>
        <path d="M166 32 C178 50 194 60 210 60 C226 60 242 50 254 32" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>
        <path d="M122 160 L95 179" stroke="${accent}" stroke-width="7" stroke-linecap="round" opacity=".82"/>
        <path d="M298 160 L325 179" stroke="${accent}" stroke-width="7" stroke-linecap="round" opacity=".82"/>
        <text x="210" y="142" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="900" fill="${accent}" opacity=".96">${escapeSvg(team)}</text>
        <text x="210" y="252" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="104" font-weight="900" fill="${accent}" opacity=".92">${escapeSvg(number)}</text>
        <text x="210" y="344" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="900" fill="${accent}" opacity=".9">${escapeSvg(name)}</text>
      </g>
    </svg>
  `;
}

function getPatternMarkup(pattern, base, secondary, accent) {
  const vertical = Array.from({ length: 8 }, (_, index) => `<rect x="${72 + index * 38}" y="0" width="20" height="460" fill="${index % 2 ? base : secondary}" opacity=".98"/>`).join("");
  const horizontal = Array.from({ length: 7 }, (_, index) => `<rect x="0" y="${74 + index * 46}" width="420" height="24" fill="${index % 2 ? base : secondary}" opacity=".98"/>`).join("");

  const patterns = {
    solid: `<rect width="420" height="460" fill="${base}"/><path d="M110 178 H310" stroke="${secondary}" stroke-width="12" opacity=".34"/>`,
    vertical,
    horizontal,
    pinstripe: `<rect width="420" height="460" fill="${base}"/>${Array.from({ length: 11 }, (_, index) => `<rect x="${58 + index * 30}" y="0" width="5" height="460" fill="${secondary}" opacity=".72"/>`).join("")}`,
    sash: `<rect width="420" height="460" fill="${base}"/><path d="M60 414 L360 62" stroke="${secondary}" stroke-width="42"/><path d="M78 414 L378 62" stroke="${accent}" stroke-width="8" opacity=".78"/>`,
    "chest-band": `<rect width="420" height="460" fill="${base}"/><rect x="0" y="150" width="420" height="40" fill="${secondary}"/><rect x="0" y="190" width="420" height="20" fill="${accent}"/>`,
    "center-stripe": `<rect width="420" height="460" fill="${base}"/><rect x="174" y="0" width="72" height="460" fill="${secondary}"/><rect x="194" y="0" width="32" height="460" fill="${accent}" opacity=".88"/>`,
    sleeves: `<rect width="420" height="460" fill="${base}"/><rect x="0" y="0" width="120" height="210" fill="${secondary}"/><rect x="300" y="0" width="120" height="210" fill="${secondary}"/>`,
    diagonal: `<rect width="420" height="460" fill="${base}"/><path d="M0 125 L420 25" stroke="${secondary}" stroke-width="32" opacity=".85"/><path d="M0 168 L420 68" stroke="${accent}" stroke-width="12" opacity=".72"/>`,
    half: `<rect width="210" height="460" fill="${base}"/><rect x="210" width="210" height="460" fill="${secondary}"/><rect x="202" width="16" height="460" fill="${accent}"/>`,
    geometric: `<rect width="420" height="460" fill="${base}"/><path d="M40 110 L210 36 L380 110 L210 184 Z" fill="${secondary}" opacity=".32"/><path d="M40 250 L210 176 L380 250 L210 324 Z" fill="${accent}" opacity=".24"/>`,
    chevron: `<rect width="420" height="460" fill="${base}"/><path d="M62 135 L210 214 L358 135" fill="none" stroke="${secondary}" stroke-width="28"/><path d="M72 176 L210 250 L348 176" fill="none" stroke="${accent}" stroke-width="18"/>`,
    cross: `<rect width="420" height="460" fill="${base}"/><rect x="190" y="0" width="40" height="460" fill="${secondary}" opacity=".92"/><rect x="0" y="168" width="420" height="34" fill="${accent}" opacity=".9"/>`
  };

  return patterns[pattern] || patterns.solid;
}

function escapeSvg(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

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
const productCount = document.querySelector("[data-product-count]");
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
    const matchesFilter =
      state.filter === "todos" || product.category === state.filter || product.collection === state.filter;
    const matchesSize = state.size === "todos" || product.sizes.includes(state.size);
    const searchable = normalize(`${product.name} ${product.team} ${product.collection} ${product.label} ${product.tags.join(" ")}`);
    const matchesSearch = !search || searchable.includes(search);

    return matchesFilter && matchesSize && matchesSearch;
  });
}

function renderProducts() {
  const visibleProducts = getFilteredProducts();
  if (productCount) {
    productCount.textContent = `${visibleProducts.length} modelos`;
  }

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
            <img src="${getProductImage(product)}" alt="Camisa ${product.name}" loading="lazy" />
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
  spotlightImage.src = getProductImage(product);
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
          <img src="${getProductImage(product)}" alt="Camisa ${product.name}" />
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
