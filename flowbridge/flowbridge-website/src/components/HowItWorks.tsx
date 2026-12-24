import { Check, ChevronRight, Zap } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Smart Form',
    description:
      'Fill out your details with intuitive guidance, live field validation, auto-save progress, and secure document uploads.',
    meta: 'Auto-saves as you type  ·  2-minute completion',
    image: '/assets/aistudio/image_6e84ac7b.png',
    imageAlt: '3D copper clipboard representing the guided Smart Form',
  },
  {
    number: '02',
    title: 'Verification',
    description:
      'Instant automated document checks, identity verification, and compliance mapping routed through institutional standards.',
    meta: 'GDPR-oriented  ·  AES-256 encryption',
    image: '/src/assets/images/step_verification_shield_1798109737606.jpg',
    imageAlt: '3D copper shield and ribbon badge representing Verification',
  },
  {
    number: '03',
    title: 'Secure Payment',
    description:
      'Complete processing fees securely via PayPal, Wise, Stripe, or SEPA transfer with instant receipt generation.',
    meta: 'Instant confirmation  ·  Verified receipt',
    image: '/src/assets/images/step_secure_payment_1798109738134.jpg',
    imageAlt: '3D copper payment card and coins representing Secure Payment',
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-b border-[#EFE3D8]"
      style={{
        background:
          'radial-gradient(50% 70% at 96% 12%, #F3E0D3 0%, rgba(252, 248, 244, 0) 68%), radial-gradient(45% 60% at 4% 92%, #F2E2D7 0%, rgba(252, 248, 244, 0) 70%), linear-gradient(180deg, #FCF8F4 0%, #FAF4EE 100%)',
      }}
    >
      {/* Subtle architectural contour corner arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 540"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <path d="M1180 0v80c0 95 75 170 170 170h90" stroke="#DFC5B1" strokeWidth="1" />
        <path d="M1260 0v30c0 120 90 210 210 210" stroke="#E5CEBC" strokeWidth="1" />
        <path d="M0 320c130 0 220 90 220 220" stroke="#E5CEBC" strokeWidth="1" />
        <path d="M0 390c85 0 150 65 150 150" stroke="#DFC5B1" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#F5E4D8] border border-[#ECCFBC] px-3.5 py-1 text-[11px] font-semibold tracking-[0.09em] text-[#8E4322]">
            <Zap className="h-3 w-3 text-[#C4683F] fill-[#C4683F]/25" aria-hidden="true" />
            THE PROCESS
          </p>
          <h2 className="mt-4 text-3xl sm:text-[2.35rem] font-bold tracking-[-0.025em] text-[#1F1A17]">
            Three Simple Steps to Completion
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#5F534A]">
            From initial intake to verified external platform transfer, completely automated and
            secure.
          </p>
        </div>

        {/* Cards with subtle dashed connectors between them */}
        <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-12">
          {/* Connector 1 -> 2 and 2 -> 3 */}
          {[0, 1].map((connectorIdx) => (
            <div
              key={connectorIdx}
              aria-hidden="true"
              className={`hidden lg:flex items-center justify-center absolute top-1/2 -translate-y-1/2 w-12 z-20 pointer-events-none ${
                connectorIdx === 0 ? 'left-[calc(33.333%-1.5rem)]' : 'left-[calc(66.666%-1.5rem)]'
              }`}
            >
              {/* Soft dashed bridge arc */}
              <div className="absolute -top-12 -bottom-12 inset-x-1 rounded-2xl border border-dashed border-[#DFBEA6]" />
              {/* Center horizontal copper arrow & node */}
              <div className="relative flex w-full items-center">
                <span className="h-px flex-1 bg-gradient-to-r from-[#DFC1AC] to-[#C4683F]" />
                <ChevronRight className="-mx-1.5 h-5 w-5 text-[#C4683F] shrink-0" />
                <span className="h-px flex-1 bg-gradient-to-r from-[#C4683F] to-[#DFC1AC]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D98256] ring-4 ring-[#EFCBB3]/55 -mr-1.5 shrink-0" />
              </div>
            </div>
          ))}

          {WORKFLOW_STEPS.map((step) => (
            <article
              key={step.number}
              className="relative z-10 flex flex-col justify-between rounded-2xl border border-[#EDE1D6] bg-[#FFFDFB] p-6 shadow-[0_18px_45px_-28px_rgba(92,50,28,0.22)] hover:border-[#DEC6B4] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C96B40] text-xs font-bold text-white shadow-xs shrink-0">
                  {step.number}
                </span>
                <div className="relative -mt-1 -mr-1 h-28 w-28 sm:h-32 sm:w-32 shrink-0 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full bg-[#F4D8C4]/45 blur-xl"
                  />
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    referrerPolicy="no-referrer"
                    className="relative h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <div className="mt-2">
                <h3 className="text-lg font-bold text-[#1F1A17]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F534A]">{step.description}</p>
              </div>

              <p className="mt-5 rounded-md bg-[#F7F1EB] border border-[#EDE2D8] px-3 py-1.5 text-[11px] font-medium text-[#5F534A]">
                {step.meta}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom centered trust & payment strip */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl border border-[#EAE0D7] bg-[#FAF3ED]/90 px-5 py-2.5 text-xs text-[#4F443C]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#8E6A52]" aria-hidden="true" />
              No paper forms required
            </span>
            <span aria-hidden="true" className="text-[#CFC0B3]">
              ·
            </span>
            <span>100% digital pipeline</span>
            <span aria-hidden="true" className="text-[#CFC0B3]">
              ·
            </span>
            <span>Encrypted transit</span>
            <span className="inline-flex items-center gap-2 pl-1 text-[11px] font-bold tracking-wide text-[#7E726A]">
              <span className="italic">Wise</span>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-xs bg-[#8C7F75] text-[9px] text-white">
                S
              </span>
              <span className="italic">PayPal</span>
              <span>SEPA</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
