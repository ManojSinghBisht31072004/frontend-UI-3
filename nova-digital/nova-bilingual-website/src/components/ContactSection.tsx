import { useState, type FormEvent } from 'react';
import { CheckCircle2, Github, Mail, MapPin, Phone, Play, Share2 } from 'lucide-react';
import { DirectionalArrow } from '@/components/DirectionalArrow';
import { APP_CONFIG } from '@/config';
import { SERVICES } from '@/data/services';
import { useLanguage } from '@/hooks/useLanguage';
import { validateContactForm, type ContactFormErrors, type ContactFormValues } from '@/utils/validation';

interface ContactSectionProps {
  defaultService?: string;
}

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  company: '',
  service: '',
  message: '',
};

export function ContactSection({ defaultService = '' }: ContactSectionProps) {
  const { language, isRtl, t } = useLanguage();
  const [values, setValues] = useState<ContactFormValues>({
    ...INITIAL_VALUES,
    service: defaultService,
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values, t.contact.form.errors);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#0B1F3A] placeholder:text-[#64748B] transition-colors focus:border-[#0F6FFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6FFF]/20 ${
      hasError ? 'border-red-600' : 'border-[#DCE5F2]'
    }`;

  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Contact Info Side with subtle vertical end hairline divider */}
          <div className="lg:col-span-5 lg:border-e lg:border-[#E2E8F0] lg:pe-12">
            <div className="inline-flex items-center gap-3">
              <p
                className={`text-xs font-bold uppercase text-[#0F6FFF] ${
                  isRtl ? '' : 'tracking-[0.08em]'
                }`}
              >
                {t.contact.sectionLabel}
              </p>
              <span className="h-px w-8 bg-[#CBD5E1]" aria-hidden="true" />
            </div>

            <h2
              className="mt-3 text-3xl font-bold text-[#0B1F3A] sm:text-[34px]"
              style={{ letterSpacing: isRtl ? '0' : '-0.022em' }}
            >
              {t.contact.heading}
            </h2>

            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#495568]">
              {t.contact.intro}
            </p>

            <ul className="mt-7 space-y-3.5 text-[15px]">
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 shrink-0 text-[#0F6FFF]" aria-hidden="true" />
                <a
                  href={`mailto:${APP_CONFIG.contact.email}`}
                  dir="ltr"
                  className="bidi-isolate font-semibold text-[#0B1F3A] hover:text-[#0F6FFF]"
                >
                  {APP_CONFIG.contact.email}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 shrink-0 text-[#0F6FFF]" aria-hidden="true" />
                <a
                  href={`tel:${APP_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="bidi-isolate font-semibold tabular-nums text-[#0B1F3A] hover:text-[#0F6FFF]"
                >
                  {APP_CONFIG.contact.phone}
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4.5 w-4.5 shrink-0 text-[#0F6FFF]" aria-hidden="true" />
                <span className="font-medium text-[#0B1F3A]">
                  {language === 'ar' ? APP_CONFIG.contact.locationAr : APP_CONFIG.contact.locationEn}
                </span>
              </li>
            </ul>

            <div className="mt-8 flex items-center gap-3" aria-label={t.footer.socialLabel}>
              <a
                href={APP_CONFIG.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <span className="text-xs font-bold" style={{ fontFamily: 'var(--font-latin)' }}>
                  in
                </span>
              </a>
              <a
                href={APP_CONFIG.social.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={APP_CONFIG.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </a>
              <a
                href={APP_CONFIG.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 lg:ps-12">
            {submitted ? (
              <div
                className="rounded-2xl border border-[#DCE5F2] bg-[#F8FAFC] p-10 text-center"
                role="status"
                aria-live="polite"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EBF3FF] text-[#0F6FFF]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#0B1F3A]">
                  {t.contact.form.successTitle}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#495568]">
                  {t.contact.form.successDescription}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#DCE5F2] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F4F7FC]"
                >
                  {t.contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-fullName" className="sr-only">
                      {t.contact.form.fullName}
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      dir="auto"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder={t.contact.form.fullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      {t.contact.form.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`${inputBaseClass(Boolean(errors.email))} text-start`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-company" className="sr-only">
                      {t.contact.form.company}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      dir="auto"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder={t.contact.form.companyPlaceholder}
                      className={inputBaseClass(false)}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="sr-only">
                      {t.contact.form.service}
                    </label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={inputBaseClass(Boolean(errors.service))}
                    >
                      <option value="">{t.contact.form.servicePlaceholder}</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title[language]}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    dir="auto"
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`${inputBaseClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F6FFF] px-7 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(15,111,255,0.28)] transition-colors duration-150 hover:bg-[#0B5BD3]"
                  >
                    <span>{t.contact.form.submit}</span>
                    <DirectionalArrow direction="forward" className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
