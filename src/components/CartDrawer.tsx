import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { TASHKENT_DISTRICTS, formatPrice } from '../data/catalog';
import { TranslationCopy } from '../data/i18n';
import { CartItem, Language, OrderRecord, Product, SiteSettings } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  products: Product[];
  settings: SiteSettings;
  items: CartItem[];
  lang: Language;
  copy: TranslationCopy;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  products,
  settings,
  items,
  lang,
  copy,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [withFitting, setWithFitting] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [city, setCity] = useState(TASHKENT_DISTRICTS[0]);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'payme' | 'click' | 'uzum'>('cash');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const freeThreshold = settings.freeDeliveryThreshold;
  const stdDeliveryFee = settings.standardDeliveryFee;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const color = product.colors.find((c) => c.id === item.colorId) ?? product.colors[0];
      return { item, product, color };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.item.quantity,
    0
  );
  const qualifiesFreeDelivery = subtotal >= freeThreshold || subtotal === 0;
  const deliveryFee = qualifiesFreeDelivery ? 0 : stdDeliveryFee;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, freeThreshold - subtotal);
  const progressPct = freeThreshold > 0 ? Math.min(100, Math.round((subtotal / freeThreshold) * 100)) : 100;

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.replace(/\D/g, '').length < 9 || !address.trim()) {
      setFormError(
        lang === 'uz'
          ? "Iltimos, ism, telefon raqami va manzilni to'liq kiriting."
          : 'Пожалуйста, заполните имя, корректный телефон и адрес доставки.'
      );
      return;
    }

    setFormError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phone: phone.trim(),
          city,
          address: address.trim(),
          paymentMethod,
          withFitting,
          items: detailedItems.map((d) => ({
            productId: d.item.productId,
            size: d.item.size,
            colorId: d.item.colorId,
            quantity: d.item.quantity,
          })),
        }),
      });

      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        setFormError(
          data.error ||
            (lang === 'uz'
              ? 'Buyurtma yuborishda xatolik yuz berdi.'
              : 'Ошибка при оформлении заказа.')
        );
        return;
      }

      setConfirmedOrder(data.order);
      onClearCart();
      setStep('confirmed');
    } catch {
      setFormError(
        lang === 'uz'
          ? "Server bilan aloqa o'rnatilmadi. Qayta urinib ko'ring."
          : 'Не удалось связаться с сервером. Попробуйте еще раз.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={handleCloseDrawer}
      role="dialog"
      aria-modal="true"
      aria-label={copy.cart.title}
    >
      <div
        className="w-full max-w-md h-full bg-[#F8F8F6] border-l border-[#E2DFD7] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E2DFD7] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label={copy.cart.backToCart}
                className="p-1.5 -ml-1.5 text-[#141413] hover:bg-[#EFECE6] rounded-md cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-[#141413]">
              {step === 'checkout'
                ? copy.cart.checkoutTitle
                : step === 'confirmed'
                  ? copy.cart.orderConfirmedTitle
                  : copy.cart.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label={copy.infoModal.close}
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="bg-white border border-[#E2DFD7] rounded-lg p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#E8F3EC] text-[#2E6F40] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#2E6F40] tabular-nums">
                #{confirmedOrder.orderNumber}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#141413]">
                {copy.cart.orderConfirmedTitle}
              </h3>
              <p className="mt-2 text-sm text-[#4A4843] leading-relaxed">
                {copy.cart.orderConfirmedDesc}
              </p>

              <div className="mt-6 pt-5 border-t border-[#EFECE6] text-left text-xs space-y-2.5 text-[#4A4843]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#65635E]">{copy.cart.fullName}</span>
                  <span className="font-medium text-[#141413]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#65635E]">{copy.cart.phone}</span>
                  <span className="font-medium text-[#141413] tabular-nums">{confirmedOrder.phone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#65635E]">{copy.cart.city}</span>
                  <span className="font-medium text-[#141413] text-right">
                    {confirmedOrder.city}, {confirmedOrder.address}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#65635E]">{copy.cart.total}</span>
                  <span className="font-semibold text-[#141413] tabular-nums">
                    {formatPrice(confirmedOrder.total, copy.catalog.currency)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-6 w-full py-3 text-sm font-semibold text-white bg-[#141413] rounded-md hover:bg-[#2B2A28] transition-colors cursor-pointer"
              >
                {copy.cart.continueShopping}
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-12 h-12 mx-auto rounded-md bg-[#EFECE6] text-[#65635E] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#141413]">
                {copy.cart.emptyTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#65635E] max-w-[30ch] mx-auto">
                {copy.cart.emptyDesc}
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#141413] rounded-md hover:bg-[#2B2A28] cursor-pointer"
              >
                {copy.cart.browseBtn}
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {/* Free shipping progress */}
              <div className="p-3.5 bg-white border border-[#E2DFD7] rounded-md">
                <p className="text-xs font-medium text-[#141413]">
                  {qualifiesFreeDelivery
                    ? copy.cart.freeShippingUnlocked
                    : `${copy.cart.freeShippingRemaining}: ${formatPrice(
                        remainingForFree,
                        copy.catalog.currency
                      )}`}
                </p>
                <div className="mt-2 h-1.5 w-full bg-[#EFECE6] rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      qualifiesFreeDelivery ? 'bg-[#2E6F40]' : 'bg-[#141413]'
                    }`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {detailedItems.map(({ item, product, color }) => {
                  const name = lang === 'uz' ? product.nameUz : product.nameRu;
                  const colorName = lang === 'uz' ? color.nameUz : color.nameRu;
                  return (
                    <div
                      key={item.key}
                      className="flex gap-3.5 p-3.5 bg-white border border-[#E2DFD7] rounded-md"
                    >
                      <div className="w-20 h-20 rounded-sm overflow-hidden shrink-0 border border-[#EFECE6]">
                        <ProductVisual
                          image={product.image}
                          alt={name}
                          silhouette={product.silhouette}
                          activeHex={color.hex}
                          sku={product.sku}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#141413] leading-snug line-clamp-1">
                              {name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={copy.cart.remove}
                              className="text-[#8A8780] hover:text-[#B82925] p-1 -m-1 cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-[#65635E]">
                            {colorName} · {copy.catalog.sizeLabel}: {item.size}
                          </p>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#DFDBD2] rounded-md">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Kamaytirish"
                              className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Ko'paytirish"
                              className="w-8 h-8 flex items-center justify-center text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#141413] tabular-nums">
                            {formatPrice(product.price * item.quantity, copy.catalog.currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* HUSRAV WEAR Fitting Option */}
              <label className="flex items-start gap-3 p-3.5 bg-white border border-[#E2DFD7] rounded-md cursor-pointer">
                <input
                  type="checkbox"
                  checked={withFitting}
                  onChange={(e) => setWithFitting(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#141413] rounded"
                />
                <div>
                  <span className="block text-sm font-medium text-[#141413]">
                    {copy.cart.fittingOptionTitle}
                  </span>
                  <span className="block text-xs text-[#65635E] mt-0.5">
                    {copy.cart.fittingOptionDesc}
                  </span>
                </div>
              </label>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {formError && (
                <div className="p-3 text-xs font-medium text-[#B82925] bg-[#FDF2F2] border border-[#F5C6C5] rounded-md">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  {copy.cart.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'uz' ? 'Ismingizni kiriting' : 'Введите имя и фамилию'}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  {copy.cart.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 95 795 10 42"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#111111] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  {copy.cart.city}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#111111]"
                >
                  {TASHKENT_DISTRICTS.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  {copy.cart.address}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Chilonzor tumani, 7-mavze, 18-uy"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#4A4843] mb-2">
                  {copy.cart.paymentMethod}
                </span>
                <div className="space-y-2">
                  {[
                    { id: 'cash', label: copy.cart.payCash },
                    { id: 'payme', label: copy.cart.payPayme },
                    { id: 'click', label: copy.cart.payClick },
                    { id: 'uzum', label: copy.cart.payUzum },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-3 p-3 bg-white border rounded-md cursor-pointer text-sm ${
                        paymentMethod === opt.id
                          ? 'border-[#141413] font-medium'
                          : 'border-[#E2DFD7] text-[#4A4843]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === opt.id}
                        onChange={() =>
                          setPaymentMethod(opt.id as 'cash' | 'payme' | 'click' | 'uzum')
                        }
                        className="accent-[#141413]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {detailedItems.length > 0 && step !== 'confirmed' && (
          <div className="p-6 bg-white border-t border-[#E2DFD7] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#65635E]">
                <span>{copy.cart.subtotal}</span>
                <span className="tabular-nums">
                  {formatPrice(subtotal, copy.catalog.currency)}
                </span>
              </div>
              <div className="flex justify-between text-[#65635E]">
                <span>{copy.cart.delivery}</span>
                <span className="tabular-nums">
                  {deliveryFee === 0
                    ? copy.cart.free
                    : formatPrice(deliveryFee, copy.catalog.currency)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EFECE6] flex justify-between text-base font-semibold text-[#141413]">
                <span>{copy.cart.total}</span>
                <span className="tabular-nums">
                  {formatPrice(total, copy.catalog.currency)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 text-sm font-semibold text-white bg-[#141413] rounded-md hover:bg-[#2B2A28] transition-colors cursor-pointer min-h-[46px]"
              >
                {copy.cart.proceedCheckout}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                disabled={submitting}
                className="w-full py-3.5 text-sm font-semibold text-white bg-[#B82925] rounded-md hover:bg-[#9D211E] disabled:opacity-60 transition-colors cursor-pointer min-h-[46px]"
              >
                {submitting ? (lang === 'uz' ? 'Yuborilmoqda...' : 'Отправка...') : copy.cart.placeOrder}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
