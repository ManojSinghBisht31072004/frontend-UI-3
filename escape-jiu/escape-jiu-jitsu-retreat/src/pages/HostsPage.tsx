import { Link } from 'react-router-dom';
import { hostProfiles } from '@/src/data/programData';
import { PageHero } from '@/src/components/PageHero';
import { HostCard } from '@/src/components/HostCard';

export function HostsPage() {
  return (
    <div className="bg-[#F9F7F3] text-[#1D1C19]">
      <PageHero
        eyebrow="Hosts & Instructors"
        title="Learn From Passionate People."
        description="Meet the dedicated roles guiding our inaugural Bali retreat. Individual biographies, Jiu-Jitsu backgrounds, and portraits will be published once instructor confirmations are complete."
        meta="Placeholder Profiles · Final Announcements Forthcoming"
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
          <div className="mb-12 border border-[#E2DBD0] bg-[#F2EDE4] px-6 py-4 text-[13px] leading-[1.6] text-[#5B564D]">
            <strong className="font-medium text-[#1D1C19]">Transparency note:</strong> No
            fictional instructor identities or credentials are listed here. Replace these
            entries in <code className="text-[12px] text-[#1D1C19]">src/data/programData.ts</code>{' '}
            once your confirmed hosts and coaches are ready to announce.
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {hostProfiles.map((host) => (
              <HostCard key={host.id} host={host} detailed />
            ))}
          </div>

          <div className="mt-20 border-t border-[#E2DBD0] pt-12 text-center">
            <p className="text-[15px] text-[#5B564D]">
              Receive instructor announcements and retreat updates before public release.
            </p>
            <div className="mt-6">
              <Link
                to="/waitlist"
                className="inline-flex min-h-[48px] items-center justify-center bg-[#1D1C19] px-8 py-3 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F3] transition-colors hover:bg-[#4E5A47]"
              >
                Join the Waitlist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
