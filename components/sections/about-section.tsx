import { Shield, Award, Users, Zap } from 'lucide-react';
import Link from 'next/link';

interface AboutSectionProps {
  lang?: string;
}

export function AboutSection({ lang = 'sq' }: AboutSectionProps) {
  const isAlbanian = lang === 'sq';

  const features = [
    {
      icon: Award,
      title: isAlbanian ? 'Që nga 2011' : 'Since 2011',
      description: isAlbanian 
        ? '13 vjet eksperiencë në industrinë e kartingut në Shqipëri'
        : '13 years of experience in Albania\'s karting industry'
    },
    {
      icon: Users,
      title: '50,000+',
      description: isAlbanian
        ? 'Klientë të kënaqur që kanë zgjedhur eksperiencën tonë'
        : 'Satisfied customers who chose our experience'
    },
    {
      icon: Shield,
      title: isAlbanian ? 'Siguri 100%' : '100% Safety',
      description: isAlbanian
        ? 'Asnjë incident i rëndësishëm në 13 vjet aktivitet'
        : 'Zero major incidents in 13 years of operation'
    },
    {
      icon: Zap,
      title: isAlbanian ? 'Kart Profesionalë' : 'Professional Karts',
      description: isAlbanian
        ? '12 SODI RT8 270cc, ekuipment i klasit botëror'
        : '12 SODI RT8 270cc karts, world-class equipment'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-900er">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
              <span className="text-racing-lime font-medium text-sm">
                {isAlbanian ? 'Rreth Nesh' : 'About Us'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {isAlbanian 
                ? "Kartodromi më i besueshëm në Shqipëri"
                : "Albania's most trusted karting track"
              }
            </h2>

            <p className="text-lg text-gray-300 mb-8">
              {isAlbanian 
                ? "Që nga viti 2011, Kartodrom Albania ka qenë destinacioni kryesor për eksperienca kartingu në Shqipëri. Me një pistë profesionale 550m dhe 12 kart SODI RT8, ne kemi pritur mbi 50,000 klientë të kënaqur."
                : "Since 2011, Kartodrom Albania has been the premier destination for karting experiences in Albania. With our professional 550m track and 12 SODI RT8 karts, we have welcomed over 50,000 satisfied customers."
              }
            </p>

            <p className="text-gray-400 mb-8">
              {isAlbanian 
                ? "I vendosur në Vaqarr, vetëm 1km nga Kombinati, jemi kartodromi më i arritshëm dhe profesional në vend. Çdo kart mirëmbahet me kujdesin më të madh dhe pista jonë plotëson të gjitha standardet ndërkombëtare të sigurisë."
                : "Located in Vaqarr, just 1km from Kombinati, we are the most accessible and professional karting track in the country. Every kart is maintained with utmost care and our track meets all international safety standards."
              }
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/${lang}/booking`}
                className="bg-racing-lime hover:bg-racing-cyan text-black font-bold py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                {isAlbanian ? 'REZERVO TANI' : 'BOOK NOW'}
              </Link>
              <Link
                href={`/${lang}/rreth-nesh`}
                className="border-2 border-racing-lime text-racing-lime hover:bg-racing-lime hover:text-black font-bold py-3 px-6 rounded-lg transition-all duration-200 text-center"
              >
                {isAlbanian ? 'MË SHUMË' : 'LEARN MORE'}
              </Link>
            </div>
          </div>

          {/* Right Column - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gray-900er/50 border border-racing-lime/20 rounded-lg p-6 hover:border-racing-lime/40 transition-all duration-200"
              >
                <div className="w-12 h-12 bg-racing-lime/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-racing-lime" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-12 border-t border-gray-800">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '13', suffix: '+', label: isAlbanian ? 'Vjet Eksperiencë' : 'Years Experience' },
              { value: '50,000', suffix: '+', label: isAlbanian ? 'Klientë' : 'Customers' },
              { value: '4.8', suffix: '/5', label: isAlbanian ? 'Vlerësim' : 'Rating' },
              { value: '550', suffix: 'm', label: isAlbanian ? 'Pistë' : 'Track Length' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-racing-lime mb-2">
                  {stat.value}
                  <span className="text-racing-cyan">{stat.suffix}</span>
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}