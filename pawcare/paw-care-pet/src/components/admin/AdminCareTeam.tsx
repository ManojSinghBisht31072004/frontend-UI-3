import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import { BRAND_CONFIG } from '@/config';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import type { ServiceCategory, ServiceItem, Veterinarian } from '@/types';
import { ImageFrame } from '@/components/ImageFrame';

interface AdminCareTeamProps {
  activeTab: string;
}

export function AdminCareTeam({ activeTab }: AdminCareTeamProps) {
  const { services, vets, saveService, toggleServiceActive, saveVet, deleteVet } =
    usePawcareStore();

  // Service editing state
  const [editingService, setEditingService] = useState<ServiceItem | 'new' | null>(null);
  const [srvTitle, setSrvTitle] = useState('');
  const [srvCategory, setSrvCategory] = useState<ServiceCategory>('Medical Care');
  const [srvShort, setSrvShort] = useState('');
  const [srvFull, setSrvFull] = useState('');
  const [srvDuration, setSrvDuration] = useState('30 – 45 mins');
  const [srvImage, setSrvImage] = useState<string>(BRAND_CONFIG.imageOptions[0].value);
  const [srvActive, setSrvActive] = useState(true);

  // Vet editing state
  const [editingVet, setEditingVet] = useState<Veterinarian | 'new' | null>(null);
  const [vetName, setVetName] = useState('');
  const [vetRole, setVetRole] = useState('');
  const [vetSpecialty, setVetSpecialty] = useState('');
  const [vetShortBio, setVetShortBio] = useState('');
  const [vetFullBio, setVetFullBio] = useState('');
  const [vetAvailability, setVetAvailability] = useState('Mon – Fri · 9:00 AM – 5:00 PM');
  const [vetFeatured, setVetFeatured] = useState(true);

  const openServiceEditor = (srv: ServiceItem | 'new') => {
    setEditingService(srv);
    if (srv === 'new') {
      setSrvTitle('');
      setSrvCategory('Medical Care');
      setSrvShort('');
      setSrvFull('');
      setSrvDuration('30 mins');
      setSrvImage(BRAND_CONFIG.imageOptions[0].value);
      setSrvActive(true);
    } else {
      setSrvTitle(srv.title);
      setSrvCategory(srv.category);
      setSrvShort(srv.shortDescription);
      setSrvFull(srv.fullDescription);
      setSrvDuration(srv.duration);
      setSrvImage(srv.image);
      setSrvActive(srv.active);
    }
  };

  const handleSaveService = (e: FormEvent) => {
    e.preventDefault();
    if (!srvTitle.trim() || !srvShort.trim()) return;
    saveService({
      id: editingService && editingService !== 'new' ? editingService.id : undefined,
      title: srvTitle.trim(),
      category: srvCategory,
      shortDescription: srvShort.trim(),
      fullDescription: srvFull.trim() || srvShort.trim(),
      duration: srvDuration.trim() || '30 mins',
      image: srvImage,
      highlights:
        editingService && editingService !== 'new'
          ? editingService.highlights
          : ['Individualized consultation and attentive care'],
      preparationTips:
        editingService && editingService !== 'new'
          ? editingService.preparationTips
          : ['Arrive a few minutes early so your pet can settle comfortably.'],
      active: srvActive,
    });
    setEditingService(null);
  };

  const openVetEditor = (vet: Veterinarian | 'new') => {
    setEditingVet(vet);
    if (vet === 'new') {
      setVetName('');
      setVetRole('Associate Veterinarian');
      setVetSpecialty('General Practice');
      setVetShortBio('');
      setVetFullBio('');
      setVetAvailability('Mon – Thu · 9:00 AM – 5:00 PM');
      setVetFeatured(false);
    } else {
      setVetName(vet.name);
      setVetRole(vet.role);
      setVetSpecialty(vet.specialty);
      setVetShortBio(vet.shortBio);
      setVetFullBio(vet.fullBio);
      setVetAvailability(vet.availability);
      setVetFeatured(vet.featured);
    }
  };

  const handleSaveVet = (e: FormEvent) => {
    e.preventDefault();
    if (!vetName.trim() || !vetRole.trim()) return;
    saveVet({
      id: editingVet && editingVet !== 'new' ? editingVet.id : undefined,
      name: vetName.trim(),
      role: vetRole.trim(),
      specialty: vetSpecialty.trim() || 'General Care',
      shortBio: vetShortBio.trim() || 'Dedicated to calm, attentive care for every companion.',
      fullBio:
        vetFullBio.trim() ||
        vetShortBio.trim() ||
        'Sample team profile — replace with real biography.',
      qualifications:
        editingVet && editingVet !== 'new'
          ? editingVet.qualifications
          : ['Degree qualification placeholder'],
      languages:
        editingVet && editingVet !== 'new' ? editingVet.languages : ['English'],
      availability: vetAvailability.trim(),
      servicesOffered:
        editingVet && editingVet !== 'new'
          ? editingVet.servicesOffered
          : ['Veterinary Consultation'],
      image:
        editingVet && editingVet !== 'new'
          ? editingVet.image
          : '/images/vet-kenji-tanaka.jpg',
      featured: vetFeatured,
    });
    setEditingVet(null);
  };

  if (activeTab === 'vets') {
    return (
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-forest">
              Veterinary Team
            </h2>
            <p className="text-xs text-muted">
              Manage team profiles shown on the homepage and Our Vets page.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openVetEditor('new')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-ivory hover:bg-forest-hover"
          >
            <Plus className="h-4 w-4" />
            Add Veterinarian
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {vets.map((vet) => (
            <div
              key={vet.id}
              className="flex gap-4 rounded-[1.25rem] border border-line bg-white p-4"
            >
              <ImageFrame
                src={vet.image}
                alt={vet.name}
                className="h-20 w-20 shrink-0 rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-semibold text-forest">
                      {vet.name}
                    </h3>
                    <p className="text-xs text-sage-deep">
                      {vet.role} · {vet.specialty}
                    </p>
                  </div>
                  {vet.featured && (
                    <span className="text-[11px] font-medium text-forest bg-sage-soft px-2 py-0.5 rounded">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-muted">{vet.shortBio}</p>
                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openVetEditor(vet)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteVet(vet.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                  >
                    <Trash2 className="h-3 w-3" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {editingVet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/40 p-4 backdrop-blur-sm">
            <form
              onSubmit={handleSaveVet}
              className="w-full max-w-lg rounded-[1.5rem] border border-line bg-white p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-forest">
                  {editingVet === 'new' ? 'Add Veterinarian' : `Edit ${editingVet.name}`}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingVet(null)}
                  className="rounded-lg p-1.5 text-forest hover:bg-sage-soft"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-charcoal">Name *</label>
                  <input
                    required
                    value={vetName}
                    onChange={(e) => setVetName(e.target.value)}
                    placeholder="Dr. Jamie Lee"
                    className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-charcoal">Role *</label>
                  <input
                    required
                    value={vetRole}
                    onChange={(e) => setVetRole(e.target.value)}
                    placeholder="Associate Veterinarian"
                    className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-charcoal">Specialty</label>
                  <input
                    value={vetSpecialty}
                    onChange={(e) => setVetSpecialty(e.target.value)}
                    className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-charcoal">Availability</label>
                  <input
                    value={vetAvailability}
                    onChange={(e) => setVetAvailability(e.target.value)}
                    className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-charcoal">Short Bio</label>
                <textarea
                  rows={2}
                  value={vetShortBio}
                  onChange={(e) => setVetShortBio(e.target.value)}
                  className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-charcoal">Full Biography</label>
                <textarea
                  rows={3}
                  value={vetFullBio}
                  onChange={(e) => setVetFullBio(e.target.value)}
                  className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-charcoal">
                <input
                  type="checkbox"
                  checked={vetFeatured}
                  onChange={(e) => setVetFeatured(e.target.checked)}
                  className="rounded border-line"
                />
                Feature on Homepage team section
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingVet(null)}
                  className="rounded-xl border border-line px-4 py-2 text-xs font-semibold text-forest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-forest px-5 py-2 text-xs font-semibold text-ivory hover:bg-forest-hover"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-forest">
            Services Management
          </h2>
          <p className="text-xs text-muted">
            Edits and visibility toggles update the public Pawcare website immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openServiceEditor('new')}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-ivory hover:bg-forest-hover"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ivory/60 text-xs font-semibold text-muted">
                <th className="px-6 py-3">Service</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {services.map((srv) => (
                <tr key={srv.id} className="hover:bg-ivory/60">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <ImageFrame
                        src={srv.image}
                        alt={srv.title}
                        className="h-10 w-14 shrink-0 rounded-lg"
                      />
                      <div>
                        <p className="font-semibold text-forest">{srv.title}</p>
                        <p className="line-clamp-1 max-w-xs text-xs text-muted">
                          {srv.shortDescription}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-muted">{srv.category}</td>
                  <td className="px-4 py-3.5 text-muted">{srv.duration}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${
                        srv.active
                          ? 'border-sage/60 bg-sage-soft text-forest'
                          : 'border-stone-200 bg-stone-100 text-stone-600'
                      }`}
                    >
                      {srv.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleServiceActive(srv.id)}
                        title={srv.active ? 'Set Inactive' : 'Set Active'}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-white text-forest hover:bg-sage-soft"
                      >
                        {srv.active ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openServiceEditor(srv)}
                        className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest hover:bg-sage-soft"
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/40 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveService}
            className="w-full max-w-lg rounded-[1.5rem] border border-line bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-forest">
                {editingService === 'new' ? 'Add Service' : `Edit ${editingService.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="rounded-lg p-1.5 text-forest hover:bg-sage-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal">
                Service Title *
              </label>
              <input
                required
                value={srvTitle}
                onChange={(e) => setSrvTitle(e.target.value)}
                placeholder="Nutrition Consultation"
                className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-charcoal">Category</label>
                <select
                  value={srvCategory}
                  onChange={(e) => setSrvCategory(e.target.value as ServiceCategory)}
                  className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                >
                  <option value="Medical Care">Medical Care</option>
                  <option value="Preventive">Preventive</option>
                  <option value="Grooming & Wellness">Grooming &amp; Wellness</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-charcoal">Duration</label>
                <input
                  value={srvDuration}
                  onChange={(e) => setSrvDuration(e.target.value)}
                  className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal">Image Asset</label>
              <select
                value={srvImage}
                onChange={(e) => setSrvImage(e.target.value)}
                className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
              >
                {BRAND_CONFIG.imageOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal">
                Short Description *
              </label>
              <textarea
                required
                rows={2}
                value={srvShort}
                onChange={(e) => setSrvShort(e.target.value)}
                className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-charcoal">
                Full Detail Description
              </label>
              <textarea
                rows={3}
                value={srvFull}
                onChange={(e) => setSrvFull(e.target.value)}
                className="w-full rounded-xl border border-line bg-ivory/60 px-3 py-2 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-charcoal">
              <input
                type="checkbox"
                checked={srvActive}
                onChange={(e) => setSrvActive(e.target.checked)}
                className="rounded border-line"
              />
              Visible on public website (Active)
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="rounded-xl border border-line px-4 py-2 text-xs font-semibold text-forest"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-forest px-5 py-2 text-xs font-semibold text-ivory hover:bg-forest-hover"
              >
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
