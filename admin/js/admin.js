/**
 * ALIX STORE - Admin Panel
 * Products, Categories, Banners, Reviews, WhatsApp settings
 */
const ADMIN_KEY = 'alix_admin_logged_in';
function checkAuth() {
  if (!localStorage.getItem(ADMIN_KEY)) { const pw = prompt('Enter admin password:'); if (pw !== 'admin123') { alert('Access denied'); window.location.href = '../index.html'; return false; } localStorage.setItem(ADMIN_KEY, 'true'); } return true;
}
function logout() { localStorage.removeItem(ADMIN_KEY); window.location.href = '../index.html'; }

// ========== Admin Language ==========
function initAdminLang() {
  document.querySelectorAll('[data-admin-lang]').forEach(b => {
    b.addEventListener('click', () => { setAdminLang(b.dataset.adminLang); location.reload(); });
    b.classList.toggle('active', b.dataset.adminLang === getAdminLang());
  });
}
function ad(key) { return (ADMIN_LANG[getAdminLang()] || ADMIN_LANG.en)[key] || key; }

// ========== Dashboard ==========
function renderDashboard() {
  const p = getProducts();
  const el = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  el('stat-products', p.length);
  el('stat-hermes', p.filter(x => x.brand === 'HERMES').length);
  el('stat-chanel', p.filter(x => x.brand === 'CHANEL').length);
  el('stat-dior', p.filter(x => x.brand === 'DIOR').length);
  el('stat-lv', p.filter(x => x.brand === 'LV').length);
  el('stat-banners', getBanners().length);
  el('stat-reviews', getReviews().length);
  el('stat-categories', getCategories().length);

  const wa = document.getElementById('whatsapp-number'); if (wa) wa.value = getWhatsAppNumber();
  const wal = document.getElementById('current-wa-link'); if (wal) wal.textContent = getWhatsAppLink().slice(0, 80) + '...';
}

function saveWhatsAppSetting() {
  const i = document.getElementById('whatsapp-number'); if (!i || !i.value.trim()) { alert('Please enter a valid WhatsApp number.'); return; }
  setWhatsAppNumber(i.value.trim()); showAdminToast('WhatsApp number updated!');
}

// ========== Banner Management ==========
function renderBannerTable() {
  const tbody = document.querySelector('#banner-table tbody'); if (!tbody) return;
  const banners = getBanners();
  if (!banners.length) { document.getElementById('banner-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-image"></i> No banners</p>'; return; }
  tbody.innerHTML = banners.map((b, i) => `
    <tr>
      <td><img src="${b.image}" style="width:120px;height:60px;object-fit:cover;border-radius:6px" onerror="this.src='https://placehold.co/120x60/eee/999'"></td>
      <td>${b.title || '-'}</td>
      <td>${b.link || '-'}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editBanner(${b.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteBanner(${b.id})" style="margin-left:6px"><i class="fa-solid fa-trash"></i></button>
        ${i > 0 ? `<button class="btn btn-outline btn-sm" onclick="moveBannerUp(${b.id})" style="margin-left:6px"><i class="fa-solid fa-arrow-up"></i></button>` : ''}
      </td>
    </tr>`).join('');
}

let editBannerId = null;
function openBannerModal(banner) {
  editBannerId = banner ? banner.id : null;
  const form = document.getElementById('banner-form');
  document.getElementById('banner-modal-title').textContent = banner ? 'Edit Banner' : 'Add Banner';
  form.elements['title'].value = banner ? banner.title : '';
  form.elements['link'].value = banner ? banner.link : '';
  form.elements['image'].value = banner ? banner.image : '';
  document.getElementById('banner-modal').classList.add('open');
}
function closeBannerModal() { document.getElementById('banner-modal').classList.remove('open'); }
function saveBanner(e) {
  e.preventDefault(); const f = document.getElementById('banner-form');
  const data = { id: editBannerId || Date.now(), title: f.elements['title'].value, link: f.elements['link'].value, image: f.elements['image'].value };
  let banners = getBanners();
  if (editBannerId) { const idx = banners.findIndex(b => b.id === editBannerId); if (idx > -1) banners[idx] = data; }
  else { banners.push(data); }
  saveBanners(banners); closeBannerModal(); renderBannerTable(); showAdminToast('Banner saved!');
}
function editBanner(id) { const b = getBanners().find(x => x.id === id); if (b) openBannerModal(b); }
function deleteBanner(id) { if (!confirm('Delete this banner?')) return; saveBanners(getBanners().filter(b => b.id !== id)); renderBannerTable(); showAdminToast('Banner deleted!'); }
function moveBannerUp(id) { const b = getBanners(); const i = b.findIndex(x => x.id === id); if (i > 0) { [b[i], b[i-1]] = [b[i-1], b[i]]; saveBanners(b); renderBannerTable(); } }

// ========== Reviews Management ==========
function renderReviewTable() {
  const tbody = document.querySelector('#review-table tbody'); if (!tbody) return;
  const revs = getReviews();
  if (!revs.length) { document.getElementById('review-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-star"></i> No reviews</p>'; return; }
  tbody.innerHTML = revs.map(r => `
    <tr>
      <td><img src="${r.image}" style="width:80px;height:80px;object-fit:cover;border-radius:6px" onerror="this.src='https://placehold.co/80x80/eee/999'"></td>
      <td>${r.caption || '-'}</td>
      <td>${new Date(r.date).toLocaleDateString('en-US',{year:'numeric',month:'short'})}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editReview(${r.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteReview(${r.id})" style="margin-left:6px"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`).join('');
}

let editReviewId = null;
function openReviewModal(review) {
  editReviewId = review ? review.id : null;
  const f = document.getElementById('review-form');
  document.getElementById('review-modal-title').textContent = review ? 'Edit Review' : 'Add Review';
  f.elements['image'].value = review ? review.image : '';
  f.elements['caption'].value = review ? (review.caption || '') : '';
  const preview = document.getElementById('review-image-preview');
  if (preview) {
    preview.src = review ? review.image : '';
    preview.style.display = review && review.image ? 'block' : 'none';
  }
  document.getElementById('review-modal').classList.add('open');
}
function closeReviewModal() { document.getElementById('review-modal').classList.remove('open'); }

async function handleReviewImageUpload(input) {
  const file = input.files[0]; if (!file) return;
  if (file.size > 2 * 1024 * 1024) { alert('Image too large. Max 2MB.'); return; }
  try {
    const base64 = await fileToBase64(file);
    document.getElementById('review-form').elements['image'].value = base64;
    const preview = document.getElementById('review-image-preview');
    if (preview) { preview.src = base64; preview.style.display = 'block'; }
  } catch (e) { alert('Failed to read image file.'); }
}

function saveReview(e) {
  e.preventDefault(); const f = document.getElementById('review-form');
  const data = { id: editReviewId || Date.now(), image: f.elements['image'].value.trim(), caption: f.elements['caption'].value.trim(), date: new Date().toISOString().slice(0,10) };
  let revs = getReviews();
  if (editReviewId) { const idx = revs.findIndex(r => r.id === editReviewId); if (idx > -1) revs[idx] = data; }
  else { revs.unshift(data); }
  saveReviews(revs); closeReviewModal(); renderReviewTable(); showAdminToast('Review saved!');
}
function editReview(id) { const r = getReviews().find(x => x.id === id); if (r) openReviewModal(r); }
function deleteReview(id) { if (!confirm('Delete this review?')) return; saveReviews(getReviews().filter(r => r.id !== id)); renderReviewTable(); showAdminToast('Review deleted!'); }

// ========== Category Management ==========
function renderCategoryTable() {
  const tbody = document.querySelector('#category-table tbody'); if (!tbody) return;
  const cats = getCategories();
  if (!cats.length) { document.getElementById('category-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-folder"></i> No categories</p>'; return; }
  tbody.innerHTML = cats.map(c => `
    <tr>
      <td><img src="${c.image}" style="width:60px;height:60px;object-fit:cover;border-radius:6px" onerror="this.src='https://placehold.co/60x60/eee/999'"></td>
      <td><span style="background:#f0f0f0;padding:4px 12px;border-radius:4px;font-weight:600">${c.id}</span></td>
      <td><strong>${c.name}</strong></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editCategory('${c.id}')"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteCategory('${c.id}')" style="margin-left:6px"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`).join('');
}

let editCategoryId = null;
function openCategoryModal(cat) {
  editCategoryId = cat ? cat.id : null;
  const f = document.getElementById('category-form');
  document.getElementById('category-modal-title').textContent = cat ? 'Edit Category' : 'Add Category';
  f.elements['id'].value = cat ? cat.id : '';
  f.elements['name'].value = cat ? cat.name : '';
  f.elements['image'].value = cat ? (cat.image || '') : '';
  const preview = document.getElementById('category-image-preview');
  if (preview) {
    preview.src = cat && cat.image ? cat.image : '';
    preview.style.display = cat && cat.image ? 'block' : 'none';
  }
  if (cat) f.elements['id'].disabled = true; else f.elements['id'].disabled = false;
  document.getElementById('category-modal').classList.add('open');
}
function closeCategoryModal() { document.getElementById('category-modal').classList.remove('open'); }

async function handleCategoryImageUpload(input) {
  const file = input.files[0]; if (!file) return;
  if (file.size > 2 * 1024 * 1024) { alert('Image too large. Max 2MB.'); return; }
  try {
    const base64 = await fileToBase64(file);
    document.getElementById('category-form').elements['image'].value = base64;
    const preview = document.getElementById('category-image-preview');
    if (preview) { preview.src = base64; preview.style.display = 'block'; }
  } catch (e) { alert('Failed to read image file.'); }
}

function saveCategory(e) {
  e.preventDefault(); const f = document.getElementById('category-form');
  const data = { id: f.elements['id'].value.trim().replace(/\s+/g, '-'), name: f.elements['name'].value.trim(), image: f.elements['image'].value.trim() };
  let cats = getCategories();
  if (editCategoryId) { const idx = cats.findIndex(c => c.id === editCategoryId); if (idx > -1) cats[idx] = data; }
  else { if (cats.find(c => c.id === data.id)) { alert('Category ID already exists!'); return; } cats.push(data); }
  saveCategories(cats); closeCategoryModal(); renderCategoryTable(); showAdminToast('Category saved!');
}
function editCategory(id) { const c = getCategories().find(x => x.id === id); if (c) openCategoryModal(c); }
function deleteCategory(id) { if (!confirm('Delete this category? Products in this category will become uncategorized.')) return; saveCategories(getCategories().filter(c => c.id !== id)); renderCategoryTable(); showAdminToast('Category deleted!'); }

// ========== Product Management ==========
let editProductId = null;

function renderProductTable(filterBrand) {
  filterBrand = filterBrand || 'ALL';
  const tbody = document.querySelector('#product-table tbody'); if (!tbody) return;
  let products = getProducts(); if (filterBrand !== 'ALL') products = products.filter(p => p.brand === filterBrand);
  if (!products.length) { document.getElementById('product-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-box-open"></i> No products found</p>'; return; }
  tbody.innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image}" class="product-thumb" onerror="this.src='https://placehold.co/50x60/eee/999'"></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.brand}</td>
      <td>${formatPrice(p.price)}</td>
      <td>${p.category}</td>
      <td>${p.whatsapp ? '<span class="badge badge-success">Custom WA</span>' : '<span class="badge badge-info">Default</span>'}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editProduct(${p.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})" style="margin-left:6px"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`).join('');
}

function openProductModal(product) {
  editProductId = product ? product.id : null;
  const f = document.getElementById('product-form');
  document.getElementById('modal-title').textContent = product ? 'Edit Product' : 'Add Product';
  f.elements['name'].value = product ? product.name : '';
  f.elements['brand'].value = product ? product.brand : 'HERMES';
  f.elements['category'].value = product ? product.category : 'available';
  f.elements['price'].value = product ? product.price : '';
  f.elements['oldPrice'].value = product ? (product.oldPrice || '') : '';
  f.elements['description'].value = product ? (product.description || '') : '';
  f.elements['longDescription'].value = product ? (product.longDescription || '') : '';
  f.elements['whatsapp'].value = product ? (product.whatsapp || '') : '';
  f.elements['featured'].checked = product ? product.featured : true;
  f.elements['inStock'].checked = product ? product.inStock : true;

  // Populate multiple image slots
  const images = product && product.images && product.images.length ? product.images : (product ? [product.image || ''] : ['']);
  for (let i = 1; i <= 10; i++) {
    const url = images[i-1] || '';
    const input = f.elements['image' + i];
    if (input) input.value = url;
    updateImagePreview(i-1, url);
  }

  document.getElementById('product-modal').classList.add('open');
}

// Update image preview for slot index (0-based)
function updateImagePreview(index, url) {
  const slots = document.querySelectorAll('#image-slots .image-slot');
  if (!slots[index]) return;
  const preview = slots[index].querySelector('.img-preview');
  const placeholder = slots[index].querySelector('.img-placeholder');
  if (preview && placeholder) {
    if (url) {
      preview.src = url;
      preview.style.display = 'block';
      placeholder.style.display = 'none';
    } else {
      preview.src = '';
      preview.style.display = 'none';
      placeholder.style.display = 'block';
    }
  }
}

// Handle file upload for a specific image slot
async function handleMultiImageUpload(input, index) {
  const file = input.files[0]; if (!file) return;
  if (file.size > 2 * 1024 * 1024) { alert('Image too large. Max 2MB.'); return; }
  try {
    const base64 = await fileToBase64(file);
    const f = document.getElementById('product-form');
    const el = f.elements['image' + (index + 1)];
    if (el) el.value = base64;
    updateImagePreview(index, base64);
  } catch (e) { alert('Failed to read image file.'); }
}

function closeProductModal() { document.getElementById('product-modal').classList.remove('open'); }

async function handleBannerImageUpload(input) {
  const file = input.files[0]; if (!file) return;
  if (file.size > 2 * 1024 * 1024) { alert('Image too large. Max 2MB.'); return; }
  try {
    const base64 = await fileToBase64(file);
    document.getElementById('banner-form').elements['image'].value = base64;
    document.getElementById('banner-image-preview').src = base64;
  } catch (e) { alert('Failed to read image file.'); }
}

function saveProduct(e) {
  e.preventDefault(); const f = document.getElementById('product-form');
  // Collect all non-empty images
  const images = [];
  for (let i = 1; i <= 10; i++) {
    const v = (f.elements['image' + i] || {}).value;
    if (v && v.trim()) images.push(v.trim());
  }
  const mainImage = images[0] || '';
  const data = {
    id: editProductId || Date.now(), name: f.elements['name'].value.trim(), brand: f.elements['brand'].value,
    category: f.elements['category'].value, price: Number(f.elements['price'].value),
    oldPrice: f.elements['oldPrice'].value ? Number(f.elements['oldPrice'].value) : undefined,
    image: mainImage, images: images,
    description: f.elements['description'].value.trim(), longDescription: f.elements['longDescription'].value.trim(),
    featured: f.elements['featured'].checked,
    inStock: f.elements['inStock'].checked, whatsapp: f.elements['whatsapp'].value.trim() || undefined
  };
  let products = getProducts();
  if (editProductId) { const idx = products.findIndex(p => p.id === editProductId); if (idx > -1) products[idx] = { ...products[idx], ...data, id: editProductId }; }
  else { products.unshift(data); }
  saveProducts(products); closeProductModal(); renderProductTable(); showAdminToast(editProductId ? 'Product updated!' : 'Product added!');
}
function editProduct(id) { const p = getProductById(id); if (p) openProductModal(p); }
function deleteProduct(id) { if (!confirm('Delete this product?')) return; saveProducts(getProducts().filter(p => p.id !== id)); renderProductTable(); showAdminToast('Product deleted!'); }

// ========== Toast ==========
function showAdminToast(msg) {
  let toast = document.querySelector('.toast-admin'); if (!toast) { toast = document.createElement('div'); toast.className = 'toast-admin'; document.body.appendChild(toast); }
  toast.textContent = msg; toast.classList.add('show'); clearTimeout(toast._timeout); toast._timeout = setTimeout(() => toast.classList.remove('show'), 2500);
}
