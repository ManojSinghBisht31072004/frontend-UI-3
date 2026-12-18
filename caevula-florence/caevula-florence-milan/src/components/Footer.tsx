import { useState } from 'react';
import { Globe, ShieldCheck, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '@/src/config';
import { useStore } from '@/src/context/StoreContext';

export function Footer() {
  const { showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleJoinList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    showToast('Welcome to the CAEVULA Atelier List');
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-[#E8E1D7] bg-[#F7F5F0] pb-16 lg:pb-0">
      {/* Quiet Service Assurances Strip */}
      <div className="border-b border-[#E8E1D7] bg-[#EFECE5]/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
          <div className="flex items-center justify-center gap-2 text-[11px] text-[#88847F]">
            <Globe className="w-3.5 h-3.5 text-[#202020]" strokeWidth={1.5} />
            <span>Complimentary Worldwide Delivery</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[11px] text-[#88847F]">
            <UserCheck className="w-3.5 h-3.5 text-[#202020]" strokeWidth={1.5} />
            <span>Private Concierge Care</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[11px] text-[#88847F]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#202020]" strokeWidth={1.5} />
            <span>Heritage Craft Guarantee</span>
          </div>
        </div>
      </div>

      {/* Mobile Compact Atelier List Footer */}
      <div className="lg:hidden px-6 py-10 text-center space-y-4">
        <p className="font-serif text-xl tracking-[0.26em] uppercase text-[#202020]">
          {BRAND_CONFIG.name}
        </p>
        <p className="text-xs text-[#88847F]">Join the Atelier List</p>
        <form onSubmit={handleJoinList} className="max-w-xs mx-auto flex border border-[#E8E1D7] bg-[#FFFFFF]">
          <input
            type="email"
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Email address"
            aria-label="Join the Atelier List"
            className="flex-1 px-3 py-2 text-xs text-[#202020] placeholder:text-[#88847F] focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 text-[11px] tracking-[0.12em] uppercase bg-[#202020] text-[#F7F5F0] cursor-pointer"
          >
            Join
          </button>
        </form>
        <p className="text-[10px] text-[#88847F] pt-2">
          © {new Date().getFullYear()} CAEVULA · Florence &amp; Milan
        </p>
      </div>

      {/* Desktop Architectural Footer */}
      <div className="hidden lg:block max-w-[1440px] mx-auto px-10 py-20">
        <div className="grid grid-cols-4 gap-12">
          <div className="space-y-4">
            <p className="font-serif text-xl tracking-[0.26em] uppercase text-[#202020]">
              {BRAND_CONFIG.name}
            </p>
            <p className="text-xs leading-relaxed text-[#88847F] max-w-xs">
              Founded between the leather workshops of Florence and the architectural tailoring houses of Milan. Quiet luxury shaped for permanence.
            </p>
            <form onSubmit={handleJoinList} className="pt-2 flex border border-[#E8E1D7] bg-[#FFFFFF] max-w-xs">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Join the Atelier List"
                aria-label="Join the Atelier List"
                className="flex-1 px-3 py-2 text-xs text-[#202020] placeholder:text-[#88847F] focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 text-[11px] tracking-[0.12em] uppercase bg-[#202020] text-[#F7F5F0] hover:bg-[#353330] cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#202020]">Collections</p>
            <ul className="space-y-2.5 text-xs text-[#88847F]">
              <li>
                <Link to="/new-arrivals" className="hover:text-[#202020] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/category/handbags" className="hover:text-[#202020] transition-colors">
                  Handbags
                </Link>
              </li>
              <li>
                <Link to="/category/ready-to-wear" className="hover:text-[#202020] transition-colors">
                  Ready-to-Wear
                </Link>
              </li>
              <li>
                <Link to="/category/footwear" className="hover:text-[#202020] transition-colors">
                  Footwear
                </Link>
              </li>
              <li>
                <Link to="/category/small-leather-goods" className="hover:text-[#202020] transition-colors">
                  Small Leather Goods
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#202020]">Client Services</p>
            <ul className="space-y-2.5 text-xs text-[#88847F]">
              <li>
                <Link to="/size-guide" className="hover:text-[#202020] transition-colors">
                  Size &amp; Fit Guide
                </Link>
              </li>
              <li>
                <Link to="/account/orders" className="hover:text-[#202020] transition-colors">
                  Order History
                </Link>
              </li>
              <li>
                <Link to="/account/tracking" className="hover:text-[#202020] transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link to="/brand-story" className="hover:text-[#202020] transition-colors">
                  The Florence Atelier
                </Link>
              </li>
              <li>
                <Link to="/editorial" className="hover:text-[#202020] transition-colors">
                  Autumn / Winter Lookbook
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#202020]">Maisons</p>
            <div className="space-y-3 text-xs text-[#88847F] leading-relaxed">
              <div>
                <p className="text-[#202020]">Florence Atelier</p>
                <p>{BRAND_CONFIG.atelierAddress}</p>
              </div>
              <div>
                <p className="text-[#202020]">Milan Showroom</p>
                <p>{BRAND_CONFIG.milanShowroom}</p>
              </div>
              <p>{BRAND_CONFIG.conciergeEmail}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#E8E1D7] flex items-center justify-between text-[11px] text-[#88847F]">
          <p>© {new Date().getFullYear()} CAEVULA S.r.l. · Florence &amp; Milan</p>
          <p>UI/UX Design Prototype · Demo Storefront</p>
        </div>
      </div>
    </footer>
  );
}
