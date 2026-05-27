/**
 * Default data for DayTime
 */
const DEFAULT_PRODUCTS = [
  {
    id: 1, name: "HERMES BIRKIN 25 - NOIR - TOGO - PHW", brand: "HERMES", category: "available", productCategory: "birkin-25-tote",
    price: 285, oldPrice: 320,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"],
    description: "The Hermès Birkin 25 in classic Noir Togo leather with Palladium hardware. A timeless investment piece that exudes elegance and sophistication.",
    longDescription: "Material: 100% Togo Leather\nColor: Noir (Black)\nHardware: Palladium (PHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: B (2023)",
    featured: true, inStock: true
  },
  {
    id: 2, name: "HERMES KELLY 25 - GOLD - EPSOM - GHW", brand: "HERMES", category: "available", productCategory: "kelly-25",
    price: 310,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"],
    description: "Hermès Kelly 25 in luxurious Gold Epsom leather with Gold Hardware. The iconic Kelly bag, named after Grace Kelly, remains one of the most coveted handbags in the world.",
    longDescription: "Material: 100% Epsom Leather\nColor: Gold\nHardware: Gold (GHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: C (2024)",
    featured: true, inStock: true
  },
  {
    id: 9, name: "HERMES CONSTANCE 19 - NOIR - BOX - PHW", brand: "HERMES", category: "available", productCategory: "constance-19",
    price: 245,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"],
    description: "Hermès Constance 19 in Noir Box leather with Palladium hardware. Features the iconic H clasp.",
    longDescription: "Material: 100% Box Leather\nColor: Noir (Black)\nHardware: Palladium (PHW)\nSize: 19cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Receipt",
    featured: false, inStock: true
  },
  {
    id: 10, name: "HERMES KELLY MINI - NATA - EPSOM - GHW", brand: "HERMES", category: "available", productCategory: "kelly-25",
    price: 275,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"],
    description: "Hermès Kelly Mini in elegant Nata Epsom leather. A compact yet elegant piece perfect for evening occasions.",
    longDescription: "Material: 100% Epsom Leather\nColor: Nata (Cream)\nHardware: Gold (GHW)\nSize: Mini (20cm)\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt",
    featured: true, inStock: true
  },
  {
    id: 3, name: "CHANEL CLASSIC 23 - BURGUNDY - CAVIAR - GOLD", brand: "CHANEL", category: "available", productCategory: "classic-flap",
    price: 185, oldPrice: 210,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop"],
    description: "Chanel Classic Flap 23 in rich Burgundy Caviar leather with Gold Champagne hardware.",
    longDescription: "Material: Caviar Leather\nColor: Burgundy\nHardware: Gold Champagne\nSize: 23cm\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt",
    featured: true, inStock: true
  },
  {
    id: 4, name: "CHANEL 25 - SMALL - BLACK - CAVIAR - AGED GOLD", brand: "CHANEL", category: "available", productCategory: "classic-flap",
    price: 195,
    image: "https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1567225557163-5f8c0e60ea69?w=600&h=750&fit=crop"],
    description: "Chanel 25 Small in classic Black Caviar with Aged Gold hardware.",
    longDescription: "Material: Caviar Leather\nColor: Black\nHardware: Aged Gold\nSize: 25cm\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Authenticity Card, Receipt",
    featured: false, inStock: true
  },
  {
    id: 5, name: "DIOR LADY - MINI - PINK PEARLESCENT - LAMBSKIN - GOLD", brand: "DIOR", category: "order", productCategory: "lady-dior",
    price: 165,
    image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=600&h=750&fit=crop"],
    description: "Dior Lady Mini in stunning Pink Pearlescent Lambskin with Gold hardware.",
    longDescription: "Material: Lambskin Leather\nColor: Pink Pearlescent\nHardware: Gold\nSize: Mini (17cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt",
    featured: true, inStock: false
  },
  {
    id: 6, name: "DIOR LADY D-JOY - MICRO - BLACK - LAMBSKIN - GOLD", brand: "DIOR", category: "available", productCategory: "lady-dior",
    price: 155,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop"],
    description: "Dior Lady D-Joy Micro in classic Black Lambskin with Gold hardware.",
    longDescription: "Material: Lambskin Leather\nColor: Black\nHardware: Gold\nSize: Micro (16cm)\nOrigin: Made in Italy\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt",
    featured: false, inStock: true
  },
  {
    id: 7, name: "LV VANITY CHAIN POUCH - BROWN - MONOGRAM CANVAS - GOLD", brand: "LV", category: "available", productCategory: "vanity-chain",
    price: 98,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=750&fit=crop"],
    description: "Louis Vuitton Vanity Chain Pouch in iconic Brown Monogram Canvas with Gold hardware.",
    longDescription: "Material: Monogram Canvas\nColor: Brown\nHardware: Gold\nSize: 19cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Chain Strap, Receipt",
    featured: true, inStock: true
  },
  {
    id: 8, name: "LV NANO SPEEDY - BROWN - MONOGRAM CANVAS - GOLD", brand: "LV", category: "available", productCategory: "nano-speedy",
    price: 85, oldPrice: 95,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop"],
    description: "Louis Vuitton Nano Speedy in classic Monogram Canvas. A miniature version of the iconic Speedy bag.",
    longDescription: "Material: Monogram Canvas\nColor: Brown\nHardware: Gold\nSize: Nano (16cm)\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Strap, Receipt",
    featured: false, inStock: true
  },
  {
    id: 11, name: "HERMES BIRKIN 25 - ETOUPE - TOGO - PHW", brand: "HERMES", category: "sale", productCategory: "birkin-25-tote",
    price: 265, oldPrice: 310,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=600&h=750&fit=crop"],
    description: "Hermès Birkin 25 in elegant Etoupe Togo leather with Palladium hardware.",
    longDescription: "Material: 100% Togo Leather\nColor: Etoupe (Greige)\nHardware: Palladium (PHW)\nSize: 25cm\nOrigin: Made in France\nCondition: Brand New, Full Set\nIncludes: Dust Bag, Box, Rain Cover, Receipt\nStamp: B (2023)",
    featured: false, inStock: true
  },
  {
    id: 12, name: "CHANEL FLAP BAG - SMALL - BLACK - LAMBSKIN - GOLD", brand: "CHANEL", category: "sale", productCategory: "classic-flap",
    price: 155, oldPrice: 195,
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

const DEFAULT_PRODUCT_CATEGORIES = [
  { id: "bags", name: { en: "Bags", zh: "包包" }, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce1?w=400&h=400&fit=crop", children: [
    { id: "shoulder-bags", name: { en: "Shoulder Bags", zh: "单肩包" }, parent: "bags", children: [
      { id: "birkin-25", name: { en: "Birkin 25", zh: "Birkin 25" }, parent: "shoulder-bags" },
      { id: "kelly-25", name: { en: "Kelly 25", zh: "Kelly 25" }, parent: "shoulder-bags" },
      { id: "classic-flap", name: { en: "Classic Flap", zh: "Classic Flap" }, parent: "shoulder-bags" },
      { id: "lady-dior", name: { en: "Lady Dior", zh: "Lady Dior" }, parent: "shoulder-bags" }
    ]},
    { id: "tote-bags", name: { en: "Tote Bags", zh: "托特包" }, parent: "bags", children: [
      { id: "birkin-25-tote", name: { en: "Birkin 25", zh: "Birkin 25" }, parent: "tote-bags" },
      { id: "kelly-25-tote", name: { en: "Kelly 25", zh: "Kelly 25" }, parent: "tote-bags" }
    ]},
    { id: "crossbody-bags", name: { en: "Crossbody Bags", zh: "斜挎包" }, parent: "bags", children: [
      { id: "constance-19", name: { en: "Constance 19", zh: "Constance 19" }, parent: "crossbody-bags" },
      { id: "vanity-chain", name: { en: "Vanity Chain Pouch", zh: "Vanity Chain Pouch" }, parent: "crossbody-bags" },
      { id: "nano-speedy", name: { en: "Nano Speedy", zh: "Nano Speedy" }, parent: "crossbody-bags" }
    ]},
    { id: "clutches", name: { en: "Clutches", zh: "手拿包" }, parent: "bags" },
    { id: "backpacks", name: { en: "Backpacks", zh: "双肩包" }, parent: "bags" }
  ]},
  { id: "clothing", name: { en: "Clothing", zh: "服装" }, image: "https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=400&h=400&fit=crop", children: [
    { id: "dresses", name: { en: "Dresses", zh: "连衣裙" }, parent: "clothing", children: [
      { id: "evening-dress", name: { en: "Evening Dress", zh: "晚礼服" }, parent: "dresses" },
      { id: "cocktail-dress", name: { en: "Cocktail Dress", zh: "鸡尾酒裙" }, parent: "dresses" }
    ]},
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
];

const DEFAULT_SITE_SETTINGS = {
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
};

const BRANDS = ['ALL', 'LV', 'DIOR', 'HERMES', 'CHANEL'];

const ADMIN_LANG = {
  en: {
    dashboard:"Dashboard", products:"Products", categories:"Categories", banners:"Banners",
    reviews:"Reviews", viewStore:"View Store", logout:"Logout", addProduct:"Add Product",
    totalProducts:"Total Products", whatsappSettings:"WhatsApp Settings", save:"Save",
    manageProducts:"Manage Products", manageCategories:"Manage Categories", manageBanners:"Manage Banners",
    productName:"Product Name", brand:"Brand", price:"Price (USD)", oldPrice:"Old Price (USD)",
    category:"Category", actions:"Actions", image:"Image", addNew:"Add New", edit:"Edit", delete:"Delete",
    cancel:"Cancel", saveProduct:"Save Product", brandStats:"Brand Stats", settings:"Settings",
    enterWA:"Enter WhatsApp number with country code (no + or spaces):",
    all:"ALL", customWA:"Custom WA", defaultWA:"Default",
    addBanner:"Add Banner", editBanner:"Edit Banner", addReview:"Add Review", editReview:"Edit Review",
    addCategory:"Add Category", editCategory:"Edit Category", saveCategory:"Save Category",
    productImages:"Product Images", uploadImages:"Drop images here or click to upload",
    uploadHint:"Max 10 images, 2MB each. Drag to reorder.",
    mainImage:"Main image (first)",
    shortDescription:"Short Description", longDescription:"Long Description",
    longDescHint:"Each line becomes a spec row. Format: Label: Value",
    featured:"Featured", inStock:"In Stock",
    customWhatsApp:"Custom WhatsApp Number",
    customWAHint:"Per-product WhatsApp number (country code, no +). Overrides global setting.",
    currentWA:"Current",
    imageURL:"Image URL",
    bannerTitle:"Title", bannerLink:"Link (optional)",
    reviewCaption:"Caption", reviewDate:"Date",
    reviewImage:"Screenshot (WhatsApp Chat)",
    categoryID:"Category ID", categoryName:"Category Name", categoryImage:"Category Image",
    noProducts:"No products found", noBanners:"No banners", noReviews:"No reviews", noCategories:"No categories",
    productSaved:"Product saved!", productDeleted:"Product deleted!",
    bannerSaved:"Banner saved!", bannerDeleted:"Banner deleted!",
    reviewSaved:"Review saved!", reviewDeleted:"Review deleted!",
    categorySaved:"Category saved!", categoryDeleted:"Category deleted!",
    waUpdated:"WhatsApp number updated!",
    confirmDelete:"Delete this item?",
    adminPanel:"Admin Panel",
    priceUSD:"Price (USD) *",
    oldPriceUSD:"Old Price (USD)",
    name:"Name", priceHeader:"Price", whatsapp:"WhatsApp",
    imageUploadHint:"Click to upload image (max 2MB)",
    orPasteURL:"Or paste image URL here",
    specHint:"Format: Label: Value",
    productCats:"Product Categories", addTopCat:"Add Top Category",
    expandAll:"Expand All", collapseAll:"Collapse All",
    siteSettings:"Site Settings", footerSettings:"Footer Settings", contactSettings:"Contact Settings",
    socialLinks:"Social Links", topBarLinks:"Top Bar Links",
    hotline:"Hotline", email:"Email", address:"Address",
    aboutUs:"About Us", howToPreserve:"How to Preserve",
    howToBuy:"How to Buy", returnPolicy:"Return Policy", privacy:"Privacy Policy", shipping:"Shipping",
    facebook:"Facebook", instagram:"Instagram", tiktok:"TikTok",
    add:"Add", saveSettings:"Save Settings", settingsSaved:"Settings saved!"
  },
  zh: {
    dashboard:"仪表盘", products:"商品管理", categories:"品牌分类", banners:"轮播图",
    reviews:"好评管理", viewStore:"查看商店", logout:"退出", addProduct:"添加商品",
    totalProducts:"商品总数", whatsappSettings:"WhatsApp 设置", save:"保存",
    manageProducts:"管理商品", manageCategories:"管理品牌分类", manageBanners:"管理轮播图",
    productName:"商品名称", brand:"品牌", price:"价格 (USD)", oldPrice:"原价 (USD)",
    category:"分类", actions:"操作", image:"图片", addNew:"新增", edit:"编辑", delete:"删除",
    cancel:"取消", saveProduct:"保存商品", brandStats:"品牌统计", settings:"设置",
    enterWA:"请输入带国家代码的 WhatsApp 号码（不含+或空格）：",
    all:"全部", customWA:"自定义WA", defaultWA:"默认",
    addBanner:"添加轮播图", editBanner:"编辑轮播图", addReview:"添加好评", editReview:"编辑好评",
    addCategory:"添加品牌", editCategory:"编辑品牌", saveCategory:"保存品牌",
    productImages:"商品图片", uploadImages:"拖拽图片到此处或点击上传",
    uploadHint:"最多10张图片，每张不超过2MB。可拖拽排序。",
    mainImage:"主图（第一张）",
    shortDescription:"简短描述", longDescription:"详细描述",
    longDescHint:"每行一个规格。格式：标签: 值",
    featured:"精选", inStock:"有库存",
    customWhatsApp:"自定义 WhatsApp 号码",
    customWAHint:"每个商品可单独设置 WhatsApp 号码（国家代码，不含+）。留空使用全局设置。",
    currentWA:"当前",
    imageURL:"图片链接",
    bannerTitle:"标题", bannerLink:"链接（可选）",
    reviewCaption:"描述", reviewDate:"日期",
    reviewImage:"截图（WhatsApp 聊天）",
    categoryID:"品牌ID", categoryName:"品牌名称", categoryImage:"品牌图片",
    noProducts:"暂无商品", noBanners:"暂无轮播图", noReviews:"暂无好评", noCategories:"暂无品牌",
    productSaved:"商品已保存！", productDeleted:"商品已删除！",
    bannerSaved:"轮播图已保存！", bannerDeleted:"轮播图已删除！",
    reviewSaved:"好评已保存！", reviewDeleted:"好评已删除！",
    categorySaved:"品牌已保存！", categoryDeleted:"品牌已删除！",
    waUpdated:"WhatsApp 号码已更新！",
    confirmDelete:"确认删除？",
    adminPanel:"管理后台",
    priceUSD:"价格 (USD) *",
    oldPriceUSD:"原价 (USD)",
    name:"名称", priceHeader:"价格", whatsapp:"WhatsApp",
    imageUploadHint:"点击上传图片（最大2MB）",
    orPasteURL:"或粘贴图片链接",
    specHint:"格式：标签: 值",
    productCats:"产品分类", addTopCat:"添加顶级分类",
    expandAll:"展开全部", collapseAll:"折叠全部",
    siteSettings:"站点设置", footerSettings:"底部设置", contactSettings:"联系方式",
    socialLinks:"社交媒体", topBarLinks:"顶栏链接",
    hotline:"热线", email:"邮箱", address:"地址",
    aboutUs:"关于我们", howToPreserve:"包包保养", howToBuy:"购买指南",
    returnPolicy:"退换政策", privacy:"隐私政策", shipping:"配送政策",
    facebook:"Facebook", instagram:"Instagram", tiktok:"TikTok",
    add:"添加", saveSettings:"保存设置", settingsSaved:"设置已保存！"
  }
};
