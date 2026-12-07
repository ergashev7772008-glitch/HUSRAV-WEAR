import React, { useState } from 'react';
import { Check, Heart, Ruler, X } from 'lucide-react';
import { SIZE_CHART, formatPrice } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { Language, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product;
  initialColorId: string;
  lang: Language;
  copy: TranslationCopy;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, colorId: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialColorId,
  lang,
  copy,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedColorId, setSelectedColorId] = useState(
    product.colors.some((c) => c.id === initialColorId)
      ? initialColorId
      : product.colors[0].id
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [added, setAdded] = useState(false);

  const [showVideo, setShowVideo] = useState(false);

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const name = lang === 'uz' ? product.nameUz : product.nameRu;
  const description = lang === 'uz' ? product.descriptionUz : product.descriptionRu;
  const composition = lang === 'uz' ? product.compositionUz : product.compositionRu;
  const care = lang === 'uz' ? product.careUz : product.careRu;

  const handleAdd = () => {
    onAddToCart(product, selectedSize, activeColor.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={name}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F8F8F6] border border-[#E2DFD7] rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.infoModal.close}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-md bg-white/95 border border-[#E2DFD7] text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Studio Gallery */}
          <div className="relative md:col-span-6 bg-[#ECE8DF] border-b md:border-b-0 md:border-r border-[#E2DFD7] min-h-[320px] md:min-h-[480px] flex flex-col">
            <div className="flex-1 aspect-[4/3] md:aspect-auto relative bg-[#111111]">
              {showVideo && product.video ? (
                <video
                  src={product.video}
                  poster={product.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="w-full h-full object-contain bg-[#111111]"
                />
              ) : (
                <ProductVisual
                  image={product.image}
                  alt={name}
                  silhouette={product.silhouette}
                  activeHex={activeColor.hex}
                  sku={product.sku}
                />
              )}
            </div>
            {product.video && (
              <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 bg-white/95 border border-[#E2DFD7] rounded-md p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setShowVideo(false)}
                  className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                    !showVideo ? 'bg-[#141413] text-white' : 'text-[#141413] hover:bg-[#EFECE6]'
                  }`}
                >
                  {lang === 'uz' ? 'Rasm' : 'Фото'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                    showVideo ? 'bg-[#141413] text-white' : 'text-[#141413] hover:bg-[#EFECE6]'
                  }`}
                >
                  {lang === 'uz' ? 'Video' : 'Видео'}
                </button>
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#65635E] uppercase tracking-wider">
                <span>HUSRAV WEAR</span>
                <span aria-hidden="true">·</span>
                <span>{copy.catalog.categories[product.category]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{copy.pdp.sku}: {product.sku}</span>
              </div>

              <h2 className="mt-2 font-display text-2xl sm:text-[26px] font-semibold text-[#141413] leading-snug pr-8">
                {name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-xl font-semibold text-[#141413] tabular-nums">
                  {formatPrice(product.price, copy.catalog.currency)}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-[#8A8780] line-through tabular-nums">
                    {formatPrice(product.oldPrice, copy.catalog.currency)}
                  </span>
                )}
                <span className="ml-auto text-xs font-medium text-[#2E6F40]">
                  {copy.catalog.inStock}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#4A4843] leading-relaxed">
                {description}
              </p>

              {/* Color Selector */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wide text-[#65635E]">
                    {copy.pdp.color}:{' '}
                    <span className="text-[#141413] normal-case font-medium">
                      {lang === 'uz' ? activeColor.nameUz : activeColor.nameRu}
                    </span>
                  </span>
                </div>
                {product.colors.length > 1 && (
                  <div className="mt-2.5 flex items-center gap-2.5">
                    {product.colors.map((color) => {
                      const isSelected = color.id === activeColor.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => setSelectedColorId(color.id)}
                          aria-label={lang === 'uz' ? color.nameUz : color.nameRu}
                          className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
                            isSelected
                              ? 'ring-2 ring-[#141413] ring-offset-2 border-white scale-105'
                              : 'border-[#CFCAC0] hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Size Selector */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#65635E]">
                    {copy.pdp.size}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#B82925] underline underline-offset-4 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.pdp.sizeGuideToggle}</span>
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isActive = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[46px] h-10 px-3 text-xs font-semibold rounded-md border transition-colors cursor-pointer tabular-nums ${
                          isActive
                            ? 'bg-[#141413] text-white border-[#141413]'
                            : 'bg-white text-[#141413] border-[#DFDBD2] hover:border-[#141413]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {showSizeGuide && (
                  <div className="mt-4 p-3.5 bg-[#F8F8F6] border border-[#E2DFD7] rounded-md">
                    <p className="text-xs font-semibold text-[#141413] mb-2">
                      {copy.pdp.sizeGuideTitle}
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left tabular-nums">
                        <thead>
                          <tr className="border-b border-[#E2DFD7] text-[#65635E]">
                            <th className="py-1.5 pr-3 font-medium">Size</th>
                            <th className="py-1.5 pr-3 font-medium">
                              {lang === 'uz' ? "Ko'krak" : 'Грудь'}
                            </th>
                            <th className="py-1.5 pr-3 font-medium">
                              {lang === 'uz' ? 'Bel' : 'Талия'}
                            </th>
                            <th className="py-1.5 font-medium">
                              {lang === 'uz' ? "Bo'ksa" : 'Бедра'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#ECE8DF] text-[#141413]">
                          {SIZE_CHART.map((row) => (
                            <tr key={row.size}>
                              <td className="py-1.5 pr-3 font-semibold">{row.size}</td>
                              <td className="py-1.5 pr-3">{row.chest}</td>
                              <td className="py-1.5 pr-3">{row.waist}</td>
                              <td className="py-1.5">{row.hips}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* Material & Care */}
              <div className="mt-6 pt-5 border-t border-[#EFECE6] space-y-2 text-xs text-[#4A4843]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#65635E]">{copy.pdp.composition}</span>
                  <span className="font-medium text-[#141413] text-right">{composition}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#65635E]">{copy.pdp.care}</span>
                  <span className="font-medium text-[#141413] text-right">{care}</span>
                </div>
              </div>
            </div>

            {/* Buy Actions */}
            <div className="mt-7 pt-5 border-t border-[#E2DFD7]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md transition-colors cursor-pointer min-h-[46px] ${
                    added
                      ? 'bg-[#2E6F40] text-white'
                      : 'bg-[#141413] text-white hover:bg-[#2B2A28]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.catalog.addedNotice}</span>
                    </>
                  ) : (
                    <span>{copy.pdp.addToBag}</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? copy.pdp.savedWishlist : copy.pdp.saveWishlist}
                  className="w-12 h-[46px] flex items-center justify-center border border-[#DFDBD2] rounded-md hover:bg-[#EFECE6] transition-colors cursor-pointer shrink-0"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? 'fill-[#B82925] text-[#B82925]' : 'text-[#141413]'
                    }`}
                  />
                </button>
              </div>
              <p className="mt-3 text-xs text-[#65635E]">{copy.pdp.fittingNote}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
