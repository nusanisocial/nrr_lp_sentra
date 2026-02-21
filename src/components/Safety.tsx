const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

const safetyFeatures = [
  {
    title: 'ProPILOT Assist',
    desc: 'Combines Intelligent Cruise Control and Steering Assist to help maintain lane centering and safe following distance on the highway.',
  },
  {
    title: 'Automatic Emergency Braking with Pedestrian Detection',
    desc: 'Detects vehicles and pedestrians ahead and can automatically apply the brakes to help avoid or minimize a collision.',
  },
  {
    title: 'Rear Automatic Braking',
    desc: 'Detects objects behind the vehicle while reversing and can automatically apply brakes to help prevent low-speed collisions.',
  },
  {
    title: 'Blind Spot Warning',
    desc: 'Alerts you to vehicles in your blind spots when changing lanes, giving you the confidence to maneuver safely.',
  },
  {
    title: 'Rear Cross Traffic Alert',
    desc: 'Warns of approaching cross traffic when backing out of parking spaces — an extra set of eyes when you need it most.',
  },
  {
    title: 'Lane Departure Warning & Prevention',
    desc: 'Alerts you when the vehicle unintentionally drifts from its lane and helps steer it back to safety.',
  },
  {
    title: 'Intelligent Forward Collision Warning',
    desc: 'Uses radar to monitor traffic flow ahead and warns you even before a potential collision with the vehicle in front.',
  },
  {
    title: 'High Beam Assist',
    desc: 'Automatically switches between high and low beams based on oncoming traffic for optimal visibility without blinding others.',
  },
];

export default function Safety() {
  return (
    <section className="bg-zinc-900 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <p className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase mb-3">Safety & Driver Assistance</p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-6">
              On Watch<br />& Ready.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              ProPILOT Assist and a comprehensive suite of Nissan Safety Shield® 360 technologies work together to help you stay aware, alert, and protected.
            </p>
            <div className="bg-zinc-800 border-l-4 border-red-600 p-5">
              <p className="text-white font-bold mb-1">Nissan Safety Shield® 360</p>
              <p className="text-white/60 text-sm leading-relaxed">Six standard safety technologies working together to help protect you from multiple directions — front, sides, and rear.</p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/interior/lightbox/2026-nissan-sentra-interior-view-highlighting-premium-interior-high-quality-design.jpg"
              alt="2026 Nissan Sentra premium interior high quality design"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 gap-px bg-zinc-900/50">
              {[
                { val: '360°', label: 'Coverage' },
                { val: '6+', label: 'Safety Tech' },
                { val: '5★', label: 'Safety Goal' },
              ].map((s) => (
                <div key={s.label} className="bg-black/70 backdrop-blur-sm py-4 text-center">
                  <p className="text-white font-black text-xl">{s.val}</p>
                  <p className="text-white/50 text-xs tracking-widest uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {safetyFeatures.map((feature) => (
            <div key={feature.title} className="bg-zinc-900 p-6 hover:bg-zinc-800 transition-colors">
              <div className="w-6 h-px bg-red-600 mb-4" />
              <h3 className="text-white font-bold text-sm mb-2 tracking-tight leading-snug">{feature.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold px-10 py-4 text-sm tracking-widest uppercase transition-colors"
          >
            Shop the Sentra Today
          </a>
        </div>
      </div>
    </section>
  );
}
