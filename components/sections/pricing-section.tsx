import Link from 'next/link';
import { Clock, Users, Trophy, Phone } from 'lucide-react';

interface PricingSectionProps {
  lang?: string;
}

export function PricingSection({ lang = 'sq' }: PricingSectionProps) {
  const isAlbanian = lang === 'sq';

  const mainPackage = {
    name: isAlbanian ? 'Paket Standard' : 'Standard Package',
    price: '1000',
    currency: isAlbanian ? 'Lekë' : 'Lek',
    duration: '10 ' + (isAlbanian ? 'minuta' : 'minutes'),
    description: isAlbanian 
      ? 'Eksperienca perfekte për të gjithë' 
      : 'Perfect experience for everyone',
    features: [
      isAlbanian ? '10 minuta në pistë' : '10 minutes on track',
      isAlbanian ? 'Kart SODI RT8 270cc' : 'SODI RT8 270cc kart',
      isAlbanian ? 'Instruksione sigurie' : 'Safety briefing',
      isAlbanian ? 'Ekuipment mbrojtës' : 'Safety equipment',
      isAlbanian ? 'Kohë reagim profesionale' : 'Professional lap timing',
    ]
  };

  const addOns = [
    {
      icon: Users,
      name: isAlbanian ? 'Grup 5+ persona' : 'Group 5+ people',
      discount: isAlbanian ? '10% zbritje' : '10% discount',
      price: '900',
      description: isAlbanian ? 'Për person në grup' : 'Per person in group'
    },
    {
      icon: Trophy,
      name: isAlbanian ? 'Kompeticion privat' : 'Private competition',
      price: isAlbanian ? 'Kontaktoni' : 'Contact us',
      description: isAlbanian ? 'Event i personalizuar' : 'Customized event'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-900er">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
            <span className="text-racing-lime font-medium text-sm">
              {isAlbanian ? 'Çmimet' : 'Pricing'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {isAlbanian 
              ? "Çmim transparent, eksperiencë e paçmueshme"
              : "Transparent pricing, priceless experience"
            }
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            {isAlbanian 
              ? "Çmim i drejtë për 10 minuta adrenalinë të pastër në pistin më profesional të Shqipërisë."
              : "Fair price for 10 minutes of pure adrenaline on Albania's most professional track."
            }
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-md mx-auto mb-12">
          <div className="bg-gradient-to-br from-racing-lime/10 to-racing-cyan/10 border-2 border-racing-lime rounded-2xl p-8 relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-0 right-0 bg-racing-lime text-black px-4 py-1 text-sm font-bold">
              {isAlbanian ? 'TË PREFERUAR' : 'POPULAR'}
            </div>
            
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">{mainPackage.name}</h3>
              <p className="text-gray-300 mb-6">{mainPackage.description}</p>
              
              <div className="mb-6">
                <span className="text-5xl font-bold text-racing-lime">{mainPackage.price}</span>
                <span className="text-2xl text-racing-cyan ml-2">{mainPackage.currency}</span>
                <div className="text-gray-300 mt-2 flex items-center justify-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {mainPackage.duration}
                </div>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {mainPackage.features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <div className="w-2 h-2 bg-racing-lime rounded-full mr-3"></div>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Link
                href={`/${lang}/booking`}
                className="block w-full bg-racing-lime hover:bg-racing-cyan text-black font-bold py-4 px-6 rounded-lg text-center transition-colors duration-200"
              >
                {isAlbanian ? 'REZERVO TANI' : 'BOOK NOW'}
              </Link>
              <a
                href="tel:+355684032373"
                className="flex items-center justify-center w-full border-2 border-racing-lime text-racing-lime hover:bg-racing-lime hover:text-black font-bold py-3 px-6 rounded-lg transition-all duration-200"
              >
                <Phone className="w-5 h-5 mr-2" />
                +355 68 403 2373
              </a>
            </div>
          </div>
        </div>

        {/* Add-ons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {addOns.map((addon, index) => (
            <div key={index} className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6 hover:border-racing-lime/40 transition-all duration-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-racing-lime/10 rounded-lg flex items-center justify-center">
                  <addon.icon className="w-6 h-6 text-racing-lime" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-1">{addon.name}</h3>
                  <p className="text-gray-300 text-sm mb-3">{addon.description}</p>
                  <div className="flex items-center space-x-2">
                    {addon.discount && (
                      <span className="bg-racing-lime/20 text-racing-lime px-2 py-1 rounded text-sm font-medium">
                        {addon.discount}
                      </span>
                    )}
                    <span className="text-racing-cyan font-bold">
                      {addon.price} {addon.price !== (isAlbanian ? 'Kontaktoni' : 'Contact us') && (isAlbanian ? 'Lekë' : 'Lek')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-gray-900er/50 border border-racing-lime/20 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-racing-lime font-bold text-lg mb-2">
                {isAlbanian ? 'Pa kosto të fshehura' : 'No hidden costs'}
              </div>
              <p className="text-gray-300 text-sm">
                {isAlbanian 
                  ? 'Çmimi përfshin të gjithë ekuipmentet' 
                  : 'Price includes all equipment'}
              </p>
            </div>
            <div>
              <div className="text-racing-cyan font-bold text-lg mb-2">
                {isAlbanian ? 'Pagesë në vend' : 'Pay on site'}
              </div>
              <p className="text-gray-300 text-sm">
                {isAlbanian 
                  ? 'Para, kartë ose transfertë bankare' 
                  : 'Cash, card or bank transfer'}
              </p>
            </div>
            <div>
              <div className="text-racing-orange font-bold text-lg mb-2">
                {isAlbanian ? 'Rezervim falas' : 'Free booking'}
              </div>
              <p className="text-gray-300 text-sm">
                {isAlbanian 
                  ? 'Anullim deri 2 orë para' 
                  : 'Cancel up to 2 hours before'}
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-racing-lime/5 to-racing-cyan/5 rounded-2xl p-8 border border-racing-lime/10">
            <h3 className="text-2xl font-bold text-white mb-4">
              {isAlbanian ? 'Pyetje për çmimet?' : 'Questions about pricing?'}
            </h3>
            <p className="text-gray-300 mb-6">
              {isAlbanian 
                ? 'Na kontaktoni për oferta speciale për grupe dhe evente private.'
                : 'Contact us for special offers on groups and private events.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+355684032373"
                className="bg-racing-lime hover:bg-racing-cyan text-black font-bold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                {isAlbanian ? 'TELEFONO TANI' : 'CALL NOW'}
              </a>
              <a
                href="mailto:kartodrom.al@hotmail.com"
                className="border-2 border-racing-lime text-racing-lime hover:bg-racing-lime hover:text-black font-bold py-3 px-8 rounded-lg transition-all duration-200"
              >
                {isAlbanian ? 'DËRGO EMAIL' : 'SEND EMAIL'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}