import { RegistrationForm } from '@/components/registration/registration-form';
import { NeonGridBackground, TireMarksBackground } from '@/components/backgrounds/racing-backgrounds';

export default async function RegistrationPage({
  params
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <NeonGridBackground />
      <TireMarksBackground />
      <div className="relative z-10">
        <RegistrationForm lang={lang} />
      </div>
    </div>
  );
}