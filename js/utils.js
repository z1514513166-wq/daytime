/**
 * ALIX STORE - Storage & Utilities
 */
const Storage = {
  get(key, fallback) { try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; } },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

// Init
if (!localStorage.getItem('alix_products')) Storage.set('alix_products', DEFAULT_PRODUCTS);
if (!localStorage.getItem('alix_banners')) Storage.set('alix_banners', DEFAULT_BANNERS);
if (!localStorage.getItem('alix_reviews')) Storage.set('alix_reviews', DEFAULT_REVIEWS);
if (!localStorage.getItem('alix_categories')) Storage.set('alix_categories', DEFAULT_CATEGORIES);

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
function getProducts() { return Storage.get('alix_products', DEFAULT_PRODUCTS); }
function saveProducts(p) { Storage.set('alix_products', p); _syncToServer('products', p); }
function getProductById(id) { return getProducts().find(p => p.id == id); }

// Banners
function getBanners() { return Storage.get('alix_banners', DEFAULT_BANNERS); }
function saveBanners(b) { Storage.set('alix_banners', b); _syncToServer('banners', b); }

// Reviews
function getReviews() { return Storage.get('alix_reviews', DEFAULT_REVIEWS); }
function saveReviews(r) { Storage.set('alix_reviews', r); _syncToServer('reviews', r); }

// Categories (product categories like available/order/sale)
function getCategories() { return Storage.get('alix_categories', DEFAULT_CATEGORIES); }
function saveCategories(c) { Storage.set('alix_categories', c); _syncToServer('categories', c); }

// Wishlist
function getWishlist() { return Storage.get('alix_wishlist', []); }
function toggleWishlist(productId) {
  const w = getWishlist(); const idx = w.indexOf(productId);
  idx > -1 ? w.splice(idx, 1) : w.push(productId);
  Storage.set('alix_wishlist', w); return w;
}

// WhatsApp
function getWhatsAppNumber() { return Storage.get('alix_whatsapp', '84123456789'); }
function setWhatsAppNumber(n) { Storage.set('alix_whatsapp', n.replace(/[^0-9]/g, '')); _syncToServer('settings', { whatsapp: n.replace(/[^0-9]/g, '') }); }
function getWhatsAppLink(productName, customNumber) {
  const num = customNumber || getWhatsAppNumber();
  const msg = productName
    ? __('waInquireMsg', { product: productName })
    : __('waMessage');
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

// Admin language
function getAdminLang() { return Storage.get('alix_admin_lang', 'zh'); }
function setAdminLang(l) { Storage.set('alix_admin_lang', l); }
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
