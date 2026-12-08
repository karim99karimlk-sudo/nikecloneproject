import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HorizontalCarouselProps {
  title: string;
  viewAllTo?: string;
  viewAllLabel?: string;
  dark?: boolean;
  children: ReactNode;
}

export function HorizontalCarousel({
  title,
  viewAllTo,
  viewAllLabel = 'Shop All',
  dark = false,
  children,
}: HorizontalCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 300);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-12">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2
          className={`text-[22px] sm:text-[24px] font-semibold tracking-tight ${
            dark ? 'text-white' : 'text-[#111111]'
          }`}
        >
          {title}
        </h2>

        <div className="flex items-center gap-3">
          {viewAllTo && (
            <Link
              to={viewAllTo}
              className={`text-[15px] font-medium transition-opacity hover:opacity-65 mr-1 ${
                dark ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {viewAllLabel}
            </Link>
          )}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${title} left`}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default ${
                dark
                  ? canScrollLeft
                    ? 'bg-[#2A2A2D] hover:bg-[#3A3A3F] text-white'
                    : 'bg-[#1A1A1C] text-[#55555A]'
                  : canScrollLeft
                    ? 'bg-[#E5E5E5] hover:bg-[#CCCCCC] text-[#111111]'
                    : 'bg-[#F5F5F5] text-[#CCCCCC]'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              disabled={!canScrollRight}
              aria-label={`Scroll ${title} right`}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default ${
                dark
                  ? canScrollRight
                    ? 'bg-[#2A2A2D] hover:bg-[#3A3A3F] text-white'
                    : 'bg-[#1A1A1C] text-[#55555A]'
                  : canScrollRight
                    ? 'bg-[#E5E5E5] hover:bg-[#CCCCCC] text-[#111111]'
                    : 'bg-[#F5F5F5] text-[#CCCCCC]'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {children}
      </div>
    </section>
  );
}
