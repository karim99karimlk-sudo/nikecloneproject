import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export function AddedToBagToast() {
  const { lastAdded, dismissNotification, totalItems } = useCart();

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => {
      dismissNotification();
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [lastAdded, dismissNotification]);

  if (!lastAdded) return null;

  const { item } = lastAdded;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-[380px] bg-white border border-[#E5E5E5] rounded-2xl p-5 shadow-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[#111111]">
          <CheckCircle2 className="w-5 h-5 text-[#128A09]" />
          <span className="text-[15px] font-semibold">Added to Bag</span>
        </div>
        <button
          type="button"
          onClick={dismissNotification}
          aria-label="Close added to bag notification"
          className="w-8 h-8 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4 text-[#111111]" />
        </button>
      </div>

      <div className="flex gap-4 mb-5">
        <div className="w-20 h-20 bg-[#F5F5F5] shrink-0 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            style={item.imageFilter ? { filter: item.imageFilter } : undefined}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 text-[14px]">
          <p className="font-semibold text-[#111111] truncate">{item.name}</p>
          <p className="text-[#707072] truncate">{item.subtitle}</p>
          <p className="text-[#707072]">Size US {item.sizeUs}</p>
          <p className="font-medium text-[#111111] mt-1">{formatPrice(item.price)}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Link
          to="/bag"
          onClick={dismissNotification}
          className="h-11 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[#111111] text-[14px] font-semibold flex items-center justify-center transition-colors"
        >
          View Bag ({totalItems})
        </Link>
        <Link
          to="/bag"
          onClick={dismissNotification}
          className="h-11 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[14px] font-semibold flex items-center justify-center transition-colors"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
