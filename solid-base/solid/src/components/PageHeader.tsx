import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumbs,
}) => {
  return (
    <section className="bg-[#EFEBDF] border-b border-[#E4E0D5] py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12px] text-[#77776E] mb-4 flex-wrap"
          >
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={crumb.label}>
                {index > 0 && <ChevronRight className="w-3.5 h-3.5" />}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-[#26351C] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#292A24] font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3 mb-2.5">
          <span className="h-[1.5px] w-7 bg-[#26351C]" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#26351C]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-serif text-[36px] sm:text-[48px] font-semibold leading-[1.1] text-[#292A24] max-w-[780px] mb-3.5">
          {title}
        </h1>

        <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#5C5E54] max-w-[660px]">
          {description}
        </p>
      </div>
    </section>
  );
};
