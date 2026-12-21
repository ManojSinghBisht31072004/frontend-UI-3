import { NavLink } from 'react-router-dom';
import { CalendarDays, Heart, Home, Ticket } from 'lucide-react';
import { useMyNight } from '@/src/hooks/useMyNight';

export function MobileBottomNav() {
  const { savedIds } = useMyNight();
  const count = savedIds.length;

  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex min-h-[44px] flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
      isActive ? 'text-[#C8FF00]' : 'text-[#9EA4B0] hover:text-[#F4F5F7]'
    }`;

  return (
    <nav
      aria-label="Bottom mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#0B0C0E]/95 backdrop-blur-md border-t border-white/10"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid h-full grid-cols-4 items-center">
        <NavLink to="/" end className={itemClass}>
          <Home className="h-5 w-5" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/lineup" className={itemClass}>
          <CalendarDays className="h-5 w-5" />
          <span>Lineup</span>
        </NavLink>
        <NavLink to="/my-night" className={itemClass}>
          <span className="relative inline-flex items-center justify-center">
            <Heart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-2.5 -top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C8FF00] px-1 font-mono-tabular text-[10px] font-bold leading-none text-[#0B0C0E]">
                {count}
              </span>
            )}
          </span>
          <span>My Night</span>
        </NavLink>
        <NavLink to="/tickets" className={itemClass}>
          <Ticket className="h-5 w-5" />
          <span>Tickets</span>
        </NavLink>
      </div>
    </nav>
  );
}
