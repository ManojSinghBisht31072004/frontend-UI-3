import { NavLink } from 'react-router-dom';

const ACCOUNT_TABS = [
  { label: 'Profile & Settings', to: '/account', end: true },
  { label: 'Order History', to: '/account/orders', end: false },
  { label: 'Order Tracking', to: '/account/tracking', end: false },
  { label: 'Saved Addresses', to: '/account/addresses', end: false },
];

export function AccountNav() {
  return (
    <div className="border-b border-[#E8E1D7] mb-10 overflow-x-auto">
      <nav aria-label="Account sections" className="flex items-center gap-6 sm:gap-8 min-w-max">
        {ACCOUNT_TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `pb-3.5 text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isActive
                  ? 'border-[#202020] text-[#202020] font-medium'
                  : 'border-transparent text-[#88847F] hover:text-[#202020]'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
