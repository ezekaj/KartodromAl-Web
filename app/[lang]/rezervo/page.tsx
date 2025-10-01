'use client';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ContactSection } from '@/components/sections/contact-section';
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function BookingPage({
  params
}: {
  params: { lang: string }
}) {
  const { lang } = params;
  const isAlbanian = lang === 'sq';

  const quickBookingOptions = [
    {
      title: isAlbanian ? 'Rezervim Standard' : 'Standard Booking',
      duration: '10 ' + (isAlbanian ? 'minuta' : 'minutes'),
      price: '1000 ' + (isAlbanian ? 'Lekë' : 'Lek'),
      people: '1 ' + (isAlbanian ? 'person' : 'person'),
      description: isAlbanian ? 'Për një eksperiencë individuale të shkëlqyer' : 'For an excellent individual experience'
    },
    {
      title: isAlbanian ? 'Paket Grupi' : 'Group Package',
      duration: '10 ' + (isAlbanian ? 'minuta' : 'minutes'),
      price: '900 ' + (isAlbanian ? 'Lekë' : 'Lek') + ' (' + (isAlbanian ? 'për person' : 'per person') + ')',
      people: '5+ ' + (isAlbanian ? 'persona' : 'people'),
      description: isAlbanian ? '10% zbritje për grupe 5+ persona' : '10% discount for groups of 5+ people',
      badge: '10% ' + (isAlbanian ? 'Zbritje' : 'Discount')
    },
    {
      title: isAlbanian ? 'Event Privat' : 'Private Event',
      duration: isAlbanian ? 'Fleksibël' : 'Flexible',
      price: isAlbanian ? 'Kontaktoni' : 'Contact us',
      people: isAlbanian ? 'Grup i madh' : 'Large group',
      description: isAlbanian ? 'Kompeticion privat me trofë dhe festim' : 'Private competition with trophy and celebration'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900er">
      <Header lang={lang} />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-900er">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
              <span className="text-racing-lime font-medium text-sm">
                {isAlbanian ? 'Rezervim Online' : 'Online Booking'}
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              {isAlbanian 
                ? "Rezervo eksperiencën tënde të kartingut"
                : "Book your karting experience"
              }
            </h1>
            
            <p className="text-lg text-gray-300 mb-8">
              {isAlbanian 
                ? "Zgjedh paketin që përshtatet me ty dhe rezervo ditën e adrenalina në pistin më profesional të Shqipërisë."
                : "Choose the package that suits you and book your day of adrenaline on Albania's most professional track."
              }
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-4">
                <div className="text-racing-lime font-bold text-lg">550m</div>
                <div className="text-gray-300 text-sm">{isAlbanian ? 'Pistë' : 'Track'}</div>
              </div>
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-4">
                <div className="text-racing-cyan font-bold text-lg">270cc</div>
                <div className="text-gray-300 text-sm">SODI RT8</div>
              </div>
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-4">
                <div className="text-racing-orange font-bold text-lg">80</div>
                <div className="text-gray-300 text-sm">km/h max</div>
              </div>
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-4">
                <div className="text-racing-lime font-bold text-lg">13</div>
                <div className="text-gray-300 text-sm">{isAlbanian ? 'vjet' : 'years'}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Booking Options */}
        <section className="py-16 bg-gray-900/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white text-center mb-12">
              {isAlbanian ? 'Zgjedh Paketin Tënd' : 'Choose Your Package'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {quickBookingOptions.map((option, index) => (
                <div key={index} className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6 hover:border-racing-lime/40 transition-all duration-200 relative">
                  {option.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-racing-lime text-black px-3 py-1 rounded-full text-sm font-bold">
                      {option.badge}
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">{option.title}</h3>
                    <p className="text-gray-300 text-sm mb-4">{option.description}</p>
                    
                    <div className="space-y-2">
                      <div className="text-2xl font-bold text-racing-lime">{option.price}</div>
                      <div className="text-gray-300 text-sm">{option.duration} • {option.people}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-6">
                    {[
                      isAlbanian ? 'Kart SODI RT8 270cc' : 'SODI RT8 270cc kart',
                      isAlbanian ? 'Ekuipment sigurie' : 'Safety equipment',
                      isAlbanian ? 'Instruksione profesionale' : 'Professional briefing',
                      isAlbanian ? 'Kohë reagim' : 'Lap timing'
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-racing-lime mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <a
                    href="#booking-form"
                    className="block w-full bg-racing-lime hover:bg-racing-cyan text-black font-bold py-3 px-6 rounded-lg text-center transition-colors duration-200"
                  >
                    {isAlbanian ? 'REZERVO' : 'BOOK'}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Important Information */}
        <section className="py-16 bg-gray-900er">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white text-center mb-12">
              {isAlbanian ? 'Informacione të Rëndësishme' : 'Important Information'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-racing-lime mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">
                      {isAlbanian ? 'Kërkesa për Moshë' : 'Age Requirements'}
                    </h3>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• {isAlbanian ? 'Mosha minimale: 8 vjeç' : 'Minimum age: 8 years'}</li>
                      <li>• {isAlbanian ? '8-15 vjeç: Me prind/kujdestar' : '8-15 years: With parent/guardian'}</li>
                      <li>• {isAlbanian ? '16+ vjeç: Të pavarur' : '16+ years: Independent'}</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-6 h-6 text-racing-orange mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">
                      {isAlbanian ? 'Çka të Sjellni' : 'What to Bring'}
                    </h3>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• {isAlbanian ? 'Dokument identiteti' : 'ID document'}</li>
                      <li>• {isAlbanian ? 'Veshje të rehatshme' : 'Comfortable clothing'}</li>
                      <li>• {isAlbanian ? 'Këpucë të mbyllura' : 'Closed shoes'}</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <Clock className="w-6 h-6 text-racing-cyan mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">
                      {isAlbanian ? 'Politika Anullimi' : 'Cancellation Policy'}
                    </h3>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• {isAlbanian ? 'Anullim falas deri 2 orë para' : 'Free cancellation up to 2 hours before'}</li>
                      <li>• {isAlbanian ? 'Ndryshim date: Pa kosto' : 'Date change: No cost'}</li>
                      <li>• {isAlbanian ? 'Rimbursim i plotë për mot të keq' : 'Full refund for bad weather'}</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <Phone className="w-6 h-6 text-racing-lime mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-white font-bold mb-2">
                      {isAlbanian ? 'Kontakt i Shpejtë' : 'Quick Contact'}
                    </h3>
                    <div className="text-gray-300 text-sm space-y-1">
                      <a href="tel:+355684032373" className="block hover:text-racing-lime">
                        📞 +355 68 403 2373
                      </a>
                      <a href="mailto:kartodrom.al@hotmail.com" className="block hover:text-racing-lime">
                        ✉️ kartodrom.al@hotmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form Section */}
        <section id="booking-form">
          <ContactSection lang={lang} />
        </section>
      </main>
      
      <Footer lang={lang} />
    </div>
  );
}