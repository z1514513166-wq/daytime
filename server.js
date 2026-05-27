/**
 * DayTime - Simple Express Backend
 * Stores all data in data.json, serves static files
 * Usage: node server.js
 */
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Default data (same as js/data.js)
const DEFAULTS = {
  products: [
    { id: 1, name: "HERMES BIRKIN 25 - NOIR - TOGO - PHW", brand: "HERMES", category: "available", productCategory: "tote-bags", price: 285, oldPrice: 320, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop", "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop", "https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop"], description: "The Hermès Birkin 25 in classic Noir Togo leather with Palladium hardware. A timeless investment piece that exudes elegance and sophistication.", longDescription: "Material: 100% Togo Leather\nColor: Noir (Black)\nHardware: Palladium (PHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: B (2023)", featured: true, inStock: true },
    { id: 2, name: "HERMES KELLY 25 - GOLD - EPSOM - GHW", brand: "HERMES", category: "available", productCategory: "shoulder-bags", price: 310, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"], description: "Hermès Kelly 25 in luxurious Gold Epsom leather with Gold Hardware.", longDescription: "Material: 100% Epsom Leather\nColor: Gold\nHardware: Gold (GHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: C (2024)", featured: true, inStock: true },
    { id: 9, name: "HERMES CONSTANCE 19 - NOIR - BOX - PHW", brand: "HERMES", category: "available", productCategory: "crossbody-bags", price: 245, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"], description: "Hermès Constance 19 in Noir Box leather with Palladium hardware.", longDescription: "Material: 100% Box Leather\nColor: Noir (Black)\nHardware: Palladium (PHW)\nSize: 19cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Receipt", featured: false, inStock: true },
    { id: 10, name: "HERMES KELLY MINI - NATA - EPSOM - GHW", brand: "HERMES", category: "available", productCategory: "shoulder-bags", price: 275, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"], description: "Hermès Kelly Mini in elegant Nata Epsom leather.", longDescription: "Material: 100% Epsom Leather\nColor: Nata (Cream)\nHardware: Gold (GHW)\nSize: Mini (20cm)\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt", featured: true, inStock: true },
    { id: 3, name: "CHANEL CLASSIC 23 - BURGUNDY - CAVIAR - GOLD", brand: "CHANEL", category: "available", productCategory: "tote-bags", price: 185, oldPrice: 210, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"], description: "Chanel Classic Flap 23 in rich Burgundy Caviar leather with Gold Champagne hardware.", longDescription: "Material: Caviar Leather\nColor: Burgundy\nHardware: Gold Champagne\nSize: 23cm\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt", featured: true, inStock: true },
    { id: 4, name: "CHANEL 25 - SMALL - BLACK - CAVIAR - AGED GOLD", brand: "CHANEL", category: "available", productCategory: "tote-bags", price: 195, image: "https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop"], description: "Chanel 25 Small in classic Black Caviar with Aged Gold hardware.", longDescription: "Material: Caviar Leather\nColor: Black\nHardware: Aged Gold\nSize: 25cm\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt", featured: false, inStock: true },
    { id: 5, name: "DIOR LADY - MINI - PINK PEARLESCENT - LAMBSKIN - GOLD", brand: "DIOR", category: "order", productCategory: "shoulder-bags", price: 165, image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=600&h=750&fit=crop"], description: "Dior Lady Mini in stunning Pink Pearlescent Lambskin with Gold hardware.", longDescription: "Material: Lambskin Leather\nColor: Pink Pearlescent\nHardware: Gold\nSize: Mini (17cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt", featured: true, inStock: false },
    { id: 6, name: "DIOR LADY D-JOY - MICRO - BLACK - LAMBSKIN - GOLD", brand: "DIOR", category: "available", productCategory: "tote-bags", price: 155, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"], description: "Dior Lady D-Joy Micro in classic Black Lambskin with Gold hardware.", longDescription: "Material: Lambskin Leather\nColor: Black\nHardware: Gold\nSize: Micro (16cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt", featured: false, inStock: true },
    { id: 7, name: "LV VANITY CHAIN POUCH - BROWN - MONOGRAM CANVAS - GOLD", brand: "LV", category: "available", productCategory: "tote-bags", price: 98, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"], description: "Louis Vuitton Vanity Chain Pouch in iconic Brown Monogram Canvas with Gold hardware.", longDescription: "Material: Monogram Canvas\nColor: Brown\nHardware: Gold\nSize: 19cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Chain Strap, Receipt", featured: true, inStock: true },
    { id: 8, name: "LV NANO SPEEDY - BROWN - MONOGRAM CANVAS - GOLD", brand: "LV", category: "available", productCategory: "tote-bags", price: 85, oldPrice: 95, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop"], description: "Louis Vuitton Nano Speedy in classic Monogram Canvas.", longDescription: "Material: Monogram Canvas\nColor: Brown\nHardware: Gold\nSize: Nano (16cm)\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt", featured: false, inStock: true },
    { id: 11, name: "HERMES BIRKIN 25 - ETOUPE - TOGO - PHW", brand: "HERMES", category: "sale", productCategory: "tote-bags", price: 265, oldPrice: 310, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop"], description: "Hermès Birkin 25 in elegant Etoupe Togo leather with Palladium hardware.", longDescription: "Material: 100% Togo Leather\nColor: Etoupe (Greige)\nHardware: Palladium (PHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: B (2023)", featured: false, inStock: true },
    { id: 12, name: "CHANEL FLAP BAG - SMALL - BLACK - LAMBSKIN - GOLD", brand: "CHANEL", category: "sale", productCategory: "shoulder-bags", price: 155, oldPrice: 195, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop", images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"], description: "Chanel Flap Bag Small in Black Lambskin with Gold hardware.", longDescription: "Material: Lambskin Leather\nColor: Black\nHardware: Gold\nSize: Small (20cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt", featured: true, inStock: true }
  ],
  banners: [
    { id: 1, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=1440&h=550&fit=crop", title: "Luxury Collection", link: "products.html" },
    { id: 2, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1440&h=550&fit=crop", title: "Chanel Collection", link: "products.html?brand=CHANEL" },
    { id: 3, image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=1440&h=550&fit=crop", title: "Dior Collection", link: "products.html?brand=DIOR" }
  ],
  reviews: [
    { id: 1, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+1", caption: "Hermes Birkin inquiry", date: "2024-12-15" },
    { id: 2, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+2", caption: "Chanel Classic Flap order", date: "2024-11-28" },
    { id: 3, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+3", caption: "Dior Lady D-Joy inquiry", date: "2024-11-10" },
    { id: 4, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+4", caption: "LV Nano Speedy purchase", date: "2024-10-22" },
    { id: 5, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+5", caption: "Kelly 25 inquiry", date: "2024-10-05" }
  ],
  categories: [
    { id: "HERMES", name: "HERMES", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=400&h=400&fit=crop" },
    { id: "CHANEL", name: "CHANEL", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop" },
    { id: "DIOR", name: "DIOR", image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=400&h=400&fit=crop" },
    { id: "LV", name: "LV", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop" }
  ],
  productCategories: [
    { id: "bags", name: { en: "Bags", zh: "包包" }, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=400&h=400&fit=crop", children: [
      { id: "shoulder-bags", name: { en: "Shoulder Bags", zh: "单肩包" }, parent: "bags" },
      { id: "tote-bags", name: { en: "Tote Bags", zh: "托特包" }, parent: "bags" },
      { id: "crossbody-bags", name: { en: "Crossbody Bags", zh: "斜挎包" }, parent: "bags" },
      { id: "clutches", name: { en: "Clutches", zh: "手拿包" }, parent: "bags" },
      { id: "backpacks", name: { en: "Backpacks", zh: "双肩包" }, parent: "bags" }
    ]},
    { id: "clothing", name: { en: "Clothing", zh: "服装" }, image: "https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=400&h=400&fit=crop", children: [
      { id: "dresses", name: { en: "Dresses", zh: "连衣裙" }, parent: "clothing" },
      { id: "tops", name: { en: "Tops", zh: "上衣" }, parent: "clothing" },
      { id: "jackets-coats", name: { en: "Jackets & Coats", zh: "夹克外套" }, parent: "clothing" },
      { id: "pants-skirts", name: { en: "Pants & Skirts", zh: "裤装裙装" }, parent: "clothing" }
    ]},
    { id: "shoes", name: { en: "Shoes", zh: "鞋子" }, image: "https://images.unsplash.com/photo-1543163521-1bf539ec55e2?w=400&h=400&fit=crop", children: [
      { id: "heels", name: { en: "Heels", zh: "高跟鞋" }, parent: "shoes" },
      { id: "flats", name: { en: "Flats", zh: "平底鞋" }, parent: "shoes" },
      { id: "sneakers", name: { en: "Sneakers", zh: "运动鞋" }, parent: "shoes" },
      { id: "boots", name: { en: "Boots", zh: "靴子" }, parent: "shoes" }
    ]},
    { id: "jewelry", name: { en: "Jewelry", zh: "首饰" }, image: "https://images.unsplash.com/photo-1515562141580-4dc9af568c13?w=400&h=400&fit=crop", children: [
      { id: "necklaces", name: { en: "Necklaces", zh: "项链" }, parent: "jewelry" },
      { id: "bracelets", name: { en: "Bracelets", zh: "手链" }, parent: "jewelry" },
      { id: "earrings", name: { en: "Earrings", zh: "耳环" }, parent: "jewelry" },
      { id: "rings", name: { en: "Rings", zh: "戒指" }, parent: "jewelry" }
    ]},
    { id: "watches", name: { en: "Watches", zh: "手表" }, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop", children: [
      { id: "luxury-watches", name: { en: "Luxury", zh: "奢华" }, parent: "watches" },
      { id: "sport-watches", name: { en: "Sport", zh: "运动" }, parent: "watches" },
      { id: "classic-watches", name: { en: "Classic", zh: "经典" }, parent: "watches" }
    ]}
  ],
  settings: {
    whatsapp: "https://wa.me/84123456789",
    adminLang: "en",
    hotline: "0793.881.656",
    email: "contact@daytime.com",
    address: "Ho Chi Minh City, Vietnam",
    social: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      tiktok: "#",
      email: "contact@daytime.com"
    },
    footerLinks: [
      { key: "howToBuy", text: "How to Buy", url: "#" },
      { key: "returnPolicy", text: "Return Policy", url: "#" },
      { key: "privacy", text: "Privacy Policy", url: "#" },
      { key: "shipping", text: "Shipping Policy", url: "#" }
    ],
    topBarLinks: [
      { key: "aboutUs", text: "About Us", url: "#" },
      { key: "howToPreserve", text: "How to Preserve Bags", url: "#" }
    ]
  }
};

// Load or init data
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
  } catch (e) { console.error('Error loading data.json, using defaults:', e.message); }
  return JSON.parse(JSON.stringify(DEFAULTS));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

let db = loadData();
if (!fs.existsSync(DATA_FILE)) saveData(db);

// Middleware
app.use(express.json({ limit: '100mb' }));
app.use(express.static(__dirname));

// === API Routes ===

// Get all data (initial sync)
app.get('/api/all', (req, res) => {
  db = loadData();
  res.json(db);
});

// Generic CRUD helper
function crudRoutes(app, name) {
  const key = name;

  app.get(`/api/${key}`, (req, res) => {
    db = loadData();
    res.json(db[key] || []);
  });

  app.post(`/api/${key}`, (req, res) => {
    db = loadData();
    const item = req.body;
    if (!item.id) item.id = Date.now();
    db[key].unshift(item);
    saveData(db);
    res.json({ ok: true, id: item.id });
  });

  app.put(`/api/${key}/:id`, (req, res) => {
    db = loadData();
    const id = isNaN(req.params.id) ? req.params.id : Number(req.params.id);
    const idx = db[key].findIndex(x => x.id === id);
    if (idx > -1) {
      db[key][idx] = { ...req.body, id };
      saveData(db);
      res.json({ ok: true });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete(`/api/${key}/:id`, (req, res) => {
    db = loadData();
    const id = isNaN(req.params.id) ? req.params.id : Number(req.params.id);
    db[key] = db[key].filter(x => x.id !== id);
    saveData(db);
    res.json({ ok: true });
  });

  // Replace entire collection
  app.put(`/api/${key}`, (req, res) => {
    db = loadData();
    if (!Array.isArray(req.body)) { res.status(400).json({ error: 'Expected array' }); return; }
    db[key] = req.body;
    saveData(db);
    res.json({ ok: true });
  });
}

crudRoutes(app, 'products');
crudRoutes(app, 'banners');
crudRoutes(app, 'reviews');
crudRoutes(app, 'categories');
crudRoutes(app, 'productCategories');

// Visitor tracking
app.post('/api/track', (req, res) => {
  db = loadData();
  const today = new Date().toISOString().slice(0, 10);
  if (!db.visits) db.visits = {};
  db.visits[today] = (db.visits[today] || 0) + 1;
  saveData(db);
  res.json({ ok: true, today: db.visits[today] });
});

app.get('/api/visitors', (req, res) => {
  db = loadData();
  const visits = db.visits || {};
  const today = new Date().toISOString().slice(0, 10);
  // Last 7 days
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({ date: key, count: visits[key] || 0 });
  }
  res.json({ today: visits[today] || 0, total: Object.values(visits).reduce((a, b) => a + b, 0), days });
});

// Settings
app.get('/api/settings', (req, res) => {
  db = loadData();
  res.json(db.settings || {});
});

app.put('/api/settings', (req, res) => {
  db = loadData();
  db.settings = { ...db.settings, ...req.body };
  saveData(db);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`DayTime server running at http://localhost:${PORT}`);
  console.log(`Store: http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin`);
});
