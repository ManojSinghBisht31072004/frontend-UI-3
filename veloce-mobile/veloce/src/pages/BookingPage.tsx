import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';
import { BookingFormSection } from '@/components/BookingFormSection';
import { FaqSection } from '@/components/FaqSection';
import type { VehicleSizeId } from '@/types';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const packageId = searchParams.get('package') ?? undefined;
  const vehicleParam = searchParams.get('vehicle');
  const serviceNote = searchParams.get('service') ?? undefined;

  const vehicleType: VehicleSizeId | undefined =
    vehicleParam === 'sedan' || vehicleParam === 'suv' || vehicleParam === 'truck'
      ? vehicleParam
      : undefined;

  return (
    <main>
      <PageHeader
        kicker="Mobile Appointment Request"
        title="Book Your Driveway Detail."
        description="Select your package, vehicle category, and preferred arrival window. Our fully self-contained mobile unit brings deionized water and studio equipment directly to your home or office."
      />
      <BookingFormSection
        initialPackageId={packageId}
        initialVehicleType={vehicleType}
        initialServiceNote={serviceNote}
        compactHeader
      />
      <FaqSection />
    </main>
  );
}
