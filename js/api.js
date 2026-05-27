/**
 * DayTime - Server API Sync Module
 * Syncs localStorage with server data.json for cross-device consistency.
 * Falls back to localStorage-only if server is unreachable.
 */
const API_BASE = window.location.origin;

async function apiFetch(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.warn('API unreachable, using localStorage fallback:', e.message);
    return null;
  }
}

// Pull all data from server and update localStorage
async function syncFromServer() {
  const data = await apiFetch(`${API_BASE}/api/all`);
  if (!data) return false;
  if (data.products) Storage.set('daytime_products', data.products);
  if (data.banners) Storage.set('daytime_banners', data.banners);
  if (data.reviews) Storage.set('daytime_reviews', data.reviews);
  if (data.categories) Storage.set('daytime_categories', data.categories);
  if (data.productCategories) Storage.set('daytime_product_categories', data.productCategories);
  if (data.settings) {
    if (data.settings.whatsapp) Storage.set('daytime_whatsapp', data.settings.whatsapp);
    // Load site settings (non-whatsapp keys)
    const siteKeys = ['hotline', 'email', 'address', 'social', 'footerLinks', 'topBarLinks'];
    if (siteKeys.some(k => data.settings[k] !== undefined)) {
      Storage.set('daytime_site_settings', data.settings);
    }
  }
  return true;
}

// Push a single collection to server (fire-and-forget with retry)
function pushToServer(type, data) {
  apiFetch(`${API_BASE}/api/${type}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

function putToServer(type, id, data) {
  apiFetch(`${API_BASE}/api/${type}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

function deleteFromServer(type, id) {
  apiFetch(`${API_BASE}/api/${type}/${id}`, { method: 'DELETE' });
}

function pushSettingsToServer(settings) {
  apiFetch(`${API_BASE}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings)
  });
}

// Upload individual item (for add operations — POSTs to server)
function syncAddItem(type, item) {
  pushToServer(type, item);
}

// Sync updated item (PUT to server)
function syncUpdateItem(type, id, item) {
  putToServer(type, id, item);
}

// Sync deleted item
function syncDeleteItem(type, id) {
  deleteFromServer(type, id);
}

// Full collection sync to server (replace all)
async function syncFullCollection(type, items) {
  await apiFetch(`${API_BASE}/api/${type}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(items)
  });
}
