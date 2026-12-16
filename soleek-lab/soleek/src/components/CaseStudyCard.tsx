import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CaseStudyItem } from '@/types';

interface CaseStudyCardProps {
  item: CaseStudyItem;
  aspectClass?: string;
}

export function CaseStudyCard({
  item,
  aspectClass = 'aspect-[16/10]',
}: CaseStudyCardProps) {
  return (
    <article
      id={item.id}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE2EC] bg-white"
    >
      <Link
        to={`/case-studies#${item.id}`}
        className={`block w-full overflow-hidden border-b border-[#DCE2EC] bg-[#F3F6FC] ${aspectClass}`}
      >
        <img
          src={item.imageSrc}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#536078]">
            <span className="font-semibold text-[#1557E8]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>Demonstration Project</span>
          </div>

          <h3 className="mt-2 text-[20px] font-bold leading-snug text-[#101B38] group-hover:text-[#1557E8]">
            <Link to={`/case-studies#${item.id}`}>{item.title}</Link>
          </h3>

          <p className="mt-2 text-[14.5px] leading-relaxed text-[#536078]">
            {item.summary}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE2EC] pt-4">
          <div className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-[#536078]">
            {item.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <Link
            to={`/case-studies#${item.id}`}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1557E8] whitespace-nowrap shrink-0 hover:text-[#1146BE]"
          >
            <span>View project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
