import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import {
  ALL_JUICES,
  JuiceCategory,
  JuiceProduct,
  SIGNATURE_JUICES,
  SizeOption,
} from '../data/menu';
import { SafeImage } from './SafeImage';

type FilterTab = 'All' | JuiceCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Greens', 'Citrus & Roots', 'Wellness Shots'];

interface MenuSectionProps {
  onAddToBag: (product: JuiceProduct, size: SizeOption) => void;
  onSelectProduct: (product: JuiceProduct) => void;
}

export function MenuSection({ onAddToBag, onSelectProduct }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_JUICES.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  function handleQuickAdd(product: JuiceProduct, size: SizeOption) {
    onAddToBag(product, size);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1000);
  }

  return (
    <section id="menu" className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E5E2DA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Signature Bottled Trio */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-wider font-medium text-[#555E57] mb-2">
              House Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C241E] [text-wrap:balance]">
              Signature Cold-Pressed Bottles
            </h2>
          </div>
          <p className="text-sm text-[#4E5750] max-w-[38ch]">
            Select any bottle for nutrition details and size options, or add a 12 oz bottle straight to your bag.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {SIGNATURE_JUICES.map((juice) => {
            const defaultSize = juice.sizes[0];
            const isAdded = recentlyAddedId === juice.id;

            return (
              <article
                key={juice.id}
                className="group flex flex-col bg-white rounded-xl border border-[#E5E2DA] overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(juice)}
                  className="text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1F4D36] cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full bg-[#EFECE5] overflow-hidden">
                    <SafeImage
                      src={juice.image}
                      alt={`${juice.name} cold-pressed bottle`}
                      fallbackLabel={juice.name}
                      fallbackColor={juice.accentHex}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#555E57] mb-2">
                      <span>{juice.category}</span>
                      {juice.note && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{juice.note}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(juice)}
                      className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36]"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#1C241E] group-hover:text-[#1F4D36] transition-colors mb-2">
                        {juice.name}
                      </h3>
                    </button>

                    <p className="text-sm text-[#4E5750] leading-relaxed mb-5">
                      {juice.ingredients}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EEECE6] flex items-center justify-between gap-4">
                    <div className="text-sm text-[#1C241E]">
                      <span className="font-semibold tabular-nums">
                        ${defaultSize.price.toFixed(2)}
                      </span>
                      <span className="text-[#555E57] text-xs ml-1.5 tabular-nums">
                        / {defaultSize.label}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(juice, defaultSize)}
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36] ${
                        isAdded
                          ? 'bg-[#2C6B4B] text-white'
                          : 'bg-[#1F4D36] text-white hover:bg-[#163827]'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isAdded ? 'Added' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Daily Bar Menu */}
        <div className="pt-12 border-t border-[#E5E2DA]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C241E]">
                Full Daily Menu &amp; Shots
              </h3>
              <p className="text-sm text-[#555E57] mt-1">
                Filter by blend type or search an ingredient.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div
                role="tablist"
                aria-label="Menu categories"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] rounded-lg"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeCategory === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab)}
                      className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36] ${
                        active
                          ? 'bg-white text-[#1C241E] shadow-xs'
                          : 'text-[#4E5750] hover:text-[#1C241E]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#555E57] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ginger, kale, lemon..."
                  aria-label="Search menu by name or ingredient"
                  className="w-full sm:w-56 min-h-[42px] pl-9 pr-3 py-2 text-sm bg-white border border-[#DEDBD2] rounded-lg text-[#1C241E] placeholder:text-[#78807A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1F4D36]"
                />
              </div>
            </div>
          </div>

          {filteredMenu.length === 0 ? (
            <div className="py-12 px-6 text-center bg-white border border-[#E5E2DA] rounded-xl">
              <p className="text-base font-medium text-[#1C241E] mb-2">
                No blends match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-sm text-[#555E57] mb-5">
                Try clearing your search or switching back to all juices.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold text-[#1F4D36] border border-[#1F4D36] rounded-lg hover:bg-[#1F4D36] hover:text-white transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 bg-white border border-[#E5E2DA] rounded-xl p-6 sm:p-8">
              {filteredMenu.map((item) => {
                const defaultSize = item.sizes[0];
                const isAdded = recentlyAddedId === item.id;

                return (
                  <div
                    key={item.id}
                    className="py-4 border-b border-[#EEECE6] last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-1">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="font-display text-lg font-semibold text-[#1C241E] hover:text-[#1F4D36] transition-colors text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36]"
                        >
                          {item.name}
                        </button>
                        <span className="text-xs text-[#555E57] tabular-nums">
                          {defaultSize.label} · {item.calories} cal
                        </span>
                      </div>
                      <p className="text-sm text-[#4E5750] leading-snug">
                        {item.ingredients}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 pt-0.5">
                      <span className="text-sm font-semibold text-[#1C241E] tabular-nums">
                        ${defaultSize.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item, defaultSize)}
                        aria-label={`Add ${item.name} to bag`}
                        className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36] ${
                          isAdded
                            ? 'bg-[#1F4D36] border-[#1F4D36] text-white'
                            : 'bg-[#FAF9F6] border-[#D8D4CA] text-[#1C241E] hover:border-[#1F4D36] hover:text-[#1F4D36]'
                        }`}
                      >
                        {isAdded ? 'Added' : 'Add'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
