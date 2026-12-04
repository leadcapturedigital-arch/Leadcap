import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/menu';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section id="top" className="border-b border-[#E5E2DA] bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center py-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#555E57] mb-4">
              Ameenpur · Hyderabad
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#1C241E] [text-wrap:balance] mb-5">
              Raw organic produce, cold-pressed every morning.
            </h1>
            <p className="text-base sm:text-[17px] leading-relaxed text-[#4E5750] max-w-[44ch] mb-8">
              Small-batch vegetable and citrus juices bottled in recyclable glass at 6:00 AM. No pasteurization, no added sugar, and never diluted.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1F4D36] hover:bg-[#163827] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36]"
              >
                <span>Browse Today&apos;s Menu</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#process"
                className="text-sm font-medium text-[#1C241E] hover:text-[#1F4D36] underline underline-offset-4 transition-colors py-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4D36]"
              >
                How we press
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-xl overflow-hidden border border-[#E5E2DA] bg-[#EFECE5] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Glass bottles of green kale juice, tangerine citrus juice, and ruby beet juice on a sunlit travertine counter"
                fallbackLabel="Orchard Press Daily Counter"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#E5E2DA] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#555E57] mb-1">Daily Schedule</p>
            <p className="text-sm sm:text-base font-semibold text-[#1C241E] tabular-nums">
              Pressed at 6:00 AM
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#555E57] mb-1">Produce Yield</p>
            <p className="text-sm sm:text-base font-semibold text-[#1C241E] tabular-nums">
              1.5 lbs per 12 oz bottle
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#555E57] mb-1">Ingredients</p>
            <p className="text-sm sm:text-base font-semibold text-[#1C241E]">
              100% Certified Organic
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-[#555E57] mb-1">Counter Pickup</p>
            <p className="text-sm sm:text-base font-semibold text-[#1C241E] tabular-nums">
              Ready in 15 Minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
