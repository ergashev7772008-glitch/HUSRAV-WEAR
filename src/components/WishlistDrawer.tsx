import React from 'react';
import { Heart, Plus, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { Language, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  wishlistIds: string[];
  lang: Language;
  copy: TranslationCopy;
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  products,
  wishlistIds,
  lang,
  copy,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onOpenProduct,
}) => {
  if (!isOpen) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={copy.wishlist.title}
    >
      <div
        className="w-full max-w-md h-full bg-[#F8F8F6] border-l border-[#E2DFD7] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E2DFD7] flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-[#141413]">
            {copy.wishlist.title} ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.infoModal.close}
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-12 h-12 mx-auto rounded-md bg-[#EFECE6] text-[#65635E] flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#141413]">
                {copy.wishlist.emptyTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#65635E] max-w-[30ch] mx-auto">
                {copy.wishlist.emptyDesc}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {savedProducts.map((product) => {
                const name = lang === 'uz' ? product.nameUz : product.nameRu;
                return (
                  <div
                    key={product.id}
                    className="flex gap-3.5 p-3.5 bg-white border border-[#E2DFD7] rounded-md"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProduct(product);
                      }}
                      className="w-20 h-20 rounded-sm overflow-hidden shrink-0 border border-[#EFECE6] cursor-pointer"
                    >
                      <ProductVisual
                        image={product.image}
                        alt={name}
                        silhouette={product.silhouette}
                        activeHex={product.colors[0].hex}
                        sku={product.sku}
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenProduct(product);
                          }}
                          className="text-left text-sm font-semibold text-[#141413] hover:text-[#B82925] line-clamp-1 cursor-pointer"
                        >
                          {name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveWishlist(product.id)}
                          aria-label={copy.cart.remove}
                          className="text-[#8A8780] hover:text-[#B82925] p-1 -m-1 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#141413] tabular-nums">
                          {formatPrice(product.price, copy.catalog.currency)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onMoveToCart(product)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#141413] rounded-md hover:bg-[#2B2A28] cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{copy.wishlist.moveToBag}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
