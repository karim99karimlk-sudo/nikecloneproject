import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { FOOTER_COLUMNS } from '../data/navigation';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E5E5] mt-20">
      <div className="max-w-[1440px] mx-auto px-6 xl:px-12 pt-12 pb-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 pb-12">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[14px] font-semibold text-[#111111] mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13px] font-medium text-[#707072] hover:text-[#111111] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex lg:justify-end items-start">
            <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#707072]">
              <Globe className="w-4 h-4 text-[#111111]" />
              <span>United States</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#707072]">
          <p>© {new Date().getFullYear()} Nike, Inc. All Rights Reserved. Editorial Clone Demo.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/" className="hover:text-[#111111] transition-colors">
              Guides
            </Link>
            <Link to="/" className="hover:text-[#111111] transition-colors">
              Terms of Sale
            </Link>
            <Link to="/" className="hover:text-[#111111] transition-colors">
              Terms of Use
            </Link>
            <Link to="/" className="hover:text-[#111111] transition-colors">
              Nike Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
