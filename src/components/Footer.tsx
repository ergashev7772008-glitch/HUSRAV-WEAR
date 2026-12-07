import React from 'react';
import { TranslationCopy } from '../data/i18n';
import { AudienceSegment, Language, ProductCategory, SiteSettings } from '../types/store';
import { InfoModalType } from './InfoModal';

interface FooterProps {
  lang: Language;
  copy: TranslationCopy;
  settings: SiteSettings;
  onSelectSegment: (segment: AudienceSegment) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenInfo: (type: InfoModalType) => void;
  onChangeLang: (lang: Language) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  copy,
  settings,
  onSelectSegment,
  onSelectCategory,
  onOpenInfo,
  onChangeLang,
  onOpenAdmin,
}) => {
  return (
    <footer className="bg-[#141413] text-[#F8F8F6] border-t border-[#2A2927]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div>
            <p className="font-display text-xl font-bold tracking-tight">{settings.brandTitle}</p>
            <p className="mt-0.5 text-[10px] font-semibold tracking-[0.26em] uppercase text-[#B5B2AA]">
              {settings.brandSlogan}
            </p>
            <p className="mt-3 text-xs text-[#B5B2AA] leading-relaxed max-w-[30ch]">
              {copy.footer.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-1 p-1 bg-[#22211F] rounded-md">
              <button
                type="button"
                onClick={() => onChangeLang('uz')}
                className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                  lang === 'uz'
                    ? 'bg-white text-[#141413]'
                    : 'text-[#B5B2AA] hover:text-white'
                }`}
              >
                O&apos;zbekcha
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ru')}
                className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                  lang === 'ru'
                    ? 'bg-white text-[#141413]'
                    : 'text-[#B5B2AA] hover:text-white'
                }`}
              >
                Русский
              </button>
            </div>
          </div>

          {/* Men's Catalog Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A968E]">
              {copy.footer.catalogTitle}
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D8D5CD]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('new')}
                  className="ts-link hover:text-white transition-colors cursor-pointer"
                >
                  {copy.nav.newArrivals}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('outerwear')}
                  className="ts-link hover:text-white transition-colors cursor-pointer"
                >
                  {copy.nav.outerwear}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('casual')}
                  className="ts-link hover:text-white transition-colors cursor-pointer"
                >
                  {copy.nav.casual}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectSegment('sale')}
                  className="ts-link hover:text-white transition-colors cursor-pointer"
                >
                  {copy.catalog.segments.sale}
                </button>
              </li>
            </ul>
          </div>

          {/* Service Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A968E]">
              {copy.footer.serviceTitle}
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D8D5CD]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('delivery')}
                  className="ts-link hover:text-white transition-colors cursor-pointer text-left"
                >
                  {copy.footer.deliveryLink}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('returns')}
                  className="ts-link hover:text-white transition-colors cursor-pointer text-left"
                >
                  {copy.footer.returnsLink}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('sizeGuide')}
                  className="ts-link hover:text-white transition-colors cursor-pointer text-left"
                >
                  {copy.footer.sizeGuideLink}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A968E]">
              {copy.footer.contactTitle}
            </h3>
            <div className="mt-3.5 space-y-2 text-sm text-[#D8D5CD]">
              <p className="tabular-nums font-semibold text-white">
                <a href={`tel:${settings.phoneDisplay.replace(/\s+/g, '')}`} className="ts-link">
                  {settings.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#B5B2AA]">
                {lang === 'uz' ? 'Toshkent shahri' : 'г. Ташкент'}
              </p>
              <p className="text-xs text-[#B5B2AA] tabular-nums">
                {lang === 'uz' ? `Har kuni: ${settings.storeHours}` : `Ежедневно: ${settings.storeHours}`}
              </p>
              <p className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={settings.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-link text-xs font-medium text-white hover:text-[#D8D5CD]"
                >
                  {copy.footer.mapLink}
                </a>
                <a
                  href={settings.instagramReelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-link text-xs font-medium text-white hover:text-[#D8D5CD]"
                >
                  {settings.instagramHandle}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Architectural Wide Wordmark Lockup */}
        <div
          aria-hidden="true"
          className="mt-10 pt-8 border-t border-[#2A2927] overflow-hidden select-none text-center"
        >
          <p className="font-display font-bold tracking-[-0.03em] text-[#F8F8F6]/12 text-[clamp(2.2rem,9vw,7.5rem)] leading-[0.88] whitespace-nowrap">
            {settings.brandTitle}
          </p>
          <p className="mt-2 font-display font-semibold tracking-[0.38em] text-[#F8F8F6]/20 text-[clamp(0.65rem,1.4vw,1.1rem)] uppercase">
            {settings.brandSlogan}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-[#2A2927] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8A82]">
          <p>{copy.footer.rights}</p>
          <div className="flex items-center gap-4">
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onOpenAdmin();
              }}
              className="ts-link text-xs text-[#B5B2AA] hover:text-white cursor-pointer"
            >
              Admin panel
            </a>
            <span aria-hidden="true">·</span>
            <p>husravwear.uz</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
