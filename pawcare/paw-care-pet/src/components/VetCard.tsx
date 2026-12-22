import type { Veterinarian } from '@/types';
import { ImageFrame } from '@/components/ImageFrame';

interface VetCardProps {
  vet: Veterinarian;
  onViewProfile: (vet: Veterinarian) => void;
}

export function VetCard({ vet, onViewProfile }: VetCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,59,50,0.08)]">
      <button
        type="button"
        onClick={() => onViewProfile(vet)}
        className="block w-full text-left"
        aria-label={`View profile for ${vet.name}`}
      >
        <ImageFrame
          src={vet.image}
          alt={vet.name}
          className="aspect-[4/3] w-full"
          objectPosition="50% 22%"
        />
      </button>

      <div className="flex flex-1 flex-col p-6 text-center">
        <h3 className="font-display text-xl font-semibold text-forest">{vet.name}</h3>
        <p className="mt-1 text-sm font-medium text-sage-deep">
          {vet.role} · {vet.specialty}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{vet.shortBio}</p>
        <button
          type="button"
          onClick={() => onViewProfile(vet)}
          className="mt-6 w-full rounded-xl border border-forest/20 px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-ivory"
        >
          View Profile
        </button>
      </div>
    </article>
  );
}
