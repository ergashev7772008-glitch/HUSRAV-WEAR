import React from 'react';
import { Clock, ExternalLink, MapPin, Phone, Truck } from 'lucide-react';
import { STORE_BRANCHES } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { Language, SiteSettings } from '../types/store';

interface StoreLocatorSectionProps {
  lang: Language;
  copy: TranslationCopy['stores'];
  settings: SiteSettings;
}

export const StoreLocatorSection: React.FC<StoreLocatorSectionProps> = ({
  lang,
  copy,
  settings,
}) => {
  const branch = STORE_BRANCHES[0];
  const phoneTel = `tel:${settings.phoneDisplay.replace(/\s+/g, '')}`;

  return (
    <section id="stores" className="border-t border-[#E5E5E3] bg-[#F3F3F2] py-14 lg:py-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4A4A48] max-w-[56ch]">
              {copy.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#111111] tabular-nums">
            <span>{copy.metricsBranch}</span>
            <span className="text-[#C4C4C0]" aria-hidden="true">
              ·
            </span>
            <span>{copy.metricsDelivery}</span>
            <span className="text-[#C4C4C0]" aria-hidden="true">
              ·
            </span>
            <span>{copy.metricsQuality}</span>
          </div>
        </div>

        {/* Toshkent Flagship Location & Delivery Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Flagship Store Card */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5E3] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#B82925]">
                {lang === 'uz' ? branch.cityUz : branch.cityRu}
              </p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#111111]">
                {branch.name}
              </h3>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-[#4A4A48] leading-relaxed">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#666664]" aria-hidden="true" />
                <span>{lang === 'uz' ? branch.addressUz : branch.addressRu}</span>
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#F0F0EE] text-sm text-[#4A4A48]">
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Clock className="w-4 h-4 shrink-0 text-[#666664]" aria-hidden="true" />
                  <span>
                    {copy.hoursLabel}: <strong className="font-semibold text-[#111111]">{settings.storeHours}</strong>
                  </span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 shrink-0 text-[#666664]" aria-hidden="true" />
                  <a
                    href={phoneTel}
                    className="ts-link font-semibold text-[#111111]"
                  >
                    {settings.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#F0F0EE] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-[#666664]">
                {copy.fittingAvailable}
              </span>
              <a
                href={settings.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ts-btn group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2B2B2A] whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{copy.openMap}</span>
                <ExternalLink className="ts-arrow w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Tashkent Courier & Contact Info Card */}
          <div className="lg:col-span-5 bg-white border border-[#E5E5E3] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#666664]">
                <Truck className="w-4 h-4 text-[#111111]" aria-hidden="true" />
                <span>{copy.metricsBranch}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#111111]">
                {copy.deliveryCardTitle}
              </h3>
              <p className="mt-3 text-sm text-[#4A4A48] leading-relaxed">
                {copy.deliveryCardDesc}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#F0F0EE] space-y-3">
              <p className="text-xs text-[#666664] leading-relaxed">
                {copy.pickupNote}
              </p>
              <a
                href={phoneTel}
                className="ts-link inline-flex items-center gap-2 text-sm font-semibold text-[#111111] tabular-nums py-1"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{settings.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
