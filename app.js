"use strict";

/* =========================
   MAHSULOTLAR: 64 TA
   Har bir mahsulotga alohida rasm URL berilgan.
========================= */

const imageIds = [
  "photo-1555041469-a586c61ea9bc","photo-1550254478-ead40cc54513",
  "photo-1550581190-9c1c48d21d6c","photo-1540574163026-643ea20ade25",
  "photo-1600210492486-724fe5c67fb0","photo-1600607687939-ce8a6c25118c",
  "photo-1600566753086-00f18fb6b3ea","photo-1600607687920-4e2a09cf159d",
  "photo-1616486338812-3dadae4b4ace","photo-1616486029423-aaa4789e8c9a",
  "photo-1615874694520-474822394e73","photo-1618221195710-dd6b41faaea6",
  "photo-1616486029423-aaa4789e8c9a","photo-1615874959474-d609969a20ed",
  "photo-1616486338812-3dadae4b4ace","photo-1618220179428-22790b461013",
  "photo-1505693416388-ac5ce068fe85","photo-1505693416388-ac5ce068fe85",
  "photo-1631679706909-1844bbd07221","photo-1616594039964-ae9021a400a0",
  "photo-1616486338812-3dadae4b4ace","photo-1615874694520-474822394e73",
  "photo-1618221195710-dd6b41faaea6","photo-1616486029423-aaa4789e8c9a",
  "photo-1600566753190-17f0baa2a6c3","photo-1600607687920-4e2a09cf159d",
  "photo-1600210492486-724fe5c67fb0","photo-1600566753086-00f18fb6b3ea",
  "photo-1600607687939-ce8a6c25118c","photo-1600566753190-17f0baa2a6c3",
  "photo-1600566752355-35792bedcfea","photo-1600607687920-4e2a09cf159d",
  "photo-1600566753190-17f0baa2a6c3","photo-1600607687939-ce8a6c25118c",
  "photo-1600566753086-00f18fb6b3ea","photo-1600210492486-724fe5c67fb0",
  "photo-1497366754035-f200968a6e72","photo-1497366811353-6870744d04b2",
  "photo-1497366216548-37526070297c","photo-1497366811353-6870744d04b2",
  "photo-1497366754035-f200968a6e72","photo-1497366216548-37526070297c",
  "photo-1497366811353-6870744d04b2","photo-1497366754035-f200968a6e72",
  "photo-1600210492486-724fe5c67fb0","photo-1600607687939-ce8a6c25118c",
  "photo-1600566753086-00f18fb6b3ea","photo-1618221195710-dd6b41faaea6",
  "photo-1616486338812-3dadae4b4ace","photo-1618220179428-22790b461013",
  "photo-1615874694520-474822394e73","photo-1616486029423-aaa4789e8c9a",
  "photo-1600566752355-35792bedcfea","photo-1600607687920-4e2a09cf159d",
  "photo-1600566753190-17f0baa2a6c3","photo-1600210492486-724fe5c67fb0",
  "photo-1600607687939-ce8a6c25118c","photo-1600566753086-00f18fb6b3ea",
  "photo-1618221195710-dd6b41faaea6","photo-1616486338812-3dadae4b4ace",
  "photo-1615874694520-474822394e73","photo-1618220179428-22790b461013",
  "photo-1600566752355-35792bedcfea","photo-1600607687920-4e2a09cf159d"
];

const categories = [
  { name:"Divanlar", key:"divan", image:"photo-1555041469-a586c61ea9bc" },
  { name:"Yotoqxona", key:"yotoqxona", image:"photo-1505693416388-ac5ce068fe85" },
  { name:"Oshxona", key:"oshxona", image:"photo-1600607687939-ce8a6c25118c" },
  { name:"Stol va stullar", key:"stol", image:"photo-1540574163026-643ea20ade25" },
  { name:"Ofis mebellari", key:"ofis", image:"photo-1497366754035-f200968a6e72" },
  { name:"Yoritish", key:"yoritish", image:"photo-1507473885765-e6ed057f782c" },
  { name:"Gilam va dekor", key:"dekor", image:"photo-1618221195710-dd6b41faaea6" },
  { name:"Shkaf va javonlar", key:"shkaf", image:"photo-1600210492486-724fe5c67fb0" }
];

const productNames = [
  ["Nordic divan","Luna burchak divani","Milan yumshoq divan","Classic kreslo","Velvet ikki kishilik divan","Royal lounge kreslo","Minimal divan","Comfort modulli divan"],
  ["Aura krovat","Royal king-size krovat","Minimal yotoq to‘plami","Soft bosh qismli krovat","Nordic tumbochka","Elegant komod","Luna kiyim shkafi","Modern yotoqxona javoni"],
  ["Marble oshxona stoli","Oak oshxona garnituri","Modern oshxona javoni","Nordic oshxona shkafi","Compact oshxona stoli","Elegant bufet","Wood oshxona javoni","Premium oshxona to‘plami"],
  ["Round coffee stol","Oak ovqatlanish stoli","Minimal stul","Velvet yumshoq stul","Marble jurnal stoli","Nordic bar stuli","Classic konsol stol","Modern ovqatlanish stuli"],
  ["Executive ish stoli","Ergonomic ofis kreslosi","Minimal kompyuter stoli","Pro ofis javoni","Nordic ish stoli","Comfort ofis kreslosi","Modern hujjat shkafi","Studio ish stoli"],
  ["Luna osma chiroq","Modern lyustra","Nordic stol lampasi","Glass pendant chiroq","Minimal pol lampasi","Elegant devor chirog‘i","Classic lyustra","Aura tungi chiroq"],
  ["Soft beige gilam","Abstract dekor vaza","Modern devor oynasi","Nordic dekor to‘plami","Geometric gilam","Minimal ko‘zgu","Ceramic vaza","Luxury dekor buyumi"],
  ["Sliding eshikli shkaf","Oak kitob javoni","Modern TV tumbochka","Minimal devor javoni","Classic komod","Nordic saqlash shkafi","Open shelf javoni","Premium TV konsol"]
];

const descriptions = [
  "Zamonaviy dizayn va kundalik qulaylikni birlashtirgan nafis tanlov.",
  "Sifatli materiallar va puxta ishlangan detallar bilan yaratilgan.",
  "Har qanday interyerga mos tushadigan zamonaviy kolleksiya.",
  "Uyingizga iliqlik va o‘ziga xos ko‘rinish bag‘ishlaydi."
];

const categoryKeys = ["divan","yotoqxona","oshxona","stol","ofis","yoritish","dekor","shkaf"];
const categoryLabels = ["Divanlar","Yotoqxona","Oshxona","Stol va stullar","Ofis mebellari","Yoritish","Gilam va dekor","Shkaf va javonlar"];

const products = [];
let imageIndex = 0;

productNames.forEach((group, groupIndex) => {
  group.forEach((name, itemIndex) => {
    const index = imageIndex++;
    const basePrice = 650000 + groupIndex * 175000 + itemIndex * 95000;
    products.push({
      id:index + 1,
      name,
      category:categoryKeys[groupIndex],
      categoryLabel:categoryLabels[groupIndex],
      price:basePrice,
      oldPrice:itemIndex % 3 === 0 ? Math.round(basePrice * 1.18) : null,
      rating:Number((4.6 + ((index % 4) * 0.1)).toFixed(1)),
      description:descriptions[index % descriptions.length],
      image:`https://images.unsplash.com/${imageIds[index]}?auto=format&fit=crop&w=850&q=85`,
      badge:itemIndex % 3 === 0 ? "CHEGIRMA" : itemIndex % 3 === 1 ? "TOP" : "YANGI"
    });
  });
});

/* =========================
   ELEMENTLAR VA XOTIRA
========================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const readStore = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const saveStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const money = (value) => new Intl.NumberFormat("uz-UZ").format(value) + " so‘m";

let cart = readStore("homeStoreCart", []);
let favorites = readStore("homeStoreFavorites", []);
let profile = readStore("homeStoreProfile", null);
let orders = readStore("homeStoreOrders", []);
let activeCategory = "all";
let searchTerm = "";
let visibleCount = 16;
let heroIndex = 0;
let heroTimer = null;

const heroSlides = [
  { title:"Living beautifully.", image:"photo-1600210492486-724fe5c67fb0", number:"01 / 05" },
  { title:"A peaceful bedroom.", image:"photo-1505693416388-ac5ce068fe85", number:"02 / 05" },
  { title:"The art of cooking.", image:"photo-1600607687939-ce8a6c25118c", number:"03 / 05" },
  { title:"Work in comfort.", image:"photo-1497366754035-f200968a6e72", number:"04 / 05" },
  { title:"Details make a home.", image:"photo-1618221195710-dd6b41faaea6", number:"05 / 05" }
];

function showSuccess(message) {
  $("#successMessage").textContent = message;
  openModal("successModal");
}

function openModal(id) {
  closeAllPanels();
  $("#" + id)?.classList.add("open");
  $("#overlay").classList.add("open");
}

function openDrawer(id) {
  closeAllPanels();
  $("#" + id)?.classList.add("open");
  $("#overlay").classList.add("open");
}

function closeAllPanels() {
  $$(".drawer,.modal").forEach(el => el.classList.remove("open"));
  $("#overlay").classList.remove("open");
}

function updateCounters() {
  $("#cartCount").textContent = cart.reduce((sum,item) => sum + item.quantity,0);
  $("#favoriteCount").textContent = favorites.length;
  $("#drawerCartCount").textContent = `(${cart.reduce((sum,item) => sum + item.quantity,0)})`;
}

/* =========================
   CAROUSEL
========================= */

function renderHero() {
  const slide = heroSlides[heroIndex];
  $("#heroImage").style.backgroundImage =
    `url("https://images.unsplash.com/${slide.image}?auto=format&fit=crop&w=1400&q=90")`;
  $(".hero-image-label span").textContent = slide.number;
  $(".hero-image-label strong").textContent = slide.title;
  $("#heroDots").innerHTML = heroSlides.map((_,i) =>
    `<button class="${i === heroIndex ? "active" : ""}" data-slide="${i}" aria-label="${i+1}-slayd"></button>`
  ).join("");
}

function changeHero(step) {
  heroIndex = (heroIndex + step + heroSlides.length) % heroSlides.length;
  renderHero();
  restartHeroTimer();
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    heroIndex = (heroIndex + 1) % heroSlides.length;
    renderHero();
  }, 5500);
}

/* =========================
   KATEGORIYALAR
========================= */

function renderCategories() {
  $("#categoryGrid").innerHTML = categories.map(category => `
    <article class="category-card" data-category="${category.key}"
      style="background-image:url('https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=700&q=85')">
      <div><strong>${category.name}</strong><small>To‘plamni ko‘rish ↗</small></div>
    </article>
  `).join("");

  $("#filterChips").innerHTML = `
    <button class="chip ${activeCategory === "all" ? "active" : ""}" data-category="all">Barchasi</button>
    ${categories.map(c => `<button class="chip ${activeCategory === c.key ? "active" : ""}" data-category="${c.key}">${c.name}</button>`).join("")}
  `;
}

/* =========================
   MAHSULOTLAR
========================= */

function getFilteredProducts() {
  let result = products.filter(product => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const query = searchTerm.toLocaleLowerCase("uz");
    const matchesSearch = !query ||
      `${product.name} ${product.categoryLabel} ${product.description}`.toLocaleLowerCase("uz").includes(query);
    return matchesCategory && matchesSearch;
  });

  const sort = $("#sortSelect").value;
  if (sort === "low") result.sort((a,b) => a.price - b.price);
  if (sort === "high") result.sort((a,b) => b.price - a.price);
  if (sort === "rating") result.sort((a,b) => b.rating - a.rating);
  if (sort === "name") result.sort((a,b) => a.name.localeCompare(b.name,"uz"));
  return result;
}

function renderProducts() {
  const result = getFilteredProducts();
  const shown = result.slice(0,visibleCount);

  $("#productTotal").textContent = `${result.length} ta mahsulot`;
  $("#emptyState").classList.toggle("hidden",result.length !== 0);
  $("#loadMore").classList.toggle("hidden",result.length <= visibleCount);

  $("#productGrid").innerHTML = shown.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">${product.badge}</span>
        <button class="favorite-btn ${favorites.includes(product.id) ? "active" : ""}"
          data-favorite="${product.id}" aria-label="Sevimlilarga qo‘shish">
          ${favorites.includes(product.id) ? "♥" : "♡"}
        </button>
        <button class="quick-view" data-details="${product.id}">Tezkor ko‘rish</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.categoryLabel}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-meta">
          <div><span class="product-price">${money(product.price)}</span>
          ${product.oldPrice ? `<span class="product-old">${money(product.oldPrice)}</span>` : ""}</div>
          <span class="product-rating">★ ${product.rating}</span>
        </div>
        <div class="product-actions">
          <button data-add="${product.id}">Savatchaga</button>
          <button data-details="${product.id}">Batafsil</button>
        </div>
      </div>
    </article>
  `).join("");
}

function setCategory(category) {
  activeCategory = category;
  visibleCount = 16;
  renderCategories();
  renderProducts();
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites,id];

  saveStore("homeStoreFavorites",favorites);
  updateCounters();
  renderProducts();
  if ($("#favoritesDrawer").classList.contains("open")) renderFavorites();
}

/* =========================
   SAVATCHA
========================= */

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({id,quantity:1});

  saveStore("homeStoreCart",cart);
  updateCounters();
  renderCart();
  showToast("Mahsulot savatchaga qo‘shildi");
}

function changeQuantity(id,amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  saveStore("homeStoreCart",cart);
  updateCounters();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveStore("homeStoreCart",cart);
  updateCounters();
  renderCart();
}

function cartTotal() {
  return cart.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  },0);
}

function renderCart() {
  const host = $("#cartItems");
  if (!cart.length) {
    host.innerHTML = `<div class="drawer-empty">Savatchangiz hozircha bo‘sh.<br>Yoqtirgan mahsulotingizni tanlang.</div>`;
  } else {
    host.innerHTML = cart.map(item => {
      const p = products.find(product => product.id === item.id);
      if (!p) return "";
      return `
        <div class="cart-row">
          <img src="${p.image}" alt="${p.name}">
          <div>
            <h4>${p.name}</h4><p>${money(p.price)}</p>
            <div class="quantity">
              <button data-qty="${p.id}" data-amount="-1">−</button>
              <span>${item.quantity}</span>
              <button data-qty="${p.id}" data-amount="1">+</button>
            </div>
          </div>
          <button class="remove-item" data-remove="${p.id}" aria-label="O‘chirish">×</button>
        </div>`;
    }).join("");
  }
  $("#cartTotal").textContent = money(cartTotal());
  $("#checkoutTotal").textContent = money(cartTotal());
}

function renderFavorites() {
  const host = $("#favoriteItems");
  const list = products.filter(p => favorites.includes(p.id));
  host.innerHTML = list.length ? list.map(p => `
    <div class="cart-row">
      <img src="${p.image}" alt="${p.name}">
      <div><h4>${p.name}</h4><p>${money(p.price)}</p>
      <button class="text-link" data-add="${p.id}">Savatchaga qo‘shish</button></div>
      <button class="remove-item" data-favorite="${p.id}">♥</button>
    </div>
  `).join("") : `<div class="drawer-empty">Hozircha sevimli mahsulotlar yo‘q.</div>`;
}

/* =========================
   MAHSULOT TAFSILOTI
========================= */

function showProductDetails(id) {
  const p = products.find(product => product.id === id);
  if (!p) return;

  $("#productModalContent").innerHTML = `
    <div class="product-detail">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <span class="eyebrow">${p.categoryLabel}</span>
        <h2>${p.name}</h2>
        <div class="product-rating">★ ${p.rating} / 5</div>
        <p>${p.description} HOME STORE kolleksiyasidagi ushbu mahsulot interyeringizga nafislik va qulaylik olib kiradi.</p>
        <h3>${money(p.price)}</h3>
        <p>Mahsulot kodi: HS-${String(p.id).padStart(4,"0")}</p>
        <button class="btn btn-dark full-btn" data-add="${p.id}">Savatchaga qo‘shish</button>
      </div>
    </div>`;
  openModal("productModal");
}

/* =========================
   BUYURTMA
========================= */

$("#checkoutForm").addEventListener("submit",event => {
  event.preventDefault();
  if (!cart.length) {
    showSuccess("Savatchangiz bo‘sh. Avval mahsulot tanlang.");
    return;
  }

  const form = new FormData(event.currentTarget);
  const order = {
    number:"HS" + Date.now().toString().slice(-8),
    name:form.get("name"),
    phone:form.get("phone"),
    address:form.get("address"),
    note:form.get("note"),
    items:cart.map(item => ({...item})),
    total:cartTotal(),
    date:new Date().toLocaleDateString("uz-UZ")
  };

  orders.unshift(order);
  saveStore("homeStoreOrders",orders);
  cart = [];
  saveStore("homeStoreCart",cart);
  updateCounters();
  renderCart();
  event.currentTarget.reset();
  closeAllPanels();
  showSuccess(`Buyurtmangiz qabul qilindi. Buyurtma raqami: ${order.number}. Bu demo buyurtma brauzeringizda saqlandi.`);
  renderOrderHistory();
});

/* =========================
   PROFIL
========================= */

function renderProfile() {
  const info = $("#profileInfo");
  const form = $("#profileForm");
  const logout = $("#logoutBtn");

  if (profile) {
    $("#profileTitle").textContent = "Shaxsiy kabinetingiz";
    form.classList.add("hidden");
    info.classList.remove("hidden");
    logout.classList.remove("hidden");
    info.innerHTML = `<strong>${escapeHTML(profile.name)}</strong><br>Telefon: ${escapeHTML(profile.phone)}<br><small>Profil ma’lumotlari ushbu qurilmada saqlanadi.</small>`;
  } else {
    $("#profileTitle").textContent = "Profilga kirish";
    form.classList.remove("hidden");
    info.classList.add("hidden");
    logout.classList.add("hidden");
  }
  renderOrderHistory();
}

function renderOrderHistory() {
  const host = $("#orderHistory");
  if (!profile || !orders.length) {
    host.innerHTML = "";
    return;
  }
  host.innerHTML = `<h3>Buyurtmalar tarixi</h3>` + orders
    .filter(order => order.phone === profile.phone)
    .map(order => `<p><strong>${order.number}</strong> · ${order.date}<br>${money(order.total)}</p>`)
    .join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g,char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}

$("#profileForm").addEventListener("submit",event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  profile = {name:data.get("name").trim(),phone:data.get("phone").trim()};
  saveStore("homeStoreProfile",profile);
  renderProfile();
  showSuccess("Profil ma’lumotlari saqlandi.");
});

$("#logoutBtn").addEventListener("click",() => {
  profile = null;
  saveStore("homeStoreProfile",profile);
  renderProfile();
  showSuccess("Profildan chiqdingiz.");
});

/* =========================
   TOAST XABAR
========================= */

let toastTimer;
function showToast(message) {
  let toast = $("#siteToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "siteToast";
    toast.style.cssText = "position:fixed;bottom:25px;left:50%;transform:translateX(-50%);z-index:100;background:#292a23;color:#fff;padding:13px 20px;border-radius:5px;font-size:12px;box-shadow:0 8px 25px #0002";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.style.display = "none",2400);
}

/* =========================
   TUGMALAR VA HODISALAR
========================= */

document.addEventListener("click",event => {
  const target = event.target.closest("button,[data-category]");
  if (!target) return;

  if (target.dataset.add) {
    addToCart(Number(target.dataset.add));
    if ($("#productModal").classList.contains("open")) closeAllPanels();
  }

  if (target.dataset.favorite) toggleFavorite(Number(target.dataset.favorite));
  if (target.dataset.details) showProductDetails(Number(target.dataset.details));

  if (target.dataset.qty) {
    changeQuantity(Number(target.dataset.qty),Number(target.dataset.amount));
  }

  if (target.dataset.remove) removeFromCart(Number(target.dataset.remove));

  if (target.dataset.category) {
    setCategory(target.dataset.category);
    if (target.classList.contains("category-card")) {
      $("#products").scrollIntoView({behavior:"smooth"});
    }
  }

  if (target.dataset.slide !== undefined) {
    heroIndex = Number(target.dataset.slide);
    renderHero();
    restartHeroTimer();
  }

  if (target.dataset.close) closeAllPanels();
});

$("#heroPrev").addEventListener("click",() => changeHero(-1));
$("#heroNext").addEventListener("click",() => changeHero(1));

$("#menuToggle").addEventListener("click",() => {
  $("#mobileNav").classList.toggle("open");
});

$$(".mobile-nav a").forEach(link => {
  link.addEventListener("click",() => $("#mobileNav").classList.remove("open"));
});

$("#searchToggle").addEventListener("click",() => {
  $("#searchPanel").classList.toggle("open");
  if ($("#searchPanel").classList.contains("open")) $("#searchInput").focus();
});
$("#searchClose").addEventListener("click",() => $("#searchPanel").classList.remove("open"));

function runSearch() {
  searchTerm = $("#searchInput").value.trim();
  activeCategory = "all";
  visibleCount = 64;
  renderCategories();
  renderProducts();
  $("#products").scrollIntoView({behavior:"smooth"});
}
$("#searchSubmit").addEventListener("click",runSearch);
$("#searchInput").addEventListener("keydown",event => {
  if (event.key === "Enter") runSearch();
});

$("#sortSelect").addEventListener("change",renderProducts);
$("#loadMore").addEventListener("click",() => {
  visibleCount += 16;
  renderProducts();
});

$("#cartOpen").addEventListener("click",() => {
  renderCart();
  openDrawer("cartDrawer");
});
$("#favoritesOpen").addEventListener("click",() => {
  renderFavorites();
  openDrawer("favoritesDrawer");
});
$("#profileOpen").addEventListener("click",() => {
  renderProfile();
  openModal("profileModal");
});
$("#checkoutOpen").addEventListener("click",() => {
  if (!cart.length) {
    showToast("Savatchangiz bo‘sh.");
    return;
  }
  $("#checkoutTotal").textContent = money(cartTotal());
  openModal("checkoutModal");
});

$("#overlay").addEventListener("click",closeAllPanels);

$("#themeToggle").addEventListener("click",() => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  $("#themeToggle").textContent = dark ? "☀" : "☾";
  localStorage.setItem("homeStoreTheme",dark ? "dark" : "light");
});

window.addEventListener("scroll",() => {
  $("#backTop").classList.toggle("visible",window.scrollY > 500);
});
$("#backTop").addEventListener("click",() => window.scrollTo({top:0,behavior:"smooth"}));

$("#newsletterForm").addEventListener("submit",event => {
  event.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  if (!email) return;
  const subscribers = readStore("homeStoreSubscribers",[]);
  if (!subscribers.includes(email)) {
    subscribers.push(email);
    saveStore("homeStoreSubscribers",subscribers);
  }
  event.currentTarget.reset();
  showSuccess("Obunangiz demo rejimida saqlandi. Rahmat!");
});

/* =========================
   RASMLAR XATOSINI USHLASH
========================= */

document.addEventListener("error",event => {
  if (event.target.tagName === "IMG") {
    event.target.style.opacity = ".25";
    event.target.alt = "Rasm yuklanmadi";
  }
},true);

/* =========================
   SAYTNI ISHGA TUSHIRISH
========================= */

function init() {
  if (localStorage.getItem("homeStoreTheme") === "dark") {
    document.body.classList.add("dark");
    $("#themeToggle").textContent = "☀";
  }

  renderHero();
  restartHeroTimer();
  renderCategories();
  renderProducts();
  renderCart();
  renderFavorites();
  renderProfile();
  updateCounters();
}

init();