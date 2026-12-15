import { Heart, MapPin, Users } from 'lucide-react';
import { trustIndicators } from '@/data/siteContent';

export function TrustBar() {
  const renderIcon = (icon: 'map-pin' | 'heart' | 'users') => {
    const props = { className: 'h-5 w-5 text-forest-800', 'aria-hidden': true as const };
    switch (icon) {
      case 'map-pin':
        return <MapPin {...props} />;
      case 'heart':
        return <Heart {...props} />;
      case 'users':
        return <Users {...props} />;
    }
  };

  return (
    <section
      aria-label="Core GraceWell care commitments"
      className="border-y border-ivory-300 bg-ivory-200/85"
    >
      <div className="container-page py-7 sm:py-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ivory-400/70">
          {trustIndicators.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 md:px-7 first:md:pl-0 last:md:pr-0"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory-50 border border-ivory-300">
                {renderIcon(item.icon)}
              </div>
              <div>
                <h2 className="font-sans text-sm font-semibold text-forest-800">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-pine-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
