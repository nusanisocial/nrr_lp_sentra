const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <p className="text-white font-black text-2xl tracking-widest mb-2">NISSAN</p>
            <p className="text-white/50 text-sm mb-1">of Roanoke Rapids</p>
            <p className="text-white/40 text-sm leading-relaxed mt-4">
              Your local Nissan dealer proudly serving Roanoke Rapids, Halifax, Rocky Mount, and the surrounding communities.
            </p>
          </div>
          <div>
            <p className="text-white font-bold text-xs tracking-widest uppercase mb-4">2026 Sentra</p>
            <ul className="space-y-2">
              {['View Inventory', 'Performance', 'Technology', 'Safety', 'Trims & Pricing'].map((link) => (
                <li key={link}>
                  <a
                    href={CTA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white font-bold text-xs tracking-widest uppercase mb-4">Nissan of Roanoke Rapids</p>
            <div className="space-y-3 text-sm text-white/50">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>407 Premier Blvd, Roanoke Rapids, NC 27870</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+12526775679" className="hover:text-white transition-colors">(252) 677-5679</a>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <a
                  href="https://www.nissanroanokerapids.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  nissanroanokerapids.com
                </a>
              </div>
            </div>
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 text-xs tracking-widest uppercase transition-colors"
            >
              Shop 2026 Sentra Inventory
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center md:text-left">
            © 2026 Nissan of Roanoke Rapids. All Rights Reserved. 2026 Nissan Sentra® is a registered trademark of Nissan Motor Co., Ltd.
          </p>
          <p className="text-white/30 text-xs text-center">
            *MSRP excludes taxes, title, license, options, and destination charges. Dealer prices may vary. See dealer for complete details.
          </p>
        </div>
      </div>
    </footer>
  );
}
