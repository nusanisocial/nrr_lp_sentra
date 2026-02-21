const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

const exteriorFeatures = [
  {
    title: 'Redesigned Front Grille',
    desc: 'A bold, diamond-pattern grille defines the all-new face of the Sentra with a sharper, more aggressive stance.',
  },
  {
    title: 'Full LED Headlights & Taillights',
    desc: 'Signature LED lighting runs the full width of the front and rear for a modern, striking silhouette day or night.',
  },
  {
    title: '18" Black Machined Finish Wheels',
    desc: 'Available on SR trim, the sport-tuned 18-inch wheels complete the athletic look with precision-crafted detailing.',
  },
  {
    title: 'Power Sliding Glass Moonroof',
    desc: 'Open up to the sky with an available power sliding moonroof that lets in light and air at the push of a button.',
  },
  {
    title: 'Dynamic Two-Tone Paint',
    desc: 'Choose from an array of available two-tone color combinations including Energetic Ember / Super Black.',
  },
  {
    title: 'Wide, Bold Stance',
    desc: 'A wider track and flared body lines give the Sentra a commanding presence on the road that turns heads.',
  },
];

export default function ExteriorFeatures() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p className="text-red-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">Exterior Design</p>
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight mb-6">
              Bolder.<br />Sharper.<br />Unforgettable.
            </h2>
            <p className="text-zinc-500 text-lg leading-relaxed mb-8">
              The all-new Sentra doesn't settle. Every angle delivers premium style that commands attention — from the redesigned front grille to the wide, bold rear stance.
            </p>
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-700 text-white font-bold px-8 py-4 text-sm tracking-widest uppercase transition-colors"
            >
              See It In Person
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
          <div className="relative">
            <img
              src="https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/exterior/lightbox/2026-nissan-sentra-rear-view-bold-rear-side-styling.jpg"
              alt="2026 Nissan Sentra bold rear side styling"
              className="w-full h-80 object-cover"
            />
            <div className="absolute -bottom-4 -left-4 bg-red-600 text-white p-4 w-40 text-center">
              <p className="text-3xl font-black">2026</p>
              <p className="text-xs tracking-widest uppercase">All-New</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-zinc-200">
          {exteriorFeatures.map((feature, i) => (
            <div
              key={feature.title}
              className={`p-8 border-zinc-200 hover:bg-zinc-50 transition-colors ${i % 3 !== 2 ? 'lg:border-r' : ''} ${i < 3 ? 'border-b' : ''} ${i % 2 === 0 ? 'sm:border-r' : ''}`}
            >
              <div className="w-8 h-0.5 bg-red-600 mb-4" />
              <h3 className="font-bold text-zinc-900 text-lg mb-2 tracking-tight">{feature.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
