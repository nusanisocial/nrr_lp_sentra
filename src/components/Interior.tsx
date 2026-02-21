const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

export default function Interior() {
  return (
    <section className="bg-zinc-100 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">Interior</p>
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight">Crafted for Comfort</h2>
          <p className="text-zinc-500 mt-4 text-lg max-w-2xl mx-auto">
            A refined cabin designed to impress at every glance — premium materials, intuitive controls, and seating engineered around the human form.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="relative overflow-hidden group">
            <img
              src="https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/interior/lightbox/2026-nissan-sentra-interior-view-tailor-fit-wrapped-steering-wheel.jpg"
              alt="2026 Nissan Sentra tailor fit wrapped steering wheel"
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-white font-black text-xl mb-1">Driver-Centric Cockpit</h3>
              <p className="text-white/70 text-sm">Haptic touch controls and the available dual monolith display put everything at your fingertips.</p>
            </div>
          </div>
          <div className="grid grid-rows-2 gap-8">
            <div className="relative overflow-hidden group">
              <img
                src="https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/interior/lightbox/2026-nissan-sentra-interior-side-view-spacious-seating-far-doors-open-man-near-driver-door.jpg"
                alt="2026 Nissan Sentra spacious seating interior side view"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-base mb-0.5">Zero Gravity Seats</h3>
                <p className="text-white/70 text-xs">Inspired by NASA research to reduce driving fatigue on every trip.</p>
              </div>
            </div>
            <div className="relative overflow-hidden group">
              <img
                src="https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/interior/lightbox/2026-nissan-sentra-interior-view-sr-sport-interior-sr-badging-sport-designed-seats.jpg"
                alt="2026 Nissan Sentra SR sport interior with SR badging and sport designed seats"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-base mb-0.5">Sport Leatherette Seating</h3>
                <p className="text-white/70 text-xs">Available on SR trim with signature badging and premium finish.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-0 border border-zinc-200 bg-white">
          {[
            { title: 'Zero Gravity Seats', desc: 'Ergonomically designed to support your body in a weightless position, reducing driver fatigue mile after mile.' },
            { title: 'Ambient Lighting', desc: 'Available interior ambient lighting sets the mood and adds a sophisticated, upscale feel to the cabin.' },
            { title: 'Spacious Rear Seating', desc: 'Class-leading rear legroom ensures passengers in the back ride just as comfortably as those up front.' },
          ].map((item, i) => (
            <div key={item.title} className={`p-8 ${i < 2 ? 'sm:border-r border-zinc-200' : ''}`}>
              <div className="w-8 h-0.5 bg-red-600 mb-4" />
              <h3 className="font-bold text-zinc-900 mb-2">{item.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-zinc-900 hover:bg-zinc-900 hover:text-white text-zinc-900 font-bold px-10 py-4 text-sm tracking-widest uppercase transition-all"
          >
            Find Your Sentra
          </a>
        </div>
      </div>
    </section>
  );
}
