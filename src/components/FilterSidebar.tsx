import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import type {
  ColorFilterOption,
  FilterState,
  GenderCategory,
  SportCategory,
} from '../types';
import {
  COLOR_SWATCHES,
  FILTER_SIZES,
  PRICE_RANGES,
  SPORTS_LIST,
} from '../data/navigation';

interface FilterSidebarProps {
  filters: FilterState;
  showGenderFilter: boolean;
  onToggleGender: (g: GenderCategory) => void;
  onTogglePriceRange: (id: string) => void;
  onToggleColor: (c: ColorFilterOption) => void;
  onToggleSize: (s: string) => void;
  onToggleSport: (sport: SportCategory) => void;
}

interface FilterAccordionProps {
  title: string;
  count?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function FilterAccordion({
  title,
  count = 0,
  defaultOpen = true,
  children,
}: FilterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-[#E5E5E5] py-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between text-[15px] font-semibold text-[#111111] cursor-pointer"
      >
        <span>
          {title}
          {count > 0 && <span className="text-[#707072] font-medium"> ({count})</span>}
        </span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

const GENDER_OPTIONS: { value: GenderCategory; label: string }[] = [
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'kids', label: 'Kids' },
  { value: 'unisex', label: 'Unisex' },
];

export function FilterSidebar({
  filters,
  showGenderFilter,
  onToggleGender,
  onTogglePriceRange,
  onToggleColor,
  onToggleSize,
  onToggleSport,
}: FilterSidebarProps) {
  return (
    <div className="pr-2 select-none">
      {/* Sport Quick List */}
      <div className="pb-4 space-y-2.5">
        {SPORTS_LIST.map((sport) => {
          const active = filters.sports.includes(sport);
          return (
            <button
              key={sport}
              type="button"
              onClick={() => onToggleSport(sport)}
              className={`block text-left text-[15px] transition-colors cursor-pointer ${
                active
                  ? 'font-semibold text-[#111111] underline underline-offset-4'
                  : 'font-medium text-[#111111] hover:text-[#707072]'
              }`}
            >
              {sport}
            </button>
          );
        })}
      </div>

      {/* Gender */}
      {showGenderFilter && (
        <FilterAccordion title="Gender" count={filters.gender.length}>
          <div className="space-y-2.5">
            {GENDER_OPTIONS.map((option) => {
              const checked = filters.gender.includes(option.value);
              return (
                <label
                  key={option.value}
                  className="flex items-center gap-3 text-[14px] text-[#111111] cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleGender(option.value)}
                    className="w-4 h-4 rounded accent-[#111111] cursor-pointer"
                  />
                  <span className="group-hover:text-[#707072] transition-colors">
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
        </FilterAccordion>
      )}

      {/* Shop by Price */}
      <FilterAccordion title="Shop by Price" count={filters.priceRanges.length}>
        <div className="space-y-2.5">
          {PRICE_RANGES.map((range) => {
            const checked = filters.priceRanges.includes(range.id);
            return (
              <label
                key={range.id}
                className="flex items-center gap-3 text-[14px] text-[#111111] cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onTogglePriceRange(range.id)}
                  className="w-4 h-4 rounded accent-[#111111] cursor-pointer"
                />
                <span className="group-hover:text-[#707072] transition-colors">
                  {range.label}
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Color Swatches */}
      <FilterAccordion title="Color" count={filters.colors.length}>
        <div className="grid grid-cols-3 gap-y-4 gap-x-2">
          {COLOR_SWATCHES.map((swatch) => {
            const selected = filters.colors.includes(swatch.name);
            const isLightSwatch = swatch.name === 'White' || swatch.name === 'Volt';
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => onToggleColor(swatch.name)}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${
                    swatch.border ? 'border border-[#CCCCCC]' : ''
                  } ${selected ? 'ring-2 ring-offset-2 ring-[#111111]' : ''}`}
                >
                  {selected && (
                    <Check
                      className={`w-3.5 h-3.5 ${
                        isLightSwatch ? 'text-[#111111]' : 'text-white'
                      }`}
                      strokeWidth={3}
                    />
                  )}
                </span>
                <span className="text-[12px] font-medium text-[#111111]">
                  {swatch.name}
                </span>
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Size Grid */}
      <FilterAccordion title="Size (US)" count={filters.sizes.length} defaultOpen={false}>
        <div className="grid grid-cols-3 gap-1.5">
          {FILTER_SIZES.map((size) => {
            const selected = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => onToggleSize(size)}
                className={`h-9 rounded-md border text-[13px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterAccordion>

      {/* Sports Checkboxes */}
      <FilterAccordion title="Sport" count={filters.sports.length} defaultOpen={false}>
        <div className="space-y-2.5">
          {SPORTS_LIST.map((sport) => {
            const checked = filters.sports.includes(sport);
            return (
              <label
                key={sport}
                className="flex items-center gap-3 text-[14px] text-[#111111] cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleSport(sport)}
                  className="w-4 h-4 rounded accent-[#111111] cursor-pointer"
                />
                <span className="group-hover:text-[#707072] transition-colors">
                  {sport}
                </span>
              </label>
            );
          })}
        </div>
      </FilterAccordion>
    </div>
  );
}
