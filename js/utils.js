/**
 * DayTime - Storage & Utilities
 */
const Storage = {
  get(key, fallback) { try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; } },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

// Init
if (!localStorage.getItem('daytime_products')) Storage.set('daytime_products', DEFAULT_PRODUCTS);
if (!localStorage.getItem('daytime_banners')) Storage.set('daytime_banners', DEFAULT_BANNERS);
if (!localStorage.getItem('daytime_reviews')) Storage.set('daytime_reviews', DEFAULT_REVIEWS);
if (!localStorage.getItem('daytime_categories')) Storage.set('daytime_categories', DEFAULT_CATEGORIES);
if (!localStorage.getItem('daytime_product_categories')) Storage.set('daytime_product_categories', DEFAULT_PRODUCT_CATEGORIES);
if (!localStorage.getItem('daytime_site_settings')) Storage.set('daytime_site_settings', DEFAULT_SITE_SETTINGS);

// Server sync helper (fire-and-forget, no dependency on api.js)
function _syncToServer(type, data) {
  try {
    fetch(`/api/${type}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).catch(() => {});
  } catch (e) {}
}

// Products
function getProducts() { return Storage.get('daytime_products', DEFAULT_PRODUCTS); }
function saveProducts(p) { Storage.set('daytime_products', p); _syncToServer('products', p); }
function getProductById(id) { return getProducts().find(p => p.id == id); }

// Banners
function getBanners() { return Storage.get('daytime_banners', DEFAULT_BANNERS); }
function saveBanners(b) { Storage.set('daytime_banners', b); _syncToServer('banners', b); }

// Reviews
function getReviews() { return Storage.get('daytime_reviews', DEFAULT_REVIEWS); }
function saveReviews(r) { Storage.set('daytime_reviews', r); _syncToServer('reviews', r); }

// Categories (brand categories for homepage)
function getCategories() { return Storage.get('daytime_categories', DEFAULT_CATEGORIES); }
function saveCategories(c) { Storage.set('daytime_categories', c); _syncToServer('categories', c); }

// Site Settings
function getSiteSettings() { return Storage.get('daytime_site_settings', DEFAULT_SITE_SETTINGS); }
function saveSiteSettings(s) { Storage.set('daytime_site_settings', s); _syncToServer('settings', s); }

// Product Categories (3-level hierarchy)
function getProductCategories() { return Storage.get('daytime_product_categories', DEFAULT_PRODUCT_CATEGORIES); }
function saveProductCategories(c) { Storage.set('daytime_product_categories', c); _syncToServer('productCategories', c); }

// WhatsApp
function getWhatsAppLinkBase() { return Storage.get('daytime_whatsapp', 'https://wa.me/84123456789'); }
function setWhatsAppLinkBase(url) { Storage.set('daytime_whatsapp', url); _syncToServer('settings', { whatsapp: url }); }
function getWhatsAppLink(productName, customLink) {
  const base = customLink || getWhatsAppLinkBase();
  const msg = productName
    ? __('waInquireMsg', { product: productName })
    : __('waMessage');
  return `${base}?text=${encodeURIComponent(msg)}`;
}

// Admin language
function getAdminLang() { return Storage.get('daytime_admin_lang', 'zh'); }
function setAdminLang(l) { Storage.set('daytime_admin_lang', l); }
function ad(key) { return (ADMIN_LANG[getAdminLang()] || ADMIN_LANG.en)[key] || key; }

// Format
function formatPrice(n) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n); }

// Image to base64 helper
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
