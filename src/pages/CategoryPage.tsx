import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import type {
  CategoryRoute,
  ColorFilterOption,
  GenderCategory,
  SortOption,
  SportCategory,
} from '../types';
import { PRODUCTS } from '../data/products';
import {
  filterProductsByRouteAndState,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
} from '../utils/format';
import { FilterSidebar } from '../components/FilterSidebar';
import { ProductCard } from '../components/ProductCard';

interface CategoryPageProps {
  route: CategoryRoute;
}

const ROUTE_TITLES: Record<CategoryRoute, string> = {
  'new-featured': 'New & Featured',
  men: "Men's Shoes & Gear",
  women: "Women's Shoes & Gear",
  kids: "Kids' Shoes",
  jordan: 'Jordan',
  sale: 'Sale',
};

const SORT_LABELS: Record<SortOption, string> = {
  featured: 'Featured',
  newest: 'Newest',
  price_desc: 'Price: High-Low',
  price_asc: 'Price: Low-High',
};

export function CategoryPage({ route }: CategoryPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showDesktopFilters, setShowDesktopFilters] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const filters = useMemo(
    () => parseFiltersFromSearchParams(searchParams),
    [searchParams]
  );

  const filteredProducts = useMemo(
    () => filterProductsByRouteAndState(PRODUCTS, route, filters),
    [route, filters]
  );

  const updateFilters = (next: typeof filters) => {
    setSearchParams(serializeFiltersToSearchParams(next), { replace: true });
  };

  const toggleItem = <T,>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

  const handleToggleGender = (g: GenderCategory) =>
    updateFilters({ ...filters, gender: toggleItem(filters.gender, g) });

  const handleTogglePriceRange = (id: string) =>
    updateFilters({ ...filters, priceRanges: toggleItem(filters.priceRanges, id) });

  const handleToggleColor = (c: ColorFilterOption) =>
    updateFilters({ ...filters, colors: toggleItem(filters.colors, c) });

  const handleToggleSize = (s: string) =>
    updateFilters({ ...filters, sizes: toggleItem(filters.sizes, s) });

  const handleToggleSport = (sport: SportCategory) =>
    updateFilters({ ...filters, sports: toggleItem(filters.sports, sport) });

  const handleSortChange = (sort: SortOption) => {
    updateFilters({ ...filters, sort });
    setSortDropdownOpen(false);
  };

  const clearAllFilters = () => {
    updateFilters({
      gender: [],
      priceRanges: [],
      colors: [],
      sizes: [],
      sports: [],
      sort: filters.sort,
      searchQuery: undefined,
    });
  };

  const activeFilterCount =
    filters.gender.length +
    filters.priceRanges.length +
    filters.colors.length +
    filters.sizes.length +
    filters.sports.length +
    (filters.searchQuery ? 1 : 0);

  const showGenderFilter = route === 'new-featured' || route === 'sale';

  const headingTitle = filters.searchQuery
    ? `Search Results for "${filters.searchQuery}"`
    : ROUTE_TITLES[route];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 pb-16">
      {/* Sticky Category Header */}
      <div className="sticky top-[60px] z-20 bg-white/95 backdrop-blur-sm py-4 sm:py-5 flex items-center justify-between gap-4 border-b border-transparent">
        <div className="min-w-0">
          <h1 className="text-[20px] sm:text-[24px] font-semibold tracking-tight text-[#111111] truncate">
            {headingTitle}{' '}
            <span className="text-[#707072] font-normal">
              ({filteredProducts.length})
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-3 sm:gap-6 shrink-0">
          {/* Desktop Hide/Show Filters */}
          <button
            type="button"
            onClick={() => setShowDesktopFilters((prev) => !prev)}
            className="hidden lg:inline-flex items-center gap-2 text-[15px] font-medium text-[#111111] hover:text-[#707072] transition-colors cursor-pointer"
          >
            <span>{showDesktopFilters ? 'Hide Filters' : 'Show Filters'}</span>
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#CCCCCC] text-[14px] font-medium text-[#111111] cursor-pointer"
          >
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="text-[12px] font-semibold">({activeFilterCount})</span>
            )}
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {/* Sort By Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSortDropdownOpen((prev) => !prev)}
              aria-expanded={sortDropdownOpen}
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#111111] hover:text-[#707072] transition-colors cursor-pointer"
            >
              <span>Sort By:</span>
              <span className="text-[#707072] hidden sm:inline">
                {SORT_LABELS[filters.sort]}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  sortDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {sortDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setSortDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E5E5E5] rounded-xl py-2 shadow-lg z-20">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSortChange(key)}
                      className={`w-full text-left px-4 py-2 text-[14px] transition-colors cursor-pointer ${
                        filters.sort === key
                          ? 'font-semibold text-[#111111] bg-[#F5F5F5]'
                          : 'font-medium text-[#707072] hover:text-[#111111] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      {SORT_LABELS[key]}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pb-5">
          {filters.searchQuery && (
            <button
              type="button"
              onClick={() => updateFilters({ ...filters, searchQuery: undefined })}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[13px] font-medium text-[#111111] cursor-pointer"
            >
              <span>Query: {filters.searchQuery}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          {filters.sports.map((sport) => (
            <button
              key={sport}
              type="button"
              onClick={() => handleToggleSport(sport)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[13px] font-medium text-[#111111] cursor-pointer"
            >
              <span>{sport}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ))}
          {filters.gender.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => handleToggleGender(g)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[13px] font-medium capitalize text-[#111111] cursor-pointer"
            >
              <span>{g}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ))}
          {filters.colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => handleToggleColor(c)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[13px] font-medium text-[#111111] cursor-pointer"
            >
              <span>{c}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ))}
          {filters.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleToggleSize(s)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[13px] font-medium text-[#111111] cursor-pointer"
            >
              <span>Size {s}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ))}
          {filters.priceRanges.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleTogglePriceRange(id)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[13px] font-medium text-[#111111] cursor-pointer"
            >
              <span>{id.replace('-', ' ').toUpperCase()}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ))}

          <button
            type="button"
            onClick={clearAllFilters}
            className="text-[13px] font-semibold text-[#707072] hover:text-[#111111] underline underline-offset-4 ml-2 cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Sidebar + Product Grid */}
      <div className="flex gap-10 pt-2">
        {/* Desktop Collapsible Filter Sidebar */}
        <aside
          aria-label="Product Filters"
          className={`hidden lg:block shrink-0 transition-all duration-300 ${
            showDesktopFilters
              ? 'w-[240px] opacity-100'
              : 'w-0 opacity-0 overflow-hidden pointer-events-none -mr-10'
          }`}
        >
          <div className="sticky top-[132px] max-h-[calc(100vh-148px)] overflow-y-auto pr-2">
            <FilterSidebar
              filters={filters}
              showGenderFilter={showGenderFilter}
              onToggleGender={handleToggleGender}
              onTogglePriceRange={handleTogglePriceRange}
              onToggleColor={handleToggleColor}
              onToggleSize={handleToggleSize}
              onToggleSport={handleToggleSport}
            />
          </div>
        </aside>

        {/* Product Grid: 3 columns desktop, 2 columns mobile */}
        <div className="flex-1 min-w-0">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-[#F5F5F5] px-6">
              <h2 className="text-[20px] font-semibold text-[#111111]">
                No products match your selected filters.
              </h2>
              <p className="text-[15px] text-[#707072] mt-2">
                Try removing a filter or resetting your selection to browse the full catalog.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-4 gap-y-9 sm:gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Filters"
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileFiltersOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMobileFiltersOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 w-full max-w-[360px] bg-white flex flex-col transition-transform duration-300 ${
            mobileFiltersOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E5]">
            <h2 className="text-[18px] font-semibold text-[#111111]">Filter</h2>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
              className="w-9 h-9 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <FilterSidebar
              filters={filters}
              showGenderFilter={showGenderFilter}
              onToggleGender={handleToggleGender}
              onTogglePriceRange={handleTogglePriceRange}
              onToggleColor={handleToggleColor}
              onToggleSize={handleToggleSize}
              onToggleSport={handleToggleSport}
            />
          </div>
          <div className="p-4 border-t border-[#E5E5E5] grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={clearAllFilters}
              className="h-11 rounded-full border border-[#CCCCCC] text-[14px] font-semibold text-[#111111] cursor-pointer"
            >
              Clear ({activeFilterCount})
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="h-11 rounded-full bg-[#111111] text-white text-[14px] font-semibold cursor-pointer"
            >
              Apply ({filteredProducts.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
