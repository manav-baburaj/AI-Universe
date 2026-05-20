/**
 * app.js
 * ------
 * Main application logic for AI Universe directory.
 * Handles rendering, filtering, searching, and modal interactions.
 *
 * Depends on: data.js (must be loaded first)
 */

// ── STATE ────────────────────────────────────────────────────
let activeFilter = "all";   // "all" | "free" | "freemium" | "paid"
let searchTerm   = "";       // lowercase search string

// ── HELPERS ──────────────────────────────────────────────────

/**
 * Returns the CSS badge class for a pricing tier.
 * @param {string} pricing - "free" | "freemium" | "paid"
 * @returns {string} CSS class name
 */
function getPricingBadgeClass(pricing) {
  const map = { free: "badge-free", paid: "badge-paid", freemium: "badge-freemium" };
  return map[pricing] || "badge-freemium";
}

/**
 * Returns a human-readable label for a pricing tier.
 * @param {string} pricing
 * @returns {string}
 */
function getPricingLabel(pricing) {
  const map = { free: "Free", paid: "Paid", freemium: "Freemium" };
  return map[pricing] || pricing;
}

/**
 * Converts a numeric rating into a star string.
 * @param {number} rating - e.g. 4.7
 * @returns {string} - e.g. "★★★★½"
 */
function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - half);
}

/**
 * Builds the HTML string for a single AI tool card.
 * @param {Object} tool - an entry from AI_DATA
 * @returns {string} HTML
 */
function buildCardHTML(tool) {
  return `
    <div class="ai-card" onclick="openModal(${tool.id})" data-pricing="${tool.pricing}">
      <div class="card-top">
        <div class="card-logo">${tool.emoji}</div>
        <div class="card-badges">
          <span class="badge ${getPricingBadgeClass(tool.pricing)}">${getPricingLabel(tool.pricing)}</span>
          ${tool.isNew ? '<span class="badge badge-new">New</span>' : ""}
        </div>
      </div>
      <div class="card-name">${tool.name}</div>
      <div class="card-desc">${tool.desc}</div>
      <div class="card-tags">
        ${tool.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="card-footer">
        <div class="card-rating">
          <span class="stars">${getStars(tool.rating)}</span>
          <span>${tool.rating} (${tool.reviews})</span>
        </div>
        <span class="card-link">Open →</span>
      </div>
    </div>
  `;
}

// ── RENDER ───────────────────────────────────────────────────

/**
 * Derives unique categories from AI_DATA, preserving insertion order.
 * @returns {string[]}
 */
function getCategories() {
  return [...new Set(AI_DATA.map(a => a.category))];
}

/**
 * Filters AI_DATA by the current activeFilter and searchTerm.
 * @param {string} category
 * @returns {Object[]} filtered tool list
 */
function filterTools(category) {
  return AI_DATA.filter(tool => {
    const inCategory   = tool.category === category;
    const matchPricing = activeFilter === "all" || tool.pricing === activeFilter;
    const matchSearch  = !searchTerm
      || tool.name.toLowerCase().includes(searchTerm)
      || tool.category.toLowerCase().includes(searchTerm)
      || tool.desc.toLowerCase().includes(searchTerm)
      || tool.tags.some(t => t.toLowerCase().includes(searchTerm));
    return inCategory && matchPricing && matchSearch;
  });
}

/**
 * Clears and re-renders all category sections into #main-content.
 */
function renderAll() {
  const main       = document.getElementById("main-content");
  const emptyState = document.getElementById("empty-state");

  // Remove previously rendered sections
  main.querySelectorAll(".category-section").forEach(el => el.remove());

  let totalVisible = 0;

  getCategories().forEach(category => {
    const tools = filterTools(category);
    if (!tools.length) return;

    totalVisible += tools.length;
    const catColor = tools[0].catColor;

    const section = document.createElement("div");
    section.className = "category-section";
    section.innerHTML = `
      <div class="category-header">
        <div class="category-icon"
             style="background:${catColor}18; border:1px solid ${catColor}30;">
          ${tools[0].emoji}
        </div>
        <span class="category-name">${category}</span>
        <span class="category-count">${tools.length} tool${tools.length !== 1 ? "s" : ""}</span>
      </div>
      <div class="cards-grid">
        ${tools.map(buildCardHTML).join("")}
      </div>
    `;
    main.appendChild(section);
  });

  // Show/hide empty state
  emptyState.classList.toggle("show", totalVisible === 0);
}

// ── MODAL ────────────────────────────────────────────────────

/**
 * Opens the detail modal for a given tool id.
 * @param {number} id
 */
function openModal(id) {
  const tool = AI_DATA.find(x => x.id === id);
  if (!tool) return;

  // Populate modal fields
  document.getElementById("modal-logo").textContent  = tool.emoji;
  document.getElementById("modal-name").textContent  = tool.name;
  document.getElementById("modal-desc").textContent  = tool.desc;
  document.getElementById("modal-plan").textContent  = tool.plan;
  document.getElementById("modal-link").href         = tool.url;

  const priceEl = document.getElementById("modal-price");
  priceEl.textContent = tool.price;
  priceEl.style.color = tool.pricing === "free"
    ? "var(--free)"
    : tool.pricing === "paid"
      ? "var(--paid)"
      : "var(--freemium)";

  document.getElementById("modal-features").innerHTML =
    tool.features.map(f => `<li>${f}</li>`).join("");

  document.getElementById("modal-badges").innerHTML = `
    <span class="badge ${getPricingBadgeClass(tool.pricing)}">${getPricingLabel(tool.pricing)}</span>
    ${tool.isNew ? '<span class="badge badge-new">New</span>' : ""}
  `;

  document.getElementById("modal-overlay").classList.add("open");
}

/**
 * Closes the detail modal.
 */
function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
}

// ── EVENT LISTENERS ──────────────────────────────────────────

// Close modal when clicking outside the modal box
document.getElementById("modal-overlay").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

// Close modal with Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// Pricing filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderAll();
  });
});

// Live search input
document.getElementById("search-input").addEventListener("input", e => {
  searchTerm = e.target.value.toLowerCase().trim();
  renderAll();
});

// ── INIT ─────────────────────────────────────────────────────

// Set total tool count in the nav
document.getElementById("total-count").textContent = AI_DATA.length + "+";

// Initial render
renderAll();
