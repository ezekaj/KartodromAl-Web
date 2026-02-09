import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET(request: NextRequest) {
  const manifest = {
    name: 'Kartodrom Albania - Premier Go-Karting Experience',
    short_name: 'Kartodrom AL',
    description: 'Experience the thrill of racing at Albania\'s premier go-karting facility in Tirana',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#06B6D4',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'en',
    categories: ['sports', 'entertainment', 'racing'],
    icons: [
      {
        src: '/icons/icon-72x72.png',
        sizes: '72x72',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-128x128.png',
        sizes: '128x128',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-144x144.png',
        sizes: '144x144',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-152x152.png',
        sizes: '152x152',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-384x384.png',
        sizes: '384x384',
        type: 'image/png',
        purpose: 'maskable any'
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable any'
      }
    ],
    shortcuts: [
      {
        name: 'Book a Race',
        short_name: 'Book',
        description: 'Book your racing experience',
        url: '/en/rezervo',
        icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
      },
      {
        name: 'View Prices',
        short_name: 'Prices',
        description: 'Check our pricing packages',
        url: '/en/cmimet',
        icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
      },
      {
        name: 'Gallery',
        short_name: 'Gallery',
        description: 'View photos and videos',
        url: '/en/galeria',
        icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
      },
      {
        name: 'Contact',
        short_name: 'Contact',
        description: 'Get in touch with us',
        url: '/en/kontakt',
        icons: [{ src: '/icons/icon-96x96.png', sizes: '96x96' }]
      }
    ],
    screenshots: [
      {
        src: '/images/screenshots/desktop-home.png',
        type: 'image/png',
        sizes: '1280x720',
        form_factor: 'wide',
        label: 'Home page showing hero section with racing track'
      },
      {
        src: '/images/screenshots/mobile-home.png',
        type: 'image/png',
        sizes: '375x667',
        form_factor: 'narrow',
        label: 'Mobile home page with racing information'
      },
      {
        src: '/images/screenshots/desktop-telemetry.png',
        type: 'image/png',
        sizes: '1280x720',
        form_factor: 'wide',
        label: 'Live telemetry dashboard showing real-time race data'
      },
      {
        src: '/images/screenshots/mobile-booking.png',
        type: 'image/png',
        sizes: '375x667',
        form_factor: 'narrow',
        label: 'Mobile booking interface for race packages'
      }
    ],
    related_applications: [
      {
        platform: 'webapp',
        url: 'https://kartodromalb.com/'
      }
    ],
    prefer_related_applications: false,
    edge_side_panel: {
      preferred_width: 400
    },
    launch_handler: {
      client_mode: 'navigate-existing'
    }
  };

  return NextResponse.json(manifest, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=86400', // Cache for 24 hours
    },
  });
}