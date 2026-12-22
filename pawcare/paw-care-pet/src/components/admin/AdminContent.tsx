import { useState, type FormEvent } from 'react';
import { BRAND_CONFIG } from '@/config';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { formatRelativeTime } from '@/utils/format';

interface AdminContentProps {
  activeTab: string;
}

export function AdminContent({ activeTab }: AdminContentProps) {
  const { siteContent, contactMessages, updateSiteContent, updateContactDetails } =
    usePawcareStore();

  const [heroEyebrow, setHeroEyebrow] = useState(siteContent.heroEyebrow);
  const [heroHeadline, setHeroHeadline] = useState(siteContent.heroHeadline);
  const [heroSubheadline, setHeroSubheadline] = useState(siteContent.heroSubheadline);
  const [heroImage, setHeroImage] = useState(siteContent.heroImage);
  const [introHeadline, setIntroHeadline] = useState(siteContent.introHeadline);
  const [introBody, setIntroBody] = useState(siteContent.introBody);
  const [servicesHeadline, setServicesHeadline] = useState(siteContent.servicesHeadline);

  const [contact, setContact] = useState(siteContent.contact);

  const handleSaveHomepage = (e: FormEvent) => {
    e.preventDefault();
    updateSiteContent({
      heroEyebrow,
      heroHeadline,
      heroSubheadline,
      heroImage,
      introHeadline,
      introBody,
      servicesHeadline,
    });
  };

  const handleSaveContact = (e: FormEvent) => {
    e.preventDefault();
    updateContactDetails(contact);
  };

  if (activeTab === 'messages') {
    return (
      <div className="rounded-[1.25rem] border border-line bg-white">
        <div className="border-b border-line px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-forest">
            Contact Form Messages
          </h2>
          <p className="text-xs text-muted">
            Messages sent through the public Contact page appear here in this demo.
          </p>
        </div>

        {contactMessages.length === 0 ? (
          <div className="px-6 py-16 text-center text-sm text-muted">
            No messages yet. Submit the form on the Contact page to test the workflow.
          </div>
        ) : (
          <div className="divide-y divide-line">
            {contactMessages.map((msg) => (
              <div key={msg.id} className="px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-forest">
                    {msg.name}{' '}
                    <span className="font-normal text-muted">({msg.email})</span>
                  </p>
                  <span className="text-xs text-muted">
                    {formatRelativeTime(msg.createdAt)}
                  </span>
                </div>
                {msg.phone && <p className="text-xs text-muted tabular-nums">{msg.phone}</p>}
                <p className="mt-2 text-sm text-charcoal/90">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'contact') {
    return (
      <form
        onSubmit={handleSaveContact}
        className="rounded-[1.25rem] border border-line bg-white p-6 space-y-5 max-w-3xl"
      >
        <div>
          <h2 className="font-display text-lg font-semibold text-forest">
            Clinic Contact Details
          </h2>
          <p className="text-xs text-muted">
            Updates both the Contact page and website Footer immediately.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-charcoal">
              Address Line 1
            </label>
            <input
              value={contact.addressLine1}
              onChange={(e) => setContact({ ...contact, addressLine1: e.target.value })}
              className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-charcoal">
              Address Line 2
            </label>
            <input
              value={contact.addressLine2}
              onChange={(e) => setContact({ ...contact, addressLine2: e.target.value })}
              className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-charcoal">Phone</label>
            <input
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-charcoal">Email</label>
            <input
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-charcoal">
              Weekday Hours
            </label>
            <input
              value={contact.hoursWeekday}
              onChange={(e) => setContact({ ...contact, hoursWeekday: e.target.value })}
              className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-charcoal">
              Saturday Hours
            </label>
            <input
              value={contact.hoursSaturday}
              onChange={(e) => setContact({ ...contact, hoursSaturday: e.target.value })}
              className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover"
        >
          Save Contact Details
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSaveHomepage}
      className="rounded-[1.25rem] border border-line bg-white p-6 space-y-5 max-w-3xl"
    >
      <div>
        <h2 className="font-display text-lg font-semibold text-forest">
          Homepage Text &amp; Imagery
        </h2>
        <p className="text-xs text-muted">
          Edit hero and introduction copy live — visit the homepage afterwards to see your changes.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-charcoal">
            Hero Eyebrow Label
          </label>
          <input
            value={heroEyebrow}
            onChange={(e) => setHeroEyebrow(e.target.value)}
            className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-charcoal">
            Hero Image Asset
          </label>
          <select
            value={heroImage}
            onChange={(e) => setHeroImage(e.target.value)}
            className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
          >
            {BRAND_CONFIG.imageOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-charcoal">Hero Headline</label>
        <input
          value={heroHeadline}
          onChange={(e) => setHeroHeadline(e.target.value)}
          className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-charcoal">
          Hero Supporting Text
        </label>
        <textarea
          rows={2}
          value={heroSubheadline}
          onChange={(e) => setHeroSubheadline(e.target.value)}
          className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="border-t border-line pt-4 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-charcoal">
            Introduction Headline
          </label>
          <input
            value={introHeadline}
            onChange={(e) => setIntroHeadline(e.target.value)}
            className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-charcoal">
            Introduction Copy
          </label>
          <textarea
            rows={3}
            value={introBody}
            onChange={(e) => setIntroBody(e.target.value)}
            className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-charcoal">
            Services Section Headline
          </label>
          <input
            value={servicesHeadline}
            onChange={(e) => setServicesHeadline(e.target.value)}
            className="w-full rounded-xl border border-line bg-ivory/60 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover"
      >
        Save Website Content
      </button>
    </form>
  );
}
