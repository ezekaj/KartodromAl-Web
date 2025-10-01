import { HeroFinal } from '@/components/sections/hero-final';
import { AboutProfessional } from '@/components/sections/about-professional';
import { FeaturesProfessional } from '@/components/sections/features-professional';
import { GalleryProfessional } from '@/components/sections/gallery-professional';
import { PricingProfessional } from '@/components/sections/pricing-professional';

export default async function HomePage({
  params
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  
  return (
    <div className="min-h-screen bg-black">
      <main className="pt-16">
        <HeroFinal lang={lang} />
        <AboutProfessional lang={lang} />
        <FeaturesProfessional lang={lang} />
        <GalleryProfessional lang={lang} />
        <PricingProfessional lang={lang} />
      </main>
    </div>
  );
}