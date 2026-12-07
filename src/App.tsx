import React, { useEffect, useMemo, useState } from 'react';
import { Heart, Phone, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { AdminPanel } from './components/AdminPanel';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InfoModal, InfoModalType } from './components/InfoModal';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StoreLocatorSection } from './components/StoreLocatorSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import { DEFAULT_SITE_SETTINGS, PRODUCTS } from './data/catalog';
import { COPY } from './data/i18n';
import {
  AudienceSegment,
  CartItem,
  Language,
  Product,
  ProductCategory,
  SiteSettings,
  SortOption,
} from './types/store';

const CART_STORAGE_KEY = 'husravwear_cart_v1';
const WISHLIST_STORAGE_KEY = 'husravwear_wishlist_v1';

function checkIsAdminPath(): boolean {
  return window.location.pathname.startsWith('/admin') || window.location.hash === '#admin';
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => checkIsAdminPath());
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  const [lang, setLang] = useState<Language>('uz');
  const [segment, setSegment] = useState<AudienceSegment>('all');
  const [category, setCategory] = useState<ProductCategory>('all');
  const [sizeFilter, setSizeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeProductState, setActiveProductState] = useState<{
    product: Product;
    colorId: string;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [infoModalType, setInfoModalType] = useState<InfoModalType>(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const copy = COPY[lang];

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(checkIsAdminPath());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  // Load Storefront Data & Subscribe to Live Admin Updates
  useEffect(() => {
    let active = true;
    fetch('/api/storefront')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { products?: Product[]; settings?: SiteSettings } | null) => {
        if (!active || !data) return;
        if (Array.isArray(data.products)) setProducts(data.products);
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => {
        // Keep initial seeded fallback if offline
      });

    const es = new EventSource('/api/events');
    es.addEventListener('store:updated', (e) => {
      try {
        const parsed = JSON.parse((e as MessageEvent).data) as {
          products?: Product[];
          settings?: SiteSettings;
        };
        if (Array.isArray(parsed.products)) setProducts(parsed.products);
        if (parsed.settings) setSettings(parsed.settings);
      } catch {
        // Ignore malformed SSE event
      }
    });

    return () => {
      active = false;
      es.close();
    };
  }, []);

  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo(0, 0);
  };

  const navigateToStorefront = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const onScroll = () => {
      setShowMobileBar(window.scrollY > 440);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (!product.inStock) return false;

      if (segment === 'sale') {
        if (!product.oldPrice) return false;
      } else if (segment === 'new') {
        if (!product.isNew) return false;
      }

      if (category !== 'all' && product.category !== category) {
        return false;
      }

      if (sizeFilter !== 'all' && !product.sizes.includes(sizeFilter)) {
        return false;
      }

      if (query) {
        const hay = `${product.nameUz} ${product.nameRu} ${product.sku} ${product.descriptionUz} ${product.descriptionRu}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'newest') {
        return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      }
      return b.popularityScore - a.popularityScore;
    });
  }, [products, segment, category, sizeFilter, searchQuery, sortBy]);

  const hasActiveFilters =
    segment !== 'all' ||
    category !== 'all' ||
    sizeFilter !== 'all' ||
    searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSegment('all');
    setCategory('all');
    setSizeFilter('all');
    setSearchQuery('');
    setSortBy('popular');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSegmentAndScroll = (nextSegment: AudienceSegment) => {
    setSegment(nextSegment);
    setCategory('all');
    scrollToSection('catalog');
  };

  const handleSelectCategoryAndScroll = (nextCategory: ProductCategory) => {
    setSegment('all');
    setCategory(nextCategory);
    scrollToSection('catalog');
  };

  const handleAddToCart = (product: Product, size: string, colorId: string) => {
    const key = `${product.id}__${size}__${colorId}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          size,
          colorId,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleMoveWishlistToCart = (product: Product) => {
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    handleAddToCart(product, defaultSize, product.colors[0].id);
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  if (isAdminRoute) {
    return <AdminPanel onExitAdmin={navigateToStorefront} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#111111] focus:text-white focus:text-xs focus:font-semibold focus:rounded-md"
      >
        {lang === 'uz' ? 'Asosiy kontentga o‘tish' : 'Перейти к основному содержанию'}
      </a>

      {/* Strict 3-Zone Top Bar with Live Search */}
      <Header
        lang={lang}
        copy={copy.nav}
        products={products}
        settings={settings}
        currencyLabel={copy.catalog.currency}
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => scrollToSection('catalog')}
        onSelectSegment={handleSelectSegmentAndScroll}
        onSelectCategory={handleSelectCategoryAndScroll}
        onSelectProduct={(prod) =>
          setActiveProductState({ product: prod, colorId: prod.colors[0].id })
        }
        onScrollToStores={() => scrollToSection('stores')}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {/* Section 1: Storefront Hero + Search + Trust Bar */}
        <HeroSection
          lang={lang}
          heroCopy={copy.hero}
          trustCopy={copy.trust}
          settings={settings}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => scrollToSection('catalog')}
          onBrowseCatalog={(seg) => {
            if (seg) {
              setSegment(seg);
              setCategory('all');
            }
            scrollToSection('catalog');
          }}
          onSelectCategory={handleSelectCategoryAndScroll}
          onScrollToStores={() => scrollToSection('stores')}
        />

        {/* Section 2: Interactive Collection Catalog */}
        <section id="catalog" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Catalog Heading + Utility Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
                {copy.catalog.heading}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#4A4843]">
                {copy.catalog.subheading}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#141413] bg-white border border-[#DFDBD2] rounded-md hover:bg-[#EFECE6] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlist.length > 0 ? 'fill-[#B82925] text-[#B82925]' : 'text-[#4A4843]'
                  }`}
                  aria-hidden="true"
                />
                <span>{copy.catalog.wishlistBtn}</span>
                <span className="tabular-nums">({wishlist.length})</span>
              </button>

              {/* Bilingual Switcher UZ / RU */}
              <div
                className="inline-flex items-center p-1 bg-[#EFECE6] border border-[#E2DFD7] rounded-md"
                role="group"
                aria-label="Tilni tanlash"
              >
                <button
                  type="button"
                  onClick={() => setLang('uz')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                    lang === 'uz'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#65635E] hover:text-[#141413]'
                  }`}
                >
                  UZ
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ru')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                    lang === 'ru'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#65635E] hover:text-[#141413]'
                  }`}
                >
                  RU
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Filter Toolbar */}
          <div className="mt-7 p-4 sm:p-5 bg-white border border-[#E2DFD7] rounded-lg space-y-4">
            {/* Row 1: Demographic Segment Tabs + Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFECE6] rounded-md">
                {(['all', 'new', 'sale'] as AudienceSegment[]).map(
                  (segKey) => {
                    const isActive = segment === segKey;
                    return (
                      <button
                        key={segKey}
                        type="button"
                        onClick={() => setSegment(segKey)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? segKey === 'sale'
                              ? 'bg-[#B82925] text-white'
                              : 'bg-white text-[#141413] shadow-xs'
                            : 'text-[#4A4843] hover:text-[#141413]'
                        }`}
                      >
                        {copy.catalog.segments[segKey]}
                      </button>
                    );
                  }
                )}
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search
                  className="w-4 h-4 text-[#65635E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.catalog.searchPlaceholder}
                  aria-label={copy.catalog.searchPlaceholder}
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F8F8F6] border border-[#E2DFD7] rounded-md text-[#141413] placeholder:text-[#8A8780] focus:outline-none focus:bg-white focus:border-[#141413]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Qidiruvni tozalash"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#65635E] hover:text-[#141413] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Row 2: Subcategory Tabs + Size & Sort Controls */}
            <div className="pt-3.5 border-t border-[#F0EDE6] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    'all',
                    'outerwear',
                    'denim',
                    'casual',
                  ] as ProductCategory[]
                ).map((catKey) => {
                  const isActive = category === catKey;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => setCategory(catKey)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#141413] text-white border-[#141413]'
                          : 'bg-[#F8F8F6] text-[#4A4843] border-[#E2DFD7] hover:border-[#141413] hover:text-[#141413]'
                      }`}
                    >
                      {copy.catalog.categories[catKey]}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <div className="inline-flex items-center gap-1.5 text-xs text-[#65635E]">
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <select
                    aria-label={copy.catalog.sizeLabel}
                    value={sizeFilter}
                    onChange={(e) => setSizeFilter(e.target.value)}
                    className="px-3 py-2 text-xs font-medium bg-[#F8F8F6] border border-[#E2DFD7] rounded-md text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
                  >
                    <option value="all">{copy.catalog.allSizes}</option>
                    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                      <option key={sz} value={sz}>
                        {copy.catalog.sizeLabel}: {sz}
                      </option>
                    ))}
                  </select>
                </div>

                <select
                  aria-label="Saralash"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 text-xs font-medium bg-[#F8F8F6] border border-[#E2DFD7] rounded-md text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
                >
                  <option value="popular">{copy.catalog.sortPopular}</option>
                  <option value="newest">{copy.catalog.sortNewest}</option>
                  <option value="price_asc">{copy.catalog.sortPriceAsc}</option>
                  <option value="price_desc">{copy.catalog.sortPriceDesc}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="mt-5 flex items-center justify-between text-xs text-[#65635E]">
            <p className="tabular-nums">
              <strong className="font-semibold text-[#141413]">
                {filteredProducts.length}
              </strong>{' '}
              {copy.catalog.foundCount}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="font-medium text-[#B82925] hover:underline underline-offset-4 cursor-pointer"
              >
                {copy.catalog.resetFilters}
              </button>
            )}
          </div>

          {/* 3-Column Product Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="mt-6 py-16 px-6 text-center bg-white border border-[#E2DFD7] rounded-lg">
              <h3 className="font-display text-lg font-semibold text-[#141413]">
                {copy.catalog.emptyTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#65635E] max-w-[40ch] mx-auto">
                {copy.catalog.emptyDesc}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 px-5 py-2.5 text-xs font-semibold text-white bg-[#141413] rounded-md hover:bg-[#2B2A28] cursor-pointer"
              >
                {copy.catalog.resetFilters}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  copy={copy.catalog}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onOpenDetail={(prod, colorId) =>
                    setActiveProductState({ product: prod, colorId })
                  }
                  onQuickAdd={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Uzbekistan Store Locator */}
        <StoreLocatorSection lang={lang} copy={copy.stores} settings={settings} />
      </main>

      <Footer
        lang={lang}
        copy={copy}
        settings={settings}
        onSelectSegment={handleSelectSegmentAndScroll}
        onSelectCategory={handleSelectCategoryAndScroll}
        onOpenInfo={setInfoModalType}
        onChangeLang={setLang}
        onOpenAdmin={navigateToAdmin}
      />

      {/* Product Detail Modal */}
      {activeProductState && (
        <ProductDetailModal
          product={activeProductState.product}
          initialColorId={activeProductState.colorId}
          lang={lang}
          copy={copy}
          isWishlisted={wishlist.includes(activeProductState.product.id)}
          onClose={() => setActiveProductState(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {/* Slide-Over Shopping Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        products={products}
        settings={settings}
        items={cart}
        lang={lang}
        copy={copy}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />

      {/* Slide-Over Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        products={products}
        wishlistIds={wishlist}
        lang={lang}
        copy={copy}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
        onOpenProduct={(prod) =>
          setActiveProductState({ product: prod, colorId: prod.colors[0].id })
        }
      />

      {/* Informational Modal (Delivery, Returns, Size Guide) */}
      <InfoModal
        type={infoModalType}
        lang={lang}
        copy={copy.infoModal}
        onClose={() => setInfoModalType(null)}
      />

      {/* Mobile Sticky Action Bar (appears after scrolling past hero CTA) */}
      {showMobileBar && !isCartOpen && !isWishlistOpen && !activeProductState && !infoModalType && (
        <nav
          aria-label={lang === 'uz' ? 'Tezkor harakatlar' : 'Быстрые действия'}
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-t border-[#E5E5E3] px-4 py-2.5 flex items-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ts-btn flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 text-xs font-semibold text-white bg-[#111111] rounded-md"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>
              {copy.nav.bag} ({totalCartCount})
            </span>
          </button>
          <a
            href={`tel:${settings.phoneDisplay.replace(/\s+/g, '')}`}
            className="ts-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 text-xs font-semibold text-[#111111] bg-white border border-[#D4D4D0] rounded-md"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'uz' ? 'Qo‘ng‘iroq' : 'Позвонить'}</span>
          </a>
        </nav>
      )}
    </div>
  );
}
