import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { NAV_CATEGORIES, POPULAR_SEARCHES } from '../data/navigation';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice } from '../utils/format';
import { JumpmanLogo, NikeSwoosh } from './BrandIcons';

export function Navbar() {
  const { totalItems } = useCart();
  const { count: favoritesCount } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();

  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [memberModalMode, setMemberModalMode] = useState<'signin' | 'join' | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // Close drawers/menus on route change
  useEffect(() => {
    setActiveMegaMenu(null);
    setSearchOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  // Focus search input when overlay opens
  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [searchOpen]);

  // Close overlays on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMegaMenu(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setMemberModalMode(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when full-screen overlays are open
  useEffect(() => {
    if (searchOpen || mobileMenuOpen || memberModalMode) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen, mobileMenuOpen, memberModalMode]);

  const activeCategory = useMemo(
    () => NAV_CATEGORIES.find((cat) => cat.routeKey === activeMegaMenu) ?? null,
    [activeMegaMenu]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.sport.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.colorways.some((c) => c.name.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const handleNavMouseEnter = (routeKey: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMegaMenu(routeKey);
  };

  const handleNavMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
    }, 120);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/new-featured?q=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Tier 1: Top Utility Bar */}
      <div className="hidden lg:block bg-[#F5F5F5] text-[#111111]">
        <div className="max-w-[1440px] mx-auto px-6 xl:px-12 h-9 flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-4">
            <Link
              to="/jordan"
              aria-label="Jordan Brand Hub"
              className="text-[#111111] hover:opacity-60 transition-opacity flex items-center"
            >
              <JumpmanLogo className="w-[18px] h-[18px]" />
            </Link>
          </div>
          <nav aria-label="Utility Navigation" className="flex items-center gap-3 text-[12px]">
            <Link
              to="/new-featured"
              className="hover:text-[#707072] transition-colors"
            >
              Find a Store
            </Link>
            <span className="text-[#111111]/40 select-none">|</span>
            <Link
              to="/bag"
              className="hover:text-[#707072] transition-colors"
            >
              Help
            </Link>
            <span className="text-[#111111]/40 select-none">|</span>
            <button
              type="button"
              onClick={() => setMemberModalMode('join')}
              className="hover:text-[#707072] transition-colors cursor-pointer"
            >
              Join Us
            </button>
            <span className="text-[#111111]/40 select-none">|</span>
            <button
              type="button"
              onClick={() => setMemberModalMode('signin')}
              className="hover:text-[#707072] transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </nav>
        </div>
      </div>

      {/* Tier 2: Main Sticky Navbar */}
      <header
        className="sticky top-0 z-40 bg-white border-b border-transparent transition-colors"
        onMouseLeave={handleNavMouseLeave}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 h-15 flex items-center justify-between gap-4">
          {/* Left: Nike Swoosh */}
          <Link
            to="/"
            aria-label="Nike Home Page"
            className="shrink-0 text-[#111111] hover:opacity-70 transition-opacity -ml-1"
          >
            <NikeSwoosh className="w-15 h-6" />
          </Link>

          {/* Center: Category Links */}
          <nav
            aria-label="Main Categories"
            className="hidden lg:flex items-center justify-center h-full"
          >
            {NAV_CATEGORIES.map((category) => (
              <div
                key={category.routeKey}
                className="h-full flex items-center"
                onMouseEnter={() => handleNavMouseEnter(category.routeKey)}
              >
                <NavLink
                  to={category.to}
                  onFocus={() => setActiveMegaMenu(category.routeKey)}
                  className={({ isActive }) =>
                    `px-3.5 h-full flex items-center text-[15px] font-semibold tracking-[-0.01em] border-b-2 transition-colors ${
                      isActive || activeMegaMenu === category.routeKey
                        ? 'border-[#111111] text-[#111111]'
                        : 'border-transparent text-[#111111] hover:border-[#111111]'
                    }`
                  }
                >
                  {category.label}
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Right: Pill Search, Favorites, Bag, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Desktop Pill Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open Search"
              className="hidden md:flex items-center gap-2.5 bg-[#F5F5F5] hover:bg-[#E5E5E5] transition-colors rounded-full h-10 w-44 xl:w-48 px-3.5 text-left cursor-pointer group"
            >
              <Search className="w-[18px] h-[18px] text-[#111111] shrink-0" strokeWidth={2} />
              <span className="text-[15px] text-[#707072] group-hover:text-[#111111] transition-colors truncate">
                Search
              </span>
            </button>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open Search"
              className="md:hidden w-10 h-10 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5 text-[#111111]" strokeWidth={1.8} />
            </button>

            {/* Favorites */}
            <Link
              to="/favorites"
              aria-label={`Favorites (${favoritesCount} saved)`}
              className="relative w-10 h-10 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center transition-colors"
            >
              <Heart className="w-[21px] h-[21px] text-[#111111]" strokeWidth={1.8} />
              {favoritesCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#111111] text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                  {favoritesCount > 9 ? '9+' : favoritesCount}
                </span>
              )}
            </Link>

            {/* Bag */}
            <Link
              to="/bag"
              aria-label={`Shopping Bag (${totalItems} items)`}
              className="relative w-10 h-10 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center transition-colors"
            >
              <ShoppingBag className="w-[21px] h-[21px] text-[#111111]" strokeWidth={1.8} />
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#111111] text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                  {totalItems > 99 ? '99' : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              className="lg:hidden w-10 h-10 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6 text-[#111111]" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Desktop Hover Mega-Menu */}
        <div
          onMouseEnter={() => {
            if (closeTimerRef.current) {
              window.clearTimeout(closeTimerRef.current);
              closeTimerRef.current = null;
            }
          }}
          className={`hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-[#E5E5E5] transition-all duration-200 origin-top ${
            activeCategory
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          {activeCategory && (
            <div className="max-w-[960px] mx-auto px-12 py-10 grid grid-cols-3 gap-12">
              {activeCategory.columns.map((col) => (
                <div key={col.title}>
                  <h3 className="text-[15px] font-semibold text-[#111111] mb-3.5">
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          onClick={() => setActiveMegaMenu(null)}
                          className="text-[14px] font-medium text-[#707072] hover:text-[#111111] transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Mega-Menu Backdrop */}
      {activeCategory && (
        <div
          aria-hidden="true"
          onClick={() => setActiveMegaMenu(null)}
          className="hidden lg:block fixed inset-0 top-[96px] z-30 bg-black/30 backdrop-blur-[2px] transition-opacity"
        />
      )}

      {/* Search Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search Nike Catalog"
        className={`fixed inset-0 z-50 transition-opacity duration-200 ${
          searchOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
        />
        <div
          className={`relative bg-white w-full transition-transform duration-300 ease-out ${
            searchOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 py-4">
            <div className="flex items-center justify-between gap-4">
              <Link
                to="/"
                onClick={() => setSearchOpen(false)}
                aria-label="Nike Home"
                className="hidden sm:block text-[#111111]"
              >
                <NikeSwoosh className="w-14 h-5" />
              </Link>

              <form onSubmit={handleSearchSubmit} className="flex-1 max-w-2xl mx-auto">
                <div className="relative flex items-center">
                  <Search
                    className="w-5 h-5 text-[#111111] absolute left-4 pointer-events-none"
                    strokeWidth={2}
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search shoes, Jordan, running..."
                    className="w-full h-11 bg-[#F5F5F5] hover:bg-[#EBEBEB] focus:bg-[#F5F5F5] rounded-full pl-12 pr-10 text-[15px] text-[#111111] placeholder:text-[#707072] focus:outline-none focus:ring-2 focus:ring-[#111111]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search query"
                      className="absolute right-3 p-1 rounded-full hover:bg-black/10 text-[#111111] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[15px] font-semibold text-[#111111] hover:text-[#707072] transition-colors px-2 py-1 cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {/* Popular Terms & Live Results */}
            <div className="max-w-5xl mx-auto pt-8 pb-10">
              {!searchQuery.trim() && (
                <div className="mb-8">
                  <p className="text-[13px] font-medium text-[#707072] mb-3">
                    Popular Search Terms
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(term)}
                        className="px-4 py-2 rounded-full bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[14px] font-medium text-[#111111] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[13px] font-medium text-[#707072]">
                    {searchQuery.trim()
                      ? `Top Results for "${searchQuery.trim()}"`
                      : 'Trending Products'}
                  </p>
                  {searchQuery.trim() && searchResults.length > 0 && (
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="text-[13px] font-semibold text-[#111111] underline underline-offset-4 hover:text-[#707072] cursor-pointer"
                    >
                      View all results
                    </button>
                  )}
                </div>

                {searchResults.length === 0 ? (
                  <p className="text-[15px] text-[#707072] py-6">
                    No matching products found. Try searching for Air Max, Jordan, Dunk, or Pegasus.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {searchResults.map((product) => {
                      const primary = product.colorways[0];
                      return (
                        <Link
                          key={product.id}
                          to={`/product/${product.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="group block"
                        >
                          <div className="aspect-square bg-[#F5F5F5] overflow-hidden mb-2.5">
                            <img
                              src={primary.thumbnail}
                              alt={product.name}
                              style={
                                primary.imageFilter
                                  ? { filter: primary.imageFilter }
                                  : undefined
                              }
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <p className="text-[14px] font-medium text-[#111111] truncate">
                            {product.name}
                          </p>
                          <p className="text-[13px] text-[#707072] truncate">
                            {product.subtitle}
                          </p>
                          <p className="text-[14px] font-medium text-[#111111] mt-1">
                            {formatPrice(product.price)}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Slide-Over Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-[85%] max-w-[340px] bg-white flex flex-col transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-end p-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Menu"
              className="w-10 h-10 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center cursor-pointer"
            >
              <X className="w-6 h-6 text-[#111111]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-7 pb-10">
            <nav aria-label="Mobile Categories" className="space-y-1">
              {NAV_CATEGORIES.map((category) => (
                <Link
                  key={category.routeKey}
                  to={category.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 text-[22px] font-medium text-[#111111] hover:text-[#707072] transition-colors"
                >
                  <span>{category.label}</span>
                  <ChevronRight className="w-5 h-5 text-[#111111]" />
                </Link>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
              <Link
                to="/jordan"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 py-2 text-[16px] font-semibold text-[#111111]"
              >
                <JumpmanLogo className="w-6 h-6" />
                <span>Jordan Brand</span>
              </Link>
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-[15px] text-[#707072] leading-relaxed">
                Become a Nike Member for the best products, inspiration, and stories in sport.
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMemberModalMode('join');
                  }}
                  className="px-5 py-2 rounded-full bg-[#111111] text-white text-[14px] font-semibold hover:bg-[#333333] transition-colors cursor-pointer"
                >
                  Join Us
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMemberModalMode('signin');
                  }}
                  className="px-5 py-2 rounded-full border border-[#CCCCCC] text-[#111111] text-[14px] font-semibold hover:border-[#111111] transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E5E5] space-y-3 text-[15px] font-medium">
              <Link
                to="/bag"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-[#111111]"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Bag ({totalItems})</span>
              </Link>
              <Link
                to="/favorites"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-[#111111]"
              >
                <Heart className="w-5 h-5" />
                <span>Favorites ({favoritesCount})</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightweight Nike Member Modal (Join Us / Sign In) */}
      {memberModalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Nike Membership"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setMemberModalMode(null)}
          />
          <div className="relative bg-white w-full max-w-md rounded-2xl p-8 z-10">
            <button
              type="button"
              onClick={() => setMemberModalMode(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#F5F5F5] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-5">
              <NikeSwoosh className="w-12 h-5" />
              <JumpmanLogo className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111111] mb-2">
              {memberModalMode === 'join'
                ? 'Become a Nike Member.'
                : 'Enter your email to sign in.'}
            </h2>
            <p className="text-[14px] text-[#707072] mb-6">
              Get Member Access to limited Air Jordan drops, free standard shipping on $150+, and curated gear.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMemberModalMode(null);
              }}
              className="space-y-4"
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full h-12 px-4 rounded-lg border border-[#CCCCCC] focus:border-[#111111] focus:outline-none text-[15px]"
              />
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[15px] font-semibold transition-colors cursor-pointer"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
