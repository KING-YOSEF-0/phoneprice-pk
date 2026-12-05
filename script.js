// Phone data loaded from phones.json via fetch
let allPhones = [];
let filteredPhones = [];
let currentPage = 1;
const PAGE_SIZE = 24;
let favorites = JSON.parse(localStorage.getItem("phoneprice_favorites") || "[]");
let compareList = JSON.parse(localStorage.getItem("phoneprice_compare") || "[]");
let currentBrand = "All";
let currentRam = 0;
let currentStorage = 0;
let minPrice = 0;
let maxPrice = 500000;
let sort = "latest";

const phoneGrid = document.getElementById("phoneGrid");
const phoneCount = document.getElementById("phoneCount");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("search");
const heroSearch = document.getElementById("heroSearch");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

// Theme
function initTheme() {
  const saved = localStorage.getItem("phoneprice_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  themeIcon.textContent = saved === "dark" ? "🌙" : "☀️";
}
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("phoneprice_theme", next);
  themeIcon.textContent = next === "dark" ? "🌙" : "☀️";
});

// Load data
async function loadData() {
  const res = await fetch("data/phones.json");
  allPhones = await res.json();
  render();
}

// Filter & sort
function applyFilters() {
  let result = allPhones.filter(p => {
    const q = searchInput.value.toLowerCase();
    const matchQ = p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    const matchBrand = currentBrand === "All" || p.brand === currentBrand;
    const matchRam = currentRam === 0 || p.ramOptions.includes(currentRam);
    const matchStorage = currentStorage === 0 || p.storageOptions.includes(currentStorage);
    const matchPrice = p.pricePKR >= minPrice && p.pricePKR <= maxPrice;
    return matchQ && matchBrand && matchRam && matchStorage && matchPrice;
  });

  if (sort === "latest") result.sort((a,b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
  else if (sort === "priceAsc") result.sort((a,b) => a.pricePKR - b.pricePKR);
  else if (sort === "priceDesc") result.sort((a,b) => b.pricePKR - a.pricePKR);
  else result.sort((a,b) => (b.rating||0) - (a.rating||0) || new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());

  filteredPhones = result;
  currentPage = 1;
  renderGrid();
  renderSections();
  updatePagination();
}

function renderGrid() {
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredPhones.slice(start, start + PAGE_SIZE);
  phoneCount.textContent = `(${filteredPhones.length})`;
  phoneGrid.innerHTML = pageItems.map(p => createCard(p)).join("");
  document.querySelectorAll(".btn-fav").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleFavorite(id);
    });
  });
  document.querySelectorAll(".phone-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = parseInt(card.dataset.id);
      openModal(id);
    });
  });
}

function renderSections() {
  const latest = allPhones.filter(p=>p.isLatest).slice(0,8);
  const famous = allPhones.filter(p=>p.isFamous).slice(0,8);
  const under50 = allPhones.filter(p=>p.pricePKR<=50000).sort((a,b)=>a.pricePKR-b.pricePKR).slice(0,8);
  const flagship = allPhones.filter(p=>p.pricePKR>=200000).slice(0,8);
  renderSectionGrid("featuredGrid", latest);
  renderSectionGrid("famousGrid", famous);
  renderSectionGrid("under50Grid", under50);
  renderSectionGrid("flagshipGrid", flagship);
}

function renderSectionGrid(id, phones) {
  const el = document.getElementById(id);
  el.innerHTML = phones.map(p => createCard(p, true)).join("");
  el.querySelectorAll(".phone-card").forEach(card => {
    card.addEventListener("click", () => {
      const id2 = parseInt(card.dataset.id);
      openModal(id2);
    });
  });
}

function createCard(p, small = false) {
  const isFav = favorites.includes(p.id);
  const maxRam = Math.max(...p.ramOptions);
  const maxStorage = Math.max(...p.storageOptions);
  const discount = p.oldPrice ? Math.round((1 - p.pricePKR / p.oldPrice) * 100) + "%" : "";
  const oldHtml = p.oldPrice ? `<span class="card-old">${formatPKR(p.oldPrice)}</span>` : "";
  const discHtml = discount ? `<span class="card-discount">-${discount}</span>` : "";
  return `
    <article class="phone-card" data-id="${p.id}">
      <div class="card-actions"><button class="btn-fav ${isFav?"saved":""}" data-id="${p.id}">❤️</button></div>
      <div class="card-img">${p.name}</div>
      <div class="card-name">${escapeHtml(p.name)}</div>
      <div class="card-brand">${escapeHtml(p.brand)}</div>
      <div class="card-price">${formatPKR(p.pricePKR)}${oldHtml}${discHtml}</div>
      <div class="card-specs">
        <span class="spec-chip">${maxRam}GB RAM</span>
        <span class="spec-chip">${maxStorage}GB</span>
      </div>
      <div class="card-rating"><span class="star">★</span> ${p.rating} (${p.releaseDate.slice(0,7)})</div>
    </article>
  `;
}

function formatPKR(n) {
  return "Rs. " + n.toLocaleString("en-PK");
}
function escapeHtml(t) {
  return t.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[c]);
}

// Pagination
function updatePagination() {
  const totalPages = Math.ceil(filteredPhones.length / PAGE_SIZE);
  pagination.innerHTML = "";
  if (totalPages <= 1) return;
  const btn = (label, disabled, active) => `<button ${disabled?"disabled":""} ${active?"class='active'":""}>${label}</button>`;
  pagination.innerHTML = btn("Prev", currentPage===1, false);
  for (let i=1; i<=totalPages; i++) {
    if (i===1 || i===totalPages || Math.abs(i-currentPage)<=1) {
      pagination.innerHTML += btn(i, false, i===currentPage);
    } else if (i===currentPage-2 || i===currentPage+2) {
      pagination.innerHTML += `<span style="padding:0.5rem 0.2rem;color:var(--muted);font-size:0.8rem">…</span>`;
    }
  }
  pagination.innerHTML += btn("Next", currentPage>=totalPages, false);
  pagination.querySelectorAll("button").forEach(b => {
    b.addEventListener("click", () => {
      const label = b.textContent;
      if (label === "Prev") currentPage = Math.max(1, currentPage-1);
      else if (label === "Next") currentPage = Math.min(totalPages, currentPage+1);
      else currentPage = parseInt(label);
      renderGrid();
      updatePagination();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

// Favorites
function toggleFavorite(id) {
  if (favorites.includes(id)) favorites = favorites.filter(x => x !== id);
  else favorites.push(id);
  localStorage.setItem("phoneprice_favorites", JSON.stringify(favorites));
  renderGrid();
  renderSections();
  showToast("Phone " + (favorites.includes(id) ? "added to" : "removed from") + " favorites");
}

// Compare
function updateCompareUI() {
  const btn = document.getElementById("compareOpen");
  btn.textContent = `📊 Compare (${compareList.length})`;
  const list = document.getElementById("compareList");
  if (compareList.length === 0) {
    list.innerHTML = "Select up to 3 phones to compare.";
  } else {
    list.innerHTML = compareList.map(id => {
      const p = allPhones.find(x => x.id === id);
      return `<div style="padding:0.5rem 0;border-bottom:1px solid var(--border);font-size:0.85rem">${escapeHtml(p.name)} <button data-id="${p.id}" class="compare-remove" style="float:right;background:none;border:none;color:var(--accent);cursor:pointer">✕</button></div>`;
    }).join("");
    list.querySelectorAll(".compare-remove").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        compareList = compareList.filter(x => x !== id);
        localStorage.setItem("phoneprice_compare", JSON.stringify(compareList));
        updateCompareUI();
      });
    });
  }
}
function toggleCompare(id) {
  if (compareList.includes(id)) compareList = compareList.filter(x => x !== id);
  else if (compareList.length < 3) compareList.push(id);
  localStorage.setItem("phoneprice_compare", JSON.stringify(compareList));
  updateCompareUI();
}
document.getElementById("compareOpen").addEventListener("click", () => {
  document.getElementById("comparePanel").classList.toggle("open");
});
document.getElementById("compareClose").addEventListener("click", () => {
  document.getElementById("comparePanel").classList.remove("open");
});
document.getElementById("compareClear").addEventListener("click", () => {
  compareList = [];
  localStorage.setItem("phoneprice_compare", JSON.stringify(compareList));
  updateCompareUI();
});
document.getElementById("compareGo").addEventListener("click", () => {
  if (compareList.length === 0) return;
  window.location.href = `/phone/compare.html?ids=${compareList.join(",")}`;
});

// Modal
const modal = document.getElementById("phoneModal");
const modalClose = document.getElementById("modalClose");
const modalContent = document.getElementById("modalContent");
function openModal(id) {
  const p = allPhones.find(x => x.id === id);
  const isFav = favorites.includes(id);
  const oldHtml = p.oldPrice ? `<span class="card-old">${formatPKR(p.oldPrice)}</span>` : "";
  const emi = Math.round(p.pricePKR / 12);
  modalContent.innerHTML = `
    <div class="modal-img">${p.name}</div>
    <div class="modal-details">
      <div class="modal-actions-top" style="margin-bottom:1rem">
        <button class="btn-fav ${isFav?"saved":""}" data-id="${p.id}" style="width:36px;height:36px;float:right">${isFav?"❤️":"🤍"}</button>
      </div>
      <h2>${escapeHtml(p.name)}</h2>
      <div class="modal-brand">${escapeHtml(p.brand)}</div>
      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem">
        <span class="modal-price">${formatPKR(p.pricePKR)}</span>${oldHtml}
      </div>
      <div class="modal-specs">
        <table>
          <tr><td>Brand</td><td>${escapeHtml(p.brand)}</td></tr>
          <tr><td>Display</td><td>${escapeHtml(p.display)}</td></tr>
          <tr><td>Processor</td><td>${escapeHtml(p.processor)}</td></tr>
          <tr><td>RAM Options</td><td>${p.ramOptions.join(", ")} GB</td></tr>
          <tr><td>Storage Options</td><td>${p.storageOptions.join(", ")} GB</td></tr>
          <tr><td>Camera</td><td>${escapeHtml(p.camera)}</td></tr>
          <tr><td>Battery</td><td>${escapeHtml(p.battery)}</td></tr>
          <tr><td>OS</td><td>${escapeHtml(p.os)}</td></tr>
          <tr><td>Release Date</td><td>${escapeHtml(p.releaseDate)}</td></tr>
        </table>
      </div>
      <div class="modal-emi">
        <strong>EMI:</strong> ${formatPKR(emi)}/month for 12 months
      </div>
      <div class="modal-actions">
        <button class="btn-primary">Buy Now</button>
        <button class="btn-secondary">Add to Compare</button>
      </div>
    </div>
  `;
  modalContent.querySelector(".btn-fav").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFavorite(id);
    openModal(id);
  });
  modal.classList.add("open");
}
modalClose.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

// Search
function debounce(fn, ms) {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}
const onSearch = debounce(() => { applyFilters(); }, 300);
searchInput.addEventListener("input", onSearch);
heroSearch.addEventListener("input", (e) => {
  searchInput.value = e.target.value;
  onSearch();
});

// Filter chip listeners
document.querySelectorAll(".filter-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    const value = btn.dataset.value;
    document.querySelectorAll(`.filter-chip[data-filter="${filter}"]`).forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    if (filter === "brand") currentBrand = value;
    else if (filter === "price") {
      if (value === "under50") { minPrice = 0; maxPrice = 50000; }
      else if (value === "50-100k") { minPrice = 50000; maxPrice = 100000; }
    }
    document.getElementById("minPrice").value = minPrice;
    document.getElementById("maxPrice").value = maxPrice;
    applyFilters();
  });
});

// Ram/storage chip listeners
document.querySelectorAll(".ram-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".ram-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentRam = parseInt(btn.dataset.ram);
    applyFilters();
  });
});
document.querySelectorAll(".storage-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".storage-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentStorage = parseInt(btn.dataset.storage);
    applyFilters();
  });
});

// Price range inputs
document.getElementById("minPrice").addEventListener("change", (e) => {
  minPrice = parseInt(e.target.value) || 0;
  applyFilters();
});
document.getElementById("maxPrice").addEventListener("change", (e) => {
  maxPrice = parseInt(e.target.value) || 500000;
  applyFilters();
});

// Sort
document.getElementById("sort").addEventListener("change", (e) => {
  sort = e.target.value;
  applyFilters();
});

// Toast
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2000);
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Init
initTheme();
loadData();