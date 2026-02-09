import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

interface PricingPackage {
  id: string;
  name: {
    en: string;
    sq: string;
  };
  description: {
    en: string;
    sq: string;
  };
  duration: number; // in minutes
  laps: number;
  price: {
    amount: number;
    currency: string;
  };
  features: {
    en: string[];
    sq: string[];
  };
  popular?: boolean;
  category: 'individual' | 'group' | 'corporate';
  minParticipants?: number;
  maxParticipants?: number;
  includes: {
    equipment: boolean;
    briefing: boolean;
    timing: boolean;
    certificate: boolean;
  };
}

const pricingPackages: PricingPackage[] = [
  {
    id: 'individual',
    name: {
      en: 'Individual Racing',
      sq: 'Gara Individuale'
    },
    description: {
      en: 'Perfect for first-time racers or quick adrenaline rush',
      sq: 'Perfekte për garuesit për herë të parë ose adrenalinë të shpejtë'
    },
    duration: 10,
    laps: 8,
    price: {
      amount: 1500,
      currency: 'ALL'
    },
    features: {
      en: ['SODI RT8 270cc kart', 'Safety equipment included', 'Professional briefing', 'Lap timing system', 'Performance report'],
      sq: ['Kart SODI RT8 270cc', 'Pajisje sigurie të përfshira', 'Udhëzime profesionale', 'Sistem matjeje xhirash', 'Raport performance']
    },
    category: 'individual',
    includes: {
      equipment: true,
      briefing: true,
      timing: true,
      certificate: false
    }
  },
  {
    id: 'extended',
    name: {
      en: 'Extended Session',
      sq: 'Seancë e Zgjeruar'
    },
    description: {
      en: 'Extended racing time for serious fun and skill development',
      sq: 'Kohë gare e zgjeruar për argëtim serioz dhe zhvillim aftësish'
    },
    duration: 20,
    laps: 15,
    price: {
      amount: 2500,
      currency: 'ALL'
    },
    features: {
      en: ['SODI RT8 270cc kart', 'Extended track time', 'Advanced telemetry', 'Detailed performance analysis', 'Racing tips from instructors', 'Digital certificate'],
      sq: ['Kart SODI RT8 270cc', 'Kohë piste e zgjeruar', 'Telemetri e avancuar', 'Analizë e detajuar performance', 'Këshilla gare nga instruktorët', 'Certifikatë dixhitale']
    },
    popular: true,
    category: 'individual',
    includes: {
      equipment: true,
      briefing: true,
      timing: true,
      certificate: true
    }
  },
  {
    id: 'group',
    name: {
      en: 'Group Package',
      sq: 'Paketë Grupi'
    },
    description: {
      en: 'Ideal for groups, parties, and corporate events (minimum 8 people)',
      sq: 'Ideale për grupe, festa dhe evente korporative (minimum 8 persona)'
    },
    duration: 15,
    laps: 12,
    price: {
      amount: 1200,
      currency: 'ALL'
    },
    features: {
      en: ['SODI RT8 270cc karts', 'Group coordination', 'Safety briefing for all', 'Team competition format', 'Group timing results', 'Leaderboard display', 'Group photo session'],
      sq: ['Karta SODI RT8 270cc', 'Koordinim grupi', 'Udhëzime sigurie për të gjithë', 'Format gare ekipi', 'Rezultate matjeje grupi', 'Shfaqje tabele renditjeje', 'Seancë foto grupi']
    },
    category: 'group',
    minParticipants: 8,
    maxParticipants: 12,
    includes: {
      equipment: true,
      briefing: true,
      timing: true,
      certificate: false
    }
  },
  {
    id: 'corporate',
    name: {
      en: 'Corporate Event',
      sq: 'Event Korporativ'
    },
    description: {
      en: 'Team building and corporate entertainment package',
      sq: 'Paketë ndërtimi të ekipit dhe argëtimi korporativ'
    },
    duration: 120,
    laps: 50,
    price: {
      amount: 15000,
      currency: 'ALL'
    },
    features: {
      en: ['Dedicated track time', 'Professional photographer', 'Catering options', 'Awards ceremony', 'Custom branding'],
      sq: ['Kohë e dedikuar piste', 'Fotograf profesional', 'Opsione catering', 'Ceremoni ndarjeje çmimesh', 'Branding i personalizuar']
    },
    category: 'corporate',
    minParticipants: 10,
    maxParticipants: 50,
    includes: {
      equipment: true,
      briefing: true,
      timing: true,
      certificate: true
    }
  },
  {
    id: 'birthday',
    name: {
      en: 'Birthday Package',
      sq: 'Paketë Ditëlindja'
    },
    description: {
      en: 'Special celebration package with extras',
      sq: 'Paketë speciale feste me ekstrat'
    },
    duration: 60,
    laps: 25,
    price: {
      amount: 8000,
      currency: 'ALL'
    },
    features: {
      en: ['Birthday decoration', 'Cake included', 'Special photo session', 'Birthday certificate', 'Group discount'],
      sq: ['Dekorim ditëlindja', 'Tortë e përfshirë', 'Seancë speciale foto', 'Certifikatë ditëlindja', 'Ulje grupi']
    },
    category: 'group',
    minParticipants: 5,
    maxParticipants: 15,
    includes: {
      equipment: true,
      briefing: true,
      timing: true,
      certificate: true
    }
  }
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const locale = searchParams.get('locale') || 'en';

    let filteredPackages = pricingPackages;

    // Filter by category if specified
    if (category && ['individual', 'group', 'corporate'].includes(category)) {
      filteredPackages = pricingPackages.filter(pkg => pkg.category === category);
    }

    // Sort by popularity and price
    filteredPackages.sort((a, b) => {
      if (a.popular && !b.popular) return -1;
      if (!a.popular && b.popular) return 1;
      return a.price.amount - b.price.amount;
    });

    return NextResponse.json({
      success: true,
      packages: filteredPackages,
      total: filteredPackages.length,
      currency: 'ALL',
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Pricing API Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch pricing',
        packages: [],
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}