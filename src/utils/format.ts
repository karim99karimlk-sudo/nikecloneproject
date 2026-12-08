import type {
  CategoryRoute,
  ColorFilterOption,
  FilterState,
  GenderCategory,
  Product,
  SortOption,
  SportCategory,
} from '../types';
import { PRICE_RANGES } from '../data/navigation';

export function formatPrice(amount: number): string {
  const isWhole = Math.abs(amount - Math.round(amount)) < 0.001;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function parseFiltersFromSearchParams(params: URLSearchParams): FilterState {
  const genderParam = params.get('gender');
  const priceParam = params.get('price');
  const colorParam = params.get('color');
  const sizeParam = params.get('size');
  const sportParam = params.get('sport');
  const sortParam = params.get('sort') as SortOption | null;
  const qParam = params.get('q') ?? undefined;

  const validSorts: SortOption[] = ['featured', 'newest', 'price_desc', 'price_asc'];
  const sort: SortOption =
    sortParam && validSorts.includes(sortParam) ? sortParam : 'featured';

  return {
    gender: genderParam
      ? (genderParam.split(',').filter(Boolean) as GenderCategory[])
      : [],
    priceRanges: priceParam ? priceParam.split(',').filter(Boolean) : [],
    colors: colorParam
      ? (colorParam.split(',').filter(Boolean) as ColorFilterOption[])
      : [],
    sizes: sizeParam ? sizeParam.split(',').filter(Boolean) : [],
    sports: sportParam
      ? (sportParam
          .split(',')
          .filter(Boolean)
          .map((s) => {
            const lower = s.toLowerCase();
            if (lower === 'running') return 'Running';
            if (lower === 'basketball') return 'Basketball';
            if (lower === 'lifestyle') return 'Lifestyle';
            if (lower === 'training') return 'Training';
            if (lower === 'skateboarding') return 'Skateboarding';
            return s as SportCategory;
          }) as SportCategory[])
      : [],
    sort,
    searchQuery: qParam,
  };
}

export function serializeFiltersToSearchParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.gender.length > 0) params.set('gender', filters.gender.join(','));
  if (filters.priceRanges.length > 0) params.set('price', filters.priceRanges.join(','));
  if (filters.colors.length > 0) params.set('color', filters.colors.join(','));
  if (filters.sizes.length > 0) params.set('size', filters.sizes.join(','));
  if (filters.sports.length > 0) {
    params.set(
      'sport',
      filters.sports.map((s) => s.toLowerCase()).join(',')
    );
  }
  if (filters.sort && filters.sort !== 'featured') params.set('sort', filters.sort);
  if (filters.searchQuery && filters.searchQuery.trim().length > 0) {
    params.set('q', filters.searchQuery.trim());
  }
  return params;
}

export function filterProductsByRouteAndState(
  products: Product[],
  route: CategoryRoute,
  filters: FilterState
): Product[] {
  let list = products.filter((product) => {
    switch (route) {
      case 'men':
        return product.gender === 'men' || product.gender === 'unisex';
      case 'women':
        return product.gender === 'women' || product.gender === 'unisex';
      case 'kids':
        return product.gender === 'kids';
      case 'jordan':
        return product.brand === 'jordan';
      case 'sale':
        return typeof product.originalPrice === 'number' && product.originalPrice > product.price;
      case 'new-featured':
      default:
        return true;
    }
  });

  if (filters.searchQuery && filters.searchQuery.trim()) {
    const q = filters.searchQuery.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.sport.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.colorways.some((c) => c.name.toLowerCase().includes(q))
    );
  }

  if (filters.gender.length > 0) {
    list = list.filter((p) => filters.gender.includes(p.gender));
  }

  if (filters.sports.length > 0) {
    list = list.filter((p) => filters.sports.includes(p.sport));
  }

  if (filters.colors.length > 0) {
    list = list.filter((p) =>
      p.colorways.some((c) => filters.colors.includes(c.colorGroup))
    );
  }

  if (filters.sizes.length > 0) {
    list = list.filter((p) =>
      p.sizes.some((s) => s.inStock && filters.sizes.includes(s.us))
    );
  }

  if (filters.priceRanges.length > 0) {
    const selectedRanges = PRICE_RANGES.filter((r) => filters.priceRanges.includes(r.id));
    if (selectedRanges.length > 0) {
      list = list.filter((p) =>
        selectedRanges.some(
          (range) => p.price >= range.min && (range.max === null || p.price <= range.max)
        )
      );
    }
  }

  const sorted = [...list];
  switch (filters.sort) {
    case 'newest':
      sorted.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
      break;
    case 'price_desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'price_asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        const scoreA = (a.isNew ? 3 : 0) + (a.isTrending ? 2 : 0) + a.rating;
        const scoreB = (b.isNew ? 3 : 0) + (b.isTrending ? 2 : 0) + b.rating;
        return scoreB - scoreA;
      });
      break;
  }

  return sorted;
}
