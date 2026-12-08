import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { Product } from '../types';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice, getDiscountPercent } from '../utils/format';

interface ProductCardProps {
  product: Product;
  dark?: boolean;
}

export function ProductCard({ product, dark = false }: ProductCardProps) {
  const [activeColorIndex, setActiveColorIndex] = useState(0);
  const { isFavorite, toggleFavorite } = useFavorites();

  const activeColorway = product.colorways[activeColorIndex] ?? product.colorways[0];
  const favorited = isFavorite(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const badgeColorClass =
    product.badge === 'Just In' ||
    product.badge === 'Member Access' ||
    product.badge === 'Sold Out' ||
    product.badge === 'Promo Exclusion'
      ? 'text-[#D43F21]'
      : product.badge === 'Sustainable Materials'
        ? 'text-[#128A09]'
        : dark
          ? 'text-[#CEFF00]'
          : 'text-[#9E3500]';

  return (
    <article className="group relative flex flex-col">
      {/* Image Container: #F5F5F5 clean surface, zero drop shadows */}
      <div
        className={`relative aspect-square sm:aspect-[4/5] w-full overflow-hidden ${
          dark ? 'bg-[#1D1D1F]' : 'bg-[#F5F5F5]'
        }`}
      >
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={activeColorway.images[0] ?? activeColorway.thumbnail}
            alt={`${product.name} in ${activeColorway.name}`}
            loading="lazy"
            style={
              activeColorway.imageFilter
                ? { filter: activeColorway.imageFilter }
                : undefined
            }
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Quick Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product.id);
          }}
          aria-label={
            favorited
              ? `Remove ${product.name} from favorites`
              : `Save ${product.name} to favorites`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            favorited
              ? 'bg-white text-[#111111] opacity-100'
              : 'bg-white/90 text-[#111111] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-white'
          }`}
        >
          <Heart
            className="w-[18px] h-[18px]"
            strokeWidth={1.8}
            fill={favorited ? '#111111' : 'none'}
          />
        </button>

        {/* Sale Pill Tag when on Sale */}
        {discount !== null && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#111111] text-[#CEFF00] text-[11px] font-semibold tracking-wide uppercase">
            {discount}% Off
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="pt-3 flex-1 flex flex-col">
        {/* Miniature Colorway Thumbnails on Hover (replaces meta preview like Nike.com) */}
        {product.colorways.length > 1 && (
          <div className="hidden group-hover:flex items-center gap-1.5 mb-2 h-9">
            {product.colorways.map((colorway, idx) => (
              <button
                key={colorway.id}
                type="button"
                onMouseEnter={() => setActiveColorIndex(idx)}
                onFocus={() => setActiveColorIndex(idx)}
                onClick={() => setActiveColorIndex(idx)}
                aria-label={`Preview ${colorway.name}`}
                className={`w-9 h-9 bg-[#F5F5F5] overflow-hidden border transition-colors cursor-pointer ${
                  idx === activeColorIndex
                    ? dark
                      ? 'border-white'
                      : 'border-[#111111]'
                    : 'border-transparent hover:border-[#707072]'
                }`}
              >
                <img
                  src={colorway.thumbnail}
                  alt={colorway.name}
                  style={
                    colorway.imageFilter ? { filter: colorway.imageFilter } : undefined
                  }
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Default Metadata (when not showing colorway thumbnails or single colorway) */}
        <div
          className={
            product.colorways.length > 1 ? 'group-hover:hidden space-y-0.5' : 'space-y-0.5'
          }
        >
          {product.badge && (
            <p className={`text-[14px] font-semibold leading-snug ${badgeColorClass}`}>
              {product.badge}
            </p>
          )}
          <Link to={`/product/${product.slug}`} className="block">
            <h3
              className={`text-[15px] font-semibold leading-snug ${
                dark ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {product.name}
            </h3>
          </Link>
          <p
            className={`text-[14px] leading-snug ${
              dark ? 'text-[#A0A0A5]' : 'text-[#707072]'
            }`}
          >
            {product.subtitle}
          </p>
          <p
            className={`text-[14px] leading-snug ${
              dark ? 'text-[#A0A0A5]' : 'text-[#707072]'
            }`}
          >
            {product.colorways.length}{' '}
            {product.colorways.length === 1 ? 'Color' : 'Colors'}
          </p>
        </div>

        {/* Title shown cleanly below thumbnails on hover when multi-colorway */}
        {product.colorways.length > 1 && (
          <div className="hidden group-hover:block space-y-0.5">
            <Link to={`/product/${product.slug}`} className="block">
              <h3
                className={`text-[15px] font-semibold leading-snug truncate ${
                  dark ? 'text-white' : 'text-[#111111]'
                }`}
              >
                {product.name}
              </h3>
            </Link>
            <p
              className={`text-[13px] truncate ${
                dark ? 'text-[#A0A0A5]' : 'text-[#707072]'
              }`}
            >
              {activeColorway.name}
            </p>
          </div>
        )}

        {/* Price Row */}
        <div className="mt-2 flex items-center gap-2 text-[15px] font-medium">
          <span
            className={
              discount !== null
                ? 'text-[#D43F21] font-semibold'
                : dark
                  ? 'text-white'
                  : 'text-[#111111]'
            }
          >
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span
              className={`line-through text-[14px] ${
                dark ? 'text-[#757575]' : 'text-[#707072]'
              }`}
            >
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
