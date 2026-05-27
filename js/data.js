/**
 * Default data for ALIX STORE
 */
const DEFAULT_PRODUCTS = [
  {
    id: 1, name: "HERMES BIRKIN 25 - NOIR - TOGO - PHW", brand: "HERMES", category: "available",
    price: 285000000, oldPrice: 320000000,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"],
    description: "The Hermès Birkin 25 in classic Noir Togo leather with Palladium hardware. A timeless investment piece that exudes elegance and sophistication.",
    longDescription: "Material: 100% Togo Leather\nColor: Noir (Black)\nHardware: Palladium (PHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: B (2023)",
    featured: true, inStock: true
  },
  {
    id: 2, name: "HERMES KELLY 25 - GOLD - EPSOM - GHW", brand: "HERMES", category: "available",
    price: 310000000,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"],
    description: "Hermès Kelly 25 in luxurious Gold Epsom leather with Gold Hardware. The iconic Kelly bag, named after Grace Kelly, remains one of the most coveted handbags in the world.",
    longDescription: "Material: 100% Epsom Leather\nColor: Gold\nHardware: Gold (GHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: C (2024)",
    featured: true, inStock: true
  },
  {
    id: 9, name: "HERMES CONSTANCE 19 - NOIR - BOX - PHW", brand: "HERMES", category: "available",
    price: 245000000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"],
    description: "Hermès Constance 19 in Noir Box leather with Palladium hardware. Features the iconic H clasp.",
    longDescription: "Material: 100% Box Leather\nColor: Noir (Black)\nHardware: Palladium (PHW)\nSize: 19cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Receipt",
    featured: false, inStock: true
  },
  {
    id: 10, name: "HERMES KELLY MINI - NATA - EPSOM - GHW", brand: "HERMES", category: "available",
    price: 275000000,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"],
    description: "Hermès Kelly Mini in elegant Nata Epsom leather. A compact yet elegant piece perfect for evening occasions.",
    longDescription: "Material: 100% Epsom Leather\nColor: Nata (Cream)\nHardware: Gold (GHW)\nSize: Mini (20cm)\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt",
    featured: true, inStock: true
  },
  {
    id: 3, name: "CHANEL CLASSIC 23 - BURGUNDY - CAVIAR - GOLD", brand: "CHANEL", category: "available",
    price: 185000000, oldPrice: 210000000,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"],
    description: "Chanel Classic Flap 23 in rich Burgundy Caviar leather with Gold Champagne hardware.",
    longDescription: "Material: Caviar Leather\nColor: Burgundy\nHardware: Gold Champagne\nSize: 23cm\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt",
    featured: true, inStock: true
  },
  {
    id: 4, name: "CHANEL 25 - SMALL - BLACK - CAVIAR - AGED GOLD", brand: "CHANEL", category: "available",
    price: 195000000,
    image: "https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop"],
    description: "Chanel 25 Small in classic Black Caviar with Aged Gold hardware.",
    longDescription: "Material: Caviar Leather\nColor: Black\nHardware: Aged Gold\nSize: 25cm\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt",
    featured: false, inStock: true
  },
  {
    id: 5, name: "DIOR LADY - MINI - PINK PEARLESCENT - LAMBSKIN - GOLD", brand: "DIOR", category: "order",
    price: 165000000,
    image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=600&h=750&fit=crop"],
    description: "Dior Lady Mini in stunning Pink Pearlescent Lambskin with Gold hardware.",
    longDescription: "Material: Lambskin Leather\nColor: Pink Pearlescent\nHardware: Gold\nSize: Mini (17cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt",
    featured: true, inStock: false
  },
  {
    id: 6, name: "DIOR LADY D-JOY - MICRO - BLACK - LAMBSKIN - GOLD", brand: "DIOR", category: "available",
    price: 155000000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"],
    description: "Dior Lady D-Joy Micro in classic Black Lambskin with Gold hardware.",
    longDescription: "Material: Lambskin Leather\nColor: Black\nHardware: Gold\nSize: Micro (16cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt",
    featured: false, inStock: true
  },
  {
    id: 7, name: "LV VANITY CHAIN POUCH - BROWN - MONOGRAM CANVAS - GOLD", brand: "LV", category: "available",
    price: 98000000,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"],
    description: "Louis Vuitton Vanity Chain Pouch in iconic Brown Monogram Canvas with Gold hardware.",
    longDescription: "Material: Monogram Canvas\nColor: Brown\nHardware: Gold\nSize: 19cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Chain Strap, Receipt",
    featured: true, inStock: true
  },
  {
    id: 8, name: "LV NANO SPEEDY - BROWN - MONOGRAM CANVAS - GOLD", brand: "LV", category: "available",
    price: 85000000, oldPrice: 95000000,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop"],
    description: "Louis Vuitton Nano Speedy in classic Monogram Canvas. A miniature version of the iconic Speedy bag.",
    longDescription: "Material: Monogram Canvas\nColor: Brown\nHardware: Gold\nSize: Nano (16cm)\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt",
    featured: false, inStock: true
  },
  {
    id: 11, name: "HERMES BIRKIN 25 - ETOUPE - TOGO - PHW", brand: "HERMES", category: "sale",
    price: 265000000, oldPrice: 310000000,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop"],
    description: "Hermès Birkin 25 in elegant Etoupe Togo leather with Palladium hardware.",
    longDescription: "Material: 100% Togo Leather\nColor: Etoupe (Greige)\nHardware: Palladium (PHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: B (2023)",
    featured: false, inStock: true
  },
  {
    id: 12, name: "CHANEL FLAP BAG - SMALL - BLACK - LAMBSKIN - GOLD", brand: "CHANEL", category: "sale",
    price: 155000000, oldPrice: 195000000,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"],
    description: "Chanel Flap Bag Small in Black Lambskin with Gold hardware.",
    longDescription: "Material: Lambskin Leather\nColor: Black\nHardware: Gold\nSize: Small (20cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt",
    featured: true, inStock: true
  }
];

const DEFAULT_BANNERS = [
  { id: 1, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=1440&h=550&fit=crop", title: "Luxury Collection", link: "products.html" },
  { id: 2, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1440&h=550&fit=crop", title: "Chanel Collection", link: "products.html?brand=CHANEL" },
  { id: 3, image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=1440&h=550&fit=crop", title: "Dior Collection", link: "products.html?brand=DIOR" }
];

const DEFAULT_REVIEWS = [
  { id: 1, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+1", caption: "Hermes Birkin inquiry", date: "2024-12-15" },
  { id: 2, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+2", caption: "Chanel Classic Flap order", date: "2024-11-28" },
  { id: 3, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+3", caption: "Dior Lady D-Joy inquiry", date: "2024-11-10" },
  { id: 4, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+4", caption: "LV Nano Speedy purchase", date: "2024-10-22" },
  { id: 5, image: "https://placehold.co/600x800/111/25D366?text=WhatsApp+Chat+5", caption: "Kelly 25 inquiry", date: "2024-10-05" }
];

const DEFAULT_CATEGORIES = [
  { id: "HERMES", name: "HERMES", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=400&h=400&fit=crop" },
  { id: "CHANEL", name: "CHANEL", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop" },
  { id: "DIOR", name: "DIOR", image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=400&h=400&fit=crop" },
  { id: "LV", name: "LV", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop" }
];

const BRANDS = ['ALL', 'LV', 'DIOR', 'HERMES', 'CHANEL'];

const ADMIN_LANG = {
  en: { dashboard:"Dashboard", products:"Products", categories:"Categories", banners:"Banners", viewStore:"View Store", logout:"Logout", addProduct:"Add Product", totalProducts:"Total Products", whatsappSettings:"WhatsApp Settings", save:"Save", manageProducts:"Manage Products", manageCategories:"Manage Categories", manageBanners:"Manage Banners", productName:"Product Name", brand:"Brand", price:"Price", category:"Category", actions:"Actions", image:"Image", addNew:"Add New", edit:"Edit", delete:"Delete", cancel:"Cancel", saveProduct:"Save Product", brandStats:"Brand Stats", settings:"Settings", enterWA:"Enter WhatsApp number with country code (no + or spaces):" },
  zh: { dashboard:"仪表盘", products:"商品管理", categories:"分类管理", banners:"轮播图", viewStore:"查看商店", logout:"退出", addProduct:"添加商品", totalProducts:"商品总数", whatsappSettings:"WhatsApp 设置", save:"保存", manageProducts:"管理商品", manageCategories:"管理分类", manageBanners:"管理轮播图", productName:"商品名称", brand:"品牌", price:"价格", category:"分类", actions:"操作", image:"图片", addNew:"新增", edit:"编辑", delete:"删除", cancel:"取消", saveProduct:"保存商品", brandStats:"品牌统计", settings:"设置", enterWA:"请输入带国家代码的 WhatsApp 号码（不含+或空格）：" },
  vi: { dashboard:"Bảng điều khiển", products:"Sản phẩm", categories:"Danh mục", banners:"Banner", viewStore:"Xem Store", logout:"Đăng xuất", addProduct:"Thêm SP", totalProducts:"Tổng SP", whatsappSettings:"Cài đặt WhatsApp", save:"Lưu", manageProducts:"Quản lý SP", manageCategories:"Quản lý DM", manageBanners:"Quản lý Banner", productName:"Tên SP", brand:"Thương hiệu", price:"Giá", category:"Danh mục", actions:"Thao tác", image:"Ảnh", addNew:"Thêm mới", edit:"Sửa", delete:"Xóa", cancel:"Hủy", saveProduct:"Lưu SP", brandStats:"Thống kê TH", settings:"Cài đặt", enterWA:"Nhập số WhatsApp kèm mã quốc gia (không dấu + hoặc khoảng trắng):" }
};
