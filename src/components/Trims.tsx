const CTA_URL = 'https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Sentra';

const trims = [
  {
    name: 'S',
    msrp: '$22,600',
    highlight: false,
    features: [
      'Nissan Safety Shield® 360',
      '8" Infotainment Display',
      'Wireless Apple CarPlay® & Android Auto™',
      'LED Headlights',
      '16" Steel Wheels with Covers',
      'Rear View Camera',
      'Bluetooth® Hands-Free Phone',
      'USB-C Ports',
    ],
  },
  {
    name: 'SV',
    msrp: '$23,370',
    highlight: false,
    features: [
      'Everything in S, plus:',
      'NissanConnect® Services',
      'Remote Engine Start',
      '17" Aluminum-Alloy Wheels',
      'Push Button Start',
      'ProPILOT Assist',
      'Heated Front Seats',
      'Dual-Zone Climate Control',
    ],
  },
  {
    name: 'SR',
    msrp: '$25,000',
    highlight: true,
    features: [
      'Everything in SV, plus:',
      '18" Black Machined Finish Wheels',
      'Sport Leatherette Seats',
      'Dual 12.3" Monolith Display',
      'Bose® 8-Speaker Audio System',
      'Approach Unlock / Walk Away Lock',
      'Paddle Shifters',
      'Rear Spoiler',
    ],
  },
  {
    name: 'SL',
    msrp: '$27,990',
    highlight: false,
    features: [
      'Everything in SR, plus:',
      'Power Sliding Glass Moonroof',
      'Navigation System',
      'Leather-Appointed Seats',
      'Heated Steering Wheel',
      'Rear Parking Sensors',
      'Wi-Fi Hotspot (7 Devices)',
      'Connected Garage Door Opener',
    ],
  },
];

export default function Trims() {
  return (
    <section id="trims" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">Trim Levels</p>
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight">Find Your Sentra</h2>
          <p className="text-zinc-500 mt-4 text-lg max-w-xl mx-auto">
            Four distinct trim levels — each delivering exceptional value, technology, and style.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-zinc-200">
          {trims.map((trim, i) => (
            <div
              key={trim.name}
              className={`relative flex flex-col ${trim.highlight ? 'bg-zinc-900' : 'bg-white'} ${i < trims.length - 1 ? 'border-r border-zinc-200' : ''}`}
            >
              {trim.highlight && (
                <div className="absolute top-0 left-0 right-0 bg-red-600 text-white text-xs font-bold text-center py-1.5 tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              <div className={`p-8 flex flex-col flex-1 ${trim.highlight ? 'pt-12' : ''}`}>
                <div className="mb-6">
                  <p className={`text-xs font-bold tracking-[0.3em] uppercase mb-1 ${trim.highlight ? 'text-red-400' : 'text-zinc-400'}`}>
                    2026 Sentra
                  </p>
                  <h3 className={`text-4xl font-black tracking-tight ${trim.highlight ? 'text-white' : 'text-zinc-900'}`}>
                    {trim.name}
                  </h3>
                  <div className="mt-3">
                    <p className={`text-xs uppercase tracking-widest ${trim.highlight ? 'text-white/40' : 'text-zinc-400'}`}>Starting at</p>
                    <p className={`text-2xl font-black mt-0.5 ${trim.highlight ? 'text-white' : 'text-zinc-900'}`}>
                      {trim.msrp}<span className="text-red-500">*</span>
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 flex-1 mb-8">
                  {trim.features.map((feature) => (
                    <li key={feature} className={`flex items-start gap-2 text-sm ${feature.includes('plus:') ? `font-bold ${trim.highlight ? 'text-red-400' : 'text-red-600'}` : trim.highlight ? 'text-white/70' : 'text-zinc-600'}`}>
                      {!feature.includes('plus:') && (
                        <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${trim.highlight ? 'text-red-500' : 'text-red-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      <span className={feature.includes('plus:') ? 'pl-0' : ''}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-bold py-3 text-sm tracking-widest uppercase transition-colors ${trim.highlight ? 'bg-red-600 hover:bg-red-700 text-white' : 'border border-zinc-900 hover:bg-zinc-900 hover:text-white text-zinc-900'}`}
                >
                  View Inventory
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-zinc-400 text-xs text-center mt-6">
          *MSRP excludes taxes, title, license, options, and destination & handling charges. Dealer prices may vary.
        </p>
      </div>
    </section>
  );
}
