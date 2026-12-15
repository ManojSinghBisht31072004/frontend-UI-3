import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Brain,
  Coffee,
  HeartHandshake,
  Home,
  Moon,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { CareService, ServiceIconName } from '@/types';

interface ServiceCardProps {
  service: CareService;
  variant?: 'compact' | 'detailed';
}

function renderServiceIcon(icon: ServiceIconName) {
  const iconProps = { className: 'h-6 w-6 text-forest-800', 'aria-hidden': true as const };
  switch (icon) {
    case 'heart-handshake':
      return <HeartHandshake {...iconProps} />;
    case 'brain':
      return <Brain {...iconProps} />;
    case 'home-heart':
      return <Home {...iconProps} />;
    case 'coffee':
      return <Coffee {...iconProps} />;
    case 'moon':
      return <Moon {...iconProps} />;
    case 'stethoscope':
      return <Stethoscope {...iconProps} />;
    case 'shield-check':
      return <ShieldCheck {...iconProps} />;
  }
}

export function ServiceCard({ service, variant = 'compact' }: ServiceCardProps) {
  if (variant === 'detailed') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-forest-800/30 hover:shadow-elevated">
        <div className="aspect-[16/10] w-full overflow-hidden bg-ivory-200">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 border border-sage-200">
            {renderServiceIcon(service.icon)}
          </div>
          <h3 className="font-serif text-xl font-semibold text-forest-800">
            {service.title}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pine-700">
            {service.shortDescription}
          </p>
          <div className="mt-6 pt-4 border-t border-ivory-200">
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-800 hover:text-gold-600 transition-colors"
            >
              <span>Learn More</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-forest-800/35 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ivory-200 border border-ivory-300 transition-colors group-hover:bg-sage-100">
            {renderServiceIcon(service.icon)}
          </div>
          <div className="h-14 w-20 overflow-hidden rounded-lg border border-ivory-300 bg-ivory-200 shrink-0">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <h3 className="font-serif text-xl font-semibold text-forest-800 leading-snug">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-pine-700">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest-800 group-hover:text-gold-600 transition-colors">
        <span>Learn More</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </Link>
  );
}
