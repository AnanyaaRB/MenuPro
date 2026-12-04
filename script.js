
const STORE_KEY = "menupro_data_v1";
const PRICE_VERSION_KEY = "menupro_prices_updated_v2";
const IMAGE_VERSION_KEY = "menupro_selected_images_v1";

const defaultData = {
  
categories: [
  {
    id: 1,
    name: "Appetizers",
    description: "Delicious bites to begin",
    image: "https://i.pinimg.com/736x/40/57/2b/40572be91a8f338179d15e83f9ffa100.jpg"
  },
  {
    id: 5,
    name: "Soups & Salads",
    description: "Fresh salads and comforting soups",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Main Course",
    description: "Hearty signature dishes",
    image: "https://dinnerideas.food/wp-content/uploads/2025/09/5d906e8e-f4a3-4a71-baaa-7d93f6c1431a___5d62429580c197c0a62e650938765aca-1.jpg"
  },
  {
    id: 6,
    name: "Pizzas",
    description: "Freshly baked pizza favourites",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "Burgers",
    description: "Juicy and delicious burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "Desserts",
    description: "A sweet finish to your meal",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Beverages",
    description: "Refreshing drinks",
    image: "https://www.shutterstock.com/image-photo/artisan-coffee-drinks-latte-art-260nw-2715169949.jpg"
  },
  {
    id: 9,
    name: "Specials",
    description: "Our chef's special selections",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
  }
],


  items: [
    {
      id: 101,
      name: "Garden Fresh Salad",
      description: "Crisp greens, cherry tomatoes and house dressing.",
      categoryId: 1,
      price: 149,
      specialPrice: "",
      tags: ["Vegetarian", "Gluten-Free"],
      status: "Available",
      image: "https://natashaskitchen.com/wp-content/uploads/2023/02/House-Garden-Salad-5.jpg",
      popular: 28
    },
    {
      id: 105,
      name: "Fresh Lemonade",
      description: "Freshly squeezed lemons with a hint of mint.",
      categoryId: 4,
      price: 79,
      specialPrice: "",
      tags: ["Vegan", "Gluten-Free"],
      status: "Available",
      image: "https://i.imgur.com/VblgBXf.jpeg",
      popular: 24
    }
  ],

  stock: [
    { id: 201, name: "Mozzarella cheese", quantity: 2, unit: "kg", reorder: 4 },
    { id: 202, name: "Tomatoes", quantity: 8, unit: "kg", reorder: 3 },
    { id: 203, name: "Fresh basil", quantity: 1, unit: "bunches", reorder: 2 },
    { id: 204, name: "All-purpose flour", quantity: 12, unit: "kg", reorder: 5 }
  ]
};

// LOAD AND UPDATE SAVED DATA


function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));

    const selectedCategoryImages = {
      1: "https://i.pinimg.com/736x/40/57/2b/40572be91a8f338179d15e83f9ffa100.jpg",
      2: "https://dinnerideas.food/wp-content/uploads/2025/09/5d906e8e-f4a3-4a71-baaa-7d93f6c1431a___5d62429580c197c0a62e650938765aca-1.jpg",
      4: "https://www.shutterstock.com/image-photo/artisan-coffee-drinks-latte-art-260nw-2715169949.jpg"
    };

    const selectedItemImages = {
      101: "https://natashaskitchen.com/wp-content/uploads/2023/02/House-Garden-Salad-5.jpg",
      105: "https://i.imgur.com/VblgBXf.jpeg"
    };

    if (!saved) {
      localStorage.setItem(IMAGE_VERSION_KEY, "done");
      return structuredClone(defaultData);
    }

    const updateSelectedImages =
      localStorage.getItem(IMAGE_VERSION_KEY) !== "done";

    // Preserve existing categories and add missing default categories.
    const savedCategories = saved.categories || [];

    const categories = defaultData.categories.map(category => {
      const existing = savedCategories.find(c => c.id === category.id);

      return {
        ...category,
        ...(existing || {}),
        name: category.name,
        description: existing?.description || category.description,
        image:
          updateSelectedImages && selectedCategoryImages[category.id]
            ? selectedCategoryImages[category.id]
            : existing?.image || category.image
      };
    });

    // Preserve custom categories created by the user.
    savedCategories.forEach(category => {
      if (
        !categories.some(c => c.id === category.id) &&
        category.id !== 3
      ) {
        categories.push(category);
      }
    });

    // Preserve existing menu items and their images.
    const items = (saved.items || defaultData.items)
      .filter(i => ![102, 103, 104, 106].includes(i.id))
      .map(i => {
        const original = defaultData.items.find(x => x.id === i.id);

        return {
          ...original,
          ...i,
          image:
            updateSelectedImages && selectedItemImages[i.id]
              ? selectedItemImages[i.id]
              : i.image || original?.image || "",
          categoryId:
            i.id === 101 ? 5 :
            i.id === 105 ? 4 :
            i.categoryId
        };
      });

    // Update old sample prices only once.
    if (localStorage.getItem(PRICE_VERSION_KEY) !== "done") {
      const updatedPrices = {
        101: { price: 149, specialPrice: "" },
        105: { price: 79, specialPrice: "" }
      };

      items.forEach(item => {
        const updated = updatedPrices[item.id];

        if (updated) {
          item.price = updated.price;
          item.specialPrice = updated.specialPrice;
        }
      });

      localStorage.setItem(PRICE_VERSION_KEY, "done");
    }

    const loadedData = {
      ...structuredClone(defaultData),
      ...saved,
      categories,
      items
    };

    localStorage.setItem(STORE_KEY, JSON.stringify(loadedData));

    if (updateSelectedImages) {
      localStorage.setItem(IMAGE_VERSION_KEY, "done");
    }

    return loadedData;

  } catch (error) {
    console.error("Unable to load menu data:", error);
    return structuredClone(defaultData);
  }
}

let data = loadData();
let currentUser = localStorage.getItem("menupro_user") || "";
let activeDigitalCategory = "all";
let editing = null;
let modalType = "";

function saveData() {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
  renderAll();
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function safeImage(url) {
  const value = String(url || "").trim();

  if (/^https:\/\/[^\s"'<>]+$/i.test(value)) {
    return value;
  }

  return "";
}

// INDIAN RUPEE CURRENCY FORMAT

function money(value) {
  return "₹" + Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}

function categoryName(id) {
  return data.categories.find(c => c.id === Number(id))?.name || "Uncategorized";
}

function getCategoryImage(category) {
  return safeImage(category.image) ||
    safeImage(defaultData.categories.find(c => c.id === category.id)?.image) ||
    defaultData.categories[0].image;
}

function getItemImage(item) {
  const original = defaultData.items.find(i => i.id === item.id);

  return safeImage(item.image) ||
    safeImage(original?.image) ||
    getCategoryImage(
      data.categories.find(c => c.id === item.categoryId) ||
      defaultData.categories[0]
    );
}

function imageElement(url, alt, className) {
  return `<img class="${className}" src="${esc(url)}" alt="${esc(alt)}"
    loading="lazy"
    onerror="this.onerror=null;this.src='${esc(defaultData.categories[0].image)}';">`;
}

function notify(message) {
  const t = document.getElementById("toast");
  if (!t) return;

  t.textContent = message;
  t.classList.add("show");

  clearTimeout(notify.timer);

  notify.timer = setTimeout(() => {
    t.classList.remove("show");
  }, 2400);
}

// FORGOT PASSWORD

document.getElementById("showForgot").addEventListener("click", e => {
  e.preventDefault();
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("forgotForm").classList.remove("hidden");
});

document.getElementById("backToLogin").addEventListener("click", e => {
  e.preventDefault();
  document.getElementById("forgotForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
});

document.getElementById("forgotForm").addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
  const newPassword = document.getElementById("newPassword").value;

  let users = JSON.parse(localStorage.getItem("menupro_users") || "[]");
  const user = users.find(u => u.email === email);

  if (!user) {
    notify("No account found with this email.");
    return;
  }

  user.password = newPassword;
  localStorage.setItem("menupro_users", JSON.stringify(users));

  notify("Password reset successful! Please login.");

  document.getElementById("forgotForm").reset();
  document.getElementById("forgotForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
});

// LOGIN AND REGISTER SWITCH

document.getElementById("showRegister").addEventListener("click", e => {
  e.preventDefault();
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");
});

document.getElementById("showLogin").addEventListener("click", e => {
  e.preventDefault();
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
});

// REGISTER

document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;

  let users = JSON.parse(localStorage.getItem("menupro_users") || "[]");

  if (users.some(user => user.email === email)) {
    notify("An account with this email already exists.");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("menupro_users", JSON.stringify(users));

  notify("Registration successful! Please login.");

  document.getElementById("registerForm").reset();
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
});

// LOGIN

document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("menupro_users") || "[]");

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    notify("Invalid email or password.");
    return;
  }

  currentUser = user.name;
  localStorage.setItem("menupro_user", currentUser);

  showApp();
  notify("Welcome to MenuPro, " + currentUser + "!");
});

// SHOW / HIDE PASSWORD

document.querySelectorAll(".password-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const passwordInput = document.getElementById(button.dataset.password);

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      button.textContent = "Hide";
    } else {
      passwordInput.type = "password";
      button.textContent = "Show";
    }
  });
});

// LOGOUT

document.getElementById("logoutBtn").addEventListener("click", () => {
  currentUser = "";
  localStorage.removeItem("menupro_user");
  showApp();
});

// SHOW APP

function showApp() {
  document.getElementById("loginScreen").classList.toggle("hidden", !!currentUser);
  document.getElementById("app").classList.toggle("hidden", !currentUser);

  if (currentUser) {
    document.getElementById("userAvatar").textContent =
      currentUser.trim().charAt(0).toUpperCase();

    document.getElementById("todayDate").textContent =
      new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });

    renderAll();
  }
}

// PAGE TITLES

const pageTitles = {
  dashboard: "Dashboard",
  profile: "Restaurant Profile",
  categories: "Categories",
  items: "Menu items",
  digital: "Digital menu",
  pricing: "Pricing & offers",
  inventory: "Inventory",
  analytics: "Analytics",
  reports: "Reports"
};

// PAGE NAVIGATION

function navigate(page) {
  document.querySelectorAll(".page").forEach(p =>
    p.classList.toggle("active", p.id === "page-" + page)
  );

  document.querySelectorAll(".nav-link[data-page]").forEach(b =>
    b.classList.toggle("active", b.dataset.page === page)
  );

  document.getElementById("topTitle").textContent =
    pageTitles[page] || "MenuPro";

  document.getElementById("topEyebrow").textContent =
    page === "dashboard" ? "OVERVIEW" :
    page === "profile" ? "BUSINESS DETAILS" :
    "MENU MANAGEMENT";

  document.getElementById("sidebar").classList.remove("open");

  if (page === "digital") renderDigital();
}

document.querySelectorAll("[data-page]").forEach(b =>
  b.addEventListener("click", () => navigate(b.dataset.page))
);

document.addEventListener("click", e => {
  const go = e.target.closest("[data-goto]");
  if (go) navigate(go.dataset.goto);
});

document.getElementById("mobileMenu").addEventListener("click", () =>
  document.getElementById("sidebar").classList.toggle("open")
);

// RENDER ALL

function renderAll() {
  renderDashboard();
  renderCategories();
  renderItems();
  renderDigital();
  renderPricing();
  renderInventory();
  renderAnalytics();
  renderReports();
}

// DASHBOARD

function renderDashboard() {
  document.getElementById("statItems").textContent = data.items.length;
  document.getElementById("statCategories").textContent = data.categories.length;

  document.getElementById("statAvailable").textContent =
    data.items.filter(i => i.status === "Available").length;

  document.getElementById("statLow").textContent =
    data.stock.filter(s => s.quantity <= s.reorder).length;

  const popular = [...data.items]
    .sort((a, b) => (b.popular || 0) - (a.popular || 0))
    .slice(0, 4);

  document.getElementById("popularList").innerHTML = popular.length
    ? popular.map(i => `
      <div class="popular-row">
        <div class="popular-info">
          ${imageElement(getItemImage(i), i.name, "food-thumb-photo")}
          <div>
            <strong>${esc(i.name)}</strong>
            <small>${esc(categoryName(i.categoryId))}</small>
          </div>
        </div>
        <span class="price">${money(i.price)}</span>
      </div>
    `).join("")
    : '<div class="empty-state">Add a menu item to see it here.</div>';

  const alerts = data.stock.filter(s => s.quantity <= s.reorder);

  document.getElementById("alertList").innerHTML = alerts.length
    ? alerts.map(s => `
      <div class="alert-row">
        <div>
          <strong><i class="alert-dot"></i>${esc(s.name)}</strong>
          <small>${s.quantity} ${esc(s.unit)} remaining · Reorder at ${s.reorder}</small>
        </div>
        <span class="status limited">Low stock</span>
      </div>
    `).join("")
    : '<div class="empty-state">All stock levels look good.</div>';

  document.getElementById("categoryChips").innerHTML =
    data.categories.map(c => `
      <span class="category-chip">
        ${esc(c.name)} · ${data.items.filter(i => i.categoryId === c.id).length}
      </span>
    `).join("") || '<span class="muted">No categories yet.</span>';
}

// CATEGORIES

function renderCategories() {
  document.getElementById("categoryGrid").innerHTML = data.categories.length
    ? data.categories.map(c => `
      <article class="category-card">
        ${imageElement(getCategoryImage(c), c.name, "category-photo")}
        <div class="category-info">
          <h3>${esc(c.name)}</h3>
          <p>${data.items.filter(i => i.categoryId === c.id).length} menu items · ${esc(c.description)}</p>
        </div>
        <div class="card-actions">
          <button class="mini-btn" data-edit-category="${c.id}" title="Edit">Edit</button>
          <button class="mini-btn delete" data-delete-category="${c.id}" title="Delete">×</button>
        </div>
      </article>
    `).join("")
    : '<div class="empty-state">No categories yet. Create your first category.</div>';
}

// MENU ITEMS

function renderItems() {
  const filter = document.getElementById("categoryFilter");
  const old = filter.value;

  filter.innerHTML = '<option value="all">All categories</option>' +
    data.categories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");

  if ([...filter.options].some(o => o.value === old)) {
    filter.value = old;
  }

  const term = document.getElementById("itemSearch").value.toLowerCase();
  const cat = filter.value;
  const status = document.getElementById("statusFilter").value;

  const items = data.items.filter(i =>
    (i.name + " " + i.description + " " + (i.tags || []).join(" ")).toLowerCase().includes(term) &&
    (cat === "all" || i.categoryId === Number(cat)) &&
    (status === "all" || i.status === status)
  );

  document.getElementById("menuItemGrid").innerHTML = items.length
    ? items.map(i => `
      <article class="menu-card">
        ${imageElement(getItemImage(i), i.name, "menu-card-photo")}

        <div class="menu-card-body">
          <div style="display:flex;justify-content:space-between;gap:8px">
            <h3>${esc(i.name)}</h3>
            <span class="status ${i.status === "Out of Stock" ? "out" : i.status === "Limited Stock" ? "limited" : ""}">
              ${esc(i.status)}
            </span>
          </div>

          <p>${esc(i.description)}</p>

          <div class="tag-row">
            ${(i.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}
            <span class="tag">${esc(categoryName(i.categoryId))}</span>
          </div>

          <div class="menu-card-foot">
            <strong>${money(i.specialPrice || i.price)}</strong>
            <div class="card-actions">
              <button class="mini-btn" data-edit-item="${i.id}">Edit</button>
              <button class="mini-btn delete" data-delete-item="${i.id}">×</button>
            </div>
          </div>
        </div>
      </article>
    `).join("")
    : '<div class="empty-state"><b>No menu items found</b>Try another search or add a new dish.</div>';
}

document.getElementById("itemSearch").addEventListener("input", renderItems);
document.getElementById("categoryFilter").addEventListener("change", renderItems);
document.getElementById("statusFilter").addEventListener("change", renderItems);

// DIGITAL MENU

function renderDigital() {
  document.getElementById("digitalCategories").innerHTML =
    [{id:"all",name:"All items"}, ...data.categories].map(c => `
      <button class="filter-pill ${String(activeDigitalCategory) === String(c.id) ? "active" : ""}"
        data-digital-cat="${c.id}">
        ${esc(c.name)}
      </button>
    `).join("");

  const items = data.items.filter(i =>
    i.status !== "Out of Stock" &&
    (activeDigitalCategory === "all" || i.categoryId === Number(activeDigitalCategory))
  );

  document.getElementById("digitalMenuGrid").innerHTML = items.length
    ? items.map(i => `
      <article class="digital-food">
        ${imageElement(getItemImage(i), i.name, "digital-food-photo")}

        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;gap:8px">
            <h3>${esc(i.name)}</h3>
            <strong>${money(i.specialPrice || i.price)}</strong>
          </div>
          <p>${esc(i.description)}</p>
          <div class="tag-row">
            ${(i.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
        </div>
      </article>
    `).join("")
    : '<div class="empty-state">No dishes in this category right now.</div>';
}

document.getElementById("digitalCategories").addEventListener("click", e => {
  const b = e.target.closest("[data-digital-cat]");

  if (b) {
    activeDigitalCategory = b.dataset.digitalCat === "all"
      ? "all"
      : Number(b.dataset.digitalCat);

    renderDigital();
  }
});

// PRICING

function renderPricing() {
  document.getElementById("pricingTable").innerHTML = data.items.length
    ? data.items.map(i => `
      <tr>
        <td>
          <span class="table-name">${esc(i.name)}</span>
          <span class="table-sub">${esc(categoryName(i.categoryId))}</span>
        </td>
        <td>${money(i.price)}</td>
        <td>
          <input class="price-input" type="number" min="0" step=".01"
            placeholder="—" value="${i.specialPrice || ""}" data-special="${i.id}">
        </td>
        <td>
          ${i.specialPrice
            ? '<span class="status limited">On offer</span>'
            : '<span class="muted">No offer</span>'}
        </td>
        <td><button class="mini-btn" data-clear-offer="${i.id}">Clear offer</button></td>
      </tr>
    `).join("")
    : '<tr><td colspan="5" class="empty-state">No menu items to price yet.</td></tr>';
}

document.getElementById("pricingTable").addEventListener("change", e => {
  if (e.target.dataset.special) {
    const item = data.items.find(i => i.id === Number(e.target.dataset.special));

    if (item) {
      item.specialPrice = e.target.value === ""
        ? ""
        : Math.max(0, Number(e.target.value));

      saveData();
      notify("Special price updated.");
    }
  }
});

// INVENTORY

function stockStatus(s) {
  return s.quantity <= 0
    ? "Out of Stock"
    : s.quantity <= s.reorder
      ? "Low Stock"
      : "In Stock";
}

function renderInventory() {
  const low = data.stock.filter(s => s.quantity > 0 && s.quantity <= s.reorder).length;
  const out = data.stock.filter(s => s.quantity <= 0).length;

  document.getElementById("stockCount").textContent = data.stock.length;
  document.getElementById("stockLow").textContent = low;
  document.getElementById("stockOut").textContent = out;

  document.getElementById("inventoryTable").innerHTML = data.stock.length
    ? data.stock.map(s => `
      <tr>
        <td class="table-name">${esc(s.name)}</td>
        <td>
          <input class="price-input" type="number" min="0" step=".1"
            value="${s.quantity}" data-quantity="${s.id}"> ${esc(s.unit)}
        </td>
        <td>${s.reorder} ${esc(s.unit)}</td>
        <td>
          <span class="status ${s.quantity <= 0 ? "out" : s.quantity <= s.reorder ? "limited" : ""}">
            ${stockStatus(s)}
          </span>
        </td>
        <td>
          <button class="mini-btn" data-edit-stock="${s.id}">Edit</button>
          <button class="mini-btn delete" data-delete-stock="${s.id}">×</button>
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="5" class="empty-state">No ingredients tracked yet.</td></tr>';
}

document.getElementById("inventoryTable").addEventListener("change", e => {
  if (e.target.dataset.quantity) {
    const s = data.stock.find(x => x.id === Number(e.target.dataset.quantity));

    if (s) {
      s.quantity = Math.max(0, Number(e.target.value));
      saveData();
      notify("Stock quantity updated.");
    }
  }
});

// ANALYTICS

function renderAnalytics() {
  const total = data.items.length || 1;

  document.getElementById("categoryBars").innerHTML = data.categories.length
    ? data.categories.map(c => {
      const n = data.items.filter(i => i.categoryId === c.id).length;

      return `
        <div class="bar-line">
          <span>${esc(c.name)}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${n / total * 100}%"></div>
          </div>
          <b>${n}</b>
        </div>
      `;
    }).join("")
    : '<p class="muted">Add categories to view distribution.</p>';

  const a = data.items.filter(i => i.status === "Available").length;
  const l = data.items.filter(i => i.status === "Limited Stock").length;
  const o = data.items.filter(i => i.status === "Out of Stock").length;
  const sum = a + l + o || 1;

  document.getElementById("availabilityChart").innerHTML = `
    <div class="donut" style="--available:${a / sum * 100}%;--limited:${(a + l) / sum * 100}%"
      data-total="${data.items.length}"></div>
    <div class="legend">
      <span><i style="background:#55b894"></i>Available · ${a}</span>
      <span><i style="background:#e9b44c"></i>Limited · ${l}</span>
      <span><i style="background:#e66b75"></i>Out of stock · ${o}</span>
    </div>
  `;

  const top = [...data.categories].sort((x, y) =>
    data.items.filter(i => i.categoryId === y.id).length -
    data.items.filter(i => i.categoryId === x.id).length
  )[0];

  document.getElementById("insightTitle").textContent =
    top && data.items.length ? `${top.name} is your biggest category` : "Your menu is taking shape";

  document.getElementById("insightText").textContent =
    top && data.items.length
      ? `${data.items.filter(i => i.categoryId === top.id).length} of ${data.items.length} menu items are in ${top.name}. You have ${data.items.filter(i => i.status === "Out of Stock").length} unavailable item(s) to review.`
      : "Add menu items and categories to unlock your menu insights.";
}

// REPORTS

function renderReports() {
  const unavailable = data.items.filter(i => i.status !== "Available").length;

  document.getElementById("reportItems").textContent = data.items.length;
  document.getElementById("reportCategories").textContent = data.categories.length;
  document.getElementById("reportStock").textContent = data.stock.length;
  document.getElementById("reportUnavailable").textContent = unavailable;

  document.getElementById("reportDate").textContent =
    new Date().toLocaleDateString("en-IN");

  document.getElementById("reportSummary").innerHTML = [
    ["Total menu items", data.items.length],
    ["Menu categories", data.categories.length],
    ["Available items", data.items.filter(i => i.status === "Available").length],
    ["Limited stock items", data.items.filter(i => i.status === "Limited Stock").length],
    ["Out of stock items", data.items.filter(i => i.status === "Out of Stock").length],
    ["Ingredients tracked", data.stock.length],
    ["Low stock ingredients", data.stock.filter(s => s.quantity <= s.reorder).length],
    ["Estimated menu value", money(data.items.reduce((sum, i) => sum + Number(i.price), 0))]
  ].map(([k, v]) => `
    <div class="report-line">
      <span>${k}</span>
      <strong>${v}</strong>
    </div>
  `).join("");
}

// ADD / EDIT MODAL

const backdrop = document.getElementById("modalBackdrop");
const fields = document.getElementById("editorFields");

function openModal(type, item = null) {
  modalType = type;
  editing = item ? item.id : null;

  const isCat = type === "category";
  const isStock = type === "stock";

  document.getElementById("modalTitle").textContent =
    (item ? "Edit " : "Add ") +
    (isCat ? "category" : isStock ? "ingredient" : "menu item");

  let html = "";

  const field = (label, name, value = "", kind = "text", extra = "") =>
    `<div class="field ${extra}">
      <label>${label}</label>
      <input name="${name}" type="${kind}" value="${esc(value)}"
        ${kind === "number" ? 'min="0" step="0.01"' : ""} required>
    </div>`;

  if (isCat) {
    html =
      field("Category name", "name", item?.name || "") +
      `<div class="field full-field">
        <label>Category photo URL</label>
        <input name="image" type="url" value="${esc(item?.image || "")}"
          placeholder="Paste an image URL" required>
      </div>
      <div class="field full-field">
        <label>Description</label>
        <input name="description" value="${esc(item?.description || "")}"
          placeholder="A short category description">
      </div>`;

  } else if (isStock) {
    html =
      field("Ingredient name", "name", item?.name || "") +
      field("Unit", "unit", item?.unit || "kg") +
      field("Current quantity", "quantity", item?.quantity ?? 0, "number") +
      field("Reorder level", "reorder", item?.reorder ?? 2, "number");

  } else {
    const categoryOptions = data.categories.map(c =>
      `<option value="${c.id}" ${item?.categoryId === c.id ? "selected" : ""}>
        ${esc(c.name)}
      </option>`
    ).join("");

    html =
      field("Item name", "name", item?.name || "") +
      `<div class="field full-field">
        <label>Food photo URL</label>
        <input name="image" type="url" value="${esc(item?.image || "")}"
          placeholder="Paste an image URL" required>
      </div>
      <div class="field full-field">
        <label>Description</label>
        <textarea name="description" required>${esc(item?.description || "")}</textarea>
      </div>
      <div class="field">
        <label>Category</label>
        <select name="categoryId" required>${categoryOptions}</select>
      </div>` +
      field("Price (₹)", "price", item?.price ?? "", "number") +
      `<div class="field">
        <label>Dietary tags</label>
        <select name="tags">
          <option value="">Choose a tag</option>
          ${["Vegetarian", "Non-Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Spicy", "Chef's Special"]
            .map(t => `<option ${item?.tags?.includes(t) ? "selected" : ""}>${t}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label>Availability</label>
        <select name="status">
          ${["Available", "Limited Stock", "Out of Stock"]
            .map(s => `<option ${item?.status === s ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </div>`;
  }

  fields.innerHTML = html;
  backdrop.classList.remove("hidden");
}

function closeModal() {
  backdrop.classList.add("hidden");
  editing = null;
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);

backdrop.addEventListener("click", e => {
  if (e.target === backdrop) closeModal();
});

document.getElementById("addCategoryBtn").addEventListener("click", () =>
  openModal("category")
);

document.getElementById("addItemBtn").addEventListener("click", () => {
  if (!data.categories.length) {
    notify("Create a category first.");
    navigate("categories");
    return;
  }

  openModal("item");
});

document.getElementById("addStockBtn").addEventListener("click", () =>
  openModal("stock")
);

// SAVE MODAL FORM

document.getElementById("editorForm").addEventListener("submit", e => {
  e.preventDefault();

  const fd = new FormData(e.target);
  const v = Object.fromEntries(fd.entries());

  let list = modalType === "category"
    ? data.categories
    : modalType === "stock"
      ? data.stock
      : data.items;

  let old = list.find(x => x.id === editing);

  if (modalType === "category") {
    const obj = {
      id: editing || Date.now(),
      name: v.name.trim(),
      image: safeImage(v.image),
      description: v.description || ""
    };

    if (!obj.image) {
      notify("Please enter a valid photo URL.");
      return;
    }

    if (old) Object.assign(old, obj);
    else list.push(obj);

  } else if (modalType === "stock") {
    const obj = {
      id: editing || Date.now(),
      name: v.name.trim(),
      unit: v.unit.trim(),
      quantity: Number(v.quantity),
      reorder: Number(v.reorder)
    };

    if (old) Object.assign(old, obj);
    else list.push(obj);

  } else {
    const obj = {
      id: editing || Date.now(),
      name: v.name.trim(),
      image: safeImage(v.image),
      description: v.description,
      categoryId: Number(v.categoryId),
      price: Number(v.price),
      specialPrice: old?.specialPrice || "",
      tags: v.tags ? [v.tags] : [],
      status: v.status,
      popular: old?.popular || 0
    };

    if (!obj.image) {
      notify("Please enter a valid food photo URL.");
      return;
    }

    if (old) Object.assign(old, obj);
    else list.push(obj);
  }

  closeModal();
  saveData();
  notify("Your changes have been saved.");
});

// EDIT AND DELETE ACTIONS

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;

  if (b.dataset.editCategory) {
    const x = data.categories.find(c => c.id === Number(b.dataset.editCategory));
    openModal("category", x);
  }

  if (b.dataset.deleteCategory) {
    const id = Number(b.dataset.deleteCategory);

    if (data.items.some(i => i.categoryId === id)) {
      notify("Move or delete its menu items before deleting this category.");
      return;
    }

    if (confirm("Delete this category?")) {
      data.categories = data.categories.filter(c => c.id !== id);
      saveData();
      notify("Category deleted.");
    }
  }

  if (b.dataset.editItem) {
    openModal("item", data.items.find(i => i.id === Number(b.dataset.editItem)));
  }

  if (b.dataset.deleteItem) {
    if (confirm("Delete this menu item?")) {
      data.items = data.items.filter(i => i.id !== Number(b.dataset.deleteItem));
      saveData();
      notify("Menu item deleted.");
    }
  }

  if (b.dataset.clearOffer) {
    const x = data.items.find(i => i.id === Number(b.dataset.clearOffer));

    if (x) {
      x.specialPrice = "";
      saveData();
      notify("Special price cleared.");
    }
  }

  if (b.dataset.editStock) {
    openModal("stock", data.stock.find(s => s.id === Number(b.dataset.editStock)));
  }

  if (b.dataset.deleteStock) {
    if (confirm("Delete this ingredient record?")) {
      data.stock = data.stock.filter(s => s.id !== Number(b.dataset.deleteStock));
      saveData();
      notify("Ingredient deleted.");
    }
  }
});

// EXPORT CSV REPORT

document.getElementById("exportReportBtn").addEventListener("click", () => {
  const rows = [
    ["Type", "Name", "Category", "Price", "Special Price", "Status"],
    ...data.items.map(i => [
      "Menu item", i.name, categoryName(i.categoryId), i.price, i.specialPrice || "", i.status
    ]),
    ...data.stock.map(s => [
      "Ingredient", s.name, "", `${s.quantity} ${s.unit}`, `Reorder at ${s.reorder}`, "Inventory"
    ])
  ];

  const csv = rows.map(r =>
    r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(",")
  ).join("\n");

  const blob = new Blob([csv], {type: "text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = "menupro-report.csv";
  a.click();

  URL.revokeObjectURL(url);
  notify("CSV report exported.");
});

// RESTAURANT PROFILE

(function () {
  const PROFILE_KEY = "menupro_profile";
  const form = document.getElementById("profileForm");

  if (!form) return;

  const profileFields = {
    name: document.getElementById("restaurantName"),
    email: document.getElementById("restaurantEmail"),
    phone: document.getElementById("restaurantPhone"),
    address: document.getElementById("restaurantAddress"),
    type: document.getElementById("restaurantType"),
    website: document.getElementById("restaurantWebsite"),
    instagram: document.getElementById("restaurantInstagram"),
    facebook: document.getElementById("restaurantFacebook"),
    opening: document.getElementById("restaurantOpening"),
    closing: document.getElementById("restaurantClosing")
  };

  const logoInput = document.getElementById("restaurantLogo");
  const logoPreview = document.getElementById("profileLogoPreview");
  const coverName = document.getElementById("profileCoverName");
  const digitalName = document.getElementById("digitalRestaurantName");

  let logoData = "";

  function loadProfile() {
    let saved = {};

    try {
      saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
    } catch {
      saved = {};
    }

    Object.keys(profileFields).forEach(key => {
      if (profileFields[key] && saved[key] !== undefined) {
        profileFields[key].value = saved[key];
      }
    });

    logoData = saved.logo || "";
    updateLogoPreview();
    updateRestaurantName();
  }

  function updateLogoPreview() {
    if (!logoPreview) return;

    logoPreview.replaceChildren();

    if (logoData) {
      const img = document.createElement("img");
      img.src = logoData;
      img.alt = "Restaurant logo preview";
      logoPreview.appendChild(img);
    } else {
      logoPreview.textContent = "Restaurant";
    }
  }

  function updateRestaurantName() {
    const name = profileFields.name.value.trim() || "Your Restaurant";

    if (coverName) coverName.textContent = name;

    if (digitalName) {
      digitalName.textContent =
        name === "Your Restaurant" ? "The Little Table" : name;
    }
  }

  profileFields.name.addEventListener("input", updateRestaurantName);

  if (logoInput) {
    logoInput.addEventListener("change", function () {
      const file = this.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        notify("Please select a valid image.");
        this.value = "";
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        notify("Logo must be smaller than 2 MB.");
        this.value = "";
        return;
      }

      const reader = new FileReader();

      reader.onload = function (e) {
        logoData = e.target.result;
        updateLogoPreview();
        notify("Logo preview updated. Save your profile to keep it.");
      };

      reader.onerror = function () {
        notify("Unable to read the selected image.");
      };

      reader.readAsDataURL(file);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const profile = {};

    Object.keys(profileFields).forEach(key => {
      profile[key] = profileFields[key].value.trim();
    });

    profile.logo = logoData;

    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      updateRestaurantName();
      notify("Restaurant profile saved successfully!");
    } catch {
      notify("Storage full. Please use a smaller logo image.");
    }
  });

  loadProfile();
})();

// START APPLICATION

showApp();
