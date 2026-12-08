import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Star,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import type { SizeOption, SizeSystem } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice, getDiscountPercent } from '../utils/format';
import { HorizontalCarousel } from '../components/HorizontalCarousel';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './NotFoundPage';

interface AccordionItemProps {
  title: string;
  rightContent?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function AccordionItem({
  title,
  rightContent,
  defaultOpen = false,
  children,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-[#E5E5E5]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full py-6 flex items-center justify-between text-left cursor-pointer group"
      >
        <span className="text-[18px] font-semibold text-[#111111] group-hover:text-[#707072] transition-colors">
          {title}
        </span>
        <div className="flex items-center gap-3">
          {rightContent}
          {open ? (
            <ChevronUp className="w-5 h-5 text-[#111111]" />
          ) : (
            <ChevronDown className="w-5 h-5 text-[#111111]" />
          )}
        </div>
      </button>
      {open && <div className="pb-6 text-[15px] text-[#111111] leading-relaxed">{children}</div>}
    </div>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [colorwayIndex, setColorwayIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [sizeSystem, setSizeSystem] = useState<SizeSystem>('US');
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [sizeError, setSizeError] = useState(false);

  // Reset local state when navigating between products
  useEffect(() => {
    setColorwayIndex(0);
    setImageIndex(0);
    setSelectedSize(null);
    setSizeError(false);
  }, [slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const aMatch = (a.sport === product.sport ? 2 : 0) + (a.brand === product.brand ? 1 : 0);
        const bMatch = (b.sport === product.sport ? 2 : 0) + (b.brand === product.brand ? 1 : 0);
        return bMatch - aMatch;
      })
      .slice(0, 6);
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const activeColorway = product.colorways[colorwayIndex] ?? product.colorways[0];
  const images = activeColorway.images;
  const currentImage = images[imageIndex] ?? images[0];
  const favorited = isFavorite(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleColorwayChange = (idx: number) => {
    setColorwayIndex(idx);
    setImageIndex(0);
  };

  const handlePrevImage = () => {
    setImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, activeColorway, selectedSize, 1);
  };

  return (
    <div className="pb-16">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] text-[#707072]">
          <Link to="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to={product.brand === 'jordan' ? '/jordan' : `/${product.gender === 'unisex' ? 'men' : product.gender}`}
            className="hover:text-[#111111] transition-colors capitalize"
          >
            {product.brand === 'jordan' ? 'Jordan' : product.gender}
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Sticky Vertical Thumbnail Rail + Main Image Viewer */}
          <div className="lg:col-span-7 lg:sticky lg:top-[92px]">
            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
              {/* Vertical Thumbnail Rail */}
              <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar shrink-0">
                {images.map((img, idx) => (
                  <button
                    key={`${activeColorway.id}-${idx}`}
                    type="button"
                    onMouseEnter={() => setImageIndex(idx)}
                    onClick={() => setImageIndex(idx)}
                    aria-label={`View product image ${idx + 1}`}
                    className={`w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-md bg-[#F5F5F5] overflow-hidden shrink-0 border-2 transition-colors cursor-pointer ${
                      idx === imageIndex
                        ? 'border-[#111111]'
                        : 'border-transparent hover:border-[#CCCCCC]'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      style={
                        idx === 0 && activeColorway.imageFilter
                          ? { filter: activeColorway.imageFilter }
                          : undefined
                      }
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main High-Res Viewer */}
              <div className="relative flex-1 aspect-square sm:aspect-[4/4.4] bg-[#F5F5F5] rounded-lg overflow-hidden">
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#111111] text-[13px] font-semibold">
                    <Star className="w-3.5 h-3.5 fill-[#111111]" />
                    {product.badge}
                  </span>
                )}

                <img
                  src={currentImage}
                  alt={`${product.name} in ${activeColorway.name}`}
                  style={
                    imageIndex === 0 && activeColorway.imageFilter
                      ? { filter: activeColorway.imageFilter }
                      : undefined
                  }
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />

                {images.length > 1 && (
                  <div className="absolute bottom-4 right-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous product image"
                      className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next product image"
                      className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Product Info, Colorways, Sizes, CTAs & Accordions */}
          <div className="lg:col-span-5">
            <div className="mb-6">
              {product.badge && (
                <p className="text-[14px] font-semibold text-[#D43F21] mb-1">
                  {product.badge}
                </p>
              )}
              <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-tight text-[#111111] leading-tight">
                {product.name}
              </h1>
              <p className="text-[15px] font-medium text-[#707072] mt-0.5">
                {product.subtitle}
              </p>

              <div className="mt-3.5 flex items-center gap-2.5">
                <span
                  className={`text-[17px] font-semibold ${
                    discount !== null ? 'text-[#D43F21]' : 'text-[#111111]'
                  }`}
                >
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-[16px] text-[#707072] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-[14px] font-semibold text-[#128A09]">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Colorway Selector Thumbnails */}
            <div className="mb-7">
              <p className="text-[14px] font-medium text-[#707072] mb-2.5">
                Color:{' '}
                <span className="text-[#111111] font-semibold">
                  {activeColorway.name}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colorways.map((colorway, idx) => (
                  <button
                    key={colorway.id}
                    type="button"
                    onClick={() => handleColorwayChange(idx)}
                    aria-label={`Select colorway ${colorway.name}`}
                    className={`w-[70px] h-[70px] rounded-md bg-[#F5F5F5] overflow-hidden border-2 transition-colors cursor-pointer ${
                      idx === colorwayIndex
                        ? 'border-[#111111]'
                        : 'border-transparent hover:border-[#707072]'
                    }`}
                  >
                    <img
                      src={colorway.thumbnail}
                      alt={colorway.name}
                      style={
                        colorway.imageFilter
                          ? { filter: colorway.imageFilter }
                          : undefined
                      }
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive US / EU Size Grid */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-[15px] font-semibold ${
                    sizeError ? 'text-[#D43F21]' : 'text-[#111111]'
                  }`}
                >
                  Select Size
                </span>

                {product.categoryType === 'shoes' && (
                  <div
                    role="group"
                    aria-label="Size system toggle"
                    className="inline-flex items-center rounded-full bg-[#F5F5F5] p-0.5 text-[12px] font-semibold"
                  >
                    <button
                      type="button"
                      onClick={() => setSizeSystem('US')}
                      className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                        sizeSystem === 'US'
                          ? 'bg-[#111111] text-white'
                          : 'text-[#707072] hover:text-[#111111]'
                      }`}
                    >
                      US
                    </button>
                    <button
                      type="button"
                      onClick={() => setSizeSystem('EU')}
                      className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                        sizeSystem === 'EU'
                          ? 'bg-[#111111] text-white'
                          : 'text-[#707072] hover:text-[#111111]'
                      }`}
                    >
                      EU
                    </button>
                  </div>
                )}
              </div>

              <div
                className={`grid grid-cols-3 sm:grid-cols-4 gap-2 p-1 rounded-lg transition-colors ${
                  sizeError ? 'ring-1 ring-[#D43F21]' : ''
                }`}
              >
                {product.sizes.map((size) => {
                  const isSelected = selectedSize?.us === size.us;
                  const label =
                    product.categoryType === 'apparel'
                      ? size.us
                      : sizeSystem === 'US'
                        ? `US ${size.us}`
                        : `EU ${size.eu}`;

                  return (
                    <button
                      key={size.us}
                      type="button"
                      disabled={!size.inStock}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`h-12 rounded-md border text-[14px] font-medium transition-colors ${
                        !size.inStock
                          ? 'border-[#E5E5E5] bg-[#F5F5F5] text-[#BDBDBD] line-through cursor-not-allowed'
                          : isSelected
                            ? 'border-[#111111] bg-[#111111] text-white cursor-pointer'
                            : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111] cursor-pointer'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p role="alert" className="text-[13px] font-medium text-[#D43F21] mt-2">
                  Please select a size before adding to your bag.
                </p>
              )}
            </div>

            {/* Action Pill Buttons */}
            <div className="space-y-3 mb-8">
              <button
                type="button"
                onClick={handleAddToBag}
                className="w-full h-14 rounded-full bg-[#111111] hover:bg-[#333333] active:scale-[0.99] text-white text-[16px] font-semibold transition-all cursor-pointer"
              >
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                className="w-full h-14 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[#111111] text-[16px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{favorited ? 'Favorited' : 'Favorite'}</span>
                <Heart
                  className="w-5 h-5"
                  strokeWidth={1.8}
                  fill={favorited ? '#111111' : 'none'}
                />
              </button>
            </div>

            {/* Product Summary Copy */}
            <div className="mb-8 space-y-4 text-[15px] leading-relaxed text-[#111111]">
              <p>{product.description}</p>
              <ul className="list-disc pl-5 space-y-1.5 text-[14px] text-[#111111]">
                <li>Shown: {activeColorway.name}</li>
                <li>Style: {activeColorway.styleCode}</li>
                <li>Sport: {product.sport}</li>
              </ul>
            </div>

            {/* Expandable Accordions */}
            <div className="border-b border-[#E5E5E5]">
              <AccordionItem title="Product Details" defaultOpen>
                <ul className="list-disc pl-5 space-y-2 text-[14px] text-[#333333]">
                  {product.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </AccordionItem>

              <AccordionItem title="Shipping & Returns">
                <p className="text-[14px] text-[#333333] mb-3">
                  Free standard shipping on orders over $150 for Nike Members. Express delivery available at checkout.
                </p>
                <p className="text-[14px] text-[#333333]">
                  You can return your order for any reason, free of charge, within 60 days of delivery.
                </p>
              </AccordionItem>

              <AccordionItem
                title={`Reviews (${product.reviewCount})`}
                rightContent={
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.round(product.rating)
                            ? 'fill-[#111111] text-[#111111]'
                            : 'text-[#CCCCCC]'
                        }`}
                      />
                    ))}
                  </div>
                }
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#E5E5E5]">
                    <span className="text-[28px] font-semibold text-[#111111]">
                      {product.rating.toFixed(1)}
                    </span>
                    <div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#111111] text-[#111111]"
                          />
                        ))}
                      </div>
                      <p className="text-[13px] text-[#707072] mt-0.5">
                        Based on {product.reviewCount} verified reviews
                      </p>
                    </div>
                  </div>

                  {product.reviews.map((review) => (
                    <div key={review.id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-[14px] text-[#111111]">
                          {review.title}
                        </p>
                        <span className="text-[12px] text-[#707072] shrink-0">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[12px] text-[#707072]">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < review.rating
                                  ? 'fill-[#111111] text-[#111111]'
                                  : 'text-[#CCCCCC]'
                              }`}
                            />
                          ))}
                        </div>
                        <span>{review.author}</span>
                        <span>•</span>
                        <span>Fit: {review.fit}</span>
                      </div>
                      <p className="text-[14px] text-[#333333] pt-1">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Carousel */}
      <div className="mt-20">
        <HorizontalCarousel title="You Might Also Like" viewAllTo="/new-featured">
          {relatedProducts.map((related) => (
            <div
              key={related.id}
              className="snap-start shrink-0 w-[260px] sm:w-[300px] lg:w-[325px]"
            >
              <ProductCard product={related} />
            </div>
          ))}
        </HorizontalCarousel>
      </div>
    </div>
  );
}
