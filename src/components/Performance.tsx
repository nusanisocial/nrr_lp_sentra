const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

const stats = [
  { value: '149', unit: 'HP', label: 'Horsepower', sub: '2.0L 4-Cylinder Engine' },
  { value: '146', unit: 'lb-ft', label: 'Torque', sub: 'Direct Injection' },
  { value: '38', unit: 'MPG', label: 'Highway Fuel Economy', sub: '30 City / 38 Highway' },
  { value: 'CVT', unit: '', label: 'Transmission', sub: 'Xtronic CVT with Sport Mode' },
];

export default function Performance() {
  return (
    <section id="performance" className="bg-zinc-950 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase mb-3">By The Numbers</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Built to Perform</h2>
          <p className="text-white/50 mt-4 text-lg max-w-xl mx-auto">
            149 horsepower and an efficient Xtronic CVT deliver a spirited, confidence-inspiring ride every time you get behind the wheel.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card relative bg-zinc-900 p-8 lg:p-10 text-center group hover:bg-zinc-800 transition-colors">
              <div className="flex items-end justify-center gap-1 mb-2">
                <span className="text-5xl lg:text-6xl font-black text-white leading-none">{stat.value}</span>
                {stat.unit && (
                  <span className="text-red-500 font-bold text-xl mb-1">{stat.unit}</span>
                )}
              </div>
              <p className="text-white font-semibold text-sm tracking-wide uppercase mb-1">{stat.label}</p>
              <p className="text-white/40 text-xs">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-zinc-900 border border-white/10 p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-black text-white mb-4 tracking-tight">
              North American Car of the Year™ Finalist
            </h3>
            <p className="text-white/60 leading-relaxed mb-6">
              The all-new 2026 Sentra earned recognition as a North American Car of the Year Finalist — a testament to its sweeping redesign, premium features, and remarkable value.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-zinc-800 border border-white/10 text-white/70 text-xs px-4 py-2 tracking-widest uppercase">NACTOY Finalist</span>
              <span className="bg-zinc-800 border border-white/10 text-white/70 text-xs px-4 py-2 tracking-widest uppercase">Top Model Loyalty</span>
              <span className="bg-zinc-800 border border-white/10 text-white/70 text-xs px-4 py-2 tracking-widest uppercase">Best Value Award</span>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-white/40 text-sm uppercase tracking-widest mb-2">Starting At</p>
            <p className="text-6xl font-black text-white">$22,600<span className="text-red-500">*</span></p>
            <p className="text-white/40 text-sm mt-2">MSRP. Excludes taxes, title, license and destination charges.</p>
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 text-sm tracking-widest uppercase transition-colors"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
