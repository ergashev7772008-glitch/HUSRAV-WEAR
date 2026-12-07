import { Language } from '../types/store';

export interface TranslationCopy {
  nav: {
    all: string;
    newArrivals: string;
    outerwear: string;
    casual: string;
    sale: string;
    stores: string;
    bag: string;
    searchPlaceholder: string;
    searchNoMatch: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    slogan: string;
    subtitle: string;
    searchPlaceholder: string;
    searchSubmit: string;
    primaryCta: string;
    secondaryCta: string;
    quickAll: string;
    quickOuterwear: string;
    quickCasual: string;
    quickSale: string;
  };
  trust: {
    fittingTitle: string;
    fittingDesc: string;
    deliveryTitle: string;
    deliveryDesc: string;
    returnsTitle: string;
    returnsDesc: string;
    craftTitle: string;
    craftDesc: string;
  };
  catalog: {
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    wishlistBtn: string;
    allSizes: string;
    sizeLabel: string;
    sortPopular: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortNewest: string;
    segments: {
      all: string;
      new: string;
      sale: string;
    };
    categories: {
      all: string;
      outerwear: string;
      denim: string;
      casual: string;
    };
    foundCount: string;
    resetFilters: string;
    emptyTitle: string;
    emptyDesc: string;
    newTag: string;
    inStock: string;
    quickView: string;
    addToBag: string;
    addedNotice: string;
    currency: string;
  };
  pdp: {
    sku: string;
    color: string;
    size: string;
    sizeGuideToggle: string;
    sizeGuideTitle: string;
    composition: string;
    care: string;
    addToBag: string;
    saveWishlist: string;
    savedWishlist: string;
    fittingNote: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    browseBtn: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: string;
    fittingOptionTitle: string;
    fittingOptionDesc: string;
    subtotal: string;
    delivery: string;
    free: string;
    total: string;
    proceedCheckout: string;
    backToCart: string;
    checkoutTitle: string;
    fullName: string;
    phone: string;
    city: string;
    address: string;
    paymentMethod: string;
    payCash: string;
    payPayme: string;
    payClick: string;
    payUzum: string;
    placeOrder: string;
    orderConfirmedTitle: string;
    orderConfirmedDesc: string;
    continueShopping: string;
    remove: string;
  };
  wishlist: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    moveToBag: string;
  };
  stores: {
    heading: string;
    subheading: string;
    metricsBranch: string;
    metricsDelivery: string;
    metricsQuality: string;
    hoursLabel: string;
    fittingAvailable: string;
    openMap: string;
    deliveryCardTitle: string;
    deliveryCardDesc: string;
    pickupNote: string;
  };
  footer: {
    tagline: string;
    catalogTitle: string;
    serviceTitle: string;
    contactTitle: string;
    deliveryLink: string;
    returnsLink: string;
    sizeGuideLink: string;
    mapLink: string;
    rights: string;
  };
  infoModal: {
    deliveryTitle: string;
    deliveryBody: string[];
    returnsTitle: string;
    returnsBody: string[];
    sizeGuideTitle: string;
    close: string;
  };
}

export const COPY: Record<Language, TranslationCopy> = {
  uz: {
    nav: {
      all: 'Katalog',
      newArrivals: "Yangi to'plam",
      outerwear: 'Ustki kiyim',
      casual: 'Xudi va dvoyka',
      sale: 'Chegirmalar',
      stores: "Do'konimiz",
      bag: 'Savat',
      searchPlaceholder: 'Qidirish...',
      searchNoMatch: 'Hech narsa topilmadi',
    },
    hero: {
      eyebrow: 'Toshkent · Erkaklar kolleksiyasi',
      title: 'HUSRAV WEAR',
      slogan: 'BE CONFIDENT',
      subtitle:
        "Erkaklar uchun isitilgan olimpiyka, zip-xudi va sport to'plamlari. Buyurtmani Toshkent bo'ylab uyingizda kiyib ko'rib, keyin to'lov qiling.",
      searchPlaceholder: 'Model yoki artikulni qidiring (olimpiyka, xudi, HW-2188)...',
      searchSubmit: 'Qidirish',
      primaryCta: "Kolleksiyani ko'rish",
      secondaryCta: "Do'kon lokatsiyasi",
      quickAll: 'Barchasi',
      quickOuterwear: 'Ustki kiyim',
      quickCasual: 'Xudi va sport',
      quickSale: 'Chegirmalar',
    },
    trust: {
      fittingTitle: 'Bepul primerka xizmati',
      fittingDesc: "Buyurtmani qabul qilishdan oldin 15 daqiqa davomida kiyib ko'ring",
      deliveryTitle: 'Toshkent bo‘ylab tezkor yetkazish',
      deliveryDesc: "Shahar bo'ylab 24 soat ichida kuryer orqali eshigingizgacha",
      returnsTitle: '14 kun ichida qaytarish',
      returnsDesc: "Yorlig'i saqlangan mahsulotni oson almashtirish yoki qaytarish",
      craftTitle: 'HUSRAV WEAR · BE CONFIDENT',
      craftDesc: 'Zamonaviy erkaklar andozalari va zich tabiiy paxta matolari',
    },
    catalog: {
      heading: "Erkaklar to'plam katalogi",
      subheading: "HUSRAV WEAR — BE CONFIDENT. Kundalik va shahar obrazlari uchun tanlangan modellar",
      searchPlaceholder: 'Mahsulot nomi yoki artikul (masalan, HW-2188)...',
      wishlistBtn: 'Sevimlilar',
      allSizes: "Barcha o'lchamlar",
      sizeLabel: "O'lcham",
      sortPopular: 'Ommabop',
      sortPriceAsc: 'Avval arzonlari',
      sortPriceDesc: 'Avval qimmatlari',
      sortNewest: 'Yangi kelganlar',
      segments: {
        all: 'Barchasi',
        new: "Yangi to'plam",
        sale: 'Chegirmalar',
      },
      categories: {
        all: 'Barcha turlar',
        outerwear: 'Ustki kiyim',
        denim: 'Jinsi va shimlar',
        casual: 'Xudi va dvoyka',
      },
      foundCount: 'ta mahsulot',
      resetFilters: 'Filtrlarni tozalash',
      emptyTitle: 'Mos mahsulot topilmadi',
      emptyDesc: "Qidiruv so'zini yoki tanlangan toifa va o'lcham filtrlarini o'zgartirib ko'ring.",
      newTag: 'Yangi',
      inStock: 'Mavjud',
      quickView: 'Batafsil',
      addToBag: 'Savatga',
      addedNotice: "Savatga qo'shildi",
      currency: "so'm",
    },
    pdp: {
      sku: 'Artikul',
      color: 'Rang',
      size: "O'lchamni tanlang",
      sizeGuideToggle: "O'lcham jadvali",
      sizeGuideTitle: "Standart erkaklar o'lchamlari jadvali (sm)",
      composition: 'Mato tarkibi',
      care: 'Parvarishlash',
      addToBag: "Savatga qo'shish",
      saveWishlist: 'Sevimlilarga saqlash',
      savedWishlist: 'Sevimlilarda saqlangan',
      fittingNote: "Toshkent shahrida kuryer orqali bepul primerka mavjud.",
    },
    cart: {
      title: 'Xarid savati',
      emptyTitle: 'Savatingiz hozircha bo‘sh',
      emptyDesc: "Yoqqan modellarni tanlab, o'lchamini belgilang va savatga qo'shing.",
      browseBtn: "Katalogga o'tish",
      freeShippingUnlocked: 'Toshkent bo‘ylab bepul yetkazib berish faollashtirildi',
      freeShippingRemaining: "Bepul yetkazib berishgacha yana",
      fittingOptionTitle: 'Primerka bilan yetkazib berish',
      fittingOptionDesc: "Kuryer kutib turganda kiyib ko'rish (bepul)",
      subtotal: 'Mahsulotlar qiymati',
      delivery: 'Yetkazib berish (Toshkent)',
      free: 'Bepul',
      total: 'Jami to‘lov',
      proceedCheckout: 'Buyurtma berish',
      backToCart: 'Savatga qaytish',
      checkoutTitle: 'Buyurtmani rasmiylashtirish',
      fullName: 'Ism va familiya',
      phone: 'Telefon raqami',
      city: 'Toshkent tumani',
      address: "Yetkazib berish manzili (ko'cha, uy, mo'ljal)",
      paymentMethod: "To'lov usuli",
      payCash: 'Naqd yoki terminal (qabul qilganda)',
      payPayme: 'Payme orqali onlayn',
      payClick: 'Click orqali onlayn',
      payUzum: 'Uzum Nasiya (bo‘lib to‘lash)',
      placeOrder: 'Buyurtmani tasdiqlash',
      orderConfirmedTitle: 'Buyurtmangiz qabul qilindi',
      orderConfirmedDesc: 'Operatorimiz 15 daqiqa ichida siz bilan bog‘lanib, yetkazib berish vaqtini aniqlashtiradi.',
      continueShopping: 'Xaridni davom ettirish',
      remove: "O'chirish",
    },
    wishlist: {
      title: 'Sevimli mahsulotlar',
      emptyTitle: "Sevimlilar ro'yxati bo'sh",
      emptyDesc: "Keyinroq ko'rish uchun mahsulot kartasidagi yurakcha belgisini bosing.",
      moveToBag: "Savatga qo'shish",
    },
    stores: {
      heading: "HUSRAV WEAR · BE CONFIDENT Toshkent do'koni",
      subheading:
        "Onlayn buyurtmalarni Toshkentdagi do'konimizdan olib ketishingiz yoki yangi kolleksiyani joyida kiyib ko'rishingiz mumkin.",
      metricsBranch: 'Toshkent shahri',
      metricsDelivery: '24 soat ichida yetkazish',
      metricsQuality: '100% sifat nazorati',
      hoursLabel: 'Ish vaqti',
      fittingAvailable: 'Qulay primerka xonalari mavjud',
      openMap: 'Google Mapsda lokatsiyani ochish',
      deliveryCardTitle: "Toshkent bo'ylab kuryer va primerka",
      deliveryCardDesc:
        "Toshkentning barcha tumanlariga 24 soat ichida yetkazib beramiz. 500 000 so'mdan yuqori xaridlarga yetkazish bepul.",
      pickupNote:
        "Savollaringiz bo'lsa, +998 95 795 10 42 raqamiga qo'ng'iroq qiling yoki lokatsiya orqali tashrif buyuring.",
    },
    footer: {
      tagline:
        "BE CONFIDENT. Toshkentda zamonaviy erkaklar kiyimlarini taqdim etuvchi HUSRAV WEAR brendi.",
      catalogTitle: 'Katalog',
      serviceTitle: 'Mijozlar uchun',
      contactTitle: 'Aloqa va lokatsiya',
      deliveryLink: 'Yetkazib berish va primerka',
      returnsLink: 'Almashtirish va qaytarish',
      sizeGuideLink: "O'lcham jadvali",
      mapLink: 'Google Maps lokatsiyasi',
      rights: '© 2026 HUSRAV WEAR — BE CONFIDENT. Barcha huquqlar himoyalangan.',
    },
    infoModal: {
      deliveryTitle: 'Yetkazib berish va primerka shartlari',
      deliveryBody: [
        "Toshkent shahri bo'ylab buyurtmalar 24 soat ichida yetkazib beriladi. 500 000 so'mdan yuqori xaridlar uchun yetkazib berish mutlaqo bepul.",
        "Primerka xizmati: Kuryer sizga bir nechta o'lchamni olib keladi va 15 daqiqa davomida kiyib ko'rishingizni kutadi. Faqat o'zingizga mos kelgan mahsulot uchun to'lov qilasiz.",
        "Shuningdek, buyurtmani Toshkentdagi HUSRAV WEAR do'konidan olib ketishingiz mumkin.",
      ],
      returnsTitle: 'Almashtirish va qaytarish',
      returnsBody: [
        "Xarid qilingan kundan boshlab 14 kun ichida kiyilmagan, yorlig'i va cheki saqlangan mahsulotlarni almashtirishingiz yoki qaytarishingiz mumkin.",
        "Qaytarish uchun Toshkentdagi HUSRAV WEAR do'koniga murojaat qiling yoki +998 95 795 10 42 raqamiga qo'ng'iroq qiling.",
      ],
      sizeGuideTitle: "Erkaklar o'lchamlari jadvali",
      close: 'Yopish',
    },
  },
  ru: {
    nav: {
      all: 'Каталог',
      newArrivals: 'Новинки',
      outerwear: 'Верхняя одежда',
      casual: 'Худи и костюмы',
      sale: 'Скидки',
      stores: 'Магазин',
      bag: 'Корзина',
      searchPlaceholder: 'Поиск...',
      searchNoMatch: 'Ничего не найдено',
    },
    hero: {
      eyebrow: 'Ташкент · Мужская коллекция',
      title: 'HUSRAV WEAR',
      slogan: 'BE CONFIDENT',
      subtitle:
        'Утеплённые олимпийки, зип-худи и мужские костюмы из плотного хлопка. Бесплатная примерка по Ташкенту перед оплатой.',
      searchPlaceholder: 'Поиск по каталогу (олимпийка, худи, джоггеры, HW-2188)...',
      searchSubmit: 'Найти',
      primaryCta: 'Смотреть коллекцию',
      secondaryCta: 'Локация магазина',
      quickAll: 'Все модели',
      quickOuterwear: 'Верхняя одежда',
      quickCasual: 'Худи и костюмы',
      quickSale: 'Скидки',
    },
    trust: {
      fittingTitle: 'Бесплатная примерка',
      fittingDesc: '15 минут на примерку при получении заказа перед оплатой',
      deliveryTitle: 'Быстрая доставка по Ташкенту',
      deliveryDesc: 'Курьером до двери по всем районам города в течение 24 часов',
      returnsTitle: 'Возврат 14 дней',
      returnsDesc: 'Легкий обмен или возврат при сохранении бирок и чека',
      craftTitle: 'HUSRAV WEAR · BE CONFIDENT',
      craftDesc: 'Современные мужские лекала и отборный плотный хлопок',
    },
    catalog: {
      heading: 'Мужской каталог коллекции',
      subheading: 'HUSRAV WEAR — BE CONFIDENT. Продуманные модели для города и повседневного стиля',
      searchPlaceholder: 'Поиск по названию или артикулу (напр. HW-2188)...',
      wishlistBtn: 'Избранное',
      allSizes: 'Все размеры',
      sizeLabel: 'Размер',
      sortPopular: 'Популярные',
      sortPriceAsc: 'Сначала дешевле',
      sortPriceDesc: 'Сначала дороже',
      sortNewest: 'Новинки',
      segments: {
        all: 'Все',
        new: 'Новинки',
        sale: 'Скидки',
      },
      categories: {
        all: 'Все категории',
        outerwear: 'Верхняя одежда',
        denim: 'Джинсы и брюки',
        casual: 'Худи и костюмы',
      },
      foundCount: 'товаров',
      resetFilters: 'Сбросить фильтры',
      emptyTitle: 'Ничего не найдено',
      emptyDesc: 'Попробуйте изменить поисковый запрос или выбранные фильтры.',
      newTag: 'Новинка',
      inStock: 'В наличии',
      quickView: 'Подробнее',
      addToBag: 'В корзину',
      addedNotice: 'Добавлено в корзину',
      currency: 'сум',
    },
    pdp: {
      sku: 'Артикул',
      color: 'Цвет',
      size: 'Выберите размер',
      sizeGuideToggle: 'Таблица размеров',
      sizeGuideTitle: 'Мужская сетка размеров (см)',
      composition: 'Состав ткани',
      care: 'Уход за изделием',
      addToBag: 'Добавить в корзину',
      saveWishlist: 'В избранное',
      savedWishlist: 'В избранном',
      fittingNote: 'Доступна бесплатная примерка при доставке по Ташкенту.',
    },
    cart: {
      title: 'Корзина покупок',
      emptyTitle: 'Ваша корзина пока пуста',
      emptyDesc: 'Выберите понравившиеся модели и добавьте подходящий размер.',
      browseBtn: 'Перейти в каталог',
      freeShippingUnlocked: 'Бесплатная доставка по Ташкенту активирована',
      freeShippingRemaining: 'До бесплатной доставки осталось',
      fittingOptionTitle: 'Доставка с примеркой',
      fittingOptionDesc: 'Примерьте вещи при курьере бесплатно',
      subtotal: 'Сумма товаров',
      delivery: 'Доставка (Ташкент)',
      free: 'Бесплатно',
      total: 'Итого к оплате',
      proceedCheckout: 'Оформить заказ',
      backToCart: 'Назад в корзину',
      checkoutTitle: 'Оформление заказа',
      fullName: 'Имя и фамилия',
      phone: 'Номер телефона',
      city: 'Район Ташкента',
      address: 'Адрес доставки (улица, дом, ориентир)',
      paymentMethod: 'Способ оплаты',
      payCash: 'Наличными или картой при получении',
      payPayme: 'Онлайн через Payme',
      payClick: 'Онлайн через Click',
      payUzum: 'Рассрочка Uzum Nasiya',
      placeOrder: 'Подтвердить заказ',
      orderConfirmedTitle: 'Заказ успешно оформлен',
      orderConfirmedDesc: 'Оператор свяжется с вами в течение 15 минут для подтверждения времени доставки.',
      continueShopping: 'Продолжить покупки',
      remove: 'Удалить',
    },
    wishlist: {
      title: 'Избранные товары',
      emptyTitle: 'Список избранного пуст',
      emptyDesc: 'Нажмите на значок сердца на карточке товара, чтобы сохранить модель.',
      moveToBag: 'В корзину',
    },
    stores: {
      heading: 'Магазин HUSRAV WEAR · BE CONFIDENT в Ташкенте',
      subheading:
        'Забирайте онлайн-заказы самовывозом или примерьте новую коллекцию в нашем магазине в Ташкенте.',
      metricsBranch: 'г. Ташкент',
      metricsDelivery: 'Доставка за 24 часа',
      metricsQuality: '100% контроль качества',
      hoursLabel: 'Режим работы',
      fittingAvailable: 'Доступны просторные примерочные',
      openMap: 'Открыть локацию в Google Maps',
      deliveryCardTitle: 'Курьерская доставка и примерка по Ташкенту',
      deliveryCardDesc:
        'Доставляем по всем районам Ташкента в течение 24 часов. При заказе от 500 000 сум доставка бесплатная.',
      pickupNote:
        'По всем вопросам звоните по номеру +998 95 795 10 42 или приезжайте по точке на карте.',
    },
    footer: {
      tagline:
        'BE CONFIDENT. Бренд современной мужской одежды HUSRAV WEAR в Ташкенте.',
      catalogTitle: 'Каталог',
      serviceTitle: 'Покупателям',
      contactTitle: 'Контакты и локация',
      deliveryLink: 'Доставка и примерка',
      returnsLink: 'Обмен и возврат',
      sizeGuideLink: 'Таблица размеров',
      mapLink: 'Локация в Google Maps',
      rights: '© 2026 HUSRAV WEAR — BE CONFIDENT. Все права защищены.',
    },
    infoModal: {
      deliveryTitle: 'Условия доставки и примерки',
      deliveryBody: [
        'Доставка по всем районам Ташкента осуществляется в течение 24 часов. При заказе от 500 000 сум доставка бесплатная.',
        'Услуга примерки: курьер ожидает 15 минут, пока вы примерите вещи. Вы оплачиваете только те модели, которые подошли.',
        'Вы также можете забрать заказ лично из магазина HUSRAV WEAR в Ташкенте.',
      ],
      returnsTitle: 'Обмен и возврат',
      returnsBody: [
        'В течение 14 дней с момента покупки вы можете обменять или вернуть товар надлежащего качества с сохраненной биркой и чеком.',
        'Для оформления обратитесь в магазин HUSRAV WEAR в Ташкенте или по номеру +998 95 795 10 42.',
      ],
      sizeGuideTitle: 'Таблица мужских размеров',
      close: 'Закрыть',
    },
  },
};
