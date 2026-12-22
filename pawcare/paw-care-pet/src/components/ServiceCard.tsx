import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '@/types';
import { ImageFrame } from '@/components/ImageFrame';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,59,50,0.08)]">
      <Link to={`/services/${service.slug}`} className="block">
        <ImageFrame
          src={service.image}
          alt={service.title}
          objectPosition={service.imagePosition ?? '50% 35%'}
          className="aspect-[16/10] w-full"
          imgClassName={/\.png$/i.test(service.image) ? 'group-hover:scale-[1.15]' : 'group-hover:scale-[1.04]'}
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-sage-deep">{service.category}</p>
        <h3 className="mt-1.5 font-display text-xl font-semibold text-forest">
          <Link to={`/services/${service.slug}`} className="hover:underline">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {service.shortDescription}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line/80 pt-4">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-forest transition-colors hover:text-sage-deep whitespace-nowrap shrink-0"
          >
            Learn More
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to={`/book?service=${encodeURIComponent(service.id)}`}
            className="inline-flex items-center justify-center rounded-lg border border-forest/20 px-3.5 py-2 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-ivory whitespace-nowrap shrink-0"
          >
            Request Appointment
          </Link>
        </div>
      </div>
    </article>
  );
}
