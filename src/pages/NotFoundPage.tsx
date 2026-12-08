import { Link } from 'react-router-dom';
import { NikeSwoosh } from '../components/BrandIcons';

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 sm:py-32 text-center">
      <div className="flex justify-center mb-6 text-[#111111]">
        <NikeSwoosh className="w-16 h-7" />
      </div>
      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#707072] mb-2">
        404
      </p>
      <h1 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-[#111111] leading-tight">
        We can&apos;t find the page you are looking for.
      </h1>
      <p className="text-[15px] text-[#707072] mt-3">
        Sorry for the inconvenience. Explore our latest drops or return to the homepage.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="px-7 py-3 rounded-full bg-[#111111] hover:bg-[#333333] text-white text-[15px] font-semibold transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/new-featured"
          className="px-7 py-3 rounded-full border border-[#CCCCCC] hover:border-[#111111] text-[#111111] text-[15px] font-semibold transition-colors"
        >
          Shop New &amp; Featured
        </Link>
      </div>
    </div>
  );
}
