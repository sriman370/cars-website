// Data
const brands = [
  {
    name: "Tesla",
    country: "USA",
    founded: 2003,
    blurb: "Pioneer in electric vehicles and autonomous tech.",
    logo: "⚡",
    models: [
      { name: "Model 3", type: "Electric", hp: 283, price: 39990 },
      { name: "Model Y", type: "Electric", hp: 384, price: 47990 }
    ]
  },
  {
    name: "BMW",
    country: "Germany",
    founded: 1916,
    blurb: "Performance, luxury, and precision engineering.",
    logo: "🛞",
    models: [
      { name: "i4", type: "Electric", hp: 335, price: 52995 },
      { name: "M3", type: "Sports", hp: 473, price: 74995 }
    ]
  },
  {
    name: "Toyota",
    country: "Japan",
    founded: 1937,
    blurb: "Reliability and hybrid leadership.",
    logo: "🚗",
    models: [
      { name: "Camry", type: "Sedan", hp: 203, price: 27990 },
      { name: "RAV4", type: "SUV", hp: 203, price: 28990 }
    ]
  },
  {
    name: "Mercedes-Benz",
    country: "Germany",
    founded: 1926,
    blurb: "Luxury, innovation, and comfort.",
    logo: "⭐",
    models: [
      { name: "C-Class", type: "Sedan", hp: 255, price: 46950 },
      { name: "EQE", type: "Electric", hp: 288, price: 74900 }
    ]
  },
  {
    name: "Audi",
    country: "Germany",
    founded: 1909,
    blurb: "Tech-forward design and quattro heritage.",
    logo: "⛓️",
    models: [
      { name: "A4", type: "Sedan", hp: 201, price: 41900 },
      { name: "e-tron GT", type: "Electric", hp: 469, price: 106500 }
    ]
  },
  {
    name: "Ford",
    country: "USA",
    founded: 1903,
    blurb: "Mass-market innovation and trucks.",
    logo: "🏁",
    models: [
      { name: "Mustang", type: "Sports", hp: 315, price: 32915 },
      { name: "F-150", type: "SUV", hp: 400, price: 35990 }
    ]
  },
  {
    name: "Honda",
    country: "Japan",
    founded: 1948,
    blurb: "Efficient, practical, and fun-to-drive.",
    logo: "🎯",
    models: [
      { name: "Civic", type: "Sedan", hp: 158, price: 23950 },
      { name: "CR-V", type: "SUV", hp: 190, price: 29950 }
    ]
  }
];

const reviews = [
  { model: "Model 3", rating: 5, text: "Smooth acceleration and great range." },
  { model: "Camry", rating: 4, text: "Comfortable daily driver with solid mileage." }
];

// Helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function formatPrice(n){
  return `$${n.toLocaleString()}`;
}

// Render brands
function renderBrands(list){
  const grid = $("#brandGrid");
  grid.innerHTML = "";
  list.forEach(b => {
    const el = document.createElement("div");
    el.className = "card brand-card";
    el.innerHTML = `
      <div class="logo-wrap">${b.logo}</div>
      <div class="title">${b.name}</div>
      <div class="muted">${b.country} • Founded ${b.founded}</div>
      <p class="muted">${b.blurb}</p>
      <div class="specs">
        ${b.models.slice(0,2).map(m => `<span class="spec">${m.name}</span>`).join("")}
      </div>
    `;
    el.addEventListener("click", () => openBrandModal(b));
    grid.appendChild(el);
  });
}

// Render models
function renderModels(list){
  const grid = $("#modelGrid");
  grid.innerHTML = "";
  list.forEach(b => {
    b.models.forEach(m => {
      const el = document.createElement("div");
      el.className = "card model-card";
      el.innerHTML = `
        <div class="title">${b.name} ${m.name}</div>
        <p class="muted">${m.type} • ${m.hp} hp</p>
        <div class="specs">
          <span class="spec">Type: ${m.type}</span>
          <span class="spec">HP: ${m.hp}</span>
          <span class="spec">Price: ${formatPrice(m.price)}</span>
        </div>
        <div style="margin-top:10px;display:flex;gap:8px">
          <button class="btn" data-compare="${b.name} ${m.name}">Compare</button>
          <button class="btn primary" data-review="${b.name} ${m.name}">Review</button>
        </div>
      `;
      grid.appendChild(el);
    });
  });
}

// Modal
function openBrandModal(brand){
  const body = $("#modalBody");
  body.innerHTML = `
    <h3>${brand.name}</h3>
    <p class="muted">${brand.country} • Founded ${brand.founded}</p>
    <p>${brand.blurb}</p>
    <h4>Flagship models</h4>
    <div class="grid models">
      ${brand.models.map(m => `
        <div class="card">
          <div class="title">${m.name}</div>
          <p class="muted">${m.type} • ${m.hp} hp</p>
          <div class="specs">
            <span class="spec">Type: ${m.type}</span>
            <span class="spec">HP: ${m.hp}</span>
            <span class="spec">Price: ${formatPrice(m.price)}</span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
  const modal = $("#brandModal");
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden","false");
}

function closeModal(){
  const modal = $("#brandModal");
  modal.style.display = "none";
  modal.setAttribute("aria-hidden","true");
}

// Filters
function applyFilters(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const type = $("#typeFilter").value;
  const price = $("#priceFilter").value;

  // Filter brands by name or model match
  const filteredBrands = brands.filter(b => {
    const nameMatch = b.name.toLowerCase().includes(q);
    const modelMatch = b.models.some(m => m.name.toLowerCase().includes(q));
    return q ? (nameMatch || modelMatch) : true;
  });

  // Filter models by type and price
  const filteredForModels = filteredBrands.map(b => ({
    ...b,
    models: b.models.filter(m => {
      const typeOk = type ? m.type === type : true;
      const priceOk =
        price === "under40" ? m.price < 40000 :
        price === "40to80" ? m.price >= 40000 && m.price <= 80000 :
        price === "over80" ? m.price > 80000 : true;
      return typeOk && priceOk;
    })
  }));

  renderBrands(filteredBrands);
  renderModels(filteredForModels);
}

// Reviews
function renderReviews(){
  const list = $("#reviewsList");
  list.innerHTML = "";
  reviews.forEach(r => {
    const el = document.createElement("div");
    el.className = "review-item";
    el.innerHTML = `
      <div class="meta">${r.model} • ${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
      <div>${r.text}</div>
    `;
    list.appendChild(el);
  });
}

function addReview(model, rating, text){
  reviews.unshift({ model, rating: Number(rating), text });
  renderReviews();
}

// Events
document.addEventListener("DOMContentLoaded", () => {
  renderBrands(brands);
  renderModels(brands);
  renderReviews();
  $("#year").textContent = new Date().getFullYear();

  // Mobile nav toggle
  $(".menu-toggle").addEventListener("click", () => {
    const nav = $(".nav");
    const isOpen = getComputedStyle(nav).display !== "none";
    nav.style.display = isOpen ? "none" : "flex";
  });

  // Modal close
  $(".modal-close").addEventListener("click", closeModal);
  $("#brandModal").addEventListener("click", (e) => {
    if(e.target.id === "brandModal") closeModal();
  });

  // Filters
  $("#searchInput").addEventListener("input", applyFilters);
  $("#typeFilter").addEventListener("change", applyFilters);
  $("#priceFilter").addEventListener("change", applyFilters);
  $("#clearFilters").addEventListener("click", () => {
    $("#searchInput").value = "";
    $("#typeFilter").value = "";
    $("#priceFilter").value = "";
    applyFilters();
  });

  // Compare & Review quick actions
  $("#modelGrid").addEventListener("click", (e) => {
    const cmp = e.target.getAttribute("data-compare");
    const rev = e.target.getAttribute("data-review");
    if(cmp){
      alert(`Comparison coming soon:\n${cmp} vs another model`);
    }
    if(rev){
      $("#reviewModel").value = rev;
      window.location.hash = "#reviews";
      $("#reviewText").focus();
    }
  });

  // Review form
  $("#reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const model = $("#reviewModel").value.trim();
    const rating = $("#reviewRating").value;
    const text = $("#reviewText").value.trim();
    if(!model || !rating || !text) return;

    addReview(model, rating, text);
    $("#reviewMsg").textContent = "Thanks! Your review has been added.";
    e.target.reset();
    setTimeout(() => $("#reviewMsg").textContent = "", 2500);
  });
});