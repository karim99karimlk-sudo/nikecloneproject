export type GenderCategory = 'men' | 'women' | 'kids' | 'unisex';

export type SportCategory =
  | 'Running'
  | 'Basketball'
  | 'Lifestyle'
  | 'Training'
  | 'Skateboarding';

export type ProductBadge =
  | 'Just In'
  | 'Member Access'
  | 'Best Seller'
  | 'Promo Exclusion'
  | 'Sold Out'
  | 'Sustainable Materials';

export type ProductBrand = 'nike' | 'jordan';

export type SortOption = 'featured' | 'newest' | 'price_desc' | 'price_asc';

export type CategoryRoute =
  | 'new-featured'
  | 'men'
  | 'women'
  | 'kids'
  | 'jordan'
  | 'sale';

export type SizeSystem = 'US' | 'EU';

export interface SizeOption {
  us: string;
  eu: string;
  inStock: boolean;
}

export interface Colorway {
  id: string;
  name: string;
  colorGroup: ColorFilterOption;
  hex: string;
  secondaryHex?: string;
  styleCode: string;
  images: string[];
  thumbnail: string;
  imageFilter?: string;
}

export type ColorFilterOption =
  | 'Black'
  | 'White'
  | 'Red'
  | 'Grey'
  | 'Blue'
  | 'Green'
  | 'Volt';

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  fit: 'Runs Small' | 'True to Size' | 'Runs Large';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  brand: ProductBrand;
  gender: GenderCategory;
  sport: SportCategory;
  price: number;
  originalPrice?: number;
  badge?: ProductBadge;
  isNew?: boolean;
  isClassic?: boolean;
  isTrending?: boolean;
  classicLine?: string;
  releaseDate: string;
  description: string;
  highlights: string[];
  colorways: Colorway[];
  sizes: SizeOption[];
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  categoryType: 'shoes' | 'apparel';
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  colorwayId: string;
  colorwayName: string;
  styleCode: string;
  sizeUs: string;
  sizeEu: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  imageFilter?: string;
  availableSizes: SizeOption[];
}

export interface PriceRangeOption {
  id: string;
  label: string;
  min: number;
  max: number | null;
}

export interface FilterState {
  gender: GenderCategory[];
  priceRanges: string[];
  colors: ColorFilterOption[];
  sizes: string[];
  sports: SportCategory[];
  sort: SortOption;
  searchQuery?: string;
}

export interface MegaMenuColumn {
  title: string;
  links: {
    label: string;
    to: string;
  }[];
}

export interface NavCategory {
  label: string;
  to: string;
  routeKey: CategoryRoute;
  columns: MegaMenuColumn[];
}
