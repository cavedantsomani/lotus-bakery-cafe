/* ============================================
   Lotus Bakery & Cafe — shared script
   Edit the CONTACT details and PRODUCTS list below.
   ============================================ */

const CONTACT = {
  whatsapp: "919352228007",          // country code + number, no "+" or spaces
  phone: "+919352228007",
  phoneDisplay: "+91 93522 28007",
  email: "lotuscafe@gmail.com",
  address: "Vinod Nagar, Opposite Bhagwati, Beawar, Rajasthan - 305901"
};

const IMG = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

/* category: cakes | pastries | breads | cookies | snacks | beverages */
const PRODUCTS = [
  { name: "Chocolate Truffle Cake", cat: "cakes", price: 650, unit: "/ 1 kg", emo: "🎂", tag: "Bestseller", eggless: true,
    desc: "Layers of rich chocolate sponge drenched in silky truffle ganache.", img: IMG("photo-1578985545062-69928b1d9587"), featured: true },
  { name: "Black Forest Cake", cat: "cakes", price: 550, unit: "/ 1 kg", emo: "🍒", tag: "Classic", eggless: true,
    desc: "Whipped cream, dark cherries and chocolate shavings — the OG party cake.", img: IMG("photo-1606890737304-57a1ca8a5b62") },
  { name: "Red Velvet Cake", cat: "cakes", price: 750, unit: "/ 1 kg", emo: "❤️", tag: "Love pick", eggless: true,
    desc: "Velvety red sponge with smooth cream-cheese frosting.", img: IMG("photo-1586788680434-30d324b2d46f"), featured: true },
  { name: "Custom Theme Cake", cat: "cakes", price: 900, unit: "onwards", emo: "🎉", tag: "Made to order", eggless: true,
    desc: "Birthdays, anniversaries, baby showers — tell us your theme, we bake the dream.", img: IMG("photo-1535141192574-5d4897c12636") },

  { name: "Chocolate Pastry", cat: "pastries", price: 70, unit: "/ pc", emo: "🍫", tag: "Fan fav", eggless: true,
    desc: "A single slice of chocolatey bliss for those 4 pm cravings.", img: IMG("photo-1488477181946-6428a0291777") },
  { name: "Pineapple Pastry", cat: "pastries", price: 60, unit: "/ pc", emo: "🍍", tag: "Fresh", eggless: true,
    desc: "Light sponge, fresh cream and juicy pineapple bits.", img: IMG("photo-1464349095431-e9a21285b5f3") },
  { name: "Butter Croissant", cat: "pastries", price: 80, unit: "/ pc", emo: "🥐", tag: "Flaky", eggless: false,
    desc: "Golden, buttery, flaky layers — baked fresh every morning.", img: IMG("photo-1555507036-ab1f4038808a"), featured: true },
  { name: "Chocolate Donut", cat: "pastries", price: 60, unit: "/ pc", emo: "🍩", tag: "Kids' choice", eggless: false,
    desc: "Soft ring donut dipped in chocolate glaze with sprinkles.", img: IMG("photo-1551024601-bec78aea704b"), featured: true },

  { name: "Milk Bread", cat: "breads", price: 45, unit: "/ loaf", emo: "🍞", tag: "Daily fresh", eggless: true,
    desc: "Soft, fluffy sandwich loaf for your perfect breakfast.", img: IMG("photo-1509440159596-0249088772ff") },
  { name: "Whole Wheat Brown Bread", cat: "breads", price: 55, unit: "/ loaf", emo: "🌾", tag: "Healthy", eggless: true,
    desc: "Wholesome atta loaf, high in fibre and full of goodness.", img: IMG("photo-1549931319-a545dcf3bc73") },
  { name: "Garlic Bread", cat: "breads", price: 90, unit: "/ pack", emo: "🧄", tag: "Cheesy", eggless: true,
    desc: "Toasty bread loaded with garlic butter, herbs and cheese.", img: IMG("photo-1619535860434-ba1d8fa12536") },
  { name: "Ladi Pav", cat: "breads", price: 35, unit: "/ 6 pcs", emo: "🥖", tag: "Pav bhaji ready", eggless: true,
    desc: "Pillow-soft pav, just right for pav bhaji and vada pav.", img: IMG("photo-1598373182133-52452f7691ef") },

  { name: "Choco Chip Cookies", cat: "cookies", price: 180, unit: "/ 250 g", emo: "🍪", tag: "Bestseller", eggless: true,
    desc: "Crunchy on the edges, gooey in the middle, loaded with chips.", img: IMG("photo-1558961363-fa8fdf82db35"), featured: true },
  { name: "Nankhatai", cat: "cookies", price: 160, unit: "/ 250 g", emo: "⭐", tag: "Desi classic", eggless: true,
    desc: "Melt-in-the-mouth ghee cookies with cardamom — chai's best friend.", img: IMG("photo-1499636136210-6f4ee915583e") },
  { name: "Atta Jeera Biscuits", cat: "cookies", price: 140, unit: "/ 250 g", emo: "🥠", tag: "Tea time", eggless: true,
    desc: "Crispy wheat biscuits with a hint of roasted cumin.", img: IMG("photo-1590080875515-8a3a8dc5735e") },

  { name: "Veg Puff", cat: "snacks", price: 30, unit: "/ pc", emo: "🥟", tag: "Hot & crispy", eggless: true,
    desc: "Flaky puff pastry stuffed with spicy mixed-veg masala.", img: IMG("photo-1601050690597-df0568f70950"), featured: true },
  { name: "Paneer Tikka Sandwich", cat: "snacks", price: 110, unit: "/ plate", emo: "🥪", tag: "Grilled", eggless: true,
    desc: "Grilled sandwich packed with smoky paneer tikka and veggies.", img: IMG("photo-1528735602780-2552fd46c7af") },
  { name: "Cheese Burst Pizza", cat: "snacks", price: 199, unit: "/ 8 inch", emo: "🍕", tag: "Cheesy", eggless: true,
    desc: "Stretchy cheese, fresh veggies and our house-made base.", img: IMG("photo-1513104890138-7c749659a591") },

  { name: "Cold Coffee", cat: "beverages", price: 120, unit: "/ glass", emo: "🧋", tag: "Chill vibes", eggless: true,
    desc: "Thick, creamy and frothy — Beawar's favourite summer cooler.", img: IMG("photo-1461023058943-07fcbe16d735"), featured: true },
  { name: "Cappuccino", cat: "beverages", price: 110, unit: "/ cup", emo: "☕", tag: "Freshly brewed", eggless: true,
    desc: "Bold espresso topped with velvety milk foam and a little art.", img: IMG("photo-1495474472287-4d71bcdd2085"), featured: true },
  { name: "Masala Chai", cat: "beverages", price: 40, unit: "/ cup", emo: "🫖", tag: "Desi love", eggless: true,
    desc: "Kadak chai brewed with ginger, elaichi and lots of pyaar.", img: IMG("photo-1571934811356-5cc061b6821f") },
  { name: "Oreo Shake", cat: "beverages", price: 140, unit: "/ glass", emo: "🥤", tag: "Indulgent", eggless: true,
    desc: "Crushed Oreos blended with ice cream and milk. Pure joy.", img: IMG("photo-1572490122747-3968b75cc699") }
];
/* eggless: true here means "available eggless" */

const CATEGORY_SLANGS = {
  all: "Can't decide? Neither can we — that's why we made it all! 😋",
  cakes: "Life happens, cake helps. 🎂",
  pastries: "Every slice is a little piece of happiness. 🍰",
  breads: "Rise & shine — fresh bread o'clock! 🍞",
  cookies: "Keep calm and dunk a cookie. 🍪",
  snacks: "Hunger pangs? We've got your back (and your snacks). 🥪",
  beverages: "Espresso yourself — one sip at a time. ☕"
};

/* ---------- helpers ---------- */
const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

const waIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.41 9.41 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.27 11.27 0 0 0 12.04.71C5.78.71.68 5.8.68 12.06c0 2 .52 3.95 1.52 5.67L.6 23.29l5.7-1.5a11.33 11.33 0 0 0 5.73 1.46h.01c6.26 0 11.35-5.09 11.36-11.35 0-3.03-1.18-5.89-3.32-8.03z"/></svg>`;
const phoneIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>`;

function productCard(p) {
  const msg = `Hello Lotus Bakery & Cafe! 🪷\nI'd like to order: ${p.name} (₹${p.price} ${p.unit}).\nPlease confirm availability.`;
  return `
    <article class="product-card reveal">
      <div class="art">${p.emo}
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.remove()">
        <span class="tag">${p.tag}</span>
        ${p.eggless ? '<span class="tag veg">🟢 Eggless</span>' : ""}
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-foot">
          <span class="price">₹${p.price} <small>${p.unit}</small></span>
          <a class="btn btn-wa btn-sm" href="${waLink(msg)}" target="_blank" rel="noopener">${waIcon} Order</a>
        </div>
      </div>
    </article>`;
}

function renderProducts(el, cat) {
  const list = cat === "featured" ? PRODUCTS.filter((p) => p.featured)
             : cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
  el.innerHTML = list.map(productCard).join("");
  observeReveals(el);
}

/* ---------- reveal on scroll ---------- */
let revealObserver;
function observeReveals(root = document) {
  const els = root.querySelectorAll(".reveal:not(.show)");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("show")); return; }
  revealObserver ||= new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("show"); revealObserver.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach((e) => revealObserver.observe(e));
}

/* ---------- page setup ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
      toggle.textContent = links.classList.contains("open") ? "✕" : "☰";
    });
  }

  // Header shadow
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => header && header.classList.toggle("scrolled", window.scrollY > 10));

  // Floating WhatsApp + call buttons (every page)
  const fab = document.createElement("div");
  fab.className = "float-actions";
  fab.innerHTML = `
    <a class="float-btn call" href="tel:${CONTACT.phone}" aria-label="Call us">${phoneIcon}</a>
    <a class="float-btn wa" href="${waLink("Hello Lotus Bakery & Cafe! 🪷 I'd like to place an order.")}" target="_blank" rel="noopener" aria-label="Order on WhatsApp">
      ${waIcon}<span class="float-tip">Order on WhatsApp 💬</span>
    </a>`;
  document.body.appendChild(fab);

  // Any element with data-wa gets a WhatsApp link
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.wa || "Hello Lotus Bakery & Cafe! 🪷 I'd like to place an order.");
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-wa-icon]").forEach((el) => el.insertAdjacentHTML("afterbegin", waIcon));
  document.querySelectorAll("[data-phone-icon]").forEach((el) => el.insertAdjacentHTML("afterbegin", phoneIcon));

  // Featured products on home
  const featured = document.getElementById("featured-grid");
  if (featured) renderProducts(featured, "featured");

  // Menu page with filters
  const menuGrid = document.getElementById("menu-grid");
  if (menuGrid) {
    const slang = document.getElementById("menu-slang");
    const show = (cat) => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === cat));
      slang.textContent = CATEGORY_SLANGS[cat];
      renderProducts(menuGrid, cat);
    };
    document.querySelectorAll(".filter-btn").forEach((b) => b.addEventListener("click", () => {
      show(b.dataset.cat);
      history.replaceState(null, "", b.dataset.cat === "all" ? "menu.html" : `#${b.dataset.cat}`);
    }));
    const start = location.hash.slice(1);
    show(CATEGORY_SLANGS[start] ? start : "all");
  }

  // Order form (contact page)
  const form = document.getElementById("order-form");
  if (form) {
    const itemSelect = form.querySelector("#o-item");
    itemSelect.innerHTML = '<option value="">— Choose a treat —</option>' +
      PRODUCTS.map((p) => `<option>${p.name}</option>`).join("") + "<option>Something else (write below)</option>";

    const err = document.getElementById("form-error");
    const build = () => {
      const v = (id) => form.querySelector(id).value.trim();
      if (!v("#o-name") || !v("#o-item")) {
        err.textContent = "Please add your name and choose what you'd like to order. 🙂";
        err.style.display = "block";
        return null;
      }
      err.style.display = "none";
      return [
        "Hello Lotus Bakery & Cafe! 🪷 New order:",
        `Name: ${v("#o-name")}`,
        v("#o-phone") && `Phone: ${v("#o-phone")}`,
        `Item: ${v("#o-item")}`,
        `Quantity: ${v("#o-qty") || "1"}`,
        v("#o-date") && `Needed on: ${v("#o-date")}`,
        `Pickup / Delivery: ${v("#o-mode")}`,
        v("#o-note") && `Note: ${v("#o-note")}`
      ].filter(Boolean).join("\n");
    };
    document.getElementById("send-wa").addEventListener("click", () => {
      const msg = build(); if (msg) window.open(waLink(msg), "_blank", "noopener");
    });
    document.getElementById("send-mail").addEventListener("click", () => {
      const msg = build();
      if (msg) location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("New order — Lotus Bakery & Cafe")}&body=${encodeURIComponent(msg)}`;
    });
  }

  // Footer year
  document.querySelectorAll(".year").forEach((y) => (y.textContent = new Date().getFullYear()));

  observeReveals();
});
