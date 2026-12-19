import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/SafeImage';
import type { PersonItem } from '@/types/content';

interface PersonPortraitCardProps {
  person: PersonItem;
  tone?: 'dark' | 'light';
}

export function PersonPortraitCard({
  person,
  tone = 'dark',
}: PersonPortraitCardProps) {
  const isDark = tone === 'dark';

  return (
    <Link
      to={`/people/${person.slug}`}
      className="group block focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
    >
      <div className="overflow-hidden bg-charcoal aspect-[4/5]">
        <SafeImage
          src={person.portrait}
          alt={person.portraitAlt}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-cinema group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 space-y-1">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-bronze">
          {person.role}
        </p>
        <h3 className={`font-serif text-2xl sm:text-[1.75rem] font-normal leading-tight transition-colors duration-200 ${isDark ? 'text-ivory group-hover:text-bronze' : 'text-obsidian group-hover:text-bronze-dark'}`}>
          {person.name}
        </h3>
        <p className={`text-sm leading-relaxed pt-1 ${isDark ? 'text-ivory/65' : 'text-obsidian/65'}`}>
          {person.shortBio}
        </p>
      </div>
    </Link>
  );
}
