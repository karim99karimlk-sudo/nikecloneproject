import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Heart,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice } from '../utils/format';

export function BagPage() {
  const {
    items,
    totalItems,
    subtotal,
    estimatedDelivery,
    estimatedTax,
    total,
    removeFromCart,
    updateQuantity,
    updateSize,
    clearCart,
  } = useCart();
  const { addFavorite, isFavorite } = useFavorites();

  const [promoOpen, setPromoOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);

  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const finalTotal = Math.max(0, Math.round((total - promoDiscount) * 100) / 100);
  const freeShippingRemaining = Math.max(0, 150 - subtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'JUSTDOIT' || code === 'NIKE10') {
      setPromoApplied(code);
      setPromoError(false);
    } else {
      setPromoApplied(null);
      setPromoError(true);
    }
  };

  const handleMoveToFavorites = (cartItemId: string, productId: string) => {
    addFavorite(productId);
    removeFromCart(cartItemId);
  };

  const handleCheckout = () => {
    clearCart();
    setOrderCompleted(true);
  };

  if (orderCompleted) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-9 h-9 text-[#128A09]" />
        </div>
        <h1 className="font-nike-display text-[44px] sm:text-[54px] text-[#111111]">
          ORDER CONFIRMED.
        </h1>
        <p className="text-[15px] text-[#707072] mt-4 leading-relaxed">
          Thank you for your order. Your Nike gear is being prepared for dispatch and your confirmation details are on the way.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[15px] font-semibold transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/new-featured"
            className="px-6 py-2.5 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[#111111] text-[15px] font-semibold transition-colors"
          >
            Keep Exploring
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 min-h-[65vh]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Bag Items */}
        <div className="lg:col-span-8">
          <div className="mb-6">
            <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-[#111111]">
              Bag
            </h1>
            <p className="text-[14px] text-[#707072] mt-0.5 lg:hidden">
              {totalItems} {totalItems === 1 ? 'Item' : 'Items'} | {formatPrice(finalTotal)}
            </p>
          </div>

          {/* Free Shipping Notice */}
          {items.length > 0 && (
            <div className="mb-6 p-4 bg-[#F5F5F5] text-[14px]">
              {freeShippingRemaining === 0 ? (
                <p className="font-medium text-[#128A09]">
                  You qualify for Free Standard Shipping as a Nike Member.
                </p>
              ) : (
                <p className="text-[#111111]">
                  Add{' '}
                  <span className="font-semibold">
                    {formatPrice(freeShippingRemaining)}
                  </span>{' '}
                  more to unlock <span className="font-semibold">Free Standard Shipping</span>.
                </p>
              )}
            </div>
          )}

          {items.length === 0 ? (
            <div className="py-16 px-6 bg-[#F5F5F5] text-center">
              <ShoppingBag
                className="w-8 h-8 text-[#111111] mx-auto mb-3"
                strokeWidth={1.6}
              />
              <p className="text-[17px] font-semibold text-[#111111]">
                There are no items in your bag.
              </p>
              <p className="text-[14px] text-[#707072] mt-1.5">
                Explore Nike &amp; Jordan icons to add your next pair.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/new-featured"
                  className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[14px] font-semibold transition-colors"
                >
                  Shop New Arrivals
                </Link>
                <Link
                  to="/favorites"
                  className="px-6 py-2.5 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[#111111] text-[14px] font-semibold transition-colors"
                >
                  View Favorites
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
              {items.map((item) => {
                const saved = isFavorite(item.productId);
                return (
                  <div key={item.id} className="py-6 flex gap-4 sm:gap-6">
                    <Link
                      to={`/product/${item.slug}`}
                      className="w-28 h-28 sm:w-36 sm:h-36 bg-[#F5F5F5] shrink-0 overflow-hidden block"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={
                          item.imageFilter ? { filter: item.imageFilter } : undefined
                        }
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <Link
                            to={`/product/${item.slug}`}
                            className="text-[16px] font-semibold text-[#111111] hover:text-[#707072] transition-colors"
                          >
                            {item.name}
                          </Link>
                          <div className="text-right shrink-0">
                            <p className="text-[16px] font-semibold text-[#111111]">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                            {item.originalPrice && (
                              <p className="text-[13px] text-[#707072] line-through">
                                {formatPrice(item.originalPrice * item.quantity)}
                              </p>
                            )}
                          </div>
                        </div>
                        <p className="text-[14px] text-[#707072] mt-0.5">
                          {item.subtitle}
                        </p>
                        <p className="text-[14px] text-[#707072]">
                          {item.colorwayName}
                        </p>

                        {/* Size & Quantity Selectors */}
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-[14px] text-[#707072]">
                          <label className="inline-flex items-center gap-1.5">
                            <span>Size</span>
                            <select
                              aria-label={`Change size for ${item.name}`}
                              value={item.sizeUs}
                              onChange={(e) => {
                                const found = item.availableSizes.find(
                                  (s) => s.us === e.target.value
                                );
                                if (found) updateSize(item.id, found);
                              }}
                              className="bg-transparent text-[#111111] font-medium focus:outline-none cursor-pointer"
                            >
                              {item.availableSizes
                                .filter((s) => s.inStock)
                                .map((s) => (
                                  <option key={s.us} value={s.us}>
                                    US {s.us} (EU {s.eu})
                                  </option>
                                ))}
                            </select>
                          </label>

                          <label className="inline-flex items-center gap-1.5">
                            <span>Quantity</span>
                            <select
                              aria-label={`Change quantity for ${item.name}`}
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(item.id, Number(e.target.value))
                              }
                              className="bg-transparent text-[#111111] font-medium focus:outline-none cursor-pointer"
                            >
                              {Array.from({ length: 10 }, (_, idx) => idx + 1).map(
                                (num) => (
                                  <option key={num} value={num}>
                                    {num}
                                  </option>
                                )
                              )}
                            </select>
                          </label>
                        </div>
                      </div>

                      {/* Move to Favorites / Remove */}
                      <div className="mt-4 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            handleMoveToFavorites(item.id, item.productId)
                          }
                          aria-label={`Move ${item.name} to favorites`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#707072] hover:text-[#111111] transition-colors cursor-pointer"
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={saved ? '#111111' : 'none'}
                          />
                          <span>Move to Favorites</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from bag`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#707072] hover:text-[#D43F21] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-[92px]">
          <h2 className="text-[22px] font-semibold tracking-tight text-[#111111] mb-6">
            Summary
          </h2>

          {/* Promo Code Accordion */}
          <div className="mb-5">
            <button
              type="button"
              onClick={() => setPromoOpen((prev) => !prev)}
              className="w-full flex items-center justify-between text-[15px] font-medium text-[#111111] py-1 cursor-pointer"
            >
              <span>Do you have a Promo Code?</span>
              {promoOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {promoOpen && (
              <form onSubmit={handleApplyPromo} className="mt-3 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try JUSTDOIT"
                    className="flex-1 h-10 px-3 rounded-lg border border-[#CCCCCC] focus:border-[#111111] focus:outline-none text-[14px]"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[14px] font-semibold text-[#111111] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[12px] font-medium text-[#128A09]">
                    Promo {promoApplied} applied (10% off subtotal).
                  </p>
                )}
                {promoError && (
                  <p className="text-[12px] font-medium text-[#D43F21]">
                    Invalid code. Try JUSTDOIT for 10% off.
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="space-y-3 text-[15px] text-[#111111]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            {promoDiscount > 0 && (
              <div className="flex items-center justify-between text-[#128A09]">
                <span>Promo ({promoApplied})</span>
                <span>-{formatPrice(promoDiscount)}</span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span>Estimated Delivery &amp; Handling</span>
              <span>
                {items.length === 0
                  ? '—'
                  : estimatedDelivery === 0
                    ? 'Free'
                    : formatPrice(estimatedDelivery)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span>Estimated Tax</span>
              <span>{items.length === 0 ? '—' : formatPrice(estimatedTax)}</span>
            </div>

            <div className="pt-4 mt-4 border-t border-b border-[#E5E5E5] py-4 flex items-center justify-between font-semibold text-[16px]">
              <span>Total</span>
              <span>{items.length === 0 ? '$0' : formatPrice(finalTotal)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleCheckout}
            className="mt-6 w-full h-14 rounded-full bg-[#111111] hover:bg-[#333333] disabled:bg-[#F5F5F5] disabled:text-[#BDBDBD] text-white text-[16px] font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}
