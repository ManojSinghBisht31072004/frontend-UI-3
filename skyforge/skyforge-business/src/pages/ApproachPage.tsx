import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config';
import { APPROACH_STEPS } from '@/src/data/siteData';
import { SafeImage } from '@/src/components/SafeImage';
import { Reveal } from '@/src/components/MotionPrimitives';

export function ApproachPage() {
  return (
    <>
      <section className="hero-luminous-bg relative -mt-[80px] overflow-hidden pb-16 pt-[124px] text-[#08142E] lg:pb-20 lg:pt-[140px]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1D6FF2]">Our Approach</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#08142E] sm:text-5xl">
              A Clear Approach. From Idea to Execution.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#42526B] sm:text-lg">
              Every project follows four transparent phases designed to keep business goals,
              technical decisions, and delivery schedules aligned from initial conversation to
              ongoing support.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-8">
            {APPROACH_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-8 lg:grid-cols-12 lg:items-start lg:p-10">
                  <div className="lg:col-span-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#397BFA] font-display text-sm font-bold tabular-nums text-white">
                      {step.number}
                    </span>
                    <h2 className="mt-4 font-display text-2xl font-bold text-[#101827]">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-[#397BFA]">{step.summary}</p>
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="text-xs font-semibold text-[#101827]">What Happens</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                      {step.details}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <h3 className="text-xs font-semibold text-[#101827]">Key Outputs</h3>
                    <ul className="mt-3 space-y-2.5">
                      {step.outputs.map((output) => (
                        <li key={output} className="flex items-start gap-2 text-sm text-[#475569]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#397BFA]" />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#08142E] via-[#0F2C6B] to-[#1D6FF2] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Transparent Collaboration at Every Stage.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/90 sm:text-base">
                Rather than handing off requirements and disappearing until launch, we keep
                decisions documented, review milestones together, and prepare clear guidance for
                your team before transition.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#08142E] transition-colors hover:bg-[#DBEAFE]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#182230]">
                <SafeImage
                  src={SITE_CONFIG.assets.projectCollaboration}
                  alt="Engineers and business strategist reviewing structured workflows together"
                  darkFallback
                  fallbackTitle="Collaborative planning session"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
