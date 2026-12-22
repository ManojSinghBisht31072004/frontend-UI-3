import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { BRAND_CONFIG } from '@/config';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import type { AppointmentRequest, PetType } from '@/types';
import { formatDateLabel, getTodayIso, isValidEmail, isValidPhone } from '@/utils/format';

interface AppointmentFormProps {
  defaultServiceId?: string;
  defaultVetId?: string;
  compact?: boolean;
}

interface FormValues {
  ownerName: string;
  email: string;
  phone: string;
  petName: string;
  petType: PetType;
  breed: string;
  age: string;
  serviceId: string;
  preferredVetId: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function AppointmentForm({
  defaultServiceId = '',
  defaultVetId = '',
  compact = false,
}: AppointmentFormProps) {
  const { services, vets, addAppointment, siteContent } = usePawcareStore();
  const activeServices = services.filter((s) => s.active);

  const [values, setValues] = useState<FormValues>({
    ownerName: '',
    email: '',
    phone: '',
    petName: '',
    petType: 'Dog',
    breed: '',
    age: '',
    serviceId: defaultServiceId || (activeServices[0]?.id ?? ''),
    preferredVetId: defaultVetId,
    preferredDate: '',
    preferredTime: BRAND_CONFIG.availableTimeSlots[1],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<AppointmentRequest | null>(null);

  const setField = <K extends keyof FormValues>(key: K, val: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.ownerName.trim()) next.ownerName = 'Please enter your full name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!isValidEmail(values.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.phone.trim()) {
      next.phone = 'Please enter a phone number.';
    } else if (!isValidPhone(values.phone)) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.petName.trim()) next.petName = 'Please enter your pet’s name.';
    if (!values.serviceId) next.serviceId = 'Please select a service.';
    if (!values.preferredDate) next.preferredDate = 'Please choose a preferred date.';
    if (!values.preferredTime) next.preferredTime = 'Please choose a preferred time.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const service = services.find((s) => s.id === values.serviceId);
    const vet = vets.find((v) => v.id === values.preferredVetId);

    const saved = addAppointment({
      ownerName: values.ownerName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      petName: values.petName.trim(),
      petType: values.petType,
      breed: values.breed.trim() || 'Not specified',
      age: values.age.trim() || 'Not specified',
      serviceId: values.serviceId,
      serviceName: service?.title ?? 'Veterinary Consultation',
      preferredVetId: vet?.id,
      preferredVetName: vet?.name,
      preferredDate: values.preferredDate,
      preferredTime: values.preferredTime,
      notes: values.notes.trim(),
    });

    setSubmitted(saved);
  };

  if (submitted) {
    return (
      <div className="rounded-[1.5rem] border border-line bg-white p-7 sm:p-9 shadow-[0_14px_40px_rgba(37,59,50,0.06)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-forest">
          <CheckCircle2 className="h-6 w-6" />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-sage-deep">
          Request Received · {submitted.id}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold text-forest">
          Thank you, {submitted.ownerName.split(' ')[0]}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          We received your appointment request for{' '}
          <strong className="font-semibold text-charcoal">{submitted.petName}</strong> (
          {submitted.serviceName}) on{' '}
          <strong className="font-semibold text-charcoal tabular-nums">
            {formatDateLabel(submitted.preferredDate)} at {submitted.preferredTime}
          </strong>
          .
        </p>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-peach-soft/75 p-4 text-xs leading-relaxed text-charcoal">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          <p>{siteContent.confirmationNote}</p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/admin?section=appointments&tab=pending"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
          >
            View in Admin Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setValues({
                ownerName: '',
                email: '',
                phone: '',
                petName: '',
                petType: 'Dog',
                breed: '',
                age: '',
                serviceId: activeServices[0]?.id ?? '',
                preferredVetId: '',
                preferredDate: '',
                preferredTime: BRAND_CONFIG.availableTimeSlots[1],
                notes: '',
              });
            }}
            className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft/50"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  const inputBase = (hasError: boolean) =>
    `w-full rounded-xl border bg-ivory/60 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/70 transition-colors focus:bg-white ${
      hasError ? 'border-red-500' : 'border-line hover:border-sage'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(37,59,50,0.06)]"
    >
      {/* Owner Information */}
      <div>
        <h3 className="font-display text-base font-semibold text-forest">
          Owner Information
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="ownerName" className="mb-1.5 block text-xs font-medium text-charcoal">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="ownerName"
              type="text"
              value={values.ownerName}
              onChange={(e) => setField('ownerName', e.target.value)}
              placeholder="Alex Morgan"
              className={inputBase(Boolean(errors.ownerName))}
            />
            {errors.ownerName && (
              <p className="mt-1 text-xs text-red-600">{errors.ownerName}</p>
            )}
          </div>
          <div>
            <label htmlFor="ownerEmail" className="mb-1.5 block text-xs font-medium text-charcoal">
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="ownerEmail"
              type="email"
              value={values.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="you@example.com"
              className={inputBase(Boolean(errors.email))}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="ownerPhone" className="mb-1.5 block text-xs font-medium text-charcoal">
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="ownerPhone"
              type="tel"
              value={values.phone}
              onChange={(e) => setField('phone', e.target.value)}
              placeholder="(555) 123-4567"
              className={inputBase(Boolean(errors.phone))}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>
        </div>
      </div>

      {/* Pet Information */}
      <div className="mt-6 border-t border-line/80 pt-6">
        <h3 className="font-display text-base font-semibold text-forest">
          Pet Information
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="petName" className="mb-1.5 block text-xs font-medium text-charcoal">
              Pet Name <span className="text-red-600">*</span>
            </label>
            <input
              id="petName"
              type="text"
              value={values.petName}
              onChange={(e) => setField('petName', e.target.value)}
              placeholder="Barnaby"
              className={inputBase(Boolean(errors.petName))}
            />
            {errors.petName && <p className="mt-1 text-xs text-red-600">{errors.petName}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-medium text-charcoal">
              Pet Type <span className="text-red-600">*</span>
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-ivory p-1">
              {(['Dog', 'Cat', 'Other'] as PetType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setField('petType', type)}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    values.petType === type
                      ? 'bg-forest text-ivory'
                      : 'text-muted hover:text-forest'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="petBreed" className="mb-1.5 block text-xs font-medium text-charcoal">
              Breed
            </label>
            <input
              id="petBreed"
              type="text"
              value={values.breed}
              onChange={(e) => setField('breed', e.target.value)}
              placeholder="Golden Retriever"
              className={inputBase(false)}
            />
          </div>

          <div>
            <label htmlFor="petAge" className="mb-1.5 block text-xs font-medium text-charcoal">
              Age
            </label>
            <input
              id="petAge"
              type="text"
              value={values.age}
              onChange={(e) => setField('age', e.target.value)}
              placeholder="3 years"
              className={inputBase(false)}
            />
          </div>
        </div>
      </div>

      {/* Appointment Information */}
      <div className="mt-6 border-t border-line/80 pt-6">
        <h3 className="font-display text-base font-semibold text-forest">
          Appointment Information
        </h3>
        <div className={`mt-3 grid gap-4 ${compact ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
          <div className={compact ? '' : 'lg:col-span-1'}>
            <label htmlFor="serviceId" className="mb-1.5 block text-xs font-medium text-charcoal">
              Service Required <span className="text-red-600">*</span>
            </label>
            <select
              id="serviceId"
              value={values.serviceId}
              onChange={(e) => setField('serviceId', e.target.value)}
              className={inputBase(Boolean(errors.serviceId))}
            >
              {activeServices.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {srv.title}
                </option>
              ))}
            </select>
            {errors.serviceId && <p className="mt-1 text-xs text-red-600">{errors.serviceId}</p>}
          </div>

          {!compact && (
            <div>
              <label htmlFor="preferredVetId" className="mb-1.5 block text-xs font-medium text-charcoal">
                Preferred Veterinarian
              </label>
              <select
                id="preferredVetId"
                value={values.preferredVetId}
                onChange={(e) => setField('preferredVetId', e.target.value)}
                className={inputBase(false)}
              >
                <option value="">No preference</option>
                {vets.map((vet) => (
                  <option key={vet.id} value={vet.id}>
                    {vet.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="preferredDate" className="mb-1.5 block text-xs font-medium text-charcoal">
              Preferred Date <span className="text-red-600">*</span>
            </label>
            <input
              id="preferredDate"
              type="date"
              min={getTodayIso()}
              value={values.preferredDate}
              onChange={(e) => setField('preferredDate', e.target.value)}
              className={inputBase(Boolean(errors.preferredDate))}
            />
            {errors.preferredDate && (
              <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
            )}
          </div>

          <div>
            <label htmlFor="preferredTime" className="mb-1.5 block text-xs font-medium text-charcoal">
              Preferred Time <span className="text-red-600">*</span>
            </label>
            <select
              id="preferredTime"
              value={values.preferredTime}
              onChange={(e) => setField('preferredTime', e.target.value)}
              className={inputBase(Boolean(errors.preferredTime))}
            >
              {BRAND_CONFIG.availableTimeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.preferredTime && (
              <p className="mt-1 text-xs text-red-600">{errors.preferredTime}</p>
            )}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="notes" className="mb-1.5 block text-xs font-medium text-charcoal">
            Additional Notes
          </label>
          <textarea
            id="notes"
            rows={compact ? 2 : 3}
            value={values.notes}
            onChange={(e) => setField('notes', e.target.value)}
            placeholder="Share any questions, comfort preferences, or details that will help our team prepare."
            className={inputBase(false)}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
      >
        Submit Appointment Request
      </button>

      <p className="mt-3 text-center text-xs text-muted">
        Submitting sends a request only — our team will confirm your final appointment time.
      </p>
    </form>
  );
}
