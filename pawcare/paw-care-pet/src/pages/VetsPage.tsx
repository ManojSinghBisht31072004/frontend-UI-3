import { useState } from 'react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import type { Veterinarian } from '@/types';
import { SectionHeading } from '@/components/SectionHeading';
import { VetCard } from '@/components/VetCard';
import { VetProfileModal } from '@/components/VetProfileModal';

export function VetsPage() {
  const { vets, siteContent } = usePawcareStore();
  const [selectedVet, setSelectedVet] = useState<Veterinarian | null>(null);

  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Veterinary Team"
          title={siteContent.teamHeadline}
          subtitle="All profiles below are fictional sample entries that can be updated in the Admin Demo or replaced directly inside src/data/vets.ts."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vets.map((vet) => (
            <VetCard key={vet.id} vet={vet} onViewProfile={setSelectedVet} />
          ))}
        </div>
      </div>

      <VetProfileModal vet={selectedVet} onClose={() => setSelectedVet(null)} />
    </section>
  );
}
