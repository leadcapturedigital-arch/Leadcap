import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  CRAFT_IMAGE,
  JuiceProduct,
  SEASONAL_JUICE,
  SizeOption,
} from '../data/menu';
import { SafeImage } from './SafeImage';

interface SeasonalAndCraftProps {
  onAddToBag: (product: JuiceProduct, size: SizeOption) => void;
  onSelectProduct: (product: JuiceProduct) => void;
}

export function SeasonalAndCraft({
  onAddToBag,
  onSelectProduct,
}: SeasonalAndCraftProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedSize = SEASONAL_JUICE.sizes[selectedSizeIndex];

  function handleAddSeasonal() {
    onAddToBag(SEASONAL_JUICE, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1100);
  }

  return (
    <>
      {/* Seasonal Spotlight */}
      <section id="seasonal" className="py-16 lg:py-20 bg-white border-b border-[#E5E2DA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex">
              <button
                type="button"
                onClick={() => onSelectProduct(SEASONAL_JUICE)}
                className="w-full rounded-xl overflow-hidden border border-[#E5E2DA] bg-[#EFECE5] aspect-[4/3] lg:aspect-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36]"
              >
                <SafeImage
                  src={SEASONAL_JUICE.image}
                  alt="Hibiscus Bliss cold-pressed watermelon, strawberry, and lime juice bottle"
                  fallbackLabel={SEASONAL_JUICE.name}
                  fallbackColor={SEASONAL_JUICE.accentHex}
                  className="w-full h-full object-cover object-center"
                />
              </button>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-[#555E57] mb-3">
                <span>Seasonal Release</span>
                <span aria-hidden="true">·</span>
                <span>{SEASONAL_JUICE.farmOrigin}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C241E] [text-wrap:balance] mb-4">
                {SEASONAL_JUICE.name}
              </h2>

              <p className="text-base text-[#4E5750] leading-relaxed mb-4">
                {SEASONAL_JUICE.description}
              </p>

              <p className="text-sm font-medium text-[#1C241E] mb-6">
                Ingredients: <span className="font-normal text-[#4E5750]">{SEASONAL_JUICE.ingredients}</span>
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-7">
                <span className="text-xs uppercase tracking-wider text-[#555E57]">Bottle Size</span>
                <div className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] rounded-lg">
                  {SEASONAL_JUICE.sizes.map((size, idx) => {
                    const active = idx === selectedSizeIndex;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                          active
                            ? 'bg-white text-[#1C241E] shadow-xs'
                            : 'text-[#4E5750] hover:text-[#1C241E]'
                        }`}
                      >
                        {size.label} · ${size.price.toFixed(2)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handleAddSeasonal}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1F4D36] hover:bg-[#163827] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36]"
                >
                  <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {addedFeedback
                      ? 'Added to Bag'
                      : `Add ${selectedSize.label} — $${selectedSize.price.toFixed(2)}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProduct(SEASONAL_JUICE)}
                  className="text-sm font-medium text-[#1C241E] hover:text-[#1F4D36] underline underline-offset-4 py-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  View nutrition facts
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section id="process" className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E5E2DA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
              <p className="text-xs uppercase tracking-wider font-medium text-[#555E57] mb-3">
                Cold-Press Method
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C241E] [text-wrap:balance] mb-5">
                Pressed slow at 38°F so enzymes stay intact.
              </h2>
              <p className="text-base text-[#4E5750] leading-relaxed mb-8">
                Conventional centrifugal juicers spin blades at high speed, introducing heat and oxygen that break down delicate vitamins within hours. Our hydraulic press gently extracts nectar under steady pressure, locking in vibrant color and crisp flavor for up to 72 hours.
              </p>

              <div className="space-y-5 pt-6 border-t border-[#E5E2DA]">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#1C241E]">
                    01. Farm Harvest Within 120 Miles
                  </span>
                  <span className="text-xs text-[#555E57] whitespace-nowrap">
                    Salinas, Ojai &amp; Sonoma
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#1C241E]">
                    02. Two-Stage Hydraulic Cold Press
                  </span>
                  <span className="text-xs text-[#555E57] whitespace-nowrap">
                    Zero heat pasteurization
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#1C241E]">
                    03. Glass Return Credit
                  </span>
                  <span className="text-xs text-[#555E57] whitespace-nowrap tabular-nums">
                    $1.00 off per clean bottle
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex order-1 lg:order-2">
              <div className="w-full rounded-xl overflow-hidden border border-[#E5E2DA] bg-[#EFECE5] aspect-[4/3] lg:aspect-auto">
                <SafeImage
                  src={CRAFT_IMAGE}
                  alt="Freshly harvested organic spinach, oranges, lemons, green apples, and ginger roots on an oak kitchen table"
                  fallbackLabel="Organic Morning Harvest"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
