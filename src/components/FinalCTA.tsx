const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

export default function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/exterior/lightbox/2026-nissan-sentra-overhead-view-focused-power-sliding-glass-moonroof.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase mb-4">
          Nissan of Roanoke Rapids
        </p>
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none mb-6">
          Drive Home<br />
          <span className="text-red-500">Your Sentra</span><br />
          Today.
        </h2>
        <p className="text-white/60 text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
          The all-new 2026 Nissan Sentra is here and available at Nissan of Roanoke Rapids. Experience the most ambitious Sentra ever — in person.
        </p>
        <p className="text-white/40 text-sm mb-10">
          Serving Roanoke Rapids, Halifax, Rocky Mount, and surrounding areas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-black px-12 py-5 text-sm tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
          >
            View Full Inventory
          </a>
          <a
            href="tel:+12526775679"
            className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-bold px-12 py-5 text-sm tracking-widest uppercase transition-colors hover:bg-white/10"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call the Dealership
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { val: 'No-Haggle', label: 'Transparent Pricing' },
            { val: 'Local', label: 'Serving Roanoke Rapids' },
            { val: 'Certified', label: 'Nissan Dealer' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-white font-black text-sm uppercase tracking-wide">{item.val}</p>
              <p className="text-white/40 text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
