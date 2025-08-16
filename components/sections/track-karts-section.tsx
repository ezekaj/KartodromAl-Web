import { Gauge, Zap, Shield, Settings } from 'lucide-react';

interface TrackKartsSectionProps {
  lang?: string;
}

export function TrackKartsSection({ lang = 'sq' }: TrackKartsSectionProps) {
  const isAlbanian = lang === 'sq';

  const trackSpecs = [
    {
      icon: Gauge,
      title: '550m',
      description: isAlbanian ? 'Pistë e jashtme profesionale' : 'Professional outdoor track',
      color: 'racing-lime'
    },
    {
      icon: Settings,
      title: isAlbanian ? 'Homologuar' : 'Certified',
      description: isAlbanian ? 'Standarde ndërkombëtare sigurie' : 'International safety standards',
      color: 'racing-cyan'
    },
    {
      icon: Shield,
      title: isAlbanian ? 'E sigurtë' : 'Safe',
      description: isAlbanian ? 'Barriera mbrojtëse në çdo kthesë' : 'Protective barriers on every turn',
      color: 'racing-orange'
    }
  ];

  const kartSpecs = [
    {
      icon: Zap,
      title: 'SODI RT8',
      description: isAlbanian ? 'Model më i përparuar' : 'Most advanced model',
      color: 'racing-lime'
    },
    {
      icon: Gauge,
      title: '270cc',
      description: isAlbanian ? 'Motor 4-kohë, deri 80km/h' : '4-stroke engine, up to 80km/h',
      color: 'racing-cyan'
    },
    {
      icon: Shield,
      title: '12 Kart',
      description: isAlbanian ? 'Mirëmbajtur profesionalisht' : 'Professionally maintained',
      color: 'racing-orange'
    }
  ];

  return (
    <section className="py-20 bg-gray-900er">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
            <span className="text-racing-lime font-medium text-sm">
              {isAlbanian ? 'Pista dhe Kart' : 'Track & Karts'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {isAlbanian 
              ? "Ekuipment profesional, eksperiencë e paharrueshme"
              : "Professional equipment, unforgettable experience"
            }
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            {isAlbanian 
              ? "Pista jonë 550m dhe kartet SODI RT8 270cc sigurojnë eksperiencën më të mirë të kartingut në Shqipëri."
              : "Our 550m track and SODI RT8 270cc karts provide the best karting experience in Albania."
            }
          </p>
        </div>

        {/* Track Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            {isAlbanian ? 'PISTA PROFESIONALE' : 'PROFESSIONAL TRACK'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trackSpecs.map((spec, index) => (
              <div key={index} className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6 text-center hover:border-racing-lime/40 transition-all duration-200">
                <div className={`w-16 h-16 bg-${spec.color}/10 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <spec.icon className={`w-8 h-8 text-${spec.color}`} />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{spec.title}</h4>
                <p className="text-gray-300">{spec.description}</p>
              </div>
            ))}
          </div>

          {/* Track Visual */}
          <div className="mt-12 bg-gray-900/30 rounded-2xl p-8">
            <div className="aspect-video bg-gradient-to-br from-gray-900er to-gray-900 rounded-lg relative overflow-hidden">
              {/* Track Layout Visualization */}
              <div className="absolute inset-0 p-8">
                <div className="w-full h-full relative">
                  {/* Main track outline */}
                  <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                    <path
                      d="M50 150 Q50 50, 150 50 L250 50 Q350 50, 350 100 Q350 150, 250 150 L150 150 Q50 150, 50 150Z"
                      stroke="#39FF14"
                      strokeWidth="3"
                      fill="none"
                      className="opacity-80"
                    />
                    <path
                      d="M70 130 Q70 70, 150 70 L250 70 Q330 70, 330 100 Q330 130, 250 130 L150 130 Q70 130, 70 130Z"
                      stroke="#00E5FF"
                      strokeWidth="2"
                      fill="none"
                      className="opacity-60"
                    />
                  </svg>
                  
                  {/* Track markers */}
                  <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-racing-lime rounded-full animate-pulse"></div>
                  <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-racing-cyan rounded-full animate-pulse delay-1000"></div>
                  <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-racing-orange rounded-full animate-pulse delay-2000"></div>
                </div>
              </div>
              
              {/* Track info overlay */}
              <div className="absolute bottom-4 left-4 bg-gray-900er/80 rounded-lg p-4">
                <div className="text-racing-lime font-bold text-lg">550m</div>
                <div className="text-gray-300 text-sm">{isAlbanian ? 'Gjatësi totale' : 'Total length'}</div>
              </div>
              
              <div className="absolute bottom-4 right-4 bg-gray-900er/80 rounded-lg p-4">
                <div className="text-racing-cyan font-bold text-lg">12</div>
                <div className="text-gray-300 text-sm">{isAlbanian ? 'Kthesa' : 'Turns'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Karts Section */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            {isAlbanian ? 'KART SODI RT8' : 'SODI RT8 KARTS'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {kartSpecs.map((spec, index) => (
              <div key={index} className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6 text-center hover:border-racing-lime/40 transition-all duration-200">
                <div className={`w-16 h-16 bg-${spec.color}/10 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <spec.icon className={`w-8 h-8 text-${spec.color}`} />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{spec.title}</h4>
                <p className="text-gray-300">{spec.description}</p>
              </div>
            ))}
          </div>

          {/* Kart Specifications Table */}
          <div className="bg-gray-900/30 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-racing-lime/20">
              <h4 className="text-xl font-bold text-white text-center">
                {isAlbanian ? 'Specifikimet Teknike' : 'Technical Specifications'}
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {[
                { label: isAlbanian ? 'Model' : 'Model', value: 'SODI RT8' },
                { label: isAlbanian ? 'Motor' : 'Engine', value: '270cc 4-stroke' },
                { label: isAlbanian ? 'Fuqi' : 'Power', value: '9 HP' },
                { label: isAlbanian ? 'Shpejtësi Max' : 'Max Speed', value: '80 km/h' },
                { label: isAlbanian ? 'Pesha' : 'Weight', value: '145 kg' },
                { label: isAlbanian ? 'Fren' : 'Brakes', value: isAlbanian ? 'Hidraulik' : 'Hydraulic' },
                { label: isAlbanian ? 'Transmision' : 'Transmission', value: isAlbanian ? 'Automatik' : 'Automatic' },
                { label: isAlbanian ? 'Siguesi' : 'Safety', value: isAlbanian ? 'Rrip sigurie 4 pika' : '4-point safety harness' }
              ].map((spec, index) => (
                <div key={index} className="flex justify-between items-center p-4 border-b border-racing-lime/10 last:border-b-0">
                  <span className="text-gray-300">{spec.label}</span>
                  <span className="text-racing-lime font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-racing-lime/10 to-racing-cyan/10 rounded-2xl p-8 border border-racing-lime/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              {isAlbanian ? 'Gati për eksperiencën?' : 'Ready for the experience?'}
            </h3>
            <p className="text-gray-300 mb-6">
              {isAlbanian 
                ? 'Rezervo tani dhe shijoje adrenalina e kartingut profesional.'
                : 'Book now and enjoy the adrenaline of professional karting.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-racing-lime hover:bg-racing-cyan text-black font-bold py-3 px-8 rounded-lg transition-colors duration-200">
                {isAlbanian ? 'REZERVO TANI' : 'BOOK NOW'}
              </button>
              <a
                href="tel:+355684032373"
                className="border-2 border-racing-lime text-racing-lime hover:bg-racing-lime hover:text-black font-bold py-3 px-8 rounded-lg transition-all duration-200"
              >
                {isAlbanian ? 'TELEFONO' : 'CALL US'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}