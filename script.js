function makeCardArt(bg, accent, label, shape) {
  const icons = {
    hero: `<rect x="115" y="135" width="370" height="14" rx="7" fill="${accent}" opacity="0.22"/><rect x="195" y="62" width="180" height="75" rx="8" fill="${accent}"/><rect x="205" y="72" width="160" height="55" rx="4" fill="#f7f5f0"/><path d="M415 135 V72 Q415 48 388 48" stroke="${accent}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="384" cy="54" r="10" fill="#e6b86a"/>`,
    lamp: `<rect x="155" y="155" width="90" height="12" rx="6" fill="${accent}"/><path d="M200 155 V78 Q200 52 168 52" stroke="${accent}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M148 56 H188 L178 74 H158 Z" fill="#d9a452"/>`,
    mat: `<rect x="75" y="65" width="250" height="105" rx="14" fill="${accent}" opacity="0.88"/><rect x="92" y="80" width="216" height="75" rx="9" fill="none" stroke="#f7f5f0" stroke-dasharray="6 5" stroke-width="2"/><circle cx="272" cy="118" r="14" fill="#f7f5f0" opacity="0.85"/>`,
    tray: `<rect x="95" y="82" width="210" height="74" rx="18" fill="${accent}"/><rect x="110" y="95" width="118" height="48" rx="10" fill="#f7f5f0" opacity="0.35"/><rect x="238" y="95" width="52" height="48" rx="10" fill="#f7f5f0" opacity="0.35"/>`,
    bar: `<rect x="95" y="96" width="210" height="18" rx="9" fill="${accent}"/><rect x="184" y="76" width="32" height="22" rx="4" fill="${accent}" opacity="0.7"/><polygon points="110,114 290,114 325,168 75,168" fill="#e6b86a" opacity="0.28"/>`,
    coaster: `<circle cx="165" cy="116" r="42" fill="${accent}" opacity="0.9"/><circle cx="230" cy="116" r="42" fill="#b88456" opacity="0.9"/><circle cx="230" cy="116" r="32" fill="none" stroke="#f7f5f0" stroke-width="2" opacity="0.6"/>`,
    pouch: `<rect x="115" y="66" width="170" height="106" rx="16" fill="${accent}"/><line x1="115" y1="104" x2="285" y2="104" stroke="#f7f5f0" stroke-width="3"/><circle cx="200" cy="104" r="6" fill="#e6b86a"/>`
  };
  const ns = "http://" + "www." + "w3.org" + "/2000/svg";
  const svg = `<svg xmlns="${ns}" width="400" height="220" viewBox="0 0 400 220"><rect width="400" height="220" fill="${bg}"/>${icons[shape] || icons.tray}<text x="200" y="198" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="600" letter-spacing="1.5" fill="${accent}" opacity="0.85">${label.toUpperCase()}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

document.getElementById("heroImg").src = makeCardArt("#e8e2d5", "#2d5a4c", "Kora Desk Studio", "hero");

const products = [
  {
    id: 1,
    name: "Arc Brass Desk Lamp",
    category: "lighting",
    price: 1899,
    desc: "Warm dimmable LED bar with a weighted matte base for late-night reading.",
    image: makeCardArt("#efe9dc", "#2d5a4c", "Lighting", "lamp")
  },
  {
    id: 2,
    name: "Merino Felt Desk Mat",
    category: "mats",
    price: 999,
    desc: "Soft 3 mm charcoal wool pad that cushions wrists and keeps mice tracking smoothly.",
    image: makeCardArt("#e5e7e3", "#38443e", "Desk Mats", "mat")
  },
  {
    id: 3,
    name: "Oak Pen & Card Tray",
    category: "storage",
    price: 649,
    desc: "Carved solid oak catchall tray for pens, flash drives, and earbuds.",
    image: makeCardArt("#efe6da", "#7c5838", "Storage", "tray")
  },
  {
    id: 4,
    name: "Clip-On Monitor Light",
    category: "lighting",
    price: 1599,
    desc: "Zero-glare asymmetric lamp that rests neatly along the top edge of any laptop or monitor.",
    image: makeCardArt("#e6ece9", "#24473c", "Lighting", "bar")
  },
  {
    id: 5,
    name: "Cork Coaster Trio",
    category: "mats",
    price: 399,
    desc: "Water-resistant natural cork pads sized for mugs and insulated tumblers.",
    image: makeCardArt("#f0e7db", "#8c6239", "Desk Mats", "coaster")
  },
  {
    id: 6,
    name: "Foldable Cable Pouch",
    category: "storage",
    price: 799,
    desc: "Elastic mesh pockets keep chargers, adapters, and dongles untangled in a backpack.",
    image: makeCardArt("#e7e9ec", "#2f3d4c", "Storage", "pouch")
  }
];

let activeCategory = "all";
let searchTerm = "";
let cart = [];
let activeModalProductId = null;

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const productModal = document.getElementById("productModal");
const overlay = document.getElementById("overlay");

function renderProducts() {
  const filtered = products.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = "<p>No matching gear found. Try another search word.</p>";
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card">
        <img src="${item.image}" alt="${item.name}" data-preview="${item.id}" />
        <div class="card-body">
          <p class="eyebrow">${item.category}</p>
          <h3>${item.name}</h3>
          <p class="price">₹${item.price.toLocaleString("en-IN")}</p>
          <div class="card-actions">
            <button class="primary-btn" data-add="${item.id}">Add</button>
            <button class="filter-btn" data-preview="${item.id}">Details</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderCart() {
  const totalQty = cart.reduce((sum, entry) => sum + entry.qty, 0);
  const totalAmount = cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
  cartCount.textContent = totalQty;
  cartTotal.textContent = `₹${totalAmount.toLocaleString("en-IN")}`;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (entry) => `
      <div class="cart-item">
        <div>
          <strong>${entry.name}</strong>
          <p>₹${entry.price.toLocaleString("en-IN")} × ${entry.qty}</p>
        </div>
        <div>
          <button class="icon-btn" data-dec="${entry.id}">−</button>
          <button class="icon-btn" data-inc="${entry.id}">+</button>
        </div>
      </div>`
    )
    .join("");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function closePanels() {
  cartDrawer.classList.remove("open");
  productModal.classList.remove("open");
  overlay.classList.remove("open");
}

document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn[data-category]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

document.getElementById("searchInput").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const addId = Number(event.target.dataset.add);
  const previewId = Number(event.target.dataset.preview);
  if (addId) addToCart(addId);
  if (previewId) {
    const item = products.find((p) => p.id === previewId);
    activeModalProductId = item.id;
    document.getElementById("modalImg").src = item.image;
    document.getElementById("modalImg").alt = item.name;
    document.getElementById("modalCategory").textContent = item.category;
    document.getElementById("modalTitle").textContent = item.name;
    document.getElementById("modalDesc").textContent = item.desc;
    document.getElementById("modalPrice").textContent = `₹${item.price.toLocaleString("en-IN")}`;
    productModal.classList.add("open");
    overlay.classList.add("open");
  }
});

document.getElementById("modalAddBtn").addEventListener("click", () => {
  if (activeModalProductId) addToCart(activeModalProductId);
  closePanels();
});

document.getElementById("cartToggleBtn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
});

document.getElementById("closeCartBtn").addEventListener("click", closePanels);
document.getElementById("closeModalBtn").addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);

cartItems.addEventListener("click", (event) => {
  const incId = Number(event.target.dataset.inc);
  const decId = Number(event.target.dataset.dec);
  if (incId) addToCart(incId);
  if (decId) {
    const entry = cart.find((c) => c.id === decId);
    entry.qty -= 1;
    if (entry.qty <= 0) cart = cart.filter((c) => c.id !== decId);
    renderCart();
  }
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  const msg = document.getElementById("checkoutMsg");
  if (cart.length === 0) {
    msg.textContent = "Add at least one item first.";
    return;
  }
  cart = [];
  renderCart();
  msg.textContent = "Demo order placed!";
});

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  const msg = document.getElementById("newsletterMsg");
  if (!email.includes("@") || !email.includes(".")) {
    msg.textContent = "Please enter a valid email address.";
    return;
  }
  msg.textContent = `Thanks! We added ${email} to the drop list.`;
  event.target.reset();
});

renderProducts();
renderCart();
