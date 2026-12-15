import { useEffect, useState } from 'react';
import { CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { calculateSamplePrice, PRICING_PACKAGES, VEHICLE_TYPES } from '@/data/pricing';
import type { BookingConfirmation, BookingFormValues, VehicleSizeId } from '@/types';
import {
  type BookingValidationErrors,
  formatCurrency,
  generateReferenceCode,
  getTomorrowDateString,
  TIME_SLOTS,
  validateBookingForm,
} from '@/utils/booking';

interface BookingFormSectionProps {
  initialPackageId?: string;
  initialVehicleType?: VehicleSizeId;
  initialServiceNote?: string;
  compactHeader?: boolean;
}

export function BookingFormSection({
  initialPackageId,
  initialVehicleType,
  initialServiceNote,
  compactHeader = false,
}: BookingFormSectionProps) {
  const validInitialPackage = PRICING_PACKAGES.some((p) => p.id === initialPackageId)
    ? (initialPackageId as string)
    : 'premium';

  const validInitialVehicle: VehicleSizeId = VEHICLE_TYPES.some(
    (v) => v.id === initialVehicleType,
  )
    ? (initialVehicleType as VehicleSizeId)
    : 'sedan';

  const [values, setValues] = useState<BookingFormValues>({
    packageId: validInitialPackage,
    vehicleType: validInitialVehicle,
    vehicleMakeModel: '',
    preferredDate: getTomorrowDateString(),
    preferredTime: TIME_SLOTS[0],
    fullName: '',
    phone: '',
    email: '',
    serviceAddress: '',
    notes: initialServiceNote ? `Requested focus: ${initialServiceNote}` : '',
  });

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      packageId: validInitialPackage,
      vehicleType: validInitialVehicle,
      notes: initialServiceNote ? `Requested focus: ${initialServiceNote}` : prev.notes,
    }));
  }, [validInitialPackage, validInitialVehicle, initialServiceNote]);

  const selectedPackage =
    PRICING_PACKAGES.find((p) => p.id === values.packageId) ?? PRICING_PACKAGES[1];
  const selectedVehicle =
    VEHICLE_TYPES.find((v) => v.id === values.vehicleType) ?? VEHICLE_TYPES[0];
  const estimatedSampleTotal = calculateSamplePrice(
    selectedPackage.sampleBasePrice,
    selectedVehicle.id,
  );

  const updateField = <K extends keyof BookingFormValues>(
    key: K,
    value: BookingFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof BookingValidationErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setConfirmation({
      referenceCode: generateReferenceCode(),
      submittedAt: new Date().toLocaleString(),
      values: { ...values },
      estimatedSampleTotal,
      packageName: selectedPackage.name,
      vehicleLabel: selectedVehicle.label,
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setValues((prev) => ({
      ...prev,
      vehicleMakeModel: '',
      fullName: '',
      phone: '',
      email: '',
      serviceAddress: '',
      notes: '',
    }));
  };

  return (
    <section id="booking" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {!compactHeader && (
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
              ONLINE BOOKING REQUEST
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
              Schedule Your Driveway Detail.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Choose your package, vehicle size, and preferred arrival window. No payment is
              collected online in this prototype—submit your details to review an instant booking
              summary.
            </p>
          </div>
        )}

        {confirmation ? (
          <div className="mt-8 rounded-3xl border-2 border-[#0B68F5]/30 bg-[#F7FAFF] p-8 shadow-[0_18px_48px_-18px_rgba(11,104,245,0.18)] sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-7 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-[#0B68F5]" />
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0B68F5]">
                    Request Reference · {confirmation.referenceCode}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1528]">
                    Booking Request Validated
                  </h3>
                  <p className="mt-1 text-sm text-[#52627A]">
                    Prepared for {confirmation.values.fullName} on {confirmation.submittedAt}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0B1528] transition-colors hover:border-[#0B68F5] hover:text-[#0B68F5]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Create Another Request</span>
              </button>
            </div>

            <dl className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Selected Package</dt>
                <dd className="mt-1 font-display text-base font-bold text-[#0B1528]">
                  {confirmation.packageName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Vehicle</dt>
                <dd className="mt-1 text-sm font-medium text-[#1E293B]">
                  {confirmation.values.vehicleMakeModel} ({confirmation.vehicleLabel})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Estimated Sample Total</dt>
                <dd className="mt-1 font-mono text-xl font-bold text-[#0B68F5] tabular-nums">
                  {formatCurrency(confirmation.estimatedSampleTotal)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Preferred Date &amp; Arrival</dt>
                <dd className="mt-1 text-sm text-[#1E293B]">
                  {confirmation.values.preferredDate} · {confirmation.values.preferredTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Service Address</dt>
                <dd className="mt-1 text-sm text-[#1E293B]">
                  {confirmation.values.serviceAddress}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Contact Details</dt>
                <dd className="mt-1 text-sm text-[#1E293B]">
                  {confirmation.values.phone} · {confirmation.values.email}
                </dd>
              </div>
            </dl>

            {confirmation.values.notes && (
              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-xs font-medium text-[#64748B]">Vehicle Notes</p>
                <p className="mt-1 text-sm text-[#334155]">{confirmation.values.notes}</p>
              </div>
            )}

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#0B68F5]/20 bg-white p-4 text-xs leading-relaxed text-[#475569]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0B68F5]" />
              <p>{SITE_CONFIG.bookingBackendNote}</p>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`${compactHeader ? '' : 'mt-10'} grid items-start gap-10 lg:grid-cols-12`}
          >
            {/* Left: Structured Form Inputs */}
            <div className="space-y-9 lg:col-span-8">
              {/* Step 1: Package Selection */}
              <fieldset>
                <legend className="font-display text-lg font-bold text-[#0B1528]">
                  01. Choose Your Detailing Package
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {PRICING_PACKAGES.map((pkg) => {
                    const active = values.packageId === pkg.id;
                    const price = calculateSamplePrice(pkg.sampleBasePrice, values.vehicleType);
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateField('packageId', pkg.id)}
                        className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                          active
                            ? 'border-2 border-[#0B68F5] bg-[#F2F7FF] shadow-sm'
                            : 'border-slate-200 bg-white hover:border-[#0B68F5]/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-base font-bold text-[#0B1528]">
                              {pkg.name}
                            </span>
                            {pkg.featured && (
                              <span className="text-[11px] font-semibold text-[#0B68F5]">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-[#64748B]">{pkg.estimatedTime}</p>
                        </div>
                        <p className="mt-4 font-mono text-2xl font-bold text-[#0B1528] tabular-nums">
                          {formatCurrency(price)}
                        </p>
                      </button>
                    );
                  })}
                </div>
                {errors.packageId && (
                  <p className="mt-2 text-xs font-medium text-red-600">{errors.packageId}</p>
                )}
              </fieldset>

              {/* Step 2: Vehicle Size & Details */}
              <fieldset className="border-t border-slate-200 pt-8">
                <legend className="font-display text-lg font-bold text-[#0B1528]">
                  02. Select Vehicle Type
                </legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {VEHICLE_TYPES.map((vehicle) => {
                    const active = values.vehicleType === vehicle.id;
                    return (
                      <button
                        key={vehicle.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateField('vehicleType', vehicle.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? 'border-2 border-[#0B68F5] bg-[#F2F7FF]'
                            : 'border-slate-200 bg-white hover:border-[#0B68F5]/40'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#0B1528]">
                            {vehicle.label}
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#0B68F5] tabular-nums">
                            {vehicle.surcharge === 0 ? 'Base' : `+$${vehicle.surcharge}`}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#64748B]">{vehicle.examples}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="vehicleMakeModel"
                    className="block text-xs font-semibold text-[#334155]"
                  >
                    Vehicle Year, Make &amp; Model
                  </label>
                  <input
                    id="vehicleMakeModel"
                    type="text"
                    value={values.vehicleMakeModel}
                    onChange={(e) => updateField('vehicleMakeModel', e.target.value)}
                    placeholder="e.g., 2024 BMW M4 Competition / 2023 BMW X5"
                    className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none ${
                      errors.vehicleMakeModel ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.vehicleMakeModel && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.vehicleMakeModel}
                    </p>
                  )}
                </div>
              </fieldset>

              {/* Step 3: Preferred Date & Arrival Window */}
              <fieldset className="border-t border-slate-200 pt-8">
                <legend className="font-display text-lg font-bold text-[#0B1528]">
                  03. Preferred Date &amp; Arrival Window
                </legend>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      min={getTomorrowDateString()}
                      value={values.preferredDate}
                      onChange={(e) => updateField('preferredDate', e.target.value)}
                      className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] focus:border-[#0B68F5] focus:outline-none ${
                        errors.preferredDate ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Arrival Window
                    </label>
                    <select
                      id="preferredTime"
                      value={values.preferredTime}
                      onChange={(e) => updateField('preferredTime', e.target.value)}
                      className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] focus:border-[#0B68F5] focus:outline-none ${
                        errors.preferredTime ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTime && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.preferredTime}
                      </p>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* Step 4: Contact & Driveway Address */}
              <fieldset className="border-t border-slate-200 pt-8">
                <legend className="font-display text-lg font-bold text-[#0B1528]">
                  04. Contact &amp; Service Location
                </legend>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Alex Mercer"
                      className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#334155]">
                      Mobile Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="(555) 234-5678"
                      className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#334155]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="alex@example.com"
                      className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="serviceAddress"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Driveway or Office Address
                    </label>
                    <input
                      id="serviceAddress"
                      type="text"
                      autoComplete="street-address"
                      value={values.serviceAddress}
                      onChange={(e) => updateField('serviceAddress', e.target.value)}
                      placeholder="1420 Oakridge Drive, Suite or Gate Code"
                      className={`mt-2 h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none ${
                        errors.serviceAddress ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.serviceAddress && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.serviceAddress}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="notes" className="block text-xs font-semibold text-[#334155]">
                    Condition Notes or Special Requests (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={values.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Pet hair, coffee spill on passenger carpet, satin wrap care, or shaded garage access..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1528] placeholder:text-slate-400 focus:border-[#0B68F5] focus:outline-none"
                  />
                </div>
              </fieldset>
            </div>

            {/* Right: Crisp Light Booking Summary Card */}
            <aside className="rounded-3xl border border-slate-200/90 bg-[#F7FAFF] p-7 shadow-[0_18px_46px_-18px_rgba(15,23,42,0.1)] lg:sticky lg:top-24 lg:col-span-4">
              <p className="text-xs font-bold tracking-[0.12em] text-[#0B68F5]">BOOKING SUMMARY</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1528]">
                {selectedPackage.name}
              </h3>
              <p className="mt-1 text-xs text-[#52627A]">{selectedPackage.tagline}</p>

              <dl className="mt-6 space-y-3.5 border-y border-slate-200/90 py-5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#52627A]">Vehicle Category</dt>
                  <dd className="font-semibold text-[#0B1528]">{selectedVehicle.label}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#52627A]">Est. Duration</dt>
                  <dd className="font-mono text-xs font-medium text-[#1E293B]">
                    {selectedPackage.estimatedTime}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#52627A]">Date</dt>
                  <dd className="font-mono text-xs font-medium text-[#1E293B] tabular-nums">
                    {values.preferredDate || 'Select date'}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#52627A]">Arrival Window</dt>
                  <dd className="text-right text-xs font-medium text-[#1E293B]">
                    {values.preferredTime}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#334155]">Sample Estimated Total</p>
                  <p className="text-[11px] text-[#64748B]">Pay after final walkthrough</p>
                </div>
                <span className="font-mono text-3xl font-bold text-[#0B68F5] tabular-nums">
                  {formatCurrency(estimatedSampleTotal)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-[#0B68F5] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(11,104,245,0.6)] transition-colors duration-150 hover:bg-[#0854CC]"
              >
                Submit Booking Request
              </button>

              <div className="mt-5 flex items-start gap-2.5 text-[11px] leading-relaxed text-[#52627A]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B68F5]" />
                <p>{SITE_CONFIG.bookingBackendNote}</p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
