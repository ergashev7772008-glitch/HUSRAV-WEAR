import { Product, SiteSettings, StoreBranch } from '../types/store';

export interface HeroLookSlide {
  id: string;
  video: string;
  image: string;
  titleUz: string;
  titleRu: string;
  subtitleUz: string;
  subtitleRu: string;
}

export const HERO_IMAGE = '/assets/products/poster_1.jpg';
export const HERO_VIDEO = '/videos/hero_1_lookbook.mp4';

export const HERO_SLIDES: HeroLookSlide[] = [
  {
    id: 'reel-lookbook',
    video: '/videos/hero_1_lookbook.mp4',
    image: '/assets/products/poster_1.jpg',
    titleUz: 'HUSRAV WEAR · Yangi Kapsula',
    titleRu: 'HUSRAV WEAR · Новая капсула',
    subtitleUz: 'Sviter, xudi va kurtkalar kolleksiyasi · Toshkent',
    subtitleRu: 'Свитшоты, худи и куртки новой коллекции · Ташкент',
  },
  {
    id: 'reel-harrington',
    video: '/videos/hero_2_harrington.mp4',
    image: '/assets/products/poster_2.jpg',
    titleUz: 'Streetwear · Jinsi & Kurtka',
    titleRu: 'Streetwear · Джинсы и куртка',
    subtitleUz: 'Baza futbolka va keng bichimli moviy jinsi',
    subtitleRu: 'Базовая футболка и свободные джинсы на каждый день',
  },
  {
    id: 'reel-cardigan',
    video: '/videos/hero_3_cardigan.mp4',
    image: '/assets/products/cardigan_black.jpg',
    titleUz: 'Zamokli To‘qima Kardigan',
    titleRu: 'Вязаный кардиган на молнии',
    subtitleUz: 'Qora va kulrang ranglarda · Premium trikotaj',
    subtitleRu: 'Чёрный и серый оттенки · Плотная вязка',
  },
  {
    id: 'reel-classic',
    video: '/videos/hero_4_classic.mp4',
    image: '/assets/products/polo_finka.jpg',
    titleUz: 'Klassik Finka & Shim',
    titleRu: 'Классика · Финка и брюки',
    subtitleUz: 'Maxsus chegirma bilan finka polo va klassik shim',
    subtitleRu: 'Специальная цена на классическую финку и брюки',
  },
];

export const INSTAGRAM_REEL_URL = 'https://www.instagram.com/reel/DXMajdzDNVy/?jplx=NDAzb2FzcGppeXJ1';
export const INSTAGRAM_REEL_EMBED_URL = 'https://www.instagram.com/reel/DXMajdzDNVy/embed/';
export const INSTAGRAM_HANDLE = '@husrav.wear.uz';

export const BRAND_PHONE_DISPLAY = '+998 95 795 10 42';
export const BRAND_PHONE_TEL = 'tel:+998957951042';
export const BRAND_MAP_URL = 'https://maps.app.goo.gl/cbMbAeN8F7x6qgE28';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandTitle: 'HUSRAV WEAR',
  brandSlogan: 'BE CONFIDENT',
  heroEyebrowUz: 'Toshkent · Erkaklar kolleksiyasi',
  heroEyebrowRu: 'Ташкент · Мужская коллекция',
  heroSubtitleUz:
    "Erkaklar uchun isitilgan olimpiyka, zip-xudi va sport to'plamlari. Buyurtmani Toshkent bo'ylab uyingizda kiyib ko'rib, keyin to'lov qiling.",
  heroSubtitleRu:
    'Утеплённые олимпийки, зип-худи и мужские костюмы из плотного хлопка. Бесплатная примерка по Ташкенту перед оплатой.',
  announcementUz: '',
  announcementRu: '',
  phoneDisplay: BRAND_PHONE_DISPLAY,
  mapUrl: BRAND_MAP_URL,
  storeHours: '10:00 - 22:00',
  instagramHandle: INSTAGRAM_HANDLE,
  instagramReelUrl: INSTAGRAM_REEL_URL,
  freeDeliveryThreshold: 500000,
  standardDeliveryFee: 25000,
};

export const PRODUCTS: Product[] = [
  {
    id: 'hw-zip-cardigan',
    sku: 'HW-9101',
    audience: 'men',
    category: 'outerwear',
    nameUz: 'Zamokli To‘qima Kardigan',
    nameRu: 'Вязаный кардиган на молнии',
    descriptionUz:
      "Zich to'qimali erkaklar zip-kardigani. Ikki taraflama metall zamok va tartibli yoqa bilan baza futbolka hamda jinsi ustidan mukammal o'tiradi.",
    descriptionRu:
      'Плотный мужской вязаный кардиган на металлической молнии. Идеально сочетается с базовой футболкой и свободными джинсами.',
    compositionUz: '80% Paxta, 20% Akril',
    compositionRu: '80% Хлопок, 20% Акрил',
    careUz: "30°C da qo'lda yoki nozik rejimda yuvish",
    careRu: 'Деликатная стирка при 30°C',
    price: 450000,
    isNew: true,
    inStock: true,
    image: '/assets/products/cardigan_black.jpg',
    video: '/videos/hero_3_cardigan.mp4',
    silhouette: 'jacket',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
      { id: 'graphite', nameUz: 'Kulrang grafit', nameRu: 'Серый графит', hex: '#5E6062' },
    ],
    popularityScore: 109,
  },
  {
    id: 'hw-basic-tshirt',
    sku: 'HW-9102',
    audience: 'men',
    category: 'casual',
    nameUz: 'Baza Paxta Futbolka',
    nameRu: 'Базовая футболка',
    descriptionUz:
      "100% sifatli zich paxtadan tikilgan baza futbolka. Kardigan, kurtka va ko'ylak ostidan kiyish uchun mukammal bichimga ega.",
    descriptionRu:
      'Базовая мужская футболка из плотного дышащего хлопка. Держит форму воротника и подходит под любой верхний слой.',
    compositionUz: '100% Tabiiy Paxta',
    compositionRu: '100% Хлопок',
    careUz: '30°C da mashinada yuvish',
    careRu: 'Машинная стирка при 30°C',
    price: 200000,
    isNew: true,
    inStock: true,
    image: '/assets/products/basic_tee.jpg',
    video: '/videos/hero_3_cardigan.mp4',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'white', nameUz: 'Oq', nameRu: 'Белый', hex: '#F6F6F4' },
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
    ],
    popularityScore: 108,
  },
  {
    id: 'hw-blue-loose-jeans',
    sku: 'HW-9103',
    audience: 'men',
    category: 'denim',
    nameUz: 'Moviy Keng Jinsi',
    nameRu: 'Джинсы свободного кроя',
    descriptionUz:
      "Zamonaviy erkin bichimli och moviy denim jinsi. Kundalik kiyish uchun qulay o'tiradi va krossovkalar bilan ajoyib ko'rinadi.",
    descriptionRu:
      'Свободные мужские джинсы актуального голубого оттенка из плотного денима. Комфортная посадка на каждый день.',
    compositionUz: '98% Paxta, 2% Elastan',
    compositionRu: '98% Хлопок, 2% Эластан',
    careUz: "Teskari o'girib 30°C da yuvish",
    careRu: 'Стирать с изнанки при 30°C',
    price: 499000,
    isNew: true,
    inStock: true,
    image: '/assets/aistudio/IMAGE_2026-12-07_19_35_56_53740ab5.jpg',
    video: '/videos/hero_2_harrington.mp4',
    silhouette: 'denim',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'light-blue', nameUz: 'Och moviy', nameRu: 'Голубой деним', hex: '#6F93BA' },
    ],
    popularityScore: 107,
  },
  {
    id: 'hw-polo-finka',
    sku: 'HW-9104',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qora Polo Finka',
    nameRu: 'Финка поло классическая',
    descriptionUz:
      "Tugmali yoqali ixcham qora finka-polo. Klassik shim hamda jinsi bilan birdek didli va zamonaviy ko'rinish beradi.",
    descriptionRu:
      'Классическая мужская финка поло глубокого чёрного цвета. Комфортный трикотаж для делового и повседневного стиля.',
    compositionUz: '92% Paxta, 8% Elastan',
    compositionRu: '92% Хлопок, 8% Эластан',
    careUz: '30°C da nozik yuvish',
    careRu: 'Деликатная стирка при 30°C',
    price: 250000,
    oldPrice: 330000,
    isNew: true,
    inStock: true,
    image: '/assets/products/polo_finka.jpg',
    video: '/videos/hero_4_classic.mp4',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
    ],
    popularityScore: 106,
  },
  {
    id: 'hw-classic-trousers',
    sku: 'HW-9105',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qora Klassik Shim',
    nameRu: 'Классические брюки',
    descriptionUz:
      "To'g'ri bichimli qora klassik erkaklar shimi. Yengil tushadigan matosi va tartibli silueti kun bo'yi qulaylik yaratadi.",
    descriptionRu:
      'Мужские классические брюки прямого кроя чёрного цвета. Аккуратная посадка для офиса и городских образов.',
    compositionUz: '70% Viskoza, 27% Poliester, 3% Elastan',
    compositionRu: '70% Вискоза, 27% Полиэстер, 3% Эластан',
    careUz: '30°C da nozik rejimda yuvish',
    careRu: 'Деликатная стирка при 30°C',
    price: 300000,
    oldPrice: 400000,
    isNew: true,
    inStock: true,
    image: '/assets/products/classic_trousers.jpg',
    video: '/videos/hero_4_classic.mp4',
    silhouette: 'trousers',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
    ],
    popularityScore: 105,
  },
  {
    id: 'hw-outdoor-black-hoodie',
    sku: 'HW-9106',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qora Kapyushonli Xudi',
    nameRu: 'Худи базовое чёрное',
    descriptionUz:
      "Yumshoq va qalin paxta matosidan tikilgan qora kapyushonli xudi. Kenguru cho'ntagi va erkin bichimi bilan kundalik kiyish uchun juda qulay.",
    descriptionRu:
      'Базовое чёрное худи свободного кроя с глубоким капюшоном и карманом-кенгуру из плотного хлопка.',
    compositionUz: '85% Paxta, 15% Poliester',
    compositionRu: '85% Хлопок, 15% Полиэстер',
    careUz: "30°C da teskari o'girib yuvish",
    careRu: 'Стирать с изнанки при 30°C',
    price: 380000,
    isNew: true,
    inStock: true,
    image: '/assets/aistudio/IMAGE_2026-12-07_19_35_51_30b7649b.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
    ],
    popularityScore: 104,
  },
  {
    id: 'hw-shirt-red-check',
    sku: 'HW-8101',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qizil Katakli Ko‘ylak',
    nameRu: 'Рубашка «Красная клетка»',
    descriptionUz:
      "Xushxabar — HUSRAV WEAR do‘koniga yangi ko‘ylaklar kolleksiyasi keldi! Har qanday didga mos zamonaviy qizil katakli model. Soni cheklangan — barcha ranglar mavjud paytida o‘zingizga mosini tanlashga ulguring.",
    descriptionRu:
      'Хорошие новости! В HUSRAV WEAR поступление новых рубашек. Стильная расцветка «Красная клетка» на любой вкус. Количество ограничено! Успейте выбрать свою расцветку, пока всё в наличии.',
    compositionUz: '100% Tabiiy Paxta',
    compositionRu: '100% Хлопок',
    careUz: "30°C da nozik yuvish, o'rtacha haroratda dazmollash",
    careRu: 'Деликатная стирка при 30°C',
    price: 449000,
    isNew: true,
    inStock: true,
    image: '/src/assets/images/shirt_red_check_white_1796653966760.jpg',
    silhouette: 'jacket',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'red-check', nameUz: 'Qizil katak', nameRu: 'Красная клетка', hex: '#8B2626' },
    ],
    popularityScore: 103,
  },
  {
    id: 'hw-shirt-blue-stripe',
    sku: 'HW-8102',
    audience: 'men',
    category: 'casual',
    nameUz: 'Ko‘k Chiziqli Ko‘ylak',
    nameRu: 'Рубашка «Синяя полоска»',
    descriptionUz:
      "Xushxabar — HUSRAV WEAR do‘koniga yangi ko‘ylaklar kolleksiyasi keldi! Har qanday didga mos zamonaviy ko‘k chiziqli model. Soni cheklangan — barcha ranglar mavjud paytida o‘zingizga mosini tanlashga ulguring.",
    descriptionRu:
      'Хорошие новости! В HUSRAV WEAR поступление новых рубашек. Стильная расцветка «Синяя полоска» на любой вкус. Количество ограничено! Успейте выбрать свою расцветку, пока всё в наличии.',
    compositionUz: '100% Tabiiy Paxta',
    compositionRu: '100% Хлопок',
    careUz: "30°C da nozik yuvish, o'rtacha haroratda dazmollash",
    careRu: 'Деликатная стирка при 30°C',
    price: 449000,
    isNew: true,
    inStock: true,
    image: '/src/assets/images/shirt_blue_stripe_white_1796653967242.jpg',
    silhouette: 'jacket',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'blue-stripe', nameUz: 'Ko‘k chiziqli', nameRu: 'Синяя полоска', hex: '#5D7CA6' },
    ],
    popularityScore: 102,
  },
  {
    id: 'hw-shirt-grey-stripe',
    sku: 'HW-8103',
    audience: 'men',
    category: 'casual',
    nameUz: 'Kulrang Chiziqli Ko‘ylak',
    nameRu: 'Рубашка «Серая полоска»',
    descriptionUz:
      "Xushxabar — HUSRAV WEAR do‘koniga yangi ko‘ylaklar kolleksiyasi keldi! Har qanday didga mos zamonaviy kulrang chiziqli model. Soni cheklangan — barcha ranglar mavjud paytida o‘zingizga mosini tanlashga ulguring.",
    descriptionRu:
      'Хорошие новости! В HUSRAV WEAR поступление новых рубашек. Стильная расцветка «Серая полоска» на любой вкус. Количество ограничено! Успейте выбрать свою расцветку, пока всё в наличии.',
    compositionUz: '100% Tabiiy Paxta',
    compositionRu: '100% Хлопок',
    careUz: "30°C da nozik yuvish, o'rtacha haroratda dazmollash",
    careRu: 'Деликатная стирка при 30°C',
    price: 449000,
    isNew: true,
    inStock: true,
    image: '/src/assets/images/shirt_grey_stripe_white_1796653968513.jpg',
    silhouette: 'jacket',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'grey-stripe', nameUz: 'Kulrang chiziqli', nameRu: 'Серая полоска', hex: '#888B8D' },
    ],
    popularityScore: 101,
  },
  {
    id: 'hw-winter-zip-hoodie',
    sku: 'HW-7101',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qishki Flisli Issiq Zip-Xudi',
    nameRu: 'Тёплое зип-худи с флисом и начёсом',
    descriptionUz:
      "Qish allaqachon keldi, biz esa tayyormiz! Ichki qismi yumshoq flis va qalin nachyosli issiq zip-xudini kutib oling. Sovuq qish kunlari uchun ideal tanlov — issiqlik, qulaylik va didli uslub bir obrazda. Issiq, qulay va zamonaviy — bu qishda aynan kerak bo'ladigan kiyim!",
    descriptionRu:
      'Зима уже здесь, а мы готовы! Встречайте тёплое зип-худи с флисом и мягким начёсом внутри. Идеальный вариант для холодных зимних дней — тепло, комфорт и стиль в одном образе! Тёплое, удобное и стильное — именно то, что нужно этой зимой!',
    compositionUz: '85% Paxta, 15% Poliester (flis va yumshoq nachyos)',
    compositionRu: '85% Хлопок, 15% Полиэстер (флис и мягкий начёс)',
    careUz: "30°C da teskari o'girib nozik yuvish",
    careRu: 'Деликатная стирка с изнанки при 30°C',
    price: 550000,
    isNew: true,
    inStock: true,
    image: '/src/assets/images/winter_zip_hoodie_white_1796653462389.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
    ],
    popularityScore: 100,
  },
  {
    id: 'hw-winter-fleece-pants',
    sku: 'HW-7102',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qishki Flisli Issiq Keng Shim',
    nameRu: 'Тёплые штаны с флисом и начёсом',
    descriptionUz:
      "Qish allaqachon keldi, biz esa tayyormiz! Ichki qismi yumshoq flis va qalin nachyosli issiq shimlarni kutib oling. Sovuq qish kunlari uchun ideal tanlov — issiqlik, qulaylik va didli uslub bir obrazda. Issiq, qulay va zamonaviy — bu qishda aynan kerak bo'ladigan kiyim!",
    descriptionRu:
      'Зима уже здесь, а мы готовы! Встречайте тёплые штаны с флисом и мягким начёсом внутри. Идеальный вариант для холодных зимних дней — тепло, комфорт и стиль в одном образе! Тёплые, удобные и стильные — именно то, что нужно этой зимой!',
    compositionUz: '85% Paxta, 15% Poliester (flis va yumshoq nachyos)',
    compositionRu: '85% Хлопок, 15% Полиэстер (флис и мягкий начёс)',
    careUz: "30°C da teskari o'girib nozik yuvish",
    careRu: 'Деликатная стирка с изнанки при 30°C',
    price: 369000,
    isNew: true,
    inStock: true,
    image: '/src/assets/images/winter_fleece_pants_white_1796653463066.jpg',
    silhouette: 'trousers',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
    ],
    popularityScore: 99,
  },
  {
    id: 'hw-mens-olimpiyka',
    sku: 'HW-2188',
    audience: 'men',
    category: 'outerwear',
    nameUz: 'Isitilgan Olimpiyka To‘plam',
    nameRu: 'Утеплённая олимпийка-двойка',
    descriptionUz:
      "HUSRAV WEAR imzo kolleksiyasidan qalin paxta futerli isitilgan olimpiyka. Metall zamok va qulay yon cho'ntaklar bilan kundalik kiyishga mo'ljallangan.",
    descriptionRu:
      'Фирменная утеплённая олимпийка HUSRAV WEAR из плотного хлопка с металлической молнией и боковыми карманами.',
    compositionUz: '80% Paxta, 20% Poliester',
    compositionRu: '80% Хлопок, 20% Полиэстер',
    careUz: '30°C da nozik yuvish, oqartirmaslik',
    careRu: 'Деликатная стирка при 30°C',
    price: 760000,
    isNew: true,
    inStock: true,
    image: '/assets/hero/look_1.jpg',
    silhouette: 'jacket',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#1B1B1D' },
      { id: 'bordo', nameUz: 'Bordo', nameRu: 'Бордовый', hex: '#6E1824' },
      { id: 'slate', nameUz: 'Grafit', nameRu: 'Графит', hex: '#494C52' },
    ],
    popularityScore: 99,
  },
  {
    id: 'hw-bordo-zipset',
    sku: 'HW-3140',
    audience: 'men',
    category: 'casual',
    nameUz: 'Bordo Zip-Xudi va Shim Dvoyka',
    nameRu: 'Бордовая двойка: зип-худи и брюки',
    descriptionUz:
      "Keng bichimli shim va metall zamokli zip-xudidan iborat to'liq ikkilik to'plam. Shaklini yo'qotmaydigan zich trikotajdan tikilgan.",
    descriptionRu:
      'Полный комплект из свободного зип-худи и широких брюк из плотного футера глубокого бордового оттенка.',
    compositionUz: '85% Paxta, 15% Poliester',
    compositionRu: '85% Хлопок, 15% Полиэстер',
    careUz: '30°C da teskari o‘girib yuvish',
    careRu: 'Стирать с изнанки при 30°C',
    price: 680000,
    oldPrice: 750000,
    isNew: true,
    inStock: true,
    image: '/assets/hero/look_2.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'bordo', nameUz: 'Bordo', nameRu: 'Бордовый', hex: '#6E1824' },
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#1E1E1D' },
      { id: 'heather', nameUz: 'Kulrang melanj', nameRu: 'Серый меланж', hex: '#B4B6BA' },
    ],
    popularityScore: 98,
  },
  {
    id: 'hw-grey-joggers',
    sku: 'HW-1402',
    audience: 'men',
    category: 'casual',
    nameUz: 'Kulrang Sport Jogger Dvoyka',
    nameRu: 'Серые спортивные джоггеры и зип-худи',
    descriptionUz:
      "Faol kun va shahar sayri uchun yengil trikotaj joggerlar va zamokli kapyushonka to'plami. Qulay cho'ntak va elastik manjetli.",
    descriptionRu:
      'Лёгкий спортивный костюм с зауженными джоггерами на манжетах и зип-худи из дышащего хлопка.',
    compositionUz: '78% Paxta, 22% Poliester',
    compositionRu: '78% Хлопок, 22% Полиэстер',
    careUz: '30°C da mashinada yuvish',
    careRu: 'Машинная стирка при 30°C',
    price: 590000,
    inStock: true,
    image: '/assets/hero/look_3.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'heather', nameUz: 'Och kulrang', nameRu: 'Светло-серый', hex: '#A7ACB4' },
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#1F1F1E' },
    ],
    popularityScore: 95,
  },
  {
    id: 'hw-black-zipset',
    sku: 'HW-5210',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qora Zip-Xudi va Baza Dvoyka',
    nameRu: 'Чёрное зип-худи и свободные брюки',
    descriptionUz:
      "Erkaklar uchun klassik qora zip-xudi va keng shim to'plami. Oq baza futbolka bilan minimalist shahar uslubini beradi.",
    descriptionRu:
      'Мужской чёрный комплект свободной посадки: мягкое зип-худи и прямые брюки для базового гардероба.',
    compositionUz: '80% Paxta, 20% Poliester',
    compositionRu: '80% Хлопок, 20% Полиэстер',
    careUz: '30°C da nozik rejimda yuvish',
    careRu: 'Деликатная стирка при 30°C',
    price: 660000,
    isNew: true,
    inStock: true,
    image: '/assets/hero/look_4.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#18181A' },
      { id: 'bordo', nameUz: 'Bordo', nameRu: 'Бордовый', hex: '#6E1824' },
    ],
    popularityScore: 96,
  },
  {
    id: 'hw-grey-hoodie',
    sku: 'HW-6104',
    audience: 'men',
    category: 'casual',
    nameUz: 'Kulrang Oversize Xudi To‘plam',
    nameRu: 'Серый меланжевый костюм с худи',
    descriptionUz:
      "380 g/m² zichlikdagi yumshoq melanj matodan tikilgan kapyushonli xudi va to'g'ri bichimli shim to'plami.",
    descriptionRu:
      'Уютный комплект из плотного меланжевого трикотажа 380 г/м²: объёмное худи с карманом-кенгуру и прямые брюки.',
    compositionUz: '85% Paxta, 15% Poliester',
    compositionRu: '85% Хлопок, 15% Полиэстер',
    careUz: '30°C da nozik rejimda yuvish',
    careRu: 'Деликатная стирка при 30°C',
    price: 620000,
    isNew: true,
    inStock: true,
    image: '/assets/hero/look_5.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'heather', nameUz: 'Kulrang melanj', nameRu: 'Серый меланж', hex: '#B5B8BD' },
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#1B1B1D' },
    ],
    popularityScore: 94,
  },
  {
    id: 'hw-black-hoodie',
    sku: 'HW-6118',
    audience: 'men',
    category: 'casual',
    nameUz: 'Qora Kapyushonli Xudi Dvoyka',
    nameRu: 'Чёрный комплект худи и широких брюк',
    descriptionUz:
      "Chuqur ikki qavatli kapyushon va keng poycha dizayniga ega total-black erkaklar kostyumi.",
    descriptionRu:
      'Мужской тотал-лук глубокого чёрного цвета: худи с двойным капюшоном и широкие прямые брюки.',
    compositionUz: '85% Paxta, 15% Poliester',
    compositionRu: '85% Хлопок, 15% Полиэстер',
    careUz: '30°C da teskari o‘girib yuvish',
    careRu: 'Стирать с изнанки при 30°C',
    price: 640000,
    oldPrice: 710000,
    isNew: true,
    inStock: true,
    image: '/assets/hero/look_6.jpg',
    silhouette: 'sweatset',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#141416' },
      { id: 'heather', nameUz: 'Kulrang melanj', nameRu: 'Серый меланж', hex: '#A7ACB4' },
    ],
    popularityScore: 93,
  },
];

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'husrav-tashkent-flagship',
    cityUz: 'Toshkent',
    cityRu: 'Ташкент',
    name: 'HUSRAV WEAR (Toshkent)',
    addressUz: "Toshkent shahri (Google Maps lokatsiyasi orqali yo'nalish oling)",
    addressRu: 'г. Ташкент (маршрут доступен по точке в Google Maps)',
    hours: '10:00 - 22:00',
    phone: BRAND_PHONE_DISPLAY,
    mapUrl: BRAND_MAP_URL,
    hasFitting: true,
  },
];

export const TASHKENT_DISTRICTS = [
  'Toshkent (Markaz)',
  'Chilonzor tumani',
  'Yunusobod tumani',
  "Mirzo Ulug'bek tumani",
  'Yakkasaroy tumani',
  'Shayxontohur tumani',
  'Mirobod tumani',
  'Olmazor tumani',
  'Uchtepa tumani',
  'Sergeli tumani',
  'Yashnobod tumani',
  'Yangihayot tumani',
  'Bektemir tumani',
];

export const SIZE_CHART = [
  { size: 'XS', chest: '84-88', waist: '66-70', hips: '90-94' },
  { size: 'S', chest: '88-94', waist: '71-76', hips: '95-99' },
  { size: 'M', chest: '95-100', waist: '77-82', hips: '100-104' },
  { size: 'L', chest: '101-106', waist: '83-88', hips: '105-110' },
  { size: 'XL', chest: '107-112', waist: '89-95', hips: '111-116' },
  { size: 'XXL', chest: '113-118', waist: '96-102', hips: '117-122' },
];

export function formatPrice(amount: number, currencyLabel: string): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${currencyLabel}`;
}
