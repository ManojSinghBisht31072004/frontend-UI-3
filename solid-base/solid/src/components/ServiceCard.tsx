import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bath,
  ChefHat,
  Hammer,
  Home,
  Layers,
  Trees,
} from 'lucide-react';
import { ServiceIconType, ServiceItem } from '@/types';
import { SafeImage } from './SafeImage';

interface ServiceCardProps {
  service: ServiceItem;
  variant?: 'compact' | 'detailed';
}

const ServiceIconMap: Record<ServiceIconType, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  kitchen: ChefHat,
  bathroom: Bath,
  basement: Layers,
  flooring: Hammer,
  deck: Trees,
  exterior: Home,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  variant = 'compact',
}) => {
  const Icon = ServiceIconMap[service.icon];

  if (variant === 'detailed') {
    return (
      <Link
        to={`/services/${service.slug}`}
        className="group flex flex-col bg-white border border-[#E4E0D5] rounded-sm overflow-hidden shadow-[0_2px_10px_rgba(25,36,22,0.04)] hover:shadow-[0_10px_24px_rgba(25,36,22,0.08)] transition-all duration-200"
      >
        <div className="aspect-[4/3] overflow-hidden bg-[#EFEBDF]">
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            fallbackTitle={service.title}
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-sm border border-[#E4E0D5] bg-[#F7F5ED] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#26351C]" strokeWidth={1.6} />
            </div>
            <h3 className="font-serif text-[22px] font-semibold text-[#292A24] leading-tight">
              {service.title}
            </h3>
          </div>
          <p className="text-[14px] leading-relaxed text-[#5C5E54] mb-4 flex-1">
            {service.summary}
          </p>
          <span className="text-[13px] font-medium text-[#26351C] group-hover:underline underline-offset-4">
            View Service Details →
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex flex-col bg-white border border-[#E4E0D5] rounded-sm overflow-hidden shadow-[0_2px_8px_rgba(25,36,22,0.04)] hover:shadow-[0_8px_20px_rgba(25,36,22,0.08)] transition-all duration-200"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#EFEBDF]">
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          fallbackTitle={service.title}
        />
      </div>
      <div className="bg-white px-3 py-3.5 flex items-center justify-center gap-2.5 border-t border-[#E4E0D5] min-h-[68px]">
        <div className="w-8 h-8 rounded-sm border border-[#E4E0D5] bg-[#F7F5ED] flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-[#26351C]" strokeWidth={1.6} />
        </div>
        <h3 className="font-sans text-[13px] font-semibold text-[#292A24] leading-snug text-left">
          {service.shortTitle}
        </h3>
      </div>
    </Link>
  );
};
