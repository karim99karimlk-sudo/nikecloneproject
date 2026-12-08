import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import type { Product, SizeOption } from '../types';
import { formatPrice } from '../utils/format';

export function FavoritesPage() {
  const { favoriteIds, removeFavorite } = useFavorites();
  const { addToCart } = useCart();

  const [sizeModalProduct, setSizeModalProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);

  const favoriteProducts = favoriteIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  const openSizeModal = (product: Product) => {
    setSizeModalProduct(product);
    setSelectedSize(null);
  };

  const handleConfirmAddToBag = () => {
    if (!sizeModalProduct || !selectedSize) return;
    addToCart(sizeModalProduct, sizeModalProduct.colorways[0], selectedSize, 1);
    setSizeModalProduct(null);
    setSelectedSize(null);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 py-10 sm:py-14 min-h-[60vh]">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-tight text-[#111111]">
            Favorites
          </h1>
          <p className="text-[15px] text-[#707072] mt-1">
            {favoriteProducts.length}{' '}
            {favoriteProducts.length === 1 ? 'Saved Item' : 'Saved Items'}
          </p>
        </div>
        {favoriteProducts.length > 0 && (
          <Link
            to="/new-featured"
            className="text-[14px] font-semibold text-[#111111] underline underline-offset-4 hover:text-[#707072]"
          >
            Continue Shopping
          </Link>
        )}
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="py-20 px-6 text-center bg-[#F5F5F5]">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6 text-[#111111]" strokeWidth={1.7} />
          </div>
          <h2 className="text-[20px] font-semibold text-[#111111]">
            Items added to your Favorites will be saved here.
          </h2>
          <p className="text-[15px] text-[#707072] mt-2 max-w-md mx-auto">
            Tap the heart on any Nike or Jordan silhouette to build your rotation and quickly add your size to bag.
          </p>
          <Link
            to="/new-featured"
            className="mt-6 inline-flex items-center px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[15px] font-semibold transition-colors"
          >
            Explore New &amp; Featured
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
          {favoriteProducts.map((product) => {
            const primary = product.colorways[0];
            return (
              <article key={product.id} className="flex flex-col">
                <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden group">
                  <Link to={`/product/${product.slug}`} className="block w-full h-full">
                    <img
                      src={primary.images[0] ?? primary.thumbnail}
                      alt={product.name}
                      style={
                        primary.imageFilter
                          ? { filter: primary.imageFilter }
                          : undefined
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeFavorite(product.id)}
                    aria-label={`Remove ${product.name} from favorites`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white hover:bg-[#E5E5E5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Heart className="w-[18px] h-[18px] fill-[#111111]" />
                  </button>
                </div>

                <div className="pt-3.5 flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="text-[16px] font-semibold text-[#111111] hover:text-[#707072] transition-colors"
                      >
                        {product.name}
                      </Link>
                      <p className="text-[14px] text-[#707072]">{product.subtitle}</p>
                    </div>
                    <p className="text-[16px] font-medium text-[#111111] shrink-0">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => openSizeModal(product)}
                      className="px-5 py-2 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[14px] font-semibold text-[#111111] transition-colors cursor-pointer"
                    >
                      Select Size
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Select Size Modal */}
      {sizeModalProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Select size for ${sizeModalProduct.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setSizeModalProduct(null)}
          />
          <div className="relative bg-white rounded-2xl w-full max-w-lg p-6 sm:p-8 z-10">
            <button
              type="button"
              onClick={() => setSizeModalProduct(null)}
              aria-label="Close size selector"
              className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex gap-4 mb-6">
              <div className="w-24 h-24 bg-[#F5F5F5] shrink-0 overflow-hidden">
                <img
                  src={sizeModalProduct.colorways[0].thumbnail}
                  alt={sizeModalProduct.name}
                  style={
                    sizeModalProduct.colorways[0].imageFilter
                      ? { filter: sizeModalProduct.colorways[0].imageFilter }
                      : undefined
                  }
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[13px] text-[#707072]">{sizeModalProduct.subtitle}</p>
                <h2 className="text-[20px] font-semibold text-[#111111]">
                  {sizeModalProduct.name}
                </h2>
                <p className="text-[16px] font-medium text-[#111111] mt-1">
                  {formatPrice(sizeModalProduct.price)}
                </p>
              </div>
            </div>

            <p className="text-[14px] font-semibold text-[#111111] mb-3">
              Select Size (US)
            </p>
            <div className="grid grid-cols-4 gap-2 mb-6">
              {sizeModalProduct.sizes.map((size) => {
                const isSelected = selectedSize?.us === size.us;
                return (
                  <button
                    key={size.us}
                    type="button"
                    disabled={!size.inStock}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 rounded-md border text-[13px] font-medium transition-colors ${
                      !size.inStock
                        ? 'border-[#E5E5E5] bg-[#F5F5F5] text-[#BDBDBD] line-through cursor-not-allowed'
                        : isSelected
                          ? 'border-[#111111] bg-[#111111] text-white cursor-pointer'
                          : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111] cursor-pointer'
                    }`}
                  >
                    {size.us}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!selectedSize}
              onClick={handleConfirmAddToBag}
              className="w-full h-12 rounded-full bg-[#111111] hover:bg-[#333333] disabled:bg-[#CCCCCC] text-white text-[15px] font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Add to Bag
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
