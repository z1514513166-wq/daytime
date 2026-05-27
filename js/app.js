/**
 * ALIX STORE - Main Application Logic
 * Pure inquiry/catalog site with WhatsApp CTAs
 * Uses __() for i18n translations
 */
document.addEventListener('DOMContentLoaded', () => {
  initWishlist();
  initSearch();
  initMobileMenu();
  initScrollToTop();
  initLangSwitcher();
  renderWishlistCount();
});

// ========== Language Switcher ==========
function initLangSwitcher() {
  const toggle = document.getElementById('lang-toggle');
  const dropdown = document.getElementById('lang-dropdown');
  if (!toggle || !dropdown) return;

  // Build dropdown options
  const currentLang = getLang() || 'en';
  dropdown.innerHTML = Object.keys(LANG_META).map(code => {
    const m = LANG_META[code];
    return `<div class="lang-option ${code === currentLang ? 'active' : ''}" data-lang="${code}">
      ${m.flag} ${m.native}
    </div>`;
  }).join('');

  // Toggle dropdown
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => dropdown.classList.remove('open'));

  // Select language
  dropdown.addEventListener('click', (e) => {
    const option = e.target.closest('.lang-option');
    if (!option) return;
    const lang = option.dataset.lang;
    if (lang && lang !== getLang()) {
      setLang(lang);
      applyLang();
      dropdown.classList.remove('open');
    }
  });
}

// ========== Function called by applyLang() to re-render dynamic content ==========
function renderLanguageDependentContent() {
  initWhatsAppFloat();
  // Re-render product cards on current page
  const grid = document.querySelector('.product-grid');
  if (grid && grid.dataset.products) {
    try {
      const products = JSON.parse(grid.dataset.products);
      renderProductCards(products, '.product-grid');
    } catch(e) {}
  }
  // Re-render wishlist if open
  if (document.querySelector('.wishlist-drawer.open')) {
    renderWishlist();
  }
  // Re-render search placeholder
  const searchInput = document.querySelector('.search-overlay input');
  if (searchInput) searchInput.placeholder = __('search');
}

// ========== WhatsApp Float ==========
function initWhatsAppFloat() {
  const container = document.querySelector('.whatsapp-float-container');
  if (!container) return;
  const number = getWhatsAppNumber();
  container.innerHTML = `
    <a href="https://wa.me/${number}?text=${encodeURIComponent(__('waMessage'))}" target="_blank" rel="noopener" class="whatsapp-float">
      <i class="fa-brands fa-whatsapp"></i>
      <span>${__('chatWA')}</span>
    </a>`;
}

window.inquireWhatsApp = (productName, customNumber) => {
  window.open(getWhatsAppLink(productName, customNumber || null), '_blank');
};

// ========== Banner Carousel ==========
function renderBanners(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const banners = getBanners();
  if (!banners.length) { container.innerHTML = ''; return; }

  const track = container.querySelector('.splide__list');
  if (!track) return;
  track.innerHTML = banners.map(b => `
    <li class="splide__slide">
      <a href="${b.link || '#'}"><img src="${b.image}" alt="${b.title || ''}" onerror="this.src='https://placehold.co/1440x736/111/fff?text=ALIX'"></a>
    </li>`).join('');

  if (typeof Splide !== 'undefined') {
    new Splide(containerSelector, { type: 'loop', autoplay: true, interval: 4000, pauseOnHover: false, arrows: false, pagination: true }).mount();
  }
}

// ========== Reviews Carousel ==========
function renderReviews(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const reviews = getReviews();
  if (!reviews.length) { container.innerHTML = ''; return; }

  container.innerHTML = `
    <div class="splide" id="reviews-slider">
      <div class="splide__track"><ul class="splide__list">
        ${reviews.map(r => `
          <li class="splide__slide">
            <div class="review-card">
              <img src="${r.image}" alt="${r.caption || 'Review'}" class="review-card__image" onerror="this.src='https://placehold.co/600x800/111/25D366?text=Review'" loading="lazy">
              ${r.caption ? `<p class="review-card__caption">${r.caption}</p>` : ''}
            </div>
          </li>`).join('')}
      </ul></div>
    </div>`;

  setTimeout(() => {
    const el = document.getElementById('reviews-slider');
    if (el && typeof Splide !== 'undefined') {
      new Splide('#reviews-slider', { type: 'loop', autoplay: true, interval: 3500, perPage: 3, gap: 24, pagination: true, arrows: false, breakpoints: { 768: { perPage: 1 }, 1024: { perPage: 2 } } }).mount();
    }
  }, 100);
}

// ========== Wishlist ==========
function initWishlist() {
  const overlay = document.querySelector('.wishlist-overlay');
  const drawer = document.querySelector('.wishlist-drawer');
  if (!overlay || !drawer) return;
  document.querySelectorAll('[data-action="open-wishlist"]').forEach(b => b.addEventListener('click', () => openWishlist()));
  overlay.addEventListener('click', closeWishlist);
  drawer.querySelector('.wishlist-drawer__close')?.addEventListener('click', closeWishlist);
}
function openWishlist() { renderWishlist(); document.querySelector('.wishlist-overlay')?.classList.add('open'); document.querySelector('.wishlist-drawer')?.classList.add('open'); }
function closeWishlist() { document.querySelector('.wishlist-overlay')?.classList.remove('open'); document.querySelector('.wishlist-drawer')?.classList.remove('open'); }

function renderWishlist() {
  const container = document.querySelector('.wishlist-drawer__items');
  if (!container) return;
  const wishlist = getWishlist(), products = getProducts();
  if (!wishlist.length) { container.innerHTML = `<div class="cart-empty"><i class="fa-regular fa-heart"></i><p>${__('noWishlist')}</p></div>`; return; }
  container.innerHTML = wishlist.map(id => {
    const p = products.find(p => p.id == id); if (!p) return '';
    return `<div class="cart-item"><img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/80x100/eee/999'"><div class="cart-item__info"><div class="cart-item__name">${p.name}</div><div class="cart-item__price">${formatPrice(p.price)}</div><button class="btn btn-sm btn-outline" style="margin-top:6px" onclick="window.inquireWhatsApp('${p.name.replace(/'/g, "\\'")}', '${p.whatsapp || ''}')"><i class="fa-brands fa-whatsapp"></i> ${__('addToWishlist')}</button><div class="cart-item__remove" onclick="window.toggleWishlistHandler(${p.id})">${__('remove')}</div></div></div>`;
  }).join('');
}
function renderWishlistCount() { document.querySelectorAll('.wishlist-count').forEach(el => { el.textContent = getWishlist().length; }); }
window.toggleWishlistHandler = (id) => { toggleWishlist(Number(id)); renderWishlistCount(); renderProductCards(); if (document.querySelector('.wishlist-drawer.open')) renderWishlist(); };

// ========== Search ==========
function initSearch() {
  const overlay = document.querySelector('.search-overlay'), input = document.querySelector('.search-overlay input'), results = document.querySelector('.search-overlay__results');
  if (!overlay || !input) return;
  if (input) input.placeholder = __('search');
  document.querySelectorAll('[data-action="open-search"]').forEach(b => b.addEventListener('click', () => { overlay.classList.add('open'); setTimeout(() => input.focus(), 100); }));
  document.querySelector('.search-overlay__close')?.addEventListener('click', () => { overlay.classList.remove('open'); input.value = ''; if (results) results.innerHTML = ''; });
  overlay.addEventListener('click', e => { if (e.target === overlay) { overlay.classList.remove('open'); input.value = ''; if (results) results.innerHTML = ''; } });
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase(); if (!results) return;
    if (q.length < 2) { results.innerHTML = ''; return; }
    const products = getProducts().filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)).slice(0, 8);
    results.innerHTML = products.length ? products.map(p => `<a href="product-detail.html?id=${p.id}" class="search-item"><img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/50x60/eee/999'"><div><strong>${p.name}</strong><br><small style="color:#999">${formatPrice(p.price)}</small></div></a>`).join('') : `<p style="color:#555;padding:20px">${__('noProducts')}</p>`;
  });
}

// ========== Mobile Menu ==========
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('.header__nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
  document.querySelectorAll('.has-dropdown > a').forEach(link => { link.addEventListener('click', e => { if (window.innerWidth <= 1024) { e.preventDefault(); link.nextElementSibling?.classList.toggle('open'); } }); });
}

// ========== Scroll to Top ==========
function initScrollToTop() {
  const btn = document.querySelector('.back-to-top'); if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ========== Toast ==========
function showToast(msg) {
  let toast = document.querySelector('.toast'); if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast); }
  toast.textContent = msg; toast.classList.add('show'); clearTimeout(toast._timeout); toast._timeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ========== Product Cards ==========
function renderProductCards(products, containerSelector) {
  containerSelector = containerSelector || '.product-grid';
  const container = document.querySelector(containerSelector); if (!container) return;
  if (!products || !products.length) { container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-box-open"></i><h3>${__('noProducts')}</h3></div>`; return; }
  // Store products for re-render on language change
  if (containerSelector === '.product-grid') {
    container.dataset.products = JSON.stringify(products);
  }
  const wishlist = getWishlist();
  container.innerHTML = products.map(p => {
    const liked = wishlist.includes(p.id), discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const waNumber = p.whatsapp || '';
    return `<div class="product-card" data-id="${p.id}">
      <div class="product-card__image">
        <a href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x750/eee/999?text=ALIX'"></a>
        ${discount > 0 ? `<span class="product-card__badge">-${discount}%</span>` : ''}
        <button class="product-card__wishlist ${liked ? 'active' : ''}" onclick="window.toggleWishlistHandler(${p.id})"><i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i></button>
        <div class="product-card__actions">
          <button class="product-card__inquiry" onclick="event.preventDefault(); window.inquireWhatsApp('${p.name.replace(/'/g, "\\'")}', '${waNumber}')"><i class="fa-brands fa-whatsapp"></i> ${__('inquireWA')}</button>
        </div>
      </div>
      <div class="product-card__info">
        <div class="product-card__brand">${p.brand}</div>
        <a href="product-detail.html?id=${p.id}"><div class="product-card__name">${p.name}</div></a>
        <div class="product-card__price"><span class="current">${formatPrice(p.price)}</span>${p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : ''}</div>
      </div></div>`;
  }).join('');
}

// ========== Category Cards ==========
function renderCategoryCards() {
  const container = document.querySelector('.category-grid'); if (!container) return;
  const cats = getCategories();
  container.innerHTML = cats.map(c => {
    return `<a href="products.html?brand=${c.id}" class="category-card"><img src="${c.image}" alt="${c.name}" onerror="this.src='https://placehold.co/400x400/111/fff?text=${encodeURIComponent(c.name)}'"><div class="category-card__overlay"><h3>${c.name}</h3></div></a>`;
  }).join('');
}
