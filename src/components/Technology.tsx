const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

const techFeatures = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Dual 12.3" Monolith Display',
    desc: 'Integrated dual high-resolution screens seamlessly combine digital gauges and infotainment in a single panoramic panel.',
    badge: 'Available',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    title: 'Bose® Premium Audio',
    desc: '8 strategically placed speakers and a new 10-inch subwoofer transform every drive into a concert-quality listening experience.',
    badge: 'Available',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Wireless Apple CarPlay® & Android Auto™',
    desc: 'Connect your compatible smartphone wirelessly — no cable needed. Access your apps, maps, and music right on the touchscreen.',
    badge: 'Standard',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.143 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    title: 'Wi-Fi Hotspot',
    desc: 'NissanConnect® Wi-Fi Hotspot connects up to 7 compatible devices simultaneously for streaming, browsing, and sharing on the go.',
    badge: 'Available',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
    title: 'Approach Unlock / Walk Away Lock',
    desc: 'Leave your key fob in your pocket. Sentra automatically unlocks as you approach and locks as you walk away.',
    badge: 'Available',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Remote Engine Start with Climate Control',
    desc: 'Start your Sentra from anywhere via the MyNISSAN app and pre-condition the cabin before you get in.',
    badge: 'Available',
  },
];

export default function Technology() {
  return (
    <section className="bg-zinc-950 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          <div>
            <p className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase mb-3">Technology & Connectivity</p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              All Senses<br />Engage.
            </h2>
          </div>
          <div>
            <p className="text-white/60 text-lg leading-relaxed mt-4">
              The all-new Sentra is your premium tech hub — featuring bigger screens, more immersive sound, and wireless connectivity that keeps you in command every mile of the way.
            </p>
          </div>
        </div>

        <div className="relative mb-16 overflow-hidden">
          <img
            src="https://www.nissanusa.com/content/dam/Nissan/us/vehicles/sentra/2026/gallery/interior/lightbox/2026-nissan-sentra-interior-view-zero-gravity-seats-dash-console-ocean-seen-ahead.jpg"
            alt="2026 Nissan Sentra interior zero gravity seats dash console"
            className="w-full h-72 md:h-96 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 grid grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-white font-black text-3xl">12.3"</p>
              <p className="text-white/60 text-xs tracking-widest uppercase mt-1">Dual Display</p>
            </div>
            <div className="text-center">
              <p className="text-white font-black text-3xl">8</p>
              <p className="text-white/60 text-xs tracking-widest uppercase mt-1">Bose Speakers</p>
            </div>
            <div className="text-center">
              <p className="text-white font-black text-3xl">7</p>
              <p className="text-white/60 text-xs tracking-widest uppercase mt-1">Wi-Fi Devices</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techFeatures.map((feature) => (
            <div key={feature.title} className="bg-zinc-900 border border-white/10 p-6 hover:border-red-600/50 transition-colors group">
              <div className="flex items-start justify-between mb-4">
                <div className="text-red-500 group-hover:text-red-400 transition-colors">
                  {feature.icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 tracking-widest uppercase ${feature.badge === 'Standard' ? 'bg-red-600 text-white' : 'bg-zinc-800 text-white/50 border border-white/10'}`}>
                  {feature.badge}
                </span>
              </div>
              <h3 className="text-white font-bold text-base mb-2 tracking-tight">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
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
            Experience It Today
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
