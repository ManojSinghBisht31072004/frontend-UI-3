import { Link } from 'react-router-dom';
import { siteConfig } from '@/src/config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A17] text-[#F5F1EA]">
      <div className="mx-auto max-w-[1320px] px-6 pt-14 pb-10 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Left Wordmark */}
          <div className="md:col-span-4">
            <Link
              to="/"
              className="inline-flex flex-col leading-none"
            >
              <span className="font-display text-[32px] font-medium tracking-[0.22em] text-[#F9F7F3]">
                {siteConfig.wordmark}
              </span>
              <span className="mt-1.5 text-[9.5px] tracking-[0.24em] uppercase text-[#B5ADA0]">
                {siteConfig.wordmarkSub}
              </span>
            </Link>
          </div>

          {/* Center Link Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <ul className="space-y-2.5 text-[13px] text-[#CFC7BA]">
              <li>
                <Link to="/bali-retreat" className="transition-colors hover:text-[#F9F7F3]">
                  Our Retreats
                </Link>
              </li>
              <li>
                <Link to="/experience" className="transition-colors hover:text-[#F9F7F3]">
                  The Experience
                </Link>
              </li>
              <li>
                <Link to="/bali-retreat" className="transition-colors hover:text-[#F9F7F3]">
                  Bali 2027
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition-colors hover:text-[#F9F7F3]">
                  Accommodation
                </Link>
              </li>
            </ul>

            <ul className="space-y-2.5 text-[13px] text-[#CFC7BA]">
              <li>
                <Link to="/faq" className="transition-colors hover:text-[#F9F7F3]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F9F7F3]">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/waitlist" className="transition-colors hover:text-[#F9F7F3]">
                  Waitlist
                </Link>
              </li>
              <li>
                <Link to="/booking" className="transition-colors hover:text-[#F9F7F3]">
                  Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Social & WeTravel note */}
          <div className="flex flex-col items-start md:col-span-4 md:items-end">
            <div className="flex items-center gap-6 text-[13px] text-[#CFC7BA]">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#F9F7F3]"
              >
                Instagram
              </a>
              <Link to="/hosts" className="transition-colors hover:text-[#F9F7F3]">
                Instructors
              </Link>
              <Link to="/itinerary" className="transition-colors hover:text-[#F9F7F3]">
                Itinerary
              </Link>
            </div>
            <p className="mt-5 text-[12px] text-[#9A9286]">
              Checkout structured for WeTravel integration (pending launch)
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-7 text-[11.5px] text-[#9A9286] sm:flex-row sm:items-center">
          <p>© {year} {siteConfig.brandName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#F5F1EA]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#F5F1EA]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
