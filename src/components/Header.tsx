const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div />
        <nav className="hidden md:flex items-center gap-8">
          <a href="#performance" className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors">Performance</a>
          <a href="#features" className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors">Features</a>
          <a href="#trims" className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors">Trims</a>
          <a href="#gallery" className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors">Gallery</a>
        </nav>
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 transition-colors tracking-wide"
        >
          View Inventory
        </a>
      </div>
    </header>
  );
}
