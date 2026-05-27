/**
 * DayTime - Main Application Logic
 * Pure inquiry/catalog site with WhatsApp CTAs
 * Uses __() for i18n translations
 */
document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initMobileMenu();
  initScrollToTop();
  initLangSwitcher();
  renderSiteSettings();
  // Track page view
  fetch('/api/track', { method: 'POST' }).catch(() => {});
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
  // Re-render search placeholder
  const searchInput = document.querySelector('.search-overlay input');
  if (searchInput) searchInput.placeholder = __('search');
  // Re-apply site settings (footer/topbar)
  renderSiteSettings();
}

// ========== WhatsApp Float ==========
function initWhatsAppFloat() {
  const container = document.querySelector('.whatsapp-float-container');
  if (!container) return;
  const waLink = getWhatsAppLink();
  container.innerHTML = `
    <a href="${waLink}" target="_blank" rel="noopener" class="whatsapp-float">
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
      <a href="${b.link || '#'}"><img src="${b.image}" alt="${b.title || ''}" onerror="this.src='https://placehold.co/1440x736/111/fff?text=DayTime'"></a>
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
  container.innerHTML = products.map(p => {
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const waNumber = p.whatsapp || '';
    return `<div class="product-card" data-id="${p.id}">
      <div class="product-card__image">
        <a href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x750/eee/999?text=DayTime'"></a>
        ${discount > 0 ? `<span class="product-card__badge">-${discount}%</span>` : ''}
        <div class="product-card__actions">
          <button class="product-card__inquiry" onclick="event.preventDefault(); window.inquireWhatsApp('${p.name.replace(/'/g, "\\'")}', '${waNumber}')"><i class="fa-brands fa-whatsapp"></i> ${__('inquireWA')}</button>
        </div>
      </div>
      <div class="product-card__info">
        <div class="product-card__brand">${p.brand}</div>
        <a href="product-detail.html?id=${p.id}"><div class="product-card__name">${p.name}</div></a>
        <div class="product-card__price"><span class="current">${formatPrice(p.price)}</span>${p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : ''}</div>
      </div>
      <button class="product-card__inquiry-mobile" onclick="event.preventDefault(); window.inquireWhatsApp('${p.name.replace(/'/g, "\\'")}', '${waNumber}')"><i class="fa-brands fa-whatsapp"></i> ${__('inquireWA')}</button>
    </div>`;
  }).join('');
}

// ========== Nav Dropdown for Bags/Clothing ==========
function renderNavDropdown(elementId, parentCategoryId) {
  const container = document.getElementById(elementId);
  if (!container) return;
  const cats = getProductCategories();
  const parent = cats.find(c => c.id === parentCategoryId);
  if (!parent || !parent.children || !parent.children.length) {
    container.innerHTML = '<li><a href="products.html">All</a></li>';
    return;
  }
  container.innerHTML = parent.children.map(sub => {
    const subChildren = sub.children && sub.children.length
      ? `<ul class="dropdown dropdown--sub">${sub.children.map(ch => `<li><a href="products.html?category=${ch.id}">${ch.name.en}</a></li>`).join('')}</ul>`
      : '';
    return `<li class="${subChildren ? 'has-dropdown' : ''}">
      <a href="products.html?category=${sub.id}">${sub.name.en}</a>
      ${subChildren}
    </li>`;
  }).join('');
}

// ========== Product Categories Nav Dropdown ==========
function renderProductCategoriesNav() {
  const container = document.getElementById('product-categories-nav');
  if (!container) return;
  const cats = getProductCategories();
  if (!cats.length) { container.innerHTML = '<li><a href="products.html">All Categories</a></li>'; return; }
  container.innerHTML = cats.map(cat => {
    const subItems = cat.children && cat.children.length
      ? `<ul class="dropdown dropdown--sub">${cat.children.map(sub => {
        const subChildren = sub.children && sub.children.length
          ? `<ul class="dropdown dropdown--sub">${sub.children.map(ch => `<li><a href="products.html?category=${ch.id}">${ch.name.en}</a></li>`).join('')}</ul>`
          : '';
        return `<li class="${subChildren ? 'has-dropdown' : ''}"><a href="products.html?category=${sub.id}">${sub.name.en}</a>${subChildren}</li>`;
      }).join('')}</ul>`
      : '';
    return `<li class="has-dropdown">
      <a href="products.html?category=${cat.id}">${cat.name.en}</a>
      ${subItems}
    </li>`;
  }).join('');
}

// ========== Site Settings Renderer ==========
function renderSiteSettings() {
  const s = getSiteSettings();

  // Top bar phone
  const topPhone = document.querySelector('.top-bar__phone');
  if (topPhone && s.hotline) {
    topPhone.innerHTML = `<i class="fa-solid fa-phone"></i> Hotline: ${s.hotline}`;
  }

  // Top bar social links
  const topBarLeft = document.querySelector('.top-bar__left');
  if (topBarLeft && s.social) {
    const existingSocial = topBarLeft.querySelectorAll('a[target="_blank"]');
    const socialData = [
      { icon: 'fa-brands fa-facebook-f', url: s.social.facebook },
      { icon: 'fa-brands fa-instagram', url: s.social.instagram }
    ];
    existingSocial.forEach((a, i) => {
      if (socialData[i]) {
        a.href = socialData[i].url || '#';
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      }
    });
    // Update top bar custom links
    const customLinks = topBarLeft.querySelectorAll('a[data-i18n]');
    const topBarLinks = s.topBarLinks || [];
    customLinks.forEach((a, i) => {
      if (topBarLinks[i]) {
        a.href = topBarLinks[i].url || '#';
        a.setAttribute('data-i18n', topBarLinks[i].key);
        a.textContent = topBarLinks[i].text;
      }
    });
  }

  // Footer contact info
  const footerGrid = document.querySelector('.footer__grid');
  if (footerGrid) {
    const contactDiv = footerGrid.querySelectorAll('div')[3];
    if (contactDiv && s.hotline) {
      const items = contactDiv.querySelectorAll('p');
      if (items[0]) items[0].textContent = 'Hotline: ' + s.hotline;
      if (items[1] && s.email) items[1].textContent = 'Email: ' + s.email;
      if (items[2] && s.address) items[2].textContent = s.address;
    }
  }

  // Footer social links
  if (s.social) {
    const footerSocial = document.querySelector('.footer__social');
    if (footerSocial) {
      const links = footerSocial.querySelectorAll('a');
      const urls = [s.social.facebook, s.social.instagram, s.social.tiktok, 'mailto:' + (s.social.email || s.email)];
      links.forEach((a, i) => { if (urls[i]) a.href = urls[i]; });
    }
  }

  // Footer policy links
  const policyUl = document.querySelector('.footer__grid div:nth-child(2) ul');
  if (policyUl && s.footerLinks) {
    const policies = s.footerLinks.slice(0, 4);
    const existing = policyUl.querySelectorAll('li a');
    policies.forEach((p, i) => {
      if (existing[i]) {
        existing[i].textContent = p.text;
        existing[i].href = p.url || '#';
        existing[i].setAttribute('data-i18n', p.key);
      }
    });
  }

  // Footer support links
  const supportUl = document.querySelector('.footer__grid div:nth-child(3) ul');
  if (supportUl && s.topBarLinks) {
    const supportLinks = s.topBarLinks.slice(0, 2);
    const existing = supportUl.querySelectorAll('li a');
    supportLinks.forEach((p, i) => {
      if (existing[i]) {
        existing[i].textContent = p.text;
        existing[i].href = p.url || '#';
        existing[i].setAttribute('data-i18n', p.key);
      }
    });
  }
}

// ========== Category Cards (product categories, Level 1) ==========
function renderCategoryCards() {
  const container = document.querySelector('.category-grid'); if (!container) return;
  const cats = getProductCategories();
  container.innerHTML = cats.map(c => {
    return `<a href="products.html?category=${c.id}" class="category-card"><img src="${c.image}" alt="${c.name.en}" onerror="this.src='https://placehold.co/400x400/111/fff?text=DayTime'"><div class="category-card__overlay"><h3>${c.name.en}</h3></div></a>`;
  }).join('');
}

// ========== Get all leaf product category IDs ==========
function getBagCategoryIds() {
  const cats = getProductCategories();
  const ids = [];
  const collect = (items) => {
    items.forEach(item => {
      if (!item.children || !item.children.length) ids.push(item.id);
      else collect(item.children);
    });
  };
  const bags = cats.find(c => c.id === 'bags');
  if (bags) collect(bags.children || []);
  return ids;
}

function getAllProductCategoryIds() {
  const cats = getProductCategories();
  const ids = [];
  const collect = (items) => {
    items.forEach(item => {
      ids.push(item.id);
      if (item.children) collect(item.children);
    });
  };
  collect(cats);
  return ids;
}
