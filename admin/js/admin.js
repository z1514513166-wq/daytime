/**
 * DayTime - Admin Panel
 * Products, Categories, Banners, Reviews, WhatsApp settings
 */
const ADMIN_KEY = 'daytime_admin_logged_in';
function checkAuth() {
  if (!localStorage.getItem(ADMIN_KEY)) { const pw = prompt('Enter admin password:'); if (pw !== 'admin123') { alert('Access denied'); window.location.href = '../index.html'; return false; } localStorage.setItem(ADMIN_KEY, 'true'); } return true;
}
function logout() { localStorage.removeItem(ADMIN_KEY); window.location.href = '../index.html'; }

// ========== Admin Language ==========
function initAdminLang() {
  // Apply translations to ad-text elements
  document.querySelectorAll('.ad-text[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    el.textContent = ad(key);
  });
  // Highlight active lang button
  document.querySelectorAll('[data-admin-lang]').forEach(b => {
    b.addEventListener('click', () => { setAdminLang(b.dataset.adminLang); location.reload(); });
    b.classList.toggle('active', b.dataset.adminLang === getAdminLang());
  });
}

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

  const wa = document.getElementById('whatsapp-link'); if (wa) wa.value = getWhatsAppLinkBase();

async function renderVisitorStats() {
  try {
    const res = await fetch('/api/visitors');
    const data = await res.json();
    const elToday = document.getElementById('stat-visitors-today');
    const elTotal = document.getElementById('stat-visitors-total');
    const chart = document.getElementById('visitor-chart');
    if (elToday) elToday.textContent = data.today;
    if (elTotal) elTotal.textContent = data.total;
    if (chart && data.days) {
      const max = Math.max(...data.days.map(d => d.count), 1);
      chart.innerHTML = data.days.map(d => {
        const h = Math.max((d.count / max) * 100, 2);
        const today = new Date().toISOString().slice(0, 10);
        const isToday = d.date === today;
        return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px">
          <span style="font-size:11px;font-weight:${isToday ? '700' : '400'};color:${isToday ? '#1565c0' : '#999'}">${d.count}</span>
          <div style="width:100%;height:${h}%;background:${isToday ? '#1565c0' : '#ccc'};border-radius:4px 4px 0 0;min-height:2px" title="${d.date}: ${d.count}"></div>
          <span style="font-size:9px;color:#999">${d.date.slice(5)}</span>
        </div>`;
      }).join('');
    }
  } catch (e) {}
}

function saveWhatsAppSetting() {
  const i = document.getElementById('whatsapp-link'); if (!i || !i.value.trim()) { alert('Please enter a valid WhatsApp link.'); return; }
  setWhatsAppLinkBase(i.value.trim()); showAdminToast(ad('waUpdated'));
}

// ========== Banner Management ==========
function renderBannerTable() {
  const tbody = document.querySelector('#banner-table tbody'); if (!tbody) return;
  const banners = getBanners();
  if (!banners.length) { document.getElementById('banner-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-image"></i> ' + ad('noBanners') + '</p>'; return; }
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
  document.getElementById('banner-modal-title').textContent = banner ? ad('editBanner') : ad('addBanner');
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
  saveBanners(banners); closeBannerModal(); renderBannerTable(); showAdminToast(ad('bannerSaved'));
}
function editBanner(id) { const b = getBanners().find(x => x.id === id); if (b) openBannerModal(b); }
function deleteBanner(id) { if (!confirm(ad('confirmDelete'))) return; saveBanners(getBanners().filter(b => b.id !== id)); renderBannerTable(); showAdminToast(ad('bannerDeleted')); }
function moveBannerUp(id) { const b = getBanners(); const i = b.findIndex(x => x.id === id); if (i > 0) { [b[i], b[i-1]] = [b[i-1], b[i]]; saveBanners(b); renderBannerTable(); } }

// ========== Reviews Management ==========
function renderReviewTable() {
  const tbody = document.querySelector('#review-table tbody'); if (!tbody) return;
  const revs = getReviews();
  if (!revs.length) { document.getElementById('review-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-star"></i> ' + ad('noReviews') + '</p>'; return; }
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
  document.getElementById('review-modal-title').textContent = review ? ad('editReview') : ad('addReview');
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
  saveReviews(revs); closeReviewModal(); renderReviewTable(); showAdminToast(ad('reviewSaved'));
}
function editReview(id) { const r = getReviews().find(x => x.id === id); if (r) openReviewModal(r); }
function deleteReview(id) { if (!confirm(ad('confirmDelete'))) return; saveReviews(getReviews().filter(r => r.id !== id)); renderReviewTable(); showAdminToast(ad('reviewDeleted')); }

// ========== Category Management ==========
function renderCategoryTable() {
  const tbody = document.querySelector('#category-table tbody'); if (!tbody) return;
  const cats = getCategories();
  if (!cats.length) { document.getElementById('category-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-folder"></i> ' + ad('noCategories') + '</p>'; return; }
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
  document.getElementById('category-modal-title').textContent = cat ? ad('editCategory') : ad('addCategory');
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
  saveCategories(cats); closeCategoryModal(); renderCategoryTable(); showAdminToast(ad('categorySaved'));
}
function editCategory(id) { const c = getCategories().find(x => x.id === id); if (c) openCategoryModal(c); }
function deleteCategory(id) { if (!confirm(ad('confirmDelete'))) return; saveCategories(getCategories().filter(c => c.id !== id)); renderCategoryTable(); showAdminToast(ad('categoryDeleted')); }

// ========== Product Management ==========
let editProductId = null;
// Image array for the multi-file uploader
let _productImages = [];

function renderProductTable(filterBrand) {
  filterBrand = filterBrand || 'ALL';
  const tbody = document.querySelector('#product-table tbody'); if (!tbody) return;
  let products = getProducts(); if (filterBrand !== 'ALL') products = products.filter(p => p.brand === filterBrand);
  if (!products.length) { document.getElementById('product-table').innerHTML = '<p class="admin-empty"><i class="fa-solid fa-box-open"></i> ' + ad('noProducts') + '</p>'; return; }
  tbody.innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image}" class="product-thumb" onerror="this.src='https://placehold.co/50x60/eee/999'"></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.brand}</td>
      <td>${formatPrice(p.price)}</td>
      <td>${p.category}</td>
      <td>${p.whatsapp ? '<span class="badge badge-success">' + ad('customWA') + '</span>' : '<span class="badge badge-info">' + ad('defaultWA') + '</span>'}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editProduct(${p.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})" style="margin-left:6px"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`).join('');
}

function initImageUploader() {
  const dropZone = document.getElementById('image-drop-zone');
  const fileInput = document.getElementById('multi-image-input');
  if (!dropZone || !fileInput) return;

  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', handleMultiFileUpload);

  // Drag & Drop events
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.borderColor = '#000'; });
  dropZone.addEventListener('dragleave', () => { dropZone.style.borderColor = '#ddd'; });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#ddd';
    handleFiles(e.dataTransfer.files);
  });
}

async function handleMultiFileUpload(e) {
  handleFiles(e.target.files);
  e.target.value = '';
}

async function handleFiles(files) {
  for (const file of files) {
    if (_productImages.length >= 10) { alert('Maximum 10 images.'); break; }
    if (file.size > 2 * 1024 * 1024) { alert('Image "' + file.name + '" too large. Max 2MB.'); continue; }
    try {
      const base64 = await fileToBase64(file);
      _productImages.push(base64);
    } catch (e) { alert('Failed to read: ' + file.name); }
  }
  renderImageThumbnails();
}

function removeImage(index) {
  _productImages.splice(index, 1);
  renderImageThumbnails();
}

function renderImageThumbnails() {
  const grid = document.getElementById('image-thumb-grid');
  if (!grid) return;
  document.getElementById('images-json').value = JSON.stringify(_productImages);

  if (!_productImages.length) { grid.innerHTML = ''; return; }

  grid.innerHTML = _productImages.map((img, i) => `
    <div class="image-thumb" draggable="true" data-index="${i}">
      <span class="image-thumb__index">${i === 0 ? '<i class="fa-solid fa-star" style="color:#f5a623;font-size:10px" title="' + ad('mainImage') + '"></i>' : (i + 1)}</span>
      <button class="image-thumb__remove" onclick="removeImage(${i})" title="Remove"><i class="fa-solid fa-times"></i></button>
      <img src="${img}" onerror="this.src='https://placehold.co/130x130/eee/999'">
      <div class="image-thumb__handle"><i class="fa-solid fa-grip-vertical"></i></div>
    </div>
  `).join('');

  // Drag & Drop sorting
  let dragIndex = -1;
  grid.querySelectorAll('.image-thumb').forEach(thumb => {
    thumb.addEventListener('dragstart', (e) => {
      dragIndex = Number(thumb.dataset.index);
      thumb.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    thumb.addEventListener('dragend', () => { thumb.classList.remove('dragging'); });
    thumb.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; });
    thumb.addEventListener('drop', (e) => {
      e.preventDefault();
      const dropIndex = Number(thumb.dataset.index);
      if (dragIndex !== -1 && dragIndex !== dropIndex) {
        const [moved] = _productImages.splice(dragIndex, 1);
        _productImages.splice(dropIndex, 0, moved);
        renderImageThumbnails();
      }
      dragIndex = -1;
    });
  });
}

function openProductModal(product) {
  editProductId = product ? product.id : null;
  const f = document.getElementById('product-form');
  document.getElementById('modal-title').textContent = product ? ad('edit') + ' ' + ad('products').slice(0, -1).toLowerCase() : ad('addProduct');

  f.elements['name'].value = product ? product.name : '';
  f.elements['brand'].value = product ? product.brand : 'HERMES';
  f.elements['category'].value = product ? (product.category || product.productCategory || '') : '';
  f.elements['price'].value = product ? product.price : '';
  f.elements['oldPrice'].value = product ? (product.oldPrice || '') : '';
  f.elements['description'].value = product ? (product.description || '') : '';
  f.elements['longDescription'].value = product ? (product.longDescription || '') : '';
  f.elements['whatsapp'].value = product ? (product.whatsapp || '') : '';
  f.elements['featured'].checked = product ? product.featured : true;
  f.elements['inStock'].checked = product ? product.inStock : true;

  // Populate images array
  _productImages = product && product.images && product.images.length
    ? [...product.images]
    : (product ? [product.image || ''] : []);
  renderImageThumbnails();

  document.getElementById('product-modal').classList.add('open');
}

function closeProductModal() { document.getElementById('product-modal').classList.remove('open'); }

function saveProduct(e) {
  e.preventDefault(); const f = document.getElementById('product-form');
  const mainImage = _productImages[0] || '';
  const data = {
    id: editProductId || Date.now(), name: f.elements['name'].value.trim(), brand: f.elements['brand'].value,
    category: f.elements['category'].value, productCategory: f.elements['category'].value, price: Number(f.elements['price'].value),
    oldPrice: f.elements['oldPrice'].value ? Number(f.elements['oldPrice'].value) : undefined,
    image: mainImage, images: _productImages.filter(Boolean),
    description: f.elements['description'].value.trim(), longDescription: f.elements['longDescription'].value.trim(),
    featured: f.elements['featured'].checked,
    inStock: f.elements['inStock'].checked, whatsapp: f.elements['whatsapp'].value.trim() || undefined
  };
  let products = getProducts();
  if (editProductId) { const idx = products.findIndex(p => p.id === editProductId); if (idx > -1) products[idx] = { ...products[idx], ...data, id: editProductId }; }
  else { products.unshift(data); }
  saveProducts(products); closeProductModal(); renderProductTable(); showAdminToast(ad('productSaved'));
}
function editProduct(id) { const p = getProductById(id); if (p) openProductModal(p); }
function deleteProduct(id) { if (!confirm(ad('confirmDelete'))) return; saveProducts(getProducts().filter(p => p.id !== id)); renderProductTable(); showAdminToast(ad('productDeleted')); }

async function handleBannerImageUpload(input) {
  const file = input.files[0]; if (!file) return;
  if (file.size > 2 * 1024 * 1024) { alert('Image too large. Max 2MB.'); return; }
  try {
    const base64 = await fileToBase64(file);
    document.getElementById('banner-form').elements['image'].value = base64;
    document.getElementById('banner-image-preview').src = base64;
  } catch (e) { alert('Failed to read image file.'); }
}

// ========== Product Category Tree Management ==========
function renderProductCategoryTree() {
  const container = document.getElementById('product-cat-tree');
  if (!container) return;
  const cats = getProductCategories();
  if (!cats.length) {
    container.innerHTML = '<p class="admin-empty"><i class="fa-solid fa-sitemap"></i> ' + ad('noCategories') + '</p>';
    return;
  }
  container.innerHTML = cats.map(cat => {
    const totalSubs = (cat.children || []).reduce((sum, c) => sum + 1 + (c.children ? c.children.length : 0), 0);
    return `<ul class="cat-tree">
      <li class="cat-tree__item">
        <div class="cat-tree__header" onclick="this.nextElementSibling.classList.toggle('open');this.querySelector('.expand-icon').classList.toggle('open')">
          <i class="fa-solid fa-chevron-right expand-icon"></i>
          ${cat.image ? `<img src="${cat.image}" onerror="this.src='https://placehold.co/40x40/eee/999'">` : ''}
          <span class="name-en">${cat.name.en}</span>
          <span class="name-zh">${cat.name.zh || ''}</span>
          <span class="sub-count">${totalSubs} sub</span>
          <div class="cat-tree__actions" onclick="event.stopPropagation()">
            <button class="btn btn-outline btn-sm" onclick="openProductCatModal(null,'${cat.id}')" title="Add child"><i class="fa-solid fa-plus"></i></button>
            <button class="btn btn-outline btn-sm" onclick="editProductCat('${cat.id}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="btn btn-danger btn-sm" onclick="deleteProductCat('${cat.id}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <div class="cat-tree__children">
          ${cat.children && cat.children.length ? cat.children.map(sub => `
            <div class="cat-tree__child" style="flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:200px">
                <span class="name-en" style="font-weight:600">${sub.name.en}</span>
                <span class="name-zh">${sub.name.zh || ''}</span>
              </div>
              <div class="cat-tree__actions" style="display:flex;gap:4px">
                <button class="btn btn-outline btn-sm" onclick="openProductCatModal(null,'${sub.id}')" title="Add child"><i class="fa-solid fa-plus"></i></button>
                <button class="btn btn-outline btn-sm" onclick="editProductCat('${sub.id}')"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteProductCat('${sub.id}')"><i class="fa-solid fa-trash"></i></button>
              </div>
            </div>
            ${sub.children && sub.children.length ? sub.children.map(ch => `
            <div class="cat-tree__child" style="padding-left:30px;background:#f9f9f9;font-size:13px">
              <span class="name-en">${ch.name.en}</span>
              <span class="name-zh" style="color:#888">${ch.name.zh || ''}</span>
              <div class="cat-tree__actions" style="margin-left:auto;display:flex;gap:4px">
                <button class="btn btn-outline btn-sm" onclick="editProductCat('${ch.id}')"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteProductCat('${ch.id}')"><i class="fa-solid fa-trash"></i></button>
              </div>
            </div>
            `).join('') : ''}
          `).join('') : ''}
          <div class="cat-tree__add-child" onclick="openProductCatModal(null,'${cat.id}')"><i class="fa-solid fa-plus"></i> Add sub-category</div>
        </div>
      </li>
    </ul>`;
  }).join('');
}

function openProductCatModal(cat, parentId, isEditParent) {
  const form = document.getElementById('product-cat-form');
  document.getElementById('product-cat-modal-title').textContent = cat ? ad('edit') + ' Category' : ad('add') + ' Category';
  form.elements['editId'].value = cat ? cat.id : '';
  form.elements['editParent'].value = parentId || (cat ? cat.parent || '' : '');
  form.elements['id'].value = cat ? cat.id : '';
  form.elements['nameEn'].value = cat ? cat.name.en : '';
  form.elements['nameZh'].value = cat ? (cat.name.zh || '') : '';
  form.elements['image'].value = cat ? (cat.image || '') : '';
  if (cat) form.elements['id'].disabled = true; else form.elements['id'].disabled = false;
  // Parent select
  const parentSel = form.elements['parent'];
  populateParentSelect(cat ? cat.id : null);
  if (parentId && parentSel) parentSel.value = parentId;
  else if (cat && cat.parent) { if (parentSel) parentSel.value = cat.parent; }
  // Preview
  const preview = document.getElementById('product-cat-image-preview');
  if (preview) {
    preview.src = cat && cat.image ? cat.image : '';
    preview.style.display = cat && cat.image ? 'block' : 'none';
  }
  document.getElementById('product-cat-modal').classList.add('open');
}

function closeProductCatModal() { document.getElementById('product-cat-modal').classList.remove('open'); }

function findNodeById(cats, id) {
  for (const cat of cats) {
    if (cat.id === id) return { node: cat, parent: null, array: cats };
    if (cat.children) {
      for (const sub of cat.children) {
        if (sub.id === id) return { node: sub, parent: cat, array: cat.children };
        if (sub.children) {
          for (const ch of sub.children) {
            if (ch.id === id) return { node: ch, parent: sub, array: sub.children };
          }
        }
      }
    }
  }
  return null;
}

function saveProductCat(e) {
  e.preventDefault();
  const f = document.getElementById('product-cat-form');
  const editId = f.elements['editId'].value;
  const parentId = f.elements['parent'].value || undefined;
  const data = {
    id: f.elements['id'].value.trim().replace(/\s+/g, '-'),
    name: { en: f.elements['nameEn'].value.trim(), zh: f.elements['nameZh'].value.trim() },
    image: f.elements['image'].value.trim(),
    parent: parentId
  };

  let cats = getProductCategories();

  if (editId) {
    // Edit existing — find and update
    const found = findNodeById(cats, editId);
    if (found) {
      Object.assign(found.node, data, { id: editId });
      if (data.parent) found.node.parent = data.parent; else delete found.node.parent;
    }
  } else {
    // New
    if (data.parent) {
      const found = findNodeById(cats, data.parent);
      if (found && found.node) {
        if (!found.node.children) found.node.children = [];
        if (found.node.children.find(ch => ch.id === data.id)) { alert('Category ID already exists under this parent!'); return; }
        found.node.children.push(data);
      }
    } else {
      if (cats.find(c => c.id === data.id)) { alert('Category ID already exists!'); return; }
      delete data.parent;
      cats.push(data);
    }
  }

  saveProductCategories(cats);
  closeProductCatModal();
  renderProductCategoryTree();
  showAdminToast(ad('categorySaved'));
}

function editProductCat(id) {
  const cats = getProductCategories();
  const found = findNodeById(cats, id);
  if (found) {
    openProductCatModal(found.node, found.parent ? found.parent.id : null);
  }
}

function deleteProductCat(id) {
  if (!confirm(ad('confirmDelete'))) return;
  let cats = getProductCategories();
  const found = findNodeById(cats, id);
  if (found) {
    const childCount = found.node.children ? found.node.children.length : 0;
    if (childCount > 0) {
      if (!confirm('This category has ' + childCount + ' sub-categories. Delete all?')) return;
    }
    found.array.splice(found.array.indexOf(found.node), 1);
    saveProductCategories(cats);
  }
  renderProductCategoryTree();
  showAdminToast(ad('categoryDeleted'));
}

// ========== Product Category Selector (3-level) ==========
function populateProductCategorySelect() {
  const sel = document.getElementById('product-category-select');
  if (!sel) return;
  const cats = getProductCategories();
  sel.innerHTML = '<option value="">— Select —</option>';
  cats.forEach(cat => {
    sel.innerHTML += `<option value="${cat.id}" style="font-weight:700">${cat.name.en} (${cat.name.zh || ''})</option>`;
    if (cat.children) {
      cat.children.forEach(sub => {
        sel.innerHTML += `<option value="${sub.id}">&nbsp;&nbsp;↳ ${sub.name.en} (${sub.name.zh || ''})</option>`;
        if (sub.children) {
          sub.children.forEach(ch => {
            sel.innerHTML += `<option value="${ch.id}">&nbsp;&nbsp;&nbsp;&nbsp;· ${ch.name.en} (${ch.name.zh || ''})</option>`;
          });
        }
      });
    }
  });
}

// ========== Toast ==========
function showAdminToast(msg) {
  let toast = document.querySelector('.toast-admin'); if (!toast) { toast = document.createElement('div'); toast.className = 'toast-admin'; document.body.appendChild(toast); }
  toast.textContent = msg; toast.classList.add('show'); clearTimeout(toast._timeout); toast._timeout = setTimeout(() => toast.classList.remove('show'), 2500);
}
