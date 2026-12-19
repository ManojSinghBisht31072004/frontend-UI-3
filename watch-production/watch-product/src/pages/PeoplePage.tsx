import { useState } from 'react';
import { APP_CONFIG } from '@/config';
import { people } from '@/data/people';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PersonPortraitCard } from '@/components/PersonPortraitCard';
import { SectionHeading } from '@/components/SectionHeading';
import type { PersonRole } from '@/types/content';

export function PeoplePage() {
  useDocumentTitle('People & Collaborators — 4th Watch Productions');

  const [role, setRole] = useState<'All' | PersonRole>('All');

  const filtered =
    role === 'All' ? people : people.filter((person) => person.role === role);

  return (
    <div className="bg-obsidian text-ivory pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16">
        <div className="pb-12 border-b border-ivory/15">
          <SectionHeading
            tone="dark"
            label="THE PEOPLE BEHIND THE STORIES"
            headline="Great productions are built together."
            note="All names, portraits, and credits below are replaceable placeholders ready for client-approved roster information."
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter people by role"
          className="mt-8 mb-14 flex items-center gap-6 overflow-x-auto pb-2"
        >
          {APP_CONFIG.personRoles.map((item) => {
            const active = role === item;
            return (
              <button
                key={item}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setRole(item)}
                className={`relative whitespace-nowrap shrink-0 pb-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                  active ? 'text-ivory' : 'text-muted hover:text-ivory'
                }`}
              >
                {item}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-bronze transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {filtered.map((person) => (
            <PersonPortraitCard key={person.id} person={person} tone="dark" />
          ))}
        </div>
      </div>
    </div>
  );
}
