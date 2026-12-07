import React from 'react';
import { X } from 'lucide-react';
import { SIZE_CHART } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { Language } from '../types/store';

export type InfoModalType = 'delivery' | 'returns' | 'sizeGuide' | null;

interface InfoModalProps {
  type: InfoModalType;
  lang: Language;
  copy: TranslationCopy['infoModal'];
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, lang, copy, onClose }) => {
  if (!type) return null;

  const title =
    type === 'delivery'
      ? copy.deliveryTitle
      : type === 'returns'
        ? copy.returnsTitle
        : copy.sizeGuideTitle;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E2DFD7] rounded-lg p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-[#141413]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-[#EFECE6] text-[#141413] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {type === 'sizeGuide' ? (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm text-left tabular-nums">
              <thead>
                <tr className="border-b border-[#E2DFD7] text-[#65635E]">
                  <th className="py-2 pr-4 font-medium">Size</th>
                  <th className="py-2 pr-4 font-medium">
                    {lang === 'uz' ? "Ko'krak (sm)" : 'Грудь (см)'}
                  </th>
                  <th className="py-2 pr-4 font-medium">
                    {lang === 'uz' ? 'Bel (sm)' : 'Талия (см)'}
                  </th>
                  <th className="py-2 font-medium">
                    {lang === 'uz' ? "Bo'ksa (sm)" : 'Бедра (см)'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE6] text-[#141413]">
                {SIZE_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="py-2.5 pr-4 font-semibold">{row.size}</td>
                    <td className="py-2.5 pr-4">{row.chest}</td>
                    <td className="py-2.5 pr-4">{row.waist}</td>
                    <td className="py-2.5">{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm text-[#4A4843] leading-relaxed">
            {(type === 'delivery' ? copy.deliveryBody : copy.returnsBody).map(
              (paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              )
            )}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#141413] rounded-md hover:bg-[#2B2A28] cursor-pointer"
          >
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
};
