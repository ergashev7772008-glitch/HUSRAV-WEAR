import React, { useState } from 'react';
import { GarmentSilhouette } from '../types/store';

interface ProductVisualProps {
  image?: string;
  alt: string;
  silhouette: GarmentSilhouette;
  activeHex: string;
  sku: string;
  className?: string;
}

function GarmentPlateSvg({
  silhouette,
  hex,
}: {
  silhouette: GarmentSilhouette;
  hex: string;
}) {
  const strokeColor = '#1C1B19';
  const fillTone = hex;

  if (silhouette === 'trousers' || silhouette === 'denim') {
    return (
      <svg
        viewBox="0 0 240 200"
        className="w-full h-full max-w-[210px] max-h-[175px] drop-shadow-sm"
        aria-hidden="true"
      >
        <path
          d="M78 24 L162 24 L174 176 L132 176 L120 82 L108 176 L66 176 Z"
          fill={fillTone}
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="78" y1="38" x2="162" y2="38" stroke={strokeColor} strokeWidth="1.5" strokeOpacity="0.45" />
        <line x1="120" y1="24" x2="120" y2="62" stroke={strokeColor} strokeWidth="1.5" strokeOpacity="0.45" />
        <line x1="96" y1="38" x2="92" y2="174" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.3" />
        <line x1="144" y1="38" x2="148" y2="174" stroke={strokeColor} strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.3" />
      </svg>
    );
  }

  // Default refined knitwear / cardigan / jacket silhouette
  return (
    <svg
      viewBox="0 0 240 200"
      className="w-full h-full max-w-[210px] max-h-[175px] drop-shadow-sm"
      aria-hidden="true"
    >
      <path
        d="M88 28 L104 22 L120 34 L136 22 L152 28 L194 62 L176 154 L154 148 L158 82 L158 174 L82 174 L82 82 L86 148 L64 154 L46 62 Z"
        fill={fillTone}
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M98 24 L120 46 L142 24" fill="none" stroke={strokeColor} strokeWidth="1.8" />
      <line x1="82" y1="164" x2="158" y2="164" stroke={strokeColor} strokeWidth="1.4" strokeOpacity="0.35" />
    </svg>
  );
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  alt,
  silhouette,
  activeHex,
  sku,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    const isStudioPortrait =
      image.startsWith('/assets/hero/') ||
      image.includes('winter_') ||
      image.includes('shirt_');
    const isLookbookPortrait =
      image.startsWith('/assets/products/') ||
      image.startsWith('/assets/aistudio/');
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${
          isStudioPortrait ? 'bg-white' : 'bg-[#F5F5F3]'
        } ${className}`}
      >
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full ts-card-img ${
            isStudioPortrait
              ? 'object-contain object-center'
              : isLookbookPortrait
                ? 'object-cover object-top'
                : 'object-cover object-center'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F5F5F3] flex flex-col items-center justify-center p-6 ${className}`}
    >
      <div className="relative z-10 flex items-center justify-center w-full h-full ts-card-img">
        <GarmentPlateSvg silhouette={silhouette} hex={activeHex} />
      </div>
      <span className="relative z-10 mt-1 text-[11px] font-medium tracking-wider uppercase text-[#65635E] tabular-nums">
        {sku}
      </span>
    </div>
  );
};
