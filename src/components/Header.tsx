import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { AudienceSegment, Language, Product, ProductCategory, SiteSettings } from '../types/store';

interface HeaderProps {
  lang: Language;
  copy: TranslationCopy['nav'];
  products: Product[];
  settings: SiteSettings;
  currencyLabel: string;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onSelectSegment: (segment: AudienceSegment) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  onScrollToStores: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  copy,
  products,
  settings,
  currencyLabel,
  cartCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectSegment,
  onSelectCategory,
  onSelectProduct,
  onScrollToStores,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => {
        if (!p.inStock) return false;
        const hay = `${p.nameUz} ${p.nameRu} ${p.sku} ${p.descriptionUz} ${p.descriptionRu}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 5);
  }, [searchQuery, products]);

  const handleNavSegment = (segment: AudienceSegment) => {
    setMobileMenuOpen(false);
    onSelectSegment(segment);
  };

  const handleNavCategory = (category: ProductCategory) => {
    setMobileMenuOpen(false);
    onSelectCategory(category);
  };

  const handleStoresClick = () => {
    setMobileMenuOpen(false);
    onScrollToStores();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    onSearchSubmit();
  };

  const showDropdown = searchFocused && searchQuery.trim().length > 0;
  const announcement = lang === 'uz' ? settings.announcementUz : settings.announcementRu;

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E5E5E3]">
      {announcement && (
        <div className="bg-[#141413] text-white text-[11px] font-medium text-center px-4 py-1.5 tracking-wide">
          {announcement}
        </div>
      )}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: HUSRAV WEAR BE CONFIDENT Wordmark */}
        <a
          href="#top"
          className="flex flex-col justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111111] leading-none">
            {settings.brandTitle}
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.26em] uppercase text-[#666664] leading-none">
            {settings.brandSlogan}
          </span>
        </a>

        {/* Zone 2: Concise single-line men's catalog navigation */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A4843]"
        >
          <button
            type="button"
            onClick={() => handleNavSegment('new')}
            className="ts-link hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {copy.newArrivals}
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('outerwear')}
            className="ts-link hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {copy.outerwear}
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('casual')}
            className="ts-link hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {copy.casual}
          </button>
          <button
            type="button"
            onClick={() => handleNavSegment('sale')}
            className="ts-link hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {copy.sale}
          </button>
          <button
            type="button"
            onClick={handleStoresClick}
            className="ts-link hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {copy.stores}
          </button>
        </nav>

        {/* Zone 3: Header Search + Bag + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Desktop & Tablet Inline Search with Live Results Dropdown */}
          <div ref={searchContainerRef} className="relative hidden sm:block w-48 md:w-56 xl:w-64">
            <form onSubmit={handleFormSubmit} className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#65635E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="w-full h-10 pl-8.5 pr-7 text-xs bg-white border border-[#D9D7D0] rounded-md text-[#111111] placeholder:text-[#8A8780] focus:outline-none focus:border-[#111111] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Tozalash"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#65635E] hover:text-[#111111] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </form>

            {showDropdown && (
              <div className="absolute right-0 mt-1.5 w-80 bg-white border border-[#E2DFD7] rounded-lg shadow-lg overflow-hidden z-50">
                {quickMatches.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-[#666664]">{copy.searchNoMatch}</p>
                ) : (
                  <ul className="divide-y divide-[#F0EDE6]">
                    {quickMatches.map((prod) => {
                      const title = lang === 'uz' ? prod.nameUz : prod.nameRu;
                      return (
                        <li key={prod.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              onSelectProduct(prod);
                            }}
                            className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                          >
                            {prod.image && (
                              <img
                                src={prod.image}
                                alt={title}
                                className="w-10 h-10 object-contain bg-[#F4F4F2] rounded-sm shrink-0"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-[#111111] truncate">
                                {title}
                              </p>
                              <p className="text-[11px] text-[#666664] tabular-nums">
                                {prod.sku} · {formatPrice(prod.price, currencyLabel)}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="ts-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2B2B2A] whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{copy.bag}</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menyuni ochish"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#141413] border border-[#E2DFD7] rounded-md hover:bg-[#EFECE6] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer (with Search) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2DFD7] bg-[#F8F8F6] px-4 py-4 space-y-2">
          <form onSubmit={handleFormSubmit} className="relative pb-2">
            <Search
              className="w-4 h-4 text-[#65635E] absolute left-3 top-1/2 -translate-y-[calc(50%+4px)] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full h-11 pl-9 pr-8 text-sm bg-white border border-[#D9D7D0] rounded-md text-[#111111] placeholder:text-[#8A8780] focus:outline-none focus:border-[#111111]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Tozalash"
                className="absolute right-2.5 top-1/2 -translate-y-[calc(50%+4px)] p-1 text-[#65635E] hover:text-[#111111]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          <button
            type="button"
            onClick={() => handleNavSegment('all')}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#EFECE6] rounded-md"
          >
            {copy.all}
          </button>
          <button
            type="button"
            onClick={() => handleNavSegment('new')}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#EFECE6] rounded-md"
          >
            {copy.newArrivals}
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('outerwear')}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#EFECE6] rounded-md"
          >
            {copy.outerwear}
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('casual')}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#EFECE6] rounded-md"
          >
            {copy.casual}
          </button>
          <button
            type="button"
            onClick={() => handleNavSegment('sale')}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#EFECE6] rounded-md"
          >
            {copy.sale}
          </button>
          <button
            type="button"
            onClick={handleStoresClick}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#141413] hover:bg-[#EFECE6] rounded-md"
          >
            {copy.stores}
          </button>
        </div>
      )}
    </header>
  );
};
