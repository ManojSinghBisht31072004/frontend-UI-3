import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Search,
  Star,
  MapPin,
  ShieldCheck,
  Languages,
  ArrowLeft,
  Calendar,
} from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { DOCTORS, SPECIALTIES } from '@/data/doctors';
import { useApp } from '@/context/AppContext';

export function DoctorsDirectoryPage() {
  const { doctorId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setBookingDraft } = useApp();

  const initialSpec = searchParams.get('specialty') || 'All';
  const [specialtyFilter, setSpecialtyFilter] = useState<string>(initialSpec);
  const [query, setQuery] = useState('');

  const selectedDoctor = useMemo(
    () => (doctorId ? DOCTORS.find((d) => d.id === doctorId) : undefined),
    [doctorId]
  );

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchesSpec = specialtyFilter === 'All' || doc.specialty === specialtyFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.subspecialty.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q);
      return matchesSpec && matchesQuery;
    });
  }, [specialtyFilter, query]);

  const handleBookDoctor = (docId: string, slot?: string) => {
    const doc = DOCTORS.find((d) => d.id === docId) ?? DOCTORS[0];
    setBookingDraft({
      doctorId: doc.id,
      timeSlot: slot ?? doc.timeSlots[0],
      reason: `${doc.specialty} consultation`,
    });
    navigate('/portal/book');
  };

  if (selectedDoctor) {
    return (
      <PatientShell>
        <div className="space-y-6">
          <Link
            to="/portal/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1F3A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Doctor Directory
          </Link>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <img
                  src={selectedDoctor.avatar}
                  alt={selectedDoctor.name}
                  className="h-20 w-20 rounded-full border border-slate-200 object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
                    {selectedDoctor.name}, {selectedDoctor.credentials}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#0D9488]">
                    {selectedDoctor.specialty} · {selectedDoctor.subspecialty}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A]">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {selectedDoctor.rating} ({selectedDoctor.reviewCount} sample reviews)
                    </span>
                    <span>·</span>
                    <span>{selectedDoctor.experienceYears} years experience</span>
                    <span>·</span>
                    <span>Sync Adapter: {selectedDoctor.ehrSystem} (Demo)</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleBookDoctor(selectedDoctor.id)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 text-sm font-semibold text-white hover:bg-[#0B7C72] shrink-0"
              >
                <Calendar className="h-4 w-4" />
                Book Visit (${selectedDoctor.copayEstimate} Est. Copay)
              </button>
            </div>

            <div className="mt-6 grid gap-6 border-t border-slate-100 pt-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">Clinical Biography</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {selectedDoctor.bio}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">Education &amp; Training</h3>
                  <p className="mt-1 text-sm text-slate-600">{selectedDoctor.education}</p>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {selectedDoctor.clinicLocation}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="h-4 w-4 text-slate-400" />
                    {selectedDoctor.languages.join(', ')}
                  </span>
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-slate-200 bg-[#F7FBFE] p-5">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    Available Slots ({selectedDoctor.nextAvailableLabel})
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedDoctor.timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleBookDoctor(selectedDoctor.id, slot)}
                        className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] hover:border-[#0D9488] hover:text-[#0B6B61] tabular-nums"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-200/80 pt-3">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                    <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                    Accepted Insurance Plans (Sample)
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {selectedDoctor.acceptedInsurance.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PatientShell>
    );
  }

  return (
    <PatientShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Find a Doctor</h2>
            <p className="mt-1 text-sm text-slate-600">
              Browse sample physicians across specialties and pick a live slot to test booking.
            </p>
          </div>
        </div>

        {/* Search & Specialty Filters */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by physician name or subspecialty..."
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0D9488]"
            />
          </div>

          <select
            aria-label="Filter by specialty"
            value={specialtyFilter}
            onChange={(e) => {
              const val = e.target.value;
              setSpecialtyFilter(val);
              if (val === 'All') {
                setSearchParams({});
              } else {
                setSearchParams({ specialty: val });
              }
            }}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-[#0B1F3A] outline-none focus:border-[#0D9488]"
          >
            <option value="All">All Specialties</option>
            {SPECIALTIES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}
              </option>
            ))}
          </select>
        </div>

        {/* Doctor Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-semibold text-[#0B1F3A]">No matching sample physicians</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSpecialtyFilter('All');
              }}
              className="mt-3 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="h-14 w-14 rounded-full border border-slate-200 object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/portal/doctors/${doc.id}`}
                        className="text-base font-bold text-[#0B1F3A] hover:text-[#0D9488]"
                      >
                        {doc.name}, {doc.credentials}
                      </Link>
                      <p className="text-xs font-medium text-[#0D9488]">
                        {doc.specialty} · {doc.subspecialty}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600 tabular-nums">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>{doc.rating}</span>
                        <span>·</span>
                        <span>{doc.experienceYears} yrs exp</span>
                        <span>·</span>
                        <span>${doc.copayEstimate} copay</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{doc.bio}</p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold text-[#0B1F3A]">
                      Next: {doc.nextAvailableLabel}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {doc.timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => handleBookDoctor(doc.id, slot)}
                          className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-[#0B1F3A] hover:border-[#0D9488] hover:bg-[#EDF9F7] tabular-nums"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <Link
                    to={`/portal/doctors/${doc.id}`}
                    className="text-xs font-semibold text-slate-600 hover:text-[#0B1F3A]"
                  >
                    View Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleBookDoctor(doc.id)}
                    className="rounded-lg bg-[#0D9488] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B7C72]"
                  >
                    Book Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PatientShell>
  );
}
