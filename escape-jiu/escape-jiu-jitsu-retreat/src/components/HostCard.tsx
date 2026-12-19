import type { HostProfile } from '@/src/types/retreat';

interface HostCardProps {
  host: HostProfile;
  detailed?: boolean;
  compact?: boolean;
}

export function HostCard({ host, detailed = false, compact = false }: HostCardProps) {
  if (compact) {
    return (
      <article className="flex h-full flex-col">
        <div className="relative flex aspect-[4/4.3] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#EDE6DA] to-[#DDD2C0] p-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#1D1C19]/18 bg-[#F9F7F2]/60 font-display text-[22px] font-medium tracking-[0.1em] text-[#1D1C19]/80">
            {host.monogram}
          </div>
          <p className="mt-4 text-[10px] font-medium tracking-[0.14em] uppercase text-[#5B564D]">
            Portrait Pending
          </p>
        </div>

        <div className="mt-4">
          <h3 className="font-sans text-[14px] font-semibold leading-snug text-[#1D1C19]">
            {host.name.replace(' — Name Forthcoming', '')}
          </h3>
          <p className="mt-0.5 text-[12px] text-[#7A7368]">{host.role}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col">
      <div className="relative flex aspect-[4/4.6] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#EDE6DA] to-[#DDD2C0] p-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#1D1C19]/20 bg-[#F9F7F2]/65 font-display text-[28px] font-medium tracking-[0.12em] text-[#1D1C19]/80">
          {host.monogram}
        </div>
        <p className="mt-5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#5B564D]">
          Portrait Placeholder
        </p>
        <p className="mt-1.5 max-w-[190px] text-[12px] leading-[1.5] text-[#7A7368]">
          Confirmed instructor photography will be placed here upon announcement
        </p>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
          {host.role}
        </p>
        <h3 className="mt-1.5 font-display text-[26px] leading-[1.15] font-medium text-[#1D1C19]">
          {host.name}
        </h3>
        <p className="mt-1 text-[12px] text-[#7A7368]">{host.statusLabel}</p>
        <p className="mt-3.5 text-[14px] leading-[1.7] text-[#5B564D]">{host.bio}</p>

        {detailed && (
          <dl className="mt-6 space-y-4 border-t border-[#E2DBD0] pt-5 text-[13px] leading-[1.6]">
            <div>
              <dt className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#7A7368]">
                Jiu-Jitsu Background
              </dt>
              <dd className="mt-1 text-[#3A3732]">{host.background}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#7A7368]">
                Teaching Philosophy
              </dt>
              <dd className="mt-1 text-[#3A3732]">{host.philosophy}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#7A7368]">
                Experience
              </dt>
              <dd className="mt-1 text-[#3A3732]">{host.experience}</dd>
            </div>
          </dl>
        )}
      </div>
    </article>
  );
}
