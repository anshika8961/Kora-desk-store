const products = [
  {
    id: 1,
    name: "Arc Brass Desk Lamp",
    category: "lighting",
    price: 1899,
    desc: "Warm dimmable LED bar with a weighted matte base for late-night reading.",
    image: "https://unsplash.com"
  },
  {
    id: 2,
    name: "Merino Felt Desk Mat",
    category: "mats",
    price: 999,
    desc: "Soft 3 mm charcoal wool pad that cushions wrists and keeps mice tracking smoothly.",
    image: "https://unsplash.com"
  },
  {
    id: 3,
    name: "Oak Pen & Card Tray",
    category: "storage",
    price: 649,
    desc: "Carved solid oak catchall tray for pens, flash drives, and earbuds.",
    image: "https://unsplash.com"
  },
  {
    id: 4,
    name: "Clip-On Monitor Light",
    category: "lighting",
    price: 1599,
    desc: "Zero-glare asymmetric lamp that rests neatly along the top edge of any laptop or monitor.",
    image: "https://unsplash.com"
  },
  {
    id: 5,
    name: "Cork Coaster Trio",
    category: "mats",
    price: 399,
    desc: "Water-resistant natural cork pads sized for mugs and insulated tumblers.",
    image: "https://unsplash.com"
  },
  {
    id: 6,
    name: "Foldable Cable Pouch",
    category: "storage",
    price: 799,
    desc: "Elastic mesh pockets keep chargers, adapters, and dongles untangled in a backpack.",
    image: "https://unsplash.com"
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