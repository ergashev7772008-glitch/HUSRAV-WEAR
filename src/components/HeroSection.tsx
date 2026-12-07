import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Pause,
  Phone,
  Play,
  Search,
  X,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { AudienceSegment, Language, ProductCategory, SiteSettings } from '../types/store';

interface HeroSectionProps {
  lang: Language;
  heroCopy: TranslationCopy['hero'];
  trustCopy: TranslationCopy['trust'];
  settings: SiteSettings;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onBrowseCatalog: (segment?: AudienceSegment) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onScrollToStores: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  heroCopy,
  trustCopy,
  settings,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onBrowseCatalog,
  onSelectCategory,
  onScrollToStores,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    setProgress(0);
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    if (isPlaying) {
      el.play().catch(() => {
        // Ignore autoplay restriction if triggered before gesture
      });
    } else {
      el.pause();
    }
  }, [activeIndex, isPlaying]);

  const goToSlide = (nextIdx: number, dir: 1 | -1) => {
    setDirection(dir);
    setProgress(0);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    goToSlide(prevIdx, -1);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % HERO_SLIDES.length;
    goToSlide(nextIdx, 1);
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const activeTitle = lang === 'uz' ? activeSlide.titleUz : activeSlide.titleRu;
  const activeSubtitle = lang === 'uz' ? activeSlide.subtitleUz : activeSlide.subtitleRu;
  const slideCounter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    HERO_SLIDES.length
  ).padStart(2, '0')}`;

  return (
    <section id="top" className="border-b border-[#E5E5E3] bg-[#FAFAFA]">
      {/* Editorial Hero Video Campaign Stage */}
      <div className="relative w-full bg-[#F4F4F2] overflow-hidden border-b border-[#E5E5E3]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[560px] lg:min-h-[650px]">
          {/* Left Architectural Editorial Typography, Search & Controls */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-13 flex flex-col justify-between z-10 order-2 lg:order-1">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs font-semibold tracking-wider uppercase text-[#666664]"
              >
                {(lang === 'uz' ? settings.heroEyebrowUz : settings.heroEyebrowRu) || heroCopy.eyebrow}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#111111] leading-[1.02]"
              >
                {settings.brandTitle || heroCopy.title}
                <span className="block mt-1.5 text-lg sm:text-xl lg:text-2xl font-semibold tracking-[0.26em] text-[#4A4A48] uppercase">
                  {settings.brandSlogan || heroCopy.slogan}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 text-sm sm:text-base text-[#4A4A48] leading-relaxed max-w-[46ch]"
              >
                {(lang === 'uz' ? settings.heroSubtitleUz : settings.heroSubtitleRu) || heroCopy.subtitle}
              </motion.p>

              {/* Inline Hero Search Field */}
              <motion.form
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleHeroSearch}
                className="mt-5 flex items-center gap-2 max-w-lg"
              >
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#65635E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={heroCopy.searchPlaceholder}
                    aria-label={heroCopy.searchPlaceholder}
                    className="w-full h-11 pl-10 pr-8 text-sm bg-white border border-[#D4D4D0] rounded-md text-[#111111] placeholder:text-[#8A8780] focus:outline-none focus:border-[#111111]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Tozalash"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#65635E] hover:text-[#111111] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="ts-btn h-11 px-4 text-xs font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2A2A28] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {heroCopy.searchSubmit}
                </button>
              </motion.form>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onBrowseCatalog('all')}
                  className="ts-btn group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2A2A28] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{heroCopy.primaryCta}</span>
                  <ArrowRight className="ts-arrow w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onScrollToStores}
                  className="ts-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#111111] bg-white border border-[#D4D4D0] rounded-md hover:border-[#111111] cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{heroCopy.secondaryCta}</span>
                </button>
                <a
                  href={`tel:${settings.phoneDisplay.replace(/\s+/g, '')}`}
                  className="ts-link inline-flex items-center gap-2 px-2 py-2.5 text-sm font-medium text-[#111111] hover:text-[#111111] whitespace-nowrap shrink-0 tabular-nums min-h-[44px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{settings.phoneDisplay}</span>
                </a>
              </motion.div>

              {/* Clean men's category entry points */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 pt-5 border-t border-[#E2E2DE] flex flex-wrap items-center gap-4 sm:gap-5 text-sm font-medium text-[#4A4A48]"
              >
                <button
                  type="button"
                  onClick={() => onBrowseCatalog('all')}
                  className="ts-link hover:text-[#111111] cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {heroCopy.quickAll}
                </button>
                <span className="text-[#C7C7C2]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCategory('outerwear')}
                  className="ts-link hover:text-[#111111] cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {heroCopy.quickOuterwear}
                </button>
                <span className="text-[#C7C7C2]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCategory('casual')}
                  className="ts-link hover:text-[#111111] cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {heroCopy.quickCasual}
                </button>
                <span className="text-[#C7C7C2]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => onBrowseCatalog('sale')}
                  className="ts-link hover:text-[#111111] cursor-pointer whitespace-nowrap shrink-0 py-1"
                >
                  {heroCopy.quickSale}
                </button>
              </motion.div>
            </div>

            {/* Active Individual Look Details & Playback Controls */}
            <div className="mt-7 pt-5 border-t border-[#E2E2DE] flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#666664] tabular-nums">
                  <span>{slideCounter}</span>
                  <span className="text-[#C7C7C2]" aria-hidden="true">
                    |
                  </span>
                  <span className="text-[#111111] truncate">{activeTitle}</span>
                </div>
                <p className="mt-0.5 text-xs text-[#666664] truncate">{activeSubtitle}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={lang === 'uz' ? 'Oldingi kadr' : 'Предыдущий образ'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D4D4D0] bg-white text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={
                    isPlaying
                      ? lang === 'uz'
                        ? 'Animatsiyani to‘xtatish'
                        : 'Пауза'
                      : lang === 'uz'
                        ? 'Animatsiyani davom ettirish'
                        : 'Воспроизвести'
                  }
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D4D4D0] bg-white text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={lang === 'uz' ? 'Keyingi kadr' : 'Следующий образ'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D4D4D0] bg-white text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={settings.instagramReelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 inline-flex items-center gap-1.5 px-3 h-9 text-xs font-medium text-[#111111] bg-white border border-[#D4D4D0] rounded-md hover:border-[#111111] transition-colors whitespace-nowrap"
                >
                  <span>{settings.instagramHandle}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Dedicated Campaign Video Reel Stage */}
          <div className="lg:col-span-6 relative h-[500px] sm:h-[580px] lg:h-auto lg:min-h-[650px] bg-[#111111] overflow-hidden order-1 lg:order-2 flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeSlide.id}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({
                    x: dir > 0 ? '10%' : '-10%',
                    opacity: 0,
                  }),
                  center: {
                    x: '0%',
                    opacity: 1,
                  },
                  exit: (dir: number) => ({
                    x: dir > 0 ? '-8%' : '8%',
                    opacity: 0,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.45, ease: 'easeOut' },
                }}
                className="absolute inset-0 flex items-center justify-center bg-[#111111]"
              >
                {/* Ambient blurred backdrop so vertical 9:16 reels fill cinema stage naturally */}
                <img
                  src={activeSlide.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-30 blur-2xl scale-110 pointer-events-none select-none"
                />

                <video
                  ref={videoRef}
                  src={activeSlide.video}
                  poster={activeSlide.image}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (v.duration > 0) {
                      setProgress(Math.min(1, v.currentTime / v.duration));
                    }
                  }}
                  onEnded={handleNext}
                  className="relative z-10 h-full w-auto max-w-full object-contain select-none shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            {/* Top subtle HUSRAV WEAR campaign watermark */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
              <span className="px-2.5 py-1 rounded bg-black/55 backdrop-blur-sm text-[11px] font-semibold tracking-[0.22em] uppercase text-white/95">
                {settings.brandTitle} · {settings.brandSlogan}
              </span>
              <span className="px-2.5 py-1 rounded bg-black/55 backdrop-blur-sm text-[11px] font-medium text-white/90 tabular-nums">
                {slideCounter}
              </span>
            </div>

            {/* Subtle left gradient edge into #F4F4F2 on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F4F4F2]/40 to-transparent z-20"
            />

            {/* Bottom video reel hairline progress indicators */}
            <div className="absolute bottom-4 inset-x-5 sm:inset-x-8 z-20 flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                const isDone = idx < activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx, idx >= activeIndex ? 1 : -1)}
                    aria-label={`${idx + 1}: ${lang === 'uz' ? slide.titleUz : slide.titleRu}`}
                    className="group flex-1 py-2 cursor-pointer focus:outline-none"
                  >
                    <div className="h-[3px] w-full bg-white/30 overflow-hidden rounded-[1px]">
                      <div
                        className="h-full bg-white transition-[width] duration-150 ease-linear"
                        style={{
                          width: isDone ? '100%' : isCurrent ? `${Math.round(progress * 100)}%` : '0%',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Service & Trust Strip */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E5E5E3] rounded-lg bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E3]">
          <div className="p-5">
            <h2 className="text-sm font-semibold text-[#111111]">{trustCopy.fittingTitle}</h2>
            <p className="mt-1 text-xs text-[#666664] leading-relaxed">{trustCopy.fittingDesc}</p>
          </div>
          <div className="p-5">
            <h2 className="text-sm font-semibold text-[#111111]">{trustCopy.deliveryTitle}</h2>
            <p className="mt-1 text-xs text-[#666664] leading-relaxed">{trustCopy.deliveryDesc}</p>
          </div>
          <div className="p-5">
            <h2 className="text-sm font-semibold text-[#111111]">{trustCopy.returnsTitle}</h2>
            <p className="mt-1 text-xs text-[#666664] leading-relaxed">{trustCopy.returnsDesc}</p>
          </div>
          <div className="p-5">
            <h2 className="text-sm font-semibold text-[#111111]">{trustCopy.craftTitle}</h2>
            <p className="mt-1 text-xs text-[#666664] leading-relaxed">{trustCopy.craftDesc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
