/**
 * ALIX STORE - i18n Multi-language System
 * 10 languages: ar, en, it, es, pt, fr, de, ru, nl, pl
 * Auto-detects via IP geolocation, falls back to English.
 * Usage: __(key) returns translated string. applyLang() updates DOM.
 */
const LANG_META = {
  ar: { name: 'العربية', native: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  en: { name: 'English', native: 'English', flag: '🇺🇸', dir: 'ltr' },
  it: { name: 'Italian', native: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  es: { name: 'Spanish', native: 'Español', flag: '🇪🇸', dir: 'ltr' },
  pt: { name: 'Portuguese', native: 'Português', flag: '🇧🇷', dir: 'ltr' },
  fr: { name: 'French', native: 'Français', flag: '🇫🇷', dir: 'ltr' },
  de: { name: 'German', native: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  ru: { name: 'Russian', native: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  nl: { name: 'Dutch', native: 'Nederlands', flag: '🇳🇱', dir: 'ltr' },
  pl: { name: 'Polish', native: 'Polski', flag: '🇵🇱', dir: 'ltr' }
};

// Country code → language code mapping
const COUNTRY_TO_LANG = {
  // Arabic (ar)
  SA:'ar', AE:'ar', EG:'ar', QA:'ar', KW:'ar', OM:'ar', BH:'ar', JO:'ar', LB:'ar', MA:'ar', DZ:'ar', TN:'ar', LY:'ar', YE:'ar', SY:'ar', IQ:'ar', SD:'ar', PS:'ar',
  // Italian (it)
  IT:'it', SM:'it', VA:'it',
  // Spanish (es)
  ES:'es', MX:'es', AR:'es', CO:'es', CL:'es', PE:'es', VE:'es', EC:'es', GT:'es', CU:'es', BO:'es', DO:'es', HN:'es', PY:'es', SV:'es', NI:'es', CR:'es', PA:'es', UY:'es', GQ:'es',
  // Portuguese (pt)
  PT:'pt', BR:'pt', AO:'pt', MZ:'pt', CV:'pt', GW:'pt', ST:'pt', TL:'pt',
  // French (fr)
  FR:'fr', BE:'fr', CH:'fr', LU:'fr', MC:'fr', CI:'fr', SN:'fr', CM:'fr', MG:'fr', BF:'fr', ML:'fr', NE:'fr', TG:'fr', BJ:'fr', CD:'fr', CG:'fr', GA:'fr', HT:'fr', GN:'fr', TD:'fr', BI:'fr', RW:'fr', DJ:'fr', KM:'fr', VU:'fr', SC:'fr',
  // German (de)
  DE:'de', AT:'de', LI:'de',
  // Russian (ru)
  RU:'ru', BY:'ru', KZ:'ru', KG:'ru', TJ:'ru', TM:'ru', UZ:'ru', AZ:'ru', AM:'ru', MD:'ru', GE:'ru', UA:'ru',
  // Dutch (nl)
  NL:'nl', SR:'nl',
  // Polish (pl)
  PL:'pl'
};

const TRANSLATIONS = {
  en: {
    home:'Home', available:'AVAILABLE', order:'ORDER', sale:'SALE', search:'Search products...',
    policies:'Policies', support:'Support', contact:'Contact',
    howToBuy:'How to Buy', returnPolicy:'Return Policy', privacy:'Privacy Policy', shipping:'Shipping Policy',
    aboutUs:'About Us', howToPreserve:'How to Preserve Bags',
    hotline:'Hotline', email:'Email',
    wishlist:'Wishlist', noWishlist:'No items in wishlist', remove:'Remove',
    relatedProducts:'RELATED PRODUCTS', featuredProducts:'FEATURED PRODUCTS', allProducts:'ALL PRODUCTS',
    viewAll:'View All', noProducts:'No products found', backToProducts:'Back to products',
    inquireWA:'Inquire on WhatsApp', chatWA:'Chat on WhatsApp',
    inStock:'In Stock', outOfStock:'Out of Stock', sku:'SKU',
    productDetails:'Product Details', productDescription:'Product Description',
    brandStats:'Brand Stats', addToWishlist:'Wishlist', saved:'Saved',
    luxuryCollection:'Luxury Collection',
    footerTagline:'Premium authentic luxury handbags from LV, DIOR, HERMES, CHANEL.',
    waMessage:"Hi, I'd like to inquire about your products.",
    waInquireMsg:"Hi, I'm interested in: {product} — can you share price and availability?",
    productNotFound:'Product not found',
    langName:'English',
    all:'ALL',
    category:'Category',
    sortLatest:'Latest', sortPriceLow:'Price: Low to High', sortPriceHigh:'Price: High to Low',
    breadcrumbHome:'Home', breadcrumbProducts:'Products'
  },
  ar: {
    home:'الرئيسية', available:'متوفر', order:'طلب', sale:'تخفيضات', search:'ابحث عن المنتجات...',
    policies:'السياسات', support:'الدعم', contact:'اتصل بنا',
    howToBuy:'كيفية الشراء', returnPolicy:'سياسة الإرجاع', privacy:'سياسة الخصوصية', shipping:'سياسة الشحن',
    aboutUs:'معلومات عنا', howToPreserve:'كيفية الحفاظ على الحقائب',
    hotline:'الخط الساخن', email:'البريد الإلكتروني',
    wishlist:'المفضلة', noWishlist:'لا توجد عناصر في المفضلة', remove:'إزالة',
    relatedProducts:'منتجات ذات صلة', featuredProducts:'منتجات مميزة', allProducts:'جميع المنتجات',
    viewAll:'عرض الكل', noProducts:'لم يتم العثور على منتجات', backToProducts:'العودة إلى المنتجات',
    inquireWA:'استفسر عبر واتساب', chatWA:'دردشة واتساب',
    inStock:'متوفر', outOfStock:'غير متوفر', sku:'SKU',
    productDetails:'تفاصيل المنتج', productDescription:'وصف المنتج',
    brandStats:'إحصائيات', addToWishlist:'المفضلة', saved:'تم الحفظ',
    luxuryCollection:'مجموعة فاخرة',
    footerTagline:'حقائب يد فاخرة أصلية من LV، DIOR، HERMES، CHANEL.',
    waMessage:'مرحباً، أرغب في الاستفسار عن منتجاتكم.',
    waInquireMsg:'مرحباً، أنا مهتم بـ: {product} — هل يمكنكم مشاركة السعر والتوفر؟',
    productNotFound:'المنتج غير موجود',
    langName:'العربية',
    all:'الكل',
    category:'الفئة',
    sortLatest:'الأحدث', sortPriceLow:'السعر: من الأقل', sortPriceHigh:'السعر: من الأعلى',
    breadcrumbHome:'الرئيسية', breadcrumbProducts:'المنتجات'
  },
  it: {
    home:'Home', available:'DISPONIBILE', order:'ORDINA', sale:'SALDI', search:'Cerca prodotti...',
    policies:'Politiche', support:'Supporto', contact:'Contatto',
    howToBuy:'Come Acquistare', returnPolicy:'Politica di Reso', privacy:'Privacy', shipping:'Spedizione',
    aboutUs:'Chi Siamo', howToPreserve:'Come Conservare le Borse',
    hotline:'Assistenza', email:'Email',
    wishlist:'Preferiti', noWishlist:'Nessun articolo nei preferiti', remove:'Rimuovi',
    relatedProducts:'PRODOTTI CORRELATI', featuredProducts:'PRODOTTI IN EVIDENZA', allProducts:'TUTTI I PRODOTTI',
    viewAll:'Vedi Tutto', noProducts:'Nessun prodotto trovato', backToProducts:'Torna ai prodotti',
    inquireWA:'Richiedi su WhatsApp', chatWA:'Chatta su WhatsApp',
    inStock:'Disponibile', outOfStock:'Esaurito', sku:'SKU',
    productDetails:'Dettagli Prodotto', productDescription:'Descrizione Prodotto',
    brandStats:'Statistiche', addToWishlist:'Preferiti', saved:'Salvato',
    luxuryCollection:'Collezione Lusso',
    footerTagline:'Autentiche borse di lusso da LV, DIOR, HERMES, CHANEL.',
    waMessage:'Ciao, vorrei informazioni sui vostri prodotti.',
    waInquireMsg:'Ciao, sono interessato a: {product} — potete condividere prezzo e disponibilità?',
    productNotFound:'Prodotto non trovato',
    langName:'Italiano',
    all:'TUTTI',
    category:'Categoria',
    sortLatest:'Più recenti', sortPriceLow:'Prezzo: Basso-Alto', sortPriceHigh:'Prezzo: Alto-Basso',
    breadcrumbHome:'Home', breadcrumbProducts:'Prodotti'
  },
  es: {
    home:'Inicio', available:'DISPONIBLE', order:'PEDIDO', sale:'REBAJAS', search:'Buscar productos...',
    policies:'Políticas', support:'Soporte', contact:'Contacto',
    howToBuy:'Cómo Comprar', returnPolicy:'Política de Devolución', privacy:'Privacidad', shipping:'Envíos',
    aboutUs:'Sobre Nosotros', howToPreserve:'Cómo Conservar Bolsos',
    hotline:'Atención', email:'Correo',
    wishlist:'Favoritos', noWishlist:'No hay artículos en favoritos', remove:'Eliminar',
    relatedProducts:'PRODUCTOS RELACIONADOS', featuredProducts:'PRODUCTOS DESTACADOS', allProducts:'TODOS LOS PRODUCTOS',
    viewAll:'Ver Todo', noProducts:'No se encontraron productos', backToProducts:'Volver a productos',
    inquireWA:'Consultar por WhatsApp', chatWA:'Chatea por WhatsApp',
    inStock:'Disponible', outOfStock:'Agotado', sku:'SKU',
    productDetails:'Detalles del Producto', productDescription:'Descripción del Producto',
    brandStats:'Estadísticas', addToWishlist:'Favoritos', saved:'Guardado',
    luxuryCollection:'Colección de Lujo',
    footerTagline:'Bolsos de lujo auténticos de LV, DIOR, HERMES, CHANEL.',
    waMessage:'Hola, me gustaría consultar sobre sus productos.',
    waInquireMsg:'Hola, estoy interesado en: {product} — ¿pueden compartir precio y disponibilidad?',
    productNotFound:'Producto no encontrado',
    langName:'Español',
    all:'TODOS',
    category:'Categoría',
    sortLatest:'Más recientes', sortPriceLow:'Precio: Menor-Mayor', sortPriceHigh:'Precio: Mayor-Menor',
    breadcrumbHome:'Inicio', breadcrumbProducts:'Productos'
  },
  pt: {
    home:'Início', available:'DISPONÍVEL', order:'ENCOMENDA', sale:'SALDOS', search:'Pesquisar produtos...',
    policies:'Políticas', support:'Suporte', contact:'Contato',
    howToBuy:'Como Comprar', returnPolicy:'Política de Devolução', privacy:'Privacidade', shipping:'Envios',
    aboutUs:'Sobre Nós', howToPreserve:'Como Conservar Bolsas',
    hotline:'Telefone', email:'E-mail',
    wishlist:'Favoritos', noWishlist:'Sem itens nos favoritos', remove:'Remover',
    relatedProducts:'PRODUTOS RELACIONADOS', featuredProducts:'PRODUTOS EM DESTAQUE', allProducts:'TODOS OS PRODUTOS',
    viewAll:'Ver Tudo', noProducts:'Nenhum produto encontrado', backToProducts:'Voltar aos produtos',
    inquireWA:'Consultar no WhatsApp', chatWA:'Conversar no WhatsApp',
    inStock:'Em Estoque', outOfStock:'Esgotado', sku:'SKU',
    productDetails:'Detalhes do Produto', productDescription:'Descrição do Produto',
    brandStats:'Estatísticas', addToWishlist:'Favoritos', saved:'Salvo',
    luxuryCollection:'Coleção de Luxo',
    footerTagline:'Bolsas de luxo autênticas da LV, DIOR, HERMES, CHANEL.',
    waMessage:'Olá, gostaria de saber mais sobre seus produtos.',
    waInquireMsg:'Olá, estou interessado em: {product} — pode compartilhar preço e disponibilidade?',
    productNotFound:'Produto não encontrado',
    langName:'Português',
    all:'TODOS',
    category:'Categoria',
    sortLatest:'Mais recentes', sortPriceLow:'Preço: Menor-Maior', sortPriceHigh:'Preço: Maior-Menor',
    breadcrumbHome:'Início', breadcrumbProducts:'Produtos'
  },
  fr: {
    home:'Accueil', available:'DISPONIBLE', order:'COMMANDE', sale:'SOLDES', search:'Rechercher des produits...',
    policies:'Politiques', support:'Support', contact:'Contact',
    howToBuy:'Comment Acheter', returnPolicy:'Politique de Retour', privacy:'Confidentialité', shipping:'Livraison',
    aboutUs:'À Propos', howToPreserve:'Comment Conserver les Sacs',
    hotline:'Assistance', email:'E-mail',
    wishlist:'Favoris', noWishlist:'Aucun article dans les favoris', remove:'Retirer',
    relatedProducts:'PRODUITS APPARENTÉS', featuredProducts:'PRODUITS EN VEDETTE', allProducts:'TOUS LES PRODUITS',
    viewAll:'Voir Tout', noProducts:'Aucun produit trouvé', backToProducts:'Retour aux produits',
    inquireWA:'Demander sur WhatsApp', chatWA:'Chatter sur WhatsApp',
    inStock:'En Stock', outOfStock:'Rupture de Stock', sku:'SKU',
    productDetails:'Détails du Produit', productDescription:'Description du Produit',
    brandStats:'Statistiques', addToWishlist:'Favoris', saved:'Enregistré',
    luxuryCollection:'Collection de Luxe',
    footerTagline:'Sacs à main de luxe authentiques de LV, DIOR, HERMES, CHANEL.',
    waMessage:'Bonjour, je souhaite me renseigner sur vos produits.',
    waInquireMsg:'Bonjour, je suis intéressé par: {product} — pouvez-vous partager le prix et la disponibilité?',
    productNotFound:'Produit non trouvé',
    langName:'Français',
    all:'TOUS',
    category:'Catégorie',
    sortLatest:'Plus récents', sortPriceLow:'Prix: Croissant', sortPriceHigh:'Prix: Décroissant',
    breadcrumbHome:'Accueil', breadcrumbProducts:'Produits'
  },
  de: {
    home:'Startseite', available:'VERFÜGBAR', order:'BESTELLUNG', sale:'SALE', search:'Produkte suchen...',
    policies:'Richtlinien', support:'Support', contact:'Kontakt',
    howToBuy:'Wie Kaufen', returnPolicy:'Rückgaberecht', privacy:'Datenschutz', shipping:'Versand',
    aboutUs:'Über Uns', howToPreserve:'Taschen Pflegen',
    hotline:'Hotline', email:'E-Mail',
    wishlist:'Wunschliste', noWishlist:'Keine Artikel in der Wunschliste', remove:'Entfernen',
    relatedProducts:'ÄHNLICHE PRODUKTE', featuredProducts:'EMPFOHLENE PRODUKTE', allProducts:'ALLE PRODUKTE',
    viewAll:'Alle Anzeigen', noProducts:'Keine Produkte gefunden', backToProducts:'Zurück zu den Produkten',
    inquireWA:'Auf WhatsApp anfragen', chatWA:'WhatsApp Chat',
    inStock:'Auf Lager', outOfStock:'Ausverkauft', sku:'SKU',
    productDetails:'Produktdetails', productDescription:'Produktbeschreibung',
    brandStats:'Statistiken', addToWishlist:'Wunschliste', saved:'Gespeichert',
    luxuryCollection:'Luxus-Kollektion',
    footerTagline:'Authentische Luxus-Handtaschen von LV, DIOR, HERMES, CHANEL.',
    waMessage:'Hallo, ich möchte mich über Ihre Produkte informieren.',
    waInquireMsg:'Hallo, ich interessiere mich für: {product} — können Sie Preis und Verfügbarkeit mitteilen?',
    productNotFound:'Produkt nicht gefunden',
    langName:'Deutsch',
    all:'ALLE',
    category:'Kategorie',
    sortLatest:'Neueste', sortPriceLow:'Preis: Aufsteigend', sortPriceHigh:'Preis: Absteigend',
    breadcrumbHome:'Startseite', breadcrumbProducts:'Produkte'
  },
  ru: {
    home:'Главная', available:'В НАЛИЧИИ', order:'ЗАКАЗ', sale:'РАСПРОДАЖА', search:'Поиск товаров...',
    policies:'Политики', support:'Поддержка', contact:'Контакты',
    howToBuy:'Как Купить', returnPolicy:'Возврат', privacy:'Конфиденциальность', shipping:'Доставка',
    aboutUs:'О Нас', howToPreserve:'Уход за Сумками',
    hotline:'Горячая Линия', email:'Эл. почта',
    wishlist:'Избранное', noWishlist:'Нет товаров в избранном', remove:'Удалить',
    relatedProducts:'ПОХОЖИЕ ТОВАРЫ', featuredProducts:'РЕКОМЕНДУЕМЫЕ ТОВАРЫ', allProducts:'ВСЕ ТОВАРЫ',
    viewAll:'Смотреть Все', noProducts:'Товары не найдены', backToProducts:'Вернуться к товарам',
    inquireWA:'Спросить в WhatsApp', chatWA:'Чат в WhatsApp',
    inStock:'В Наличии', outOfStock:'Нет в Наличии', sku:'SKU',
    productDetails:'Характеристики', productDescription:'Описание Товара',
    brandStats:'Статистика', addToWishlist:'Избранное', saved:'Сохранено',
    luxuryCollection:'Люкс Коллекция',
    footerTagline:'Подлинные люксовые сумки от LV, DIOR, HERMES, CHANEL.',
    waMessage:'Здравствуйте, хочу узнать о ваших товарах.',
    waInquireMsg:'Здравствуйте, меня интересует: {product} — не могли бы вы сообщить цену и наличие?',
    productNotFound:'Товар не найден',
    langName:'Русский',
    all:'ВСЕ',
    category:'Категория',
    sortLatest:'Новые', sortPriceLow:'Цена: По Возрастанию', sortPriceHigh:'Цена: По Убыванию',
    breadcrumbHome:'Главная', breadcrumbProducts:'Товары'
  },
  nl: {
    home:'Home', available:'BESCHIKBAAR', order:'BESTELLEN', sale:'SALE', search:'Producten zoeken...',
    policies:'Beleid', support:'Ondersteuning', contact:'Contact',
    howToBuy:'Hoe Kopen', returnPolicy:'Retourbeleid', privacy:'Privacy', shipping:'Verzending',
    aboutUs:'Over Ons', howToPreserve:'Tassen Onderhouden',
    hotline:'Hotline', email:'E-mail',
    wishlist:'Verlanglijst', noWishlist:'Geen items in verlanglijst', remove:'Verwijderen',
    relatedProducts:'GERELATEERDE PRODUCTEN', featuredProducts:'AANBEVOLEN PRODUCTEN', allProducts:'ALLE PRODUCTEN',
    viewAll:'Alles Bekijken', noProducts:'Geen producten gevonden', backToProducts:'Terug naar producten',
    inquireWA:'Informeren via WhatsApp', chatWA:'Chat via WhatsApp',
    inStock:'Op Voorraad', outOfStock:'Niet op Voorraad', sku:'SKU',
    productDetails:'Productdetails', productDescription:'Productbeschrijving',
    brandStats:'Statistieken', addToWishlist:'Verlanglijst', saved:'Opgeslagen',
    luxuryCollection:'Luxe Collectie',
    footerTagline:'Authentieke luxe handtassen van LV, DIOR, HERMES, CHANEL.',
    waMessage:'Hallo, ik wil graag informeren naar uw producten.',
    waInquireMsg:'Hallo, ik ben geïnteresseerd in: {product} — kunt u prijs en beschikbaarheid delen?',
    productNotFound:'Product niet gevonden',
    langName:'Nederlands',
    all:'ALLE',
    category:'Categorie',
    sortLatest:'Nieuwste', sortPriceLow:'Prijs: Laag-Hoog', sortPriceHigh:'Prijs: Hoog-Laag',
    breadcrumbHome:'Home', breadcrumbProducts:'Producten'
  },
  pl: {
    home:'Strona Główna', available:'DOSTĘPNE', order:'ZAMÓW', sale:'WYPRZEDAŻ', search:'Szukaj produktów...',
    policies:'Zasady', support:'Wsparcie', contact:'Kontakt',
    howToBuy:'Jak Kupować', returnPolicy:'Polityka Zwrotów', privacy:'Prywatność', shipping:'Wysyłka',
    aboutUs:'O Nas', howToPreserve:'Jak Dbać o Torebki',
    hotline:'Infolinia', email:'E-mail',
    wishlist:'Lista Życzeń', noWishlist:'Brak przedmiotów na liście życzeń', remove:'Usuń',
    relatedProducts:'POWIĄZANE PRODUKTY', featuredProducts:'POLECANE PRODUKTY', allProducts:'WSZYSTKIE PRODUKTY',
    viewAll:'Zobacz Wszystko', noProducts:'Nie znaleziono produktów', backToProducts:'Powrót do produktów',
    inquireWA:'Zapytaj na WhatsApp', chatWA:'Czat WhatsApp',
    inStock:'Dostępny', outOfStock:'Niedostępny', sku:'SKU',
    productDetails:'Szczegóły Produktu', productDescription:'Opis Produktu',
    brandStats:'Statystyki', addToWishlist:'Lista Życzeń', saved:'Zapisane',
    luxuryCollection:'Kolekcja Luksusowa',
    footerTagline:'Autentyczne luksusowe torebki od LV, DIOR, HERMES, CHANEL.',
    waMessage:'Cześć, chciałbym zapytać o wasze produkty.',
    waInquireMsg:'Cześć, jestem zainteresowany: {product} — czy możesz podać cenę i dostępność?',
    productNotFound:'Nie znaleziono produktu',
    langName:'Polski',
    all:'WSZYSTKIE',
    category:'Kategoria',
    sortLatest:'Najnowsze', sortPriceLow:'Cena: Rosnąco', sortPriceHigh:'Cena: Malejąco',
    breadcrumbHome:'Strona Główna', breadcrumbProducts:'Produkty'
  }
};

// Active language
let _lang = null;

function getLang() {
  if (_lang) return _lang;
  _lang = Storage.get('alix_lang', null);
  if (_lang && LANG_META[_lang]) return _lang;
  _lang = null;
  return null;
}

function setLang(lang) {
  if (!LANG_META[lang]) return;
  _lang = lang;
  Storage.set('alix_lang', lang);
}

// Translate a key (with optional replacements)
function __(key, replacements) {
  const lang = getLang() || 'en';
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  if (replacements) {
    Object.keys(replacements).forEach(k => {
      text = text.replace('{' + k + '}', replacements[k]);
    });
  }
  return text;
}

// IP geolocation → language detection
async function detectLangByIP() {
  try {
    const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data = await res.json();
    const country = data.country_code;
    if (country && COUNTRY_TO_LANG[country]) {
      return COUNTRY_TO_LANG[country];
    }
  } catch (e) {
    console.warn('IP geolocation failed, using default language');
  }
  return null;
}

// Initialize language
async function initLang() {
  let lang = getLang();
  if (!lang) {
    lang = await detectLangByIP();
    if (!lang) lang = 'en';
    setLang(lang);
  }
  applyLang();
}

// Update DOM with translations
function applyLang() {
  const lang = getLang() || 'en';
  const meta = LANG_META[lang] || LANG_META.en;

  // HTML attributes
  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;
  document.body.classList.toggle('rtl', meta.dir === 'rtl');

  // Data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' && el.type === 'text' || el.tagName === 'INPUT' && el.type === 'search') {
      el.placeholder = __(key);
    } else {
      el.textContent = __(key);
    }
  });

  // Data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = __(el.getAttribute('data-i18n-placeholder'));
  });

  // Update language selector display
  const currentEl = document.getElementById('lang-current');
  if (currentEl) {
    currentEl.innerHTML = `${meta.flag} ${meta.native}`;
  }

  // Re-render dynamic content
  if (typeof renderLanguageDependentContent === 'function') {
    renderLanguageDependentContent();
  }
}
