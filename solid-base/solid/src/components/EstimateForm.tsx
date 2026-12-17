import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { BUDGET_RANGES, RENOVATION_TYPES } from '@/data/estimateOptions';
import { EstimateFormValues } from '@/types';
import {
  FormErrors,
  formatFileSize,
  validateEstimateForm,
} from '@/utils/validation';

interface EstimateFormProps {
  defaultRenovationType?: string;
}

const INITIAL_VALUES: EstimateFormValues = {
  fullName: '',
  email: '',
  phone: '',
  addressOrPostal: '',
  renovationType: '',
  budgetRange: '',
  preferredStartDate: '',
  description: '',
  photos: [],
};

export const EstimateForm: React.FC<EstimateFormProps> = ({
  defaultRenovationType = '',
}) => {
  const [values, setValues] = useState<EstimateFormValues>({
    ...INITIAL_VALUES,
    renovationType: defaultRenovationType,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'idle' | 'endpoint' | 'preview'>(
    'idle'
  );
  const [submitError, setSubmitError] = useState('');

  const updateField = <K extends keyof EstimateFormValues>(
    field: K,
    val: EstimateFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;
    const incoming = Array.from(fileList).slice(0, 5 - values.photos.length);
    updateField('photos', [...values.photos, ...incoming]);
    e.target.value = '';
  };

  const removePhoto = (indexToRemove: number) => {
    updateField(
      'photos',
      values.photos.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateEstimateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      if (SITE_CONFIG.estimateEndpoint) {
        const body = new FormData();
        body.append('fullName', values.fullName);
        body.append('email', values.email);
        body.append('phone', values.phone);
        body.append('addressOrPostal', values.addressOrPostal);
        body.append('renovationType', values.renovationType);
        body.append('budgetRange', values.budgetRange);
        body.append('preferredStartDate', values.preferredStartDate);
        body.append('description', values.description);
        values.photos.forEach((file) => body.append('photos', file));

        const response = await fetch(SITE_CONFIG.estimateEndpoint, {
          method: 'POST',
          body,
        });

        if (!response.ok) {
          throw new Error('Unable to submit estimate request right now.');
        }

        setSubmitMode('endpoint');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650));
        setSubmitMode('preview');
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while preparing your estimate request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues({ ...INITIAL_VALUES, renovationType: defaultRenovationType });
    setErrors({});
    setSubmitMode('idle');
    setSubmitError('');
  };

  if (submitMode !== 'idle') {
    return (
      <div className="bg-white border border-[#E4E0D5] rounded-sm p-7 sm:p-10 shadow-sm">
        <div className="flex items-start gap-3.5 mb-5">
          <CheckCircle2 className="w-7 h-7 text-[#26351C] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif text-[28px] font-semibold text-[#292A24] leading-tight">
              {submitMode === 'endpoint'
                ? 'Estimate Request Submitted'
                : 'Estimate Summary Validated (Backend Not Connected Yet)'}
            </h3>
            <p className="text-[14px] text-[#5C5E54] mt-2 leading-relaxed">
              {submitMode === 'endpoint'
                ? 'Thank you for contacting Solid Base Renovation. Your project details have been transmitted to our configured intake endpoint.'
                : 'Your enquiry passed frontend validation cleanly. Because no email or CRM backend is connected yet (VITE_ESTIMATE_ENDPOINT is unset), no external message has been sent.'}
            </p>
          </div>
        </div>

        <div className="bg-[#F7F5ED] border border-[#E4E0D5] rounded-sm p-5 text-[13px] text-[#292A24] space-y-2 mb-6">
          <div>
            <span className="font-semibold">Name:</span> {values.fullName}
          </div>
          <div>
            <span className="font-semibold">Email:</span> {values.email} ·{' '}
            <span className="font-semibold">Phone:</span> {values.phone}
          </div>
          <div>
            <span className="font-semibold">Location:</span>{' '}
            {values.addressOrPostal}
          </div>
          <div>
            <span className="font-semibold">Scope:</span>{' '}
            {values.renovationType} ({values.budgetRange})
          </div>
          {values.preferredStartDate && (
            <div>
              <span className="font-semibold">Preferred Start:</span>{' '}
              {values.preferredStartDate}
            </div>
          )}
          {values.photos.length > 0 && (
            <div>
              <span className="font-semibold">Attached Photos:</span>{' '}
              {values.photos.map((p) => p.name).join(', ')}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-5 py-2.5 rounded-sm transition-colors cursor-pointer"
        >
          Prepare Another Estimate Request
        </button>
      </div>
    );
  }

  const inputBaseClass =
    'w-full bg-[#F7F5ED]/60 border rounded-sm px-3.5 py-2.5 text-[14px] text-[#292A24] placeholder:text-[#8E8E84] focus:outline-none focus:ring-2 focus:ring-[#26351C]/25 focus:border-[#26351C] transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E4E0D5] rounded-sm p-6 sm:p-9 shadow-[0_4px_20px_rgba(25,36,22,0.04)]"
    >
      <div className="mb-7 pb-5 border-b border-[#E4E0D5]">
        <h2 className="font-serif text-[28px] sm:text-[32px] font-semibold text-[#292A24]">
          Project Estimate Request
        </h2>
        <p className="text-[14px] text-[#5C5E54] mt-1">
          Share your renovation goals and property location in St. Catharines or
          the Niagara Region.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-900 px-4 py-3 rounded-sm text-[13px]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="estimate-full-name"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="estimate-full-name"
            type="text"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Alex Morgan"
            className={`${inputBaseClass} ${
              errors.fullName ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          />
          {errors.fullName && (
            <p className="text-[12px] text-red-700 mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="estimate-email"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="estimate-email"
            type="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@example.ca"
            className={`${inputBaseClass} ${
              errors.email ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          />
          {errors.email && (
            <p className="text-[12px] text-red-700 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="estimate-phone"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="estimate-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="(905) 555-0199"
            className={`${inputBaseClass} ${
              errors.phone ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          />
          {errors.phone && (
            <p className="text-[12px] text-red-700 mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Address or Postal Code */}
        <div>
          <label
            htmlFor="estimate-address"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Project Address or Postal Code *
          </label>
          <input
            id="estimate-address"
            type="text"
            value={values.addressOrPostal}
            onChange={(e) => updateField('addressOrPostal', e.target.value)}
            placeholder="St. Catharines, ON · L2R 3B2"
            className={`${inputBaseClass} ${
              errors.addressOrPostal ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          />
          {errors.addressOrPostal && (
            <p className="text-[12px] text-red-700 mt-1">
              {errors.addressOrPostal}
            </p>
          )}
        </div>

        {/* Type of Renovation */}
        <div>
          <label
            htmlFor="estimate-type"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Type of Renovation *
          </label>
          <select
            id="estimate-type"
            value={values.renovationType}
            onChange={(e) => updateField('renovationType', e.target.value)}
            className={`${inputBaseClass} ${
              errors.renovationType ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          >
            <option value="">Select a renovation service...</option>
            {RENOVATION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.renovationType && (
            <p className="text-[12px] text-red-700 mt-1">
              {errors.renovationType}
            </p>
          )}
        </div>

        {/* Estimated Budget */}
        <div>
          <label
            htmlFor="estimate-budget"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Estimated Budget *
          </label>
          <select
            id="estimate-budget"
            value={values.budgetRange}
            onChange={(e) => updateField('budgetRange', e.target.value)}
            className={`${inputBaseClass} ${
              errors.budgetRange ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          >
            <option value="">Select an estimated budget...</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <p className="text-[12px] text-red-700 mt-1">
              {errors.budgetRange}
            </p>
          )}
        </div>

        {/* Preferred Start Date */}
        <div className="sm:col-span-2">
          <label
            htmlFor="estimate-date"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Preferred Project Start Date (Optional)
          </label>
          <input
            id="estimate-date"
            type="date"
            value={values.preferredStartDate}
            onChange={(e) => updateField('preferredStartDate', e.target.value)}
            className={`${inputBaseClass} border-[#D8D3C4] sm:max-w-xs`}
          />
        </div>

        {/* Project Description */}
        <div className="sm:col-span-2">
          <label
            htmlFor="estimate-description"
            className="block text-[13px] font-medium text-[#292A24] mb-1.5"
          >
            Project Description *
          </label>
          <textarea
            id="estimate-description"
            rows={4}
            value={values.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe room dimensions, current condition, desired finishes, or structural goals..."
            className={`${inputBaseClass} ${
              errors.description ? 'border-red-600' : 'border-[#D8D3C4]'
            }`}
          />
          {errors.description && (
            <p className="text-[12px] text-red-700 mt-1">
              {errors.description}
            </p>
          )}
        </div>

        {/* Optional Photo Upload */}
        <div className="sm:col-span-2">
          <span className="block text-[13px] font-medium text-[#292A24] mb-1.5">
            Optional Space Photos (up to 5 images)
          </span>
          <label
            htmlFor="estimate-photos"
            className="flex flex-col sm:flex-row items-center justify-center gap-3 border border-dashed border-[#C8C3B4] bg-[#F7F5ED]/60 hover:bg-[#EFEBDF]/60 rounded-sm px-4 py-5 cursor-pointer transition-colors"
          >
            <Upload className="w-5 h-5 text-[#26351C] shrink-0" />
            <div className="text-center sm:text-left">
              <span className="text-[13px] font-medium text-[#292A24]">
                Choose photos of your current space
              </span>
              <span className="block text-[12px] text-[#77776E]">
                JPG, PNG, or WEBP ({values.photos.length}/5 selected)
              </span>
            </div>
            <input
              id="estimate-photos"
              type="file"
              accept="image/*"
              multiple
              disabled={values.photos.length >= 5}
              onChange={handlePhotoSelect}
              className="sr-only"
            />
          </label>

          {values.photos.length > 0 && (
            <ul className="mt-3 space-y-2">
              {values.photos.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 bg-[#F7F5ED] border border-[#E4E0D5] px-3 py-2 rounded-sm text-[12px]"
                >
                  <span className="truncate text-[#292A24]">
                    {file.name}{' '}
                    <span className="text-[#77776E]">
                      ({formatFileSize(file.size)})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="text-[#77776E] hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-[#E4E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[12px] text-[#77776E]">
          {SITE_CONFIG.estimateEndpoint
            ? 'Connected to configured intake endpoint.'
            : 'Ready for backend / CRM integration via VITE_ESTIMATE_ENDPOINT.'}
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#26351C] hover:bg-[#192416] disabled:opacity-60 text-white text-[14px] font-medium px-7 py-3.5 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Preparing Request...</span>
            </>
          ) : (
            <>
              <span>Submit Estimate Request</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
