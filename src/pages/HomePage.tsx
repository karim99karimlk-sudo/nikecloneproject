import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { CLASSICS_SPOTLIGHT_CARDS, SHOP_BY_SPORT_CARDS } from '../data/navigation';
import { HorizontalCarousel } from '../components/HorizontalCarousel';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const trendingProducts = PRODUCTS.filter((p) => p.isTrending);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Full-Bleed Campaign Hero */}
      <section className="relative w-full">
        <div className="relative w-full h-[74vh] min-h-[520px] max-h-[820px] overflow-hidden bg-[#111111]">
          <img
            src="/images/hero-airmax.jpg"
            alt="Nike Air Max Dn campaign athlete running at dawn"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 max-w-[1440px] mx-auto px-6 xl:px-12 pb-12 sm:pb-16">
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.14em] text-[#CEFF00] mb-2">
              Just In • Nike Running & Air
            </p>
            <h1 className="font-nike-display text-[52px] sm:text-[74px] lg:text-[96px] text-white max-w-3xl">
              FEEL THE UNREAL.
            </h1>
            <p className="text-[15px] sm:text-[17px] text-white/90 max-w-xl mt-4 leading-relaxed">
              Meet the next generation of Dynamic Air and ReactX cushioning—engineered to turn every stride into effortless momentum.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/product/nike-air-max-dn"
                className="px-6 py-2.5 rounded-full bg-white hover:bg-[#E5E5E5] text-[#111111] text-[15px] font-semibold transition-colors"
              >
                Shop Air Max Dn
              </Link>
              <Link
                to="/new-featured"
                className="px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/40 text-white text-[15px] font-semibold transition-colors"
              >
                Explore New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured 2-Column Editorial Split Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12">
        <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#111111] mb-5">
          Featured
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {/* Split Left: Women's Studio & Running */}
          <Link
            to="/women"
            className="group relative aspect-[4/5] sm:aspect-[4/4.6] overflow-hidden bg-[#111111] block"
          >
            <img
              src="/images/featured-women.jpg"
              alt="Nike Women performance training editorial"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-8 left-7 right-7 text-white">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-1">
                Nike Women
              </p>
              <h3 className="text-[26px] sm:text-[30px] font-semibold tracking-tight leading-tight">
                Engineered for Every Move
              </h3>
              <span className="mt-4 inline-flex items-center px-6 py-2.5 rounded-full bg-white text-[#111111] text-[14px] font-semibold group-hover:bg-[#E5E5E5] transition-colors">
                Shop Women
              </span>
            </div>
          </Link>

          {/* Split Right: Men's Court & Sportswear */}
          <Link
            to="/men"
            className="group relative aspect-[4/5] sm:aspect-[4/4.6] overflow-hidden bg-[#111111] block"
          >
            <img
              src="/images/featured-men.jpg"
              alt="Nike Men street sportswear editorial"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
            <div className="absolute bottom-8 left-7 right-7 text-white">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-1">
                Nike Tech & Court
              </p>
              <h3 className="text-[26px] sm:text-[30px] font-semibold tracking-tight leading-tight">
                Built for City Concrete
              </h3>
              <span className="mt-4 inline-flex items-center px-6 py-2.5 rounded-full bg-white text-[#111111] text-[14px] font-semibold group-hover:bg-[#E5E5E5] transition-colors">
                Shop Men
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Shop by Classics Horizontal Carousel */}
      <HorizontalCarousel title="Shop by Classics" viewAllTo="/new-featured">
        {CLASSICS_SPOTLIGHT_CARDS.map((classic) => (
          <Link
            key={classic.title}
            to={classic.to}
            className="group snap-start shrink-0 w-[230px] sm:w-[270px] lg:w-[290px] block"
          >
            <div className="aspect-square bg-[#F5F5F5] overflow-hidden mb-3">
              <img
                src={classic.image}
                alt={classic.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <h3 className="text-[17px] font-semibold text-[#111111] group-hover:text-[#707072] transition-colors">
              {classic.title}
            </h3>
          </Link>
        ))}
      </HorizontalCarousel>

      {/* 4. Trending Now Product Slider */}
      <HorizontalCarousel
        title="Trending Now"
        viewAllTo="/new-featured"
        viewAllLabel="View All"
      >
        {trendingProducts.map((product) => (
          <div
            key={product.id}
            className="snap-start shrink-0 w-[260px] sm:w-[300px] lg:w-[325px]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </HorizontalCarousel>

      {/* 5. "Don't Miss" Editorial Spotlight */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12">
        <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#111111] mb-5">
          Don&apos;t Miss
        </h2>
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/7.5] overflow-hidden bg-[#111111]">
          <img
            src="/images/spotlight-pegasus.jpg"
            alt="Nike Pegasus 41 wet asphalt running campaign"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
        </div>
        <div className="text-center max-w-2xl mx-auto pt-8 sm:pt-10 px-4">
          <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#707072] mb-2">
            Nike Pegasus 41
          </p>
          <h3 className="font-nike-display text-[44px] sm:text-[62px] text-[#111111]">
            DON&apos;T WASTE YOUR ENERGY.
          </h3>
          <p className="text-[15px] sm:text-[16px] text-[#111111] mt-3 leading-relaxed">
            Run in Pegasus 41 with ReactX foam and dual Air Zoom units for responsive energy return mile after mile.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/product/nike-pegasus-41"
              className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[15px] font-semibold transition-colors"
            >
              Shop Pegasus 41
            </Link>
            <Link
              to="/jordan"
              className="px-6 py-2.5 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[#111111] text-[15px] font-semibold transition-colors"
            >
              Explore Jordan
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Shop by Sport Slider */}
      <HorizontalCarousel title="Shop by Sport" viewAllTo="/new-featured">
        {SHOP_BY_SPORT_CARDS.map((sport) => (
          <Link
            key={sport.title}
            to={sport.to}
            className="group snap-start shrink-0 w-[270px] sm:w-[320px] lg:w-[340px] block"
          >
            <div className="relative aspect-[4/5] bg-[#111111] overflow-hidden mb-3.5">
              <img
                src={sport.image}
                alt={sport.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 px-5 py-2 rounded-full bg-white text-[#111111] text-[14px] font-semibold group-hover:bg-[#E5E5E5] transition-colors">
                {sport.title}
              </span>
            </div>
            <p className="text-[14px] text-[#707072]">{sport.subtitle}</p>
          </Link>
        ))}
      </HorizontalCarousel>
    </div>
  );
}
