const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

const images = [
  {
    src: '/EB4C302C-C702-4AB5-8F6E-3821D682FED4_pub_th.png',
    alt: '2026 Nissan Sentra exterior — Energetic Ember SR',
    label: 'Exterior — Energetic Ember SR',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: '/86DEE0E1-0A01-4086-891D-4504963CA8C7_pub_th.jpg',
    alt: '2026 Nissan Sentra premium white interior seating',
    label: 'Interior — Premium Seating',
    span: '',
  },
  {
    src: '/0B967B5E-CBC5-4237-844E-58C3CC68BF5A_pub_th.png',
    alt: '2026 Nissan Sentra rear seating',
    label: 'Interior — Rear Cabin',
    span: '',
  },
  {
    src: '/37E59A83-84A2-479C-A085-E526A5224750_pub_th.jpg',
    alt: '2026 Nissan Sentra panoramic moonroof',
    label: 'Interior — Panoramic Moonroof',
    span: '',
  },
  {
    src: '/406EB14D-7FF6-4FD2-911E-32EBE4EBE5AB_pub_th.jpg',
    alt: '2026 Nissan Sentra driver cockpit view',
    label: 'Interior — Driver Cockpit',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-zinc-950 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase mb-3">Gallery</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Your Ride. Your Statement.</h2>
          <p className="text-white/50 mt-4 text-lg max-w-xl mx-auto">
            Explore every angle of the all-new 2026 Nissan Sentra — a car designed to turn heads and inspire confidence.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-3">
          {images.map((image, i) => (
            <div
              key={image.alt}
              className={`relative overflow-hidden group cursor-pointer ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${i === 0 ? 'h-full min-h-64' : 'h-52'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm tracking-wide">{image.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-white/30 hover:border-white text-white font-bold px-10 py-4 text-sm tracking-widest uppercase transition-colors hover:bg-white/10"
          >
            Browse Available Inventory
          </a>
        </div>
      </div>
    </section>
  );
}
