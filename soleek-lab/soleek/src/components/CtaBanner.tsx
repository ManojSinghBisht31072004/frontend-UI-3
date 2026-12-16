import { ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { Container } from './Container';

interface CtaBannerProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  to?: string;
}

export function CtaBanner({
  heading = 'Have a project in mind?',
  description = "Tell us what you're planning. Let's discuss how we can help.",
  buttonText = 'Start a Project',
  to = '/contact',
}: CtaBannerProps) {
  return (
    <section className="border-t border-[#DCE2EC] bg-[#F3F6FC] py-16 md:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#DCE2EC] bg-white p-8 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-[28px] font-bold tracking-tight text-[#101B38] sm:text-[34px]">
              {heading}
            </h2>
            <p className="mt-2 max-w-xl text-[16px] text-[#536078]">
              {description}
            </p>
          </div>
          <Button variant="primary" size="lg" to={to}>
            <span>{buttonText}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
