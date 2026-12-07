import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import type {
  OrderItemRecord,
  OrderRecord,
  OrderStatus,
  Product,
  ProductCategory,
  ProductColor,
  SiteSettings,
} from './src/types/store.ts';

interface StoreDb {
  products: Product[];
  orders: OrderRecord[];
  settings: SiteSettings;
  adminAuth: {
    passwordHash: string | null;
  };
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const DB_FILE = path.resolve(DATA_DIR, 'store-db.json');

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.trim().length >= 16
    ? process.env.ADMIN_SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const DEFAULT_SETTINGS: SiteSettings = {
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
  phoneDisplay: '+998 95 795 10 42',
  mapUrl: 'https://maps.app.goo.gl/cbMbAeN8F7x6qgE28',
  storeHours: '10:00 - 22:00',
  instagramHandle: '@husrav.wear.uz',
  instagramReelUrl: 'https://www.instagram.com/reel/DXMajdzDNVy/?jplx=NDAzb2FzcGppeXJ1',
  freeDeliveryThreshold: 500000,
  standardDeliveryFee: 25000,
};

const SEED_PRODUCTS: Product[] = [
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
      'Chuqur ikki qavatli kapyushon va keng poycha dizayniga ega total-black erkaklar kostyumi.',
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

function ensureDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function loadDb(): StoreDb {
  ensureDirs();
  if (!fs.existsSync(DB_FILE)) {
    const initial: StoreDb = {
      products: SEED_PRODUCTS,
      orders: [],
      settings: { ...DEFAULT_SETTINGS },
      adminAuth: { passwordHash: null },
    };
    saveDb(initial);
    return initial;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreDb>;
    return {
      products: Array.isArray(parsed.products) ? parsed.products : SEED_PRODUCTS,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      adminAuth: {
        passwordHash:
          parsed.adminAuth && typeof parsed.adminAuth.passwordHash === 'string'
            ? parsed.adminAuth.passwordHash
            : null,
      },
    };
  } catch {
    const fallback: StoreDb = {
      products: SEED_PRODUCTS,
      orders: [],
      settings: { ...DEFAULT_SETTINGS },
      adminAuth: { passwordHash: null },
    };
    saveDb(fallback);
    return fallback;
  }
}

function saveDb(db: StoreDb): void {
  ensureDirs();
  const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}

let db = loadDb();

// SSE clients
const storefrontClients = new Set<Response>();
const adminClients = new Set<Response>();

function sendSseEvent(clients: Set<Response>, event: string, data: unknown): void {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of clients) {
    try {
      res.write(payload);
    } catch {
      clients.delete(res);
    }
  }
}

function broadcastStorefrontUpdate(): void {
  const payload = { products: db.products, settings: db.settings };
  sendSseEvent(storefrontClients, 'store:updated', payload);
  sendSseEvent(adminClients, 'store:updated', payload);
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasswordScrypt(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function verifyEnvPasscode(candidate: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function issueAdminToken(): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;
  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return payload.role === 'admin' && typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function extractToken(req: Request): string {
  const auth = req.headers.authorization;
  if (typeof auth === 'string' && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  return '';
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractToken(req);
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ error: 'Ruxsat yo‘q. Iltimos, admin panelga kiring.' });
    return;
  }
  next();
}

function isSafeImageOrUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/') || trimmed.startsWith('/uploads/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeExternalUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeCategory(value: unknown): Exclude<ProductCategory, 'all'> {
  if (value === 'outerwear' || value === 'denim' || value === 'casual') {
    return value;
  }
  return 'casual';
}

function sanitizeSilhouette(cat: Exclude<ProductCategory, 'all'>): Product['silhouette'] {
  if (cat === 'outerwear') return 'jacket';
  if (cat === 'denim') return 'denim';
  return 'sweatset';
}

function sanitizeSizes(value: unknown): string[] {
  const allowed = new Set(['XS', 'S', 'M', 'L', 'XL', 'XXL']);
  if (!Array.isArray(value)) return ['S', 'M', 'L', 'XL'];
  const clean = value
    .filter((s): s is string => typeof s === 'string' && allowed.has(s.trim().toUpperCase()))
    .map((s) => s.trim().toUpperCase());
  return clean.length > 0 ? Array.from(new Set(clean)) : ['S', 'M', 'L', 'XL'];
}

function sanitizeColors(value: unknown): ProductColor[] {
  if (!Array.isArray(value) || value.length === 0) {
    return [{ id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#18181A' }];
  }
  const clean: ProductColor[] = [];
  for (const item of value.slice(0, 6)) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Partial<ProductColor>;
    const nameUz = typeof rec.nameUz === 'string' ? rec.nameUz.trim().slice(0, 40) : '';
    const nameRu = typeof rec.nameRu === 'string' ? rec.nameRu.trim().slice(0, 40) : nameUz;
    const hex =
      typeof rec.hex === 'string' && /^#[0-9A-Fa-f]{6}$/.test(rec.hex.trim())
        ? rec.hex.trim()
        : '#18181A';
    const id =
      typeof rec.id === 'string' && rec.id.trim()
        ? rec.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '')
        : `clr-${clean.length + 1}`;
    if (nameUz) {
      clean.push({ id: id || `clr-${clean.length + 1}`, nameUz, nameRu: nameRu || nameUz, hex });
    }
  }
  return clean.length > 0
    ? clean
    : [{ id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#18181A' }];
}

function detectImageExtension(buf: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'png';
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '7mb' }));

  // Serve uploaded product images safely
  app.get('/uploads/:filename', (req: Request, res: Response) => {
    const rawName = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9_-]+\.(jpg|png|webp)$/.test(rawName)) {
      res.status(400).end();
      return;
    }
    const resolvedPath = path.resolve(UPLOADS_DIR, rawName);
    if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolvedPath)) {
      res.status(404).end();
      return;
    }
    res.sendFile(resolvedPath);
  });

  // Public Storefront Read API
  app.get('/api/storefront', (_req: Request, res: Response) => {
    res.json({ products: db.products, settings: db.settings });
  });

  // Public Storefront Live SSE Stream
  app.get('/api/events', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    storefrontClients.add(res);
    res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);

    const keepAlive = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(keepAlive);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(keepAlive);
      storefrontClients.delete(res);
    });
  });

  // Public Customer Order Checkout API (Authoritative server pricing)
  app.post('/api/orders', (req: Request, res: Response) => {
    const body = req.body as {
      customerName?: unknown;
      phone?: unknown;
      city?: unknown;
      address?: unknown;
      paymentMethod?: unknown;
      withFitting?: unknown;
      items?: unknown;
    };

    const customerName = typeof body.customerName === 'string' ? body.customerName.trim().slice(0, 120) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
    const city = typeof body.city === 'string' ? body.city.trim().slice(0, 80) : 'Toshkent';
    const address = typeof body.address === 'string' ? body.address.trim().slice(0, 240) : '';
    const paymentMethod =
      body.paymentMethod === 'payme' ||
      body.paymentMethod === 'click' ||
      body.paymentMethod === 'uzum'
        ? body.paymentMethod
        : 'cash';
    const withFitting = Boolean(body.withFitting);

    if (!customerName || phone.replace(/\D/g, '').length < 9 || !address) {
      res.status(400).json({ error: "Ism, telefon raqami va manzil to'liq kiritilishi shart." });
      return;
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      res.status(400).json({ error: "Savat bo'sh." });
      return;
    }

    const orderItems: OrderItemRecord[] = [];
    for (const rawItem of body.items.slice(0, 30)) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const entry = rawItem as {
        productId?: unknown;
        size?: unknown;
        colorId?: unknown;
        quantity?: unknown;
      };
      const productId = typeof entry.productId === 'string' ? entry.productId : '';
      const product = db.products.find((p) => p.id === productId);
      if (!product || !product.inStock) continue;

      const qty = Math.max(1, Math.min(20, Math.floor(Number(entry.quantity) || 1)));
      const size =
        typeof entry.size === 'string' && product.sizes.includes(entry.size)
          ? entry.size
          : product.sizes[0] || 'M';
      const color =
        product.colors.find((c) => c.id === entry.colorId) || product.colors[0];

      orderItems.push({
        productId: product.id,
        sku: product.sku,
        nameUz: product.nameUz,
        nameRu: product.nameRu,
        size,
        colorId: color.id,
        colorNameUz: color.nameUz,
        colorNameRu: color.nameRu,
        quantity: qty,
        unitPrice: product.price,
        image: product.image,
      });
    }

    if (orderItems.length === 0) {
      res.status(400).json({ error: 'Tanlangan mahsulotlar mavjud emas.' });
      return;
    }

    const subtotal = orderItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const deliveryFee =
      subtotal >= db.settings.freeDeliveryThreshold || subtotal === 0
        ? 0
        : db.settings.standardDeliveryFee;
    const total = subtotal + deliveryFee;
    const itemsCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);

    const newOrder: OrderRecord = {
      id: crypto.randomUUID(),
      orderNumber: `HW-${Math.floor(1000 + Math.random() * 8999)}`,
      customerName,
      phone,
      city,
      address,
      paymentMethod,
      withFitting,
      subtotal,
      deliveryFee,
      total,
      itemsCount,
      items: orderItems,
      status: 'new',
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    db.orders = [newOrder, ...db.orders].slice(0, 500);
    saveDb(db);

    sendSseEvent(adminClients, 'order:created', { order: newOrder });
    res.status(201).json({ order: newOrder });
  });

  // Admin Auth Status
  app.get('/api/admin/auth/status', (_req: Request, res: Response) => {
    const envPass = getEnvAdminPasscode();
    const configured = Boolean(envPass || db.adminAuth.passwordHash);
    res.json({
      configured,
      mode: envPass ? 'env' : db.adminAuth.passwordHash ? 'claimed' : 'setup',
    });
  });

  // One-time Admin Password Setup (only when ADMIN_PASSCODE env is empty & unclaimed)
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (getEnvAdminPasscode() || db.adminAuth.passwordHash) {
      res.status(403).json({ error: 'Admin paroli allaqachon o‘rnatilgan.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'Parol kamida 6 ta belgidan iborat bo‘lishi kerak.' });
      return;
    }

    db.adminAuth.passwordHash = hashPasswordScrypt(password);
    saveDb(db);

    const token = issueAdminToken();
    res.status(201).json({ token });
  });

  // Admin Login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!password) {
      res.status(400).json({ error: 'Parolni kiriting.' });
      return;
    }

    const envPass = getEnvAdminPasscode();
    let valid = false;
    if (envPass) {
      valid = verifyEnvPasscode(password, envPass);
    } else if (db.adminAuth.passwordHash) {
      valid = verifyPasswordScrypt(password, db.adminAuth.passwordHash);
    } else {
      res.status(409).json({ error: 'Admin paroli hali o‘rnatilmagan.' });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Noto‘g‘ri parol.' });
      return;
    }

    const token = issueAdminToken();
    res.json({ token });
  });

  // Change Admin Password (useful when handing panel over to store owner)
  app.post('/api/admin/change-password', requireAdmin, (req: Request, res: Response) => {
    if (getEnvAdminPasscode()) {
      res.status(409).json({
        error: "Hozir parol muhit sozlamasi (ADMIN_PASSCODE) orqali boshqarilmoqda. Uni Secrets bo'limidan o'zgartiring.",
      });
      return;
    }
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword.trim() : '';
    if (newPassword.length < 6 || newPassword.length > 128) {
      res.status(400).json({ error: 'Yangi parol kamida 6 ta belgidan iborat bo‘lishi kerak.' });
      return;
    }
    db.adminAuth.passwordHash = hashPasswordScrypt(newPassword);
    saveDb(db);
    res.json({ ok: true });
  });

  // Admin Live SSE Stream (token via query param because native EventSource lacks headers)
  app.get('/api/admin/stream', (req: Request, res: Response) => {
    const token = typeof req.query.token === 'string' ? req.query.token : extractToken(req);
    if (!token || !verifyAdminToken(token)) {
      res.status(401).json({ error: 'Ruxsat yo‘q.' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    adminClients.add(res);
    res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);

    const keepAlive = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(keepAlive);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(keepAlive);
      adminClients.delete(res);
    });
  });

  // Admin Dashboard Data
  app.get('/api/admin/dashboard', requireAdmin, (_req: Request, res: Response) => {
    res.json({
      products: db.products,
      orders: db.orders,
      settings: db.settings,
    });
  });

  // Admin Image Upload (base64 image payload validated by magic bytes)
  app.post('/api/admin/upload', requireAdmin, (req: Request, res: Response) => {
    const dataBase64 = typeof req.body?.dataBase64 === 'string' ? req.body.dataBase64 : '';
    const cleaned = dataBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '').trim();
    if (!cleaned || cleaned.length > 6_000_000) {
      res.status(400).json({ error: 'Rasm hajmi juda katta yoki noto‘g‘ri.' });
      return;
    }

    const buf = Buffer.from(cleaned, 'base64');
    if (buf.length > 4_500_000) {
      res.status(400).json({ error: 'Rasm 4.5 MB dan oshmasligi kerak.' });
      return;
    }

    const ext = detectImageExtension(buf);
    if (!ext) {
      res.status(400).json({ error: 'Faqat JPG, PNG yoki WEBP rasm yuklash mumkin.' });
      return;
    }

    ensureDirs();
    const filename = `hw-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Fayl yo‘li xatosi.' });
      return;
    }

    fs.writeFileSync(targetPath, buf);
    res.status(201).json({ url: `/uploads/${filename}` });
  });

  // Admin Add Product
  app.post('/api/admin/products', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Partial<Product>;
    const nameUz = typeof body.nameUz === 'string' ? body.nameUz.trim().slice(0, 120) : '';
    const nameRu =
      typeof body.nameRu === 'string' && body.nameRu.trim()
        ? body.nameRu.trim().slice(0, 120)
        : nameUz;
    const sku =
      typeof body.sku === 'string' && body.sku.trim()
        ? body.sku.trim().toUpperCase().slice(0, 24)
        : `HW-${Math.floor(1000 + Math.random() * 8999)}`;
    const price = Math.round(Number(body.price) || 0);
    const oldPriceNum = body.oldPrice ? Math.round(Number(body.oldPrice)) : undefined;

    if (!nameUz || price <= 0) {
      res.status(400).json({ error: 'Mahsulot nomi va narxi kiritilishi shart.' });
      return;
    }

    const category = sanitizeCategory(body.category);
    const image = isSafeImageOrUrl(body.image) ? body.image.trim() : '/assets/hero/look_1.jpg';

    const newProduct: Product = {
      id: `hw-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`,
      sku,
      audience: 'men',
      category,
      nameUz,
      nameRu,
      descriptionUz:
        typeof body.descriptionUz === 'string' && body.descriptionUz.trim()
          ? body.descriptionUz.trim().slice(0, 500)
          : "HUSRAV WEAR erkaklar kolleksiyasidan zamonaviy model. Sifatli mato va qulay bichim.",
      descriptionRu:
        typeof body.descriptionRu === 'string' && body.descriptionRu.trim()
          ? body.descriptionRu.trim().slice(0, 500)
          : 'Современная мужская модель из коллекции HUSRAV WEAR. Плотный хлопок и комфортный крой.',
      compositionUz:
        typeof body.compositionUz === 'string' && body.compositionUz.trim()
          ? body.compositionUz.trim().slice(0, 100)
          : '85% Paxta, 15% Poliester',
      compositionRu:
        typeof body.compositionRu === 'string' && body.compositionRu.trim()
          ? body.compositionRu.trim().slice(0, 100)
          : '85% Хлопок, 15% Полиэстер',
      careUz:
        typeof body.careUz === 'string' && body.careUz.trim()
          ? body.careUz.trim().slice(0, 100)
          : '30°C da nozik rejimda yuvish',
      careRu:
        typeof body.careRu === 'string' && body.careRu.trim()
          ? body.careRu.trim().slice(0, 100)
          : 'Деликатная стирка при 30°C',
      price,
      ...(oldPriceNum && oldPriceNum > price ? { oldPrice: oldPriceNum } : {}),
      isNew: body.isNew !== false,
      inStock: body.inStock !== false,
      image,
      silhouette: sanitizeSilhouette(category),
      sizes: sanitizeSizes(body.sizes),
      colors: sanitizeColors(body.colors),
      popularityScore: 100,
    };

    db.products = [newProduct, ...db.products];
    saveDb(db);
    broadcastStorefrontUpdate();

    res.status(201).json({ product: newProduct });
  });

  // Admin Update Product (price, discount, stock, fields)
  app.patch('/api/admin/products/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Mahsulot topilmadi.' });
      return;
    }

    const current = db.products[idx];
    const body = req.body as Partial<Product> & { removeDiscount?: boolean };

    const nextCategory =
      body.category !== undefined ? sanitizeCategory(body.category) : current.category;
    const nextPrice =
      body.price !== undefined && Number(body.price) > 0
        ? Math.round(Number(body.price))
        : current.price;

    let nextOldPrice: number | undefined = current.oldPrice;
    if (body.removeDiscount) {
      if (current.oldPrice && current.oldPrice > nextPrice) {
        // If caller did not pass explicit restored price, restore oldPrice as active price
        nextOldPrice = undefined;
      } else {
        nextOldPrice = undefined;
      }
    } else if (body.oldPrice !== undefined) {
      const parsedOld = Number(body.oldPrice);
      nextOldPrice = parsedOld > nextPrice ? Math.round(parsedOld) : undefined;
    }

    const updated: Product = {
      ...current,
      sku:
        typeof body.sku === 'string' && body.sku.trim()
          ? body.sku.trim().toUpperCase().slice(0, 24)
          : current.sku,
      category: nextCategory,
      silhouette: sanitizeSilhouette(nextCategory),
      nameUz:
        typeof body.nameUz === 'string' && body.nameUz.trim()
          ? body.nameUz.trim().slice(0, 120)
          : current.nameUz,
      nameRu:
        typeof body.nameRu === 'string' && body.nameRu.trim()
          ? body.nameRu.trim().slice(0, 120)
          : current.nameRu,
      descriptionUz:
        typeof body.descriptionUz === 'string'
          ? body.descriptionUz.trim().slice(0, 500)
          : current.descriptionUz,
      descriptionRu:
        typeof body.descriptionRu === 'string'
          ? body.descriptionRu.trim().slice(0, 500)
          : current.descriptionRu,
      compositionUz:
        typeof body.compositionUz === 'string' && body.compositionUz.trim()
          ? body.compositionUz.trim().slice(0, 100)
          : current.compositionUz,
      compositionRu:
        typeof body.compositionRu === 'string' && body.compositionRu.trim()
          ? body.compositionRu.trim().slice(0, 100)
          : current.compositionRu,
      price: body.removeDiscount && body.price === undefined && current.oldPrice ? current.oldPrice : nextPrice,
      isNew: typeof body.isNew === 'boolean' ? body.isNew : current.isNew,
      inStock: typeof body.inStock === 'boolean' ? body.inStock : current.inStock,
      image: isSafeImageOrUrl(body.image) ? body.image.trim() : current.image,
      sizes: body.sizes !== undefined ? sanitizeSizes(body.sizes) : current.sizes,
      colors: body.colors !== undefined ? sanitizeColors(body.colors) : current.colors,
    };

    if (nextOldPrice && nextOldPrice > updated.price) {
      updated.oldPrice = nextOldPrice;
    } else {
      delete updated.oldPrice;
    }

    db.products = db.products.map((p, i) => (i === idx ? updated : p));
    saveDb(db);
    broadcastStorefrontUpdate();

    res.json({ product: updated });
  });

  // Admin Bulk Discount (apply % discount to category or clear discounts)
  app.post('/api/admin/products/bulk-discount', requireAdmin, (req: Request, res: Response) => {
    const targetCategory =
      req.body?.category === 'outerwear' ||
      req.body?.category === 'denim' ||
      req.body?.category === 'casual'
        ? req.body.category
        : 'all';
    const percent = Math.max(0, Math.min(80, Math.round(Number(req.body?.discountPercent) || 0)));

    db.products = db.products.map((product) => {
      if (targetCategory !== 'all' && product.category !== targetCategory) {
        return product;
      }

      if (percent === 0) {
        if (product.oldPrice && product.oldPrice > product.price) {
          const restored: Product = { ...product, price: product.oldPrice };
          delete restored.oldPrice;
          return restored;
        }
        return product;
      }

      const originalPrice = product.oldPrice && product.oldPrice > product.price ? product.oldPrice : product.price;
      const discounted = Math.max(
        10000,
        Math.round((originalPrice * (100 - percent)) / 100 / 1000) * 1000
      );
      return {
        ...product,
        oldPrice: originalPrice,
        price: discounted,
      };
    });

    saveDb(db);
    broadcastStorefrontUpdate();
    res.json({ products: db.products });
  });

  // Admin Delete Product
  app.delete('/api/admin/products/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const beforeLen = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    if (db.products.length === beforeLen) {
      res.status(404).json({ error: 'Mahsulot topilmadi.' });
      return;
    }

    saveDb(db);
    broadcastStorefrontUpdate();
    res.json({ ok: true, id });
  });

  // Admin Update Order Status / Read State
  app.patch('/api/admin/orders/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const idx = db.orders.findIndex((o) => o.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Buyurtma topilmadi.' });
      return;
    }

    const allowedStatuses = new Set<OrderStatus>([
      'new',
      'confirmed',
      'delivering',
      'completed',
      'cancelled',
    ]);
    const current = db.orders[idx];
    const nextStatus =
      typeof req.body?.status === 'string' && allowedStatuses.has(req.body.status as OrderStatus)
        ? (req.body.status as OrderStatus)
        : current.status;
    const nextRead =
      typeof req.body?.isRead === 'boolean' ? req.body.isRead : current.isRead;

    const updated: OrderRecord = {
      ...current,
      status: nextStatus,
      isRead: nextRead,
    };

    db.orders = db.orders.map((o, i) => (i === idx ? updated : o));
    saveDb(db);
    sendSseEvent(adminClients, 'order:updated', { order: updated });
    res.json({ order: updated });
  });

  // Admin Mark All Notifications Read
  app.post('/api/admin/orders/mark-all-read', requireAdmin, (_req: Request, res: Response) => {
    db.orders = db.orders.map((o) => (o.isRead ? o : { ...o, isRead: true }));
    saveDb(db);
    res.json({ orders: db.orders });
  });

  // Admin Update Site Settings (affects storefront live)
  app.patch('/api/admin/settings', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Partial<SiteSettings>;
    const current = db.settings;

    const updated: SiteSettings = {
      brandTitle:
        typeof body.brandTitle === 'string' && body.brandTitle.trim()
          ? body.brandTitle.trim().slice(0, 60)
          : current.brandTitle,
      brandSlogan:
        typeof body.brandSlogan === 'string' && body.brandSlogan.trim()
          ? body.brandSlogan.trim().slice(0, 60)
          : current.brandSlogan,
      heroEyebrowUz:
        typeof body.heroEyebrowUz === 'string'
          ? body.heroEyebrowUz.trim().slice(0, 80)
          : current.heroEyebrowUz,
      heroEyebrowRu:
        typeof body.heroEyebrowRu === 'string'
          ? body.heroEyebrowRu.trim().slice(0, 80)
          : current.heroEyebrowRu,
      heroSubtitleUz:
        typeof body.heroSubtitleUz === 'string'
          ? body.heroSubtitleUz.trim().slice(0, 260)
          : current.heroSubtitleUz,
      heroSubtitleRu:
        typeof body.heroSubtitleRu === 'string'
          ? body.heroSubtitleRu.trim().slice(0, 260)
          : current.heroSubtitleRu,
      announcementUz:
        typeof body.announcementUz === 'string'
          ? body.announcementUz.trim().slice(0, 140)
          : current.announcementUz,
      announcementRu:
        typeof body.announcementRu === 'string'
          ? body.announcementRu.trim().slice(0, 140)
          : current.announcementRu,
      phoneDisplay:
        typeof body.phoneDisplay === 'string' && body.phoneDisplay.trim()
          ? body.phoneDisplay.trim().slice(0, 32)
          : current.phoneDisplay,
      mapUrl: isSafeExternalUrl(body.mapUrl) ? body.mapUrl.trim() : current.mapUrl,
      storeHours:
        typeof body.storeHours === 'string' && body.storeHours.trim()
          ? body.storeHours.trim().slice(0, 40)
          : current.storeHours,
      instagramHandle:
        typeof body.instagramHandle === 'string' && body.instagramHandle.trim()
          ? body.instagramHandle.trim().slice(0, 40)
          : current.instagramHandle,
      instagramReelUrl: isSafeExternalUrl(body.instagramReelUrl)
        ? body.instagramReelUrl.trim()
        : current.instagramReelUrl,
      freeDeliveryThreshold:
        body.freeDeliveryThreshold !== undefined && Number(body.freeDeliveryThreshold) >= 0
          ? Math.round(Number(body.freeDeliveryThreshold))
          : current.freeDeliveryThreshold,
      standardDeliveryFee:
        body.standardDeliveryFee !== undefined && Number(body.standardDeliveryFee) >= 0
          ? Math.round(Number(body.standardDeliveryFee))
          : current.standardDeliveryFee,
    };

    db.settings = updated;
    saveDb(db);
    broadcastStorefrontUpdate();
    res.json({ settings: updated });
  });

  // Frontend Serving (Vite Dev Middleware or Production Static Dist)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HUSRAV WEAR server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start HUSRAV WEAR server:', err);
  process.exit(1);
});
