export function VisitFooter() {
  return (
    <footer id="visit" className="bg-white text-[#1C241E]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E2DA]">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1C241E] mb-3">
              Orchard Press
            </h2>
            <p className="text-sm text-[#4E5750] leading-relaxed max-w-[38ch]">
              Neighborhood cold-pressed juice bar in Ameenpur, Hyderabad. Walk-ins welcome all day, or order ahead for counter pickup.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-wider font-medium text-[#555E57] mb-3">
              Shop Location
            </p>
            <p className="text-sm text-[#1C241E] leading-relaxed">
              Ameenpur Main Road
              <br />
              Ameenpur, Hyderabad 502032
            </p>
            <p className="text-sm text-[#555E57] mt-2 tabular-nums">9603395605</p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-wider font-medium text-[#555E57] mb-3">
              Daily Hours
            </p>
            <div className="space-y-1.5 text-sm text-[#1C241E]">
              <div className="flex justify-between gap-4">
                <span>Monday – Friday</span>
                <span className="tabular-nums text-[#4E5750]">7:30 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Saturday – Sunday</span>
                <span className="tabular-nums text-[#4E5750]">8:00 AM – 5:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#555E57]">
          <p>&copy; {new Date().getFullYear()} Orchard Press Co. All juices pressed daily.</p>
          <div className="flex items-center gap-6">
            <a href="#menu" className="hover:text-[#1C241E] transition-colors">
              Menu
            </a>
            <a href="#seasonal" className="hover:text-[#1C241E] transition-colors">
              Seasonal Batch
            </a>
            <a href="#process" className="hover:text-[#1C241E] transition-colors">
              Cold-Press Process
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
