'use client';

interface StructuredDataProps {
  locale: string;
}

export function StructuredData({ locale }: StructuredDataProps) {
  const isAlbanian = locale === 'sq';

  const businessData = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "name": "Kartodrom Tirana",
    "image": [
      "https://kartodrom.al/images/track-aerial.jpg"
    ],
    "description": isAlbanian 
      ? "Kartodrom Tirana - Pistë profesionale go-karting me 550m gjatësi dhe 12 karta SODI RT8. Sigurie 100% dhe përvojë 13-vjeçare."
      : "Kartodrom Tirana - Professional go-karting facility with 550m track and 12 SODI RT8 karts. 100% safety record and 13 years of experience.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rruga Prushit, Vaqarr, 1km nga Kombinati",
      "addressLocality": "Tirana",
      "postalCode": "1041",
      "addressCountry": "Albania"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 41.2825,
      "longitude": 19.8189
    },
    "telephone": "+355692114137",
    "email": "kartodrom.al@hotmail.com",
    "url": `https://kartodrom.al/${locale}`,
    "sameAs": [
      "https://instagram.com/gokartkartodrom"
    ],
    "openingHours": [
      "Mo-Fr 10:00-22:00",
      "Sa-Su 10:00-23:00"
    ],
    "priceRange": "1200-2500 ALL",
    "foundingDate": "2011",
    "slogan": isAlbanian ? "Përvojë Premium Go-Karting në Shqipëri" : "Albania's Premier Go-Karting Experience",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": isAlbanian ? "Paketat e Kartingut" : "Racing Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": isAlbanian ? "Karting Individual" : "Individual Racing",
            "description": isAlbanian ? "10 minuta garë për fillestare" : "10 minutes of racing for beginners"
          },
          "price": "1500",
          "priceCurrency": "ALL"
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": isAlbanian ? "Sesion i Zgjeruar" : "Extended Session",
            "description": isAlbanian ? "20 minuta garë për më shumë emocion" : "20 minutes of racing for more excitement"
          },
          "price": "2500",
          "priceCurrency": "ALL"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": isAlbanian ? "Paketa Grupi" : "Group Package",
            "description": isAlbanian ? "15 minuta për person, minimum 5 persona" : "15 minutes per person, minimum 5 people"
          },
          "price": "1200",
          "priceCurrency": "ALL"
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1247",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Andi Tirana"
        },
        "reviewBody": isAlbanian ? "Përvojë fantastike! Karta janë të shkëlqyeshme dhe stafi shumë profesional." : "Amazing experience! The karts are excellent and the staff is very professional."
      }
    ],
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": isAlbanian ? "Parking Falas" : "Free Parking",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification", 
        "name": isAlbanian ? "Pajisje Sigurie" : "Safety Equipment",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": isAlbanian ? "Instruktim Profesional" : "Professional Instruction", 
        "value": true
      }
    ]
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Kartodrom Tirana",
    "url": "https://kartodrom.al",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://kartodrom.al/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "inLanguage": [
      {
        "@type": "Language",
        "name": "Albanian",
        "alternateName": "sq"
      },
      {
        "@type": "Language", 
        "name": "English",
        "alternateName": "en"
      }
    ]
  };

  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Kartodrom Tirana", 
    "legalName": "Kartodrom AL",
    "url": "https://kartodrom.al",
    "logo": "https://kartodrom.al/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+355692114137",
      "contactType": isAlbanian ? "shitje" : "sales",
      "availableLanguage": ["Albanian", "English"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rruga Prushit, Vaqarr",
      "addressLocality": "Tirana",
      "postalCode": "1041", 
      "addressCountry": "AL"
    },
    "foundingDate": "2011-01-01",
    "numberOfEmployees": "15",
    "industry": "Recreation",
    "keywords": isAlbanian ? "karting, go-kart, gara, tirana" : "karting, go-kart, racing, tirana"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessData)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteData)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationData)
        }}
      />
    </>
  );
}