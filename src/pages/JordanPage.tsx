import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { JumpmanLogo } from '../components/BrandIcons';
import { ProductCard } from '../components/ProductCard';

type JordanTab = 'all' | 'releases' | 'sport' | 'men' | 'women' | 'kids';

const JORDAN_SUBNAV: { key: JordanTab; label: string }[] = [
  { key: 'all', label: 'All Jordan' },
  { key: 'releases', label: 'New Releases' },
  { key: 'sport', label: 'Jordan Sport' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'kids', label: 'Kids' },
];

export function JordanPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get('tab') as JordanTab) || 'all';

  const jordanProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.brand === 'jordan');
    switch (activeTab) {
      case 'releases':
        return base.filter((p) => p.isNew || p.badge === 'Just In' || p.badge === 'Member Access');
      case 'sport':
        return base.filter((p) => p.sport === 'Basketball');
      case 'men':
        return base.filter((p) => p.gender === 'men' || p.gender === 'unisex');
      case 'women':
        return base.filter((p) => p.gender === 'women' || p.gender === 'unisex');
      case 'kids':
        return base.filter((p) => p.gender === 'kids');
      case 'all':
      default:
        return base;
    }
  }, [activeTab]);

  const handleTabClick = (tab: JordanTab) => {
    if (tab === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ tab });
    }
  };

  return (
    <div className="bg-[#0C0C0D] text-white min-h-screen -mb-20 pb-24">
      {/* Dedicated Jordan Brand Sub-Navbar */}
      <div className="sticky top-[60px] z-30 bg-[#111111]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 h-14 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <Link
            to="/jordan"
            className="flex items-center gap-2 text-white shrink-0 hover:opacity-80 transition-opacity"
          >
            <JumpmanLogo className="w-6 h-6" />
            <span className="font-nike-condensed text-[17px] uppercase tracking-wider font-bold">
              Jordan
            </span>
          </Link>

          <nav aria-label="Jordan Brand Navigation" className="flex items-center gap-1 sm:gap-2">
            {JORDAN_SUBNAV.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleTabClick(item.key)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111111]'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:block text-[12px] uppercase tracking-[0.14em] text-[#D43F21] font-semibold shrink-0">
            Est. 1985
          </div>
        </div>
      </div>

      {/* Jordan Editorial Hero */}
      <section className="relative w-full h-[72vh] min-h-[500px] max-h-[780px] overflow-hidden bg-black">
        <img
          src="/images/jordan-hero.jpg"
          alt="Jordan Brand aerial dunk spotlight"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0D] via-black/45 to-black/20" />

        <div className="absolute inset-x-0 bottom-0 max-w-[1440px] mx-auto px-6 xl:px-12 pb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D43F21] text-white text-[11px] font-bold uppercase tracking-[0.14em] mb-4">
            Member Access
          </div>
          <h1 className="font-nike-display text-[56px] sm:text-[82px] lg:text-[108px] text-white leading-[0.92]">
            FLIGHT NEVER FOLDS.
          </h1>
          <p className="text-[15px] sm:text-[17px] text-white/80 max-w-xl mt-4 leading-relaxed">
            From the 1985 banned silhouette to the latest IsoPlate court weaponry—every Jordan drop is engineered to defy gravity.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/product/air-jordan-1-retro-high-og"
              className="px-6 py-2.5 rounded-full bg-white hover:bg-[#E5E5E5] text-[#111111] text-[15px] font-semibold transition-colors"
            >
              Shop Air Jordan 1
            </Link>
            <Link
              to="/product/air-jordan-4-retro-bred"
              className="px-6 py-2.5 rounded-full border border-white/40 hover:border-white text-white text-[15px] font-semibold transition-colors"
            >
              Shop AJ4 Bred
            </Link>
          </div>
        </div>
      </section>

      {/* Filtered Jordan-Only Product Grid */}
      <section id="releases" className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 border-b border-white/10 pb-5">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#D43F21] mb-1">
              Jordan Collection
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-white">
              {JORDAN_SUBNAV.find((t) => t.key === activeTab)?.label ?? 'All Jordan'} ({jordanProducts.length})
            </h2>
          </div>
          <Link
            to="/men?sport=basketball"
            className="text-[14px] font-semibold text-white/75 hover:text-white underline underline-offset-4"
          >
            View All Basketball
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6">
          {jordanProducts.map((product) => (
            <ProductCard key={product.id} product={product} dark />
          ))}
        </div>
      </section>

      {/* Air Jordan Heritage Spotlight */}
      <section id="heritage" className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#151517] border border-white/10 overflow-hidden">
          <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-[#1D1D1F]">
            <img
              src="/images/prod-dunk-crimson.jpg"
              alt="Air Jordan Heritage leather craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D43F21] mb-3">
              Air Jordan Heritage Spotlight
            </p>
            <h3 className="font-nike-display text-[42px] sm:text-[54px] text-white leading-[0.95]">
              THE LEGACY OF RED &amp; BLACK.
            </h3>
            <p className="text-[15px] text-white/75 mt-5 leading-relaxed">
              When the original crimson and jet-black silhouette hit the hardwood in 1985, it broke league uniform rules and rewrote sneaker culture forever. Remastered with full-grain leather and heritage tooling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/product/air-jordan-1-retro-high-og"
                className="px-6 py-2.5 rounded-full bg-[#D43F21] hover:bg-[#B83217] text-white text-[14px] font-semibold transition-colors"
              >
                Explore the AJ1 High OG
              </Link>
              <Link
                to="/product/jordan-luka-3"
                className="px-6 py-2.5 rounded-full border border-white/25 hover:border-white text-white text-[14px] font-semibold transition-colors"
              >
                Jordan Performance
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
