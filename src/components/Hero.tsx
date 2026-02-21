const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/overview/pfa/2026-nissan-sentra-driving-road-ocean-sunset-background-xl.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <p className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            All-New 2026 · North American Car of the Year Finalist
          </p>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tight mb-4">
            NISSAN<br />
            <span className="text-red-500">SENTRA</span>
            <span className="text-white">®</span>
          </h1>
          <p className="text-2xl md:text-3xl text-white/80 font-light mb-3 tracking-wide">
            More, to the max.
          </p>
          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
            The most ambitious Sentra ever. More premium, more personalized, and more refined — starting at just $22,600.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-bold px-10 py-4 text-sm tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
            >
              View Inventory at Nissan of Roanoke Rapids
            </a>
            <a
              href="#performance"
              className="inline-flex items-center justify-center border border-white/40 hover:border-white text-white font-semibold px-10 py-4 text-sm tracking-widest uppercase transition-all hover:bg-white/10"
            >
              Explore Features
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
