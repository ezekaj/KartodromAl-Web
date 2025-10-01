import { BookingForm } from '@/components/booking/booking-form';
import { SpeedLinesBackground } from '@/components/backgrounds/racing-backgrounds';

export default async function BookingPage({
  params
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 pt-24 pb-12">
      <SpeedLinesBackground />
      <div className="relative z-10">
        <BookingForm lang={lang} />
      </div>
    </div>
  );
}