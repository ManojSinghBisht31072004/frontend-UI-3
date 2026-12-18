import { Heart, Home, Search, ShoppingBag, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useStore } from '@/src/context/StoreContext';

export function MobileTabBar() {
  const { isSignedIn, cartCount } = useStore();

  const tabs = [
    { label: 'Home', to: '/', icon: Home, end: true },
    { label: 'Search', to: '/search', icon: Search, end: false },
    { label: 'Bag', to: '/bag', icon: ShoppingBag, end: false, count: cartCount },
    { label: 'Wishlist', to: '/wishlist', icon: Heart, end: false },
    { label: 'Account', to: isSignedIn ? '/account' : '/login', icon: User, end: false },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#F7F5F0]/95 backdrop-blur-xs border-t border-[#E8E1D7] grid grid-cols-5 px-2"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            aria-label={tab.label}
            className={({ isActive }) =>
              `relative flex items-center justify-center my-1.5 rounded-sm transition-colors ${
                isActive ? 'bg-[#EAE4DA] text-[#202020]' : 'text-[#88847F] hover:text-[#202020]'
              }`
            }
          >
            <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {typeof tab.count === 'number' && tab.count > 0 && (
              <span className="absolute top-1.5 right-3.5 min-w-[14px] h-[14px] px-1 rounded-full bg-[#202020] text-[#F7F5F0] text-[9px] flex items-center justify-center tabular-nums">
                {tab.count}
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}
