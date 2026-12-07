import React, { useState } from 'react';
import { Check, Heart, Plus } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { Language, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  lang: Language;
  copy: TranslationCopy['catalog'];
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product, selectedColorId: string) => void;
  onQuickAdd: (product: Product, size: string, colorId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  copy,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
}) => {
  const [selectedColorId, setSelectedColorId] = useState(product.colors[0].id);
  const [justAdded, setJustAdded] = useState(false);

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  const productName = lang === 'uz' ? product.nameUz : product.nameRu;
  const productDescription = lang === 'uz' ? product.descriptionUz : product.descriptionRu;
  const categoryLabel = copy.categories[product.category];
  const discountPct = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.sizes.includes('M')
      ? 'M'
      : product.sizes[0];
    onQuickAdd(product, defaultSize, activeColor.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="ts-card group flex flex-col bg-white border border-[#E5E5E3] rounded-lg overflow-hidden">
      {/* 4:3 Studio Visual */}
      <div
        onClick={() => onOpenDetail(product, activeColor.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(product, activeColor.id);
          }
        }}
        className="relative aspect-[4/3] w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#111111]"
      >
        <ProductVisual
          image={product.image}
          alt={productName}
          silhouette={product.silhouette}
          activeHex={activeColor.hex}
          sku={product.sku}
        />

        {/* Maximum 1 subtle unboxed text indicator */}
        {discountPct > 0 ? (
          <span className="absolute top-3 left-3 text-xs font-semibold tracking-wide text-[#B82925] bg-white/95 px-2 py-0.5 rounded-sm tabular-nums">
            -{discountPct}%
          </span>
        ) : product.isNew ? (
          <span className="absolute top-3 left-3 text-xs font-semibold tracking-wide text-[#111111] bg-white/95 px-2 py-0.5 rounded-sm">
            {copy.newTag}
          </span>
        ) : null}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={productName}
          className="ts-btn absolute top-2.5 right-2.5 w-11 h-11 flex items-center justify-center rounded-md bg-white/95 text-[#111111] hover:bg-white cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-[#B82925] text-[#B82925]' : 'text-[#4A4A48]'
            }`}
          />
        </button>
      </div>

      {/* Consistent Card Metadata */}
      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-[#666664]">
          <span>HUSRAV WEAR</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{categoryLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product, activeColor.id)}
          className="ts-link mt-1.5 w-fit max-w-full text-left text-base font-semibold text-[#111111] group-hover:text-[#111111] cursor-pointer line-clamp-1"
        >
          {productName}
        </button>

        <p className="mt-2 text-xs text-[#666664] leading-relaxed line-clamp-2">
          {productDescription}
        </p>

        {/* Price & Actions aligned cleanly at bottom */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#F0F0EE]">
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold text-[#111111] tabular-nums">
              {formatPrice(product.price, copy.currency)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-[#666664] line-through tabular-nums">
                {formatPrice(product.oldPrice, copy.currency)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDetail(product, activeColor.id)}
              className="ts-btn px-3 py-2 text-xs font-medium text-[#111111] border border-[#D4D4D0] rounded-md hover:border-[#111111] cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {copy.quickView}
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`ts-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                justAdded
                  ? 'bg-[#2E6F40] text-white'
                  : 'bg-[#111111] text-white hover:bg-[#2B2B2A]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.addedNotice}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.addToBag}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
