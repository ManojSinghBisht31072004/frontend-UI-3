import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_CONFIG, DESKTOP_NAV_LINKS } from '@/src/config';
import { useStore } from '@/src/context/StoreContext';

const MOBILE_STRIP_LINKS = [
  { label: 'New In', to: '/new-arrivals' },
  { label: 'Collections', to: '/collections' },
  { label: 'Leather Goods', to: '/category/leather-goods' },
  { label: 'Ready-to-Wear', to: '/category/ready-to-wear' },
  { label: 'The Atelier', to: '/brand-story' },
];

export function Header() {
  const { cartCount, wishlist, isSignedIn } = useStore();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F0] border-b border-[#E8E1D7]">
      {bannerVisible && (
        <div className="hidden lg:flex bg-[#202020] text-[#F7F5F0] h-8 px-4 items-center justify-between text-[11px] tracking-[0.12em]">
          <span className="w-6" aria-hidden="true" />
          <p className="truncate text-center mx-auto">{BRAND_CONFIG.announcement}</p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Close announcement banner"
            className="text-[#A99B8A] hover:text-[#F7F5F0] p-1 shrink-0 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-13 lg:h-16 grid grid-cols-3 lg:flex items-center lg:justify-between lg:gap-8">
        {/* Left: Mobile Menu Button (hidden on lg) */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-2 flex items-center justify-center text-[#202020] cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Center on mobile / Left on desktop: Wordmark */}
        <div className="flex justify-center lg:justify-start">
          <Link
            to="/"
            className="font-serif text-xl lg:text-2xl tracking-[0.26em] uppercase text-[#202020] whitespace-nowrap shrink-0"
          >
            {BRAND_CONFIG.name}
          </Link>
        </div>

        {/* Desktop Center Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {DESKTOP_NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[12px] tracking-[0.1em] uppercase whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b ${
                  isActive
                    ? 'text-[#202020] border-[#202020]'
                    : 'text-[#88847F] border-transparent hover:text-[#202020]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center justify-end gap-1 sm:gap-4 lg:gap-5 shrink-0">
          <Link
            to="/search"
            aria-label="Search catalog"
            className="flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase text-[#202020] hover:text-[#88847F] transition-colors whitespace-nowrap shrink-0 p-2 lg:p-0"
          >
            <Search className="w-[18px] h-[18px] lg:w-4 lg:h-4" strokeWidth={1.5} />
            <span className="hidden xl:inline">Search</span>
          </Link>

          <Link
            to={isSignedIn ? '/account' : '/login'}
            aria-label="Account"
            className="hidden lg:flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase text-[#202020] hover:text-[#88847F] transition-colors whitespace-nowrap shrink-0"
          >
            <User className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden xl:inline">Account</span>
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length})`}
            className="relative flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase text-[#202020] hover:text-[#88847F] transition-colors whitespace-nowrap shrink-0 p-2 lg:p-0"
          >
            <Heart className="w-[18px] h-[18px] lg:w-4 lg:h-4" strokeWidth={1.5} />
            <span className="hidden xl:inline">Wishlist</span>
            <span className="hidden lg:inline tabular-nums text-[11px] text-[#88847F]">
              ({wishlist.length})
            </span>
          </Link>

          <Link
            to="/bag"
            aria-label={`Shopping Bag (${cartCount})`}
            className="relative flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase text-[#202020] hover:text-[#88847F] transition-colors whitespace-nowrap shrink-0 p-2 lg:p-0"
          >
            <ShoppingBag className="w-[18px] h-[18px] lg:w-4 lg:h-4" strokeWidth={1.5} />
            <span className="hidden xl:inline">Bag</span>
            {cartCount > 0 && (
              <span className="lg:hidden absolute top-1 right-0.5 min-w-[14px] h-[14px] px-1 rounded-full bg-[#202020] text-[#F7F5F0] text-[9px] flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
            <span className="hidden lg:inline tabular-nums text-[11px] text-[#88847F]">
              ({cartCount})
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Sub-Navigation Strip */}
      <nav
        aria-label="Mobile quick categories"
        className="lg:hidden border-t border-[#E8E1D7]/70 bg-[#F7F5F0] px-4 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center justify-between gap-5 min-w-max py-2">
          {MOBILE_STRIP_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[11px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#202020] font-medium' : 'text-[#88847F]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile Slide-Over Drawer rendered into document.body so it sits cleanly above all sticky bars */}
      {mobileMenuOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#202020]/45"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 w-[84%] max-w-xs h-[100dvh] bg-[#F7F5F0] flex flex-col justify-between p-6 border-r border-[#E8E1D7] overflow-y-auto shadow-xl">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#E8E1D7]">
                  <span className="font-serif text-lg tracking-[0.26em] uppercase text-[#202020]">
                    {BRAND_CONFIG.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 -mr-2 flex items-center justify-center text-[#202020] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-3.5" aria-label="Mobile menu">
                  {DESKTOP_NAV_LINKS.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-serif text-2xl text-[#202020] hover:text-[#88847F] transition-colors py-1"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="my-2 border-t border-[#E8E1D7]" />
                  <Link
                    to="/size-guide"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs tracking-[0.12em] uppercase text-[#88847F] hover:text-[#202020] py-1"
                  >
                    Size Guide
                  </Link>
                  <Link
                    to="/account/tracking"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs tracking-[0.12em] uppercase text-[#88847F] hover:text-[#202020] py-1"
                  >
                    Order Tracking
                  </Link>
                  <Link
                    to={isSignedIn ? '/account' : '/login'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs tracking-[0.12em] uppercase text-[#88847F] hover:text-[#202020] py-1"
                  >
                    Client Account
                  </Link>
                </nav>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E8E1D7] text-xs text-[#88847F] space-y-1">
                <p className="uppercase tracking-[0.12em] text-[#202020]">{BRAND_CONFIG.origin}</p>
                <p>{BRAND_CONFIG.atelierAddress}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
