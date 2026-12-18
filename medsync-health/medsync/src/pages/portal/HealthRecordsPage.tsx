import { useState, type ChangeEvent } from 'react';
import { Download, FileUp, FlaskConical, Pill, FileText, RefreshCw } from 'lucide-react';
import { PatientShell } from '@/pages/portal/PatientShell';
import { useApp } from '@/context/AppContext';
import type { MedicalDocument } from '@/types/healthcare';
import { downloadTextFile } from '@/utils/download';

export function MedicalRecordsPage() {
  const { patientProfile, labResults, prescriptions, documents } = useApp();

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Medical Records</h2>
          <p className="mt-1 text-sm text-slate-600">
            Consolidated sample clinical profile, allergies, conditions, and synchronized records.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-[#0B1F3A]">Clinical Summary (Sample)</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Recorded Conditions</dt>
                <dd className="mt-0.5 font-medium text-[#0B1F3A]">
                  {patientProfile.conditions.join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Allergies</dt>
                <dd className="mt-0.5 font-medium text-[#0B1F3A]">
                  {patientProfile.allergies.join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Synchronized Documents</dt>
                <dd className="mt-0.5 font-medium text-[#0B1F3A] tabular-nums">
                  {documents.length} files stored in prototype vault
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-[#0B1F3A]">Recent Clinical Activity</h3>
            <div className="mt-4 space-y-3 text-sm">
              {labResults.map((lab) => (
                <div
                  key={lab.id}
                  className="flex items-center justify-between border-b border-slate-100 pb-2.5"
                >
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">{lab.testName}</p>
                    <p className="text-xs text-slate-500">{lab.sourceLab}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#0B6B61]">{lab.status}</span>
                </div>
              ))}
              {prescriptions.map((rx) => (
                <div key={rx.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">
                      {rx.medication} ({rx.dosage})
                    </p>
                    <p className="text-xs text-slate-500">{rx.pharmacy}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-600">{rx.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PatientShell>
  );
}

export function LabResultsPage() {
  const { labResults, showToast } = useApp();

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Lab Results</h2>
          <p className="mt-1 text-sm text-slate-600">
            Simulated HL7 FHIR DiagnosticReport panels synced from partner diagnostics.
          </p>
        </div>

        <div className="space-y-5">
          {labResults.map((lab) => (
            <div key={lab.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF9F7] text-[#0D9488]">
                    <FlaskConical className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F3A]">
                      {lab.testName} ({lab.panelCode})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Ordered by {lab.orderedBy} · {lab.sourceLab} · Synced {lab.syncedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold ${
                      lab.status === 'Normal' ? 'text-[#0B6B61]' : 'text-amber-700'
                    }`}
                  >
                    {lab.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      downloadTextFile(
                        `${lab.panelCode}_Sample_Report.txt`,
                        `${lab.testName}\n${lab.summary}\n\n` +
                          lab.metrics
                            .map((m) => `${m.biomarker}: ${m.value} (Ref: ${m.range}) [${m.flag}]`)
                            .join('\n')
                      );
                      showToast(`Downloaded ${lab.panelCode} sample lab report.`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export
                  </button>
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-600">{lab.summary}</p>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2 pr-4 font-semibold">Biomarker</th>
                      <th className="py-2 pr-4 font-semibold">Result</th>
                      <th className="py-2 pr-4 font-semibold">Reference Range</th>
                      <th className="py-2 font-semibold">Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {lab.metrics.map((m) => (
                      <tr key={m.biomarker}>
                        <td className="py-2.5 pr-4 font-medium text-[#0B1F3A]">{m.biomarker}</td>
                        <td className="py-2.5 pr-4 font-semibold text-[#0B1F3A]">{m.value}</td>
                        <td className="py-2.5 pr-4 text-slate-500">{m.range}</td>
                        <td
                          className={`py-2.5 text-xs font-semibold ${
                            m.flag === 'Normal' ? 'text-[#0B6B61]' : 'text-amber-700'
                          }`}
                        >
                          {m.flag}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PatientShell>
  );
}

export function PrescriptionsPage() {
  const { prescriptions, requestPrescriptionRefill } = useApp();

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Prescriptions</h2>
          <p className="mt-1 text-sm text-slate-600">
            Sample e-Rx medication list with simulated pharmacy refill requests.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF9F7] text-[#0D9488]">
                    <Pill className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F3A]">
                      {rx.medication} · {rx.dosage}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Prescribed by {rx.prescriber} · {rx.pharmacy}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#0B6B61]">{rx.status}</span>
              </div>

              <p className="mt-3 text-sm text-slate-600">{rx.instructions}</p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                <span className="text-slate-500 tabular-nums">
                  Refills remaining: <strong>{rx.refillsRemaining}</strong> · Last filled{' '}
                  {rx.lastFilled}
                </span>
                <button
                  type="button"
                  disabled={rx.status === 'Refill Requested'}
                  onClick={() => requestPrescriptionRefill(rx.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3 py-1.5 font-semibold text-white hover:bg-[#0B7C72] disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {rx.status === 'Refill Requested' ? 'Requested' : 'Request Refill'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PatientShell>
  );
}

export function DocumentUploadPage() {
  const { documents, uploadDocument, showToast } = useApp();
  const [category, setCategory] = useState<MedicalDocument['category']>('Lab Report');
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError('');
    if (!file) {
      setSelectedFile(null);
      return;
    }
    const maxBytes = 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      setError('Sample file limit is 10 MB.');
      setSelectedFile(null);
      return;
    }
    const kb = Math.max(1, Math.round(file.size / 1024));
    setSelectedFile({ name: file.name, size: `${kb} KB` });
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError('Please select a PDF or image file to preview upload.');
      return;
    }
    uploadDocument(selectedFile.name, category, selectedFile.size);
    setSelectedFile(null);
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">Secure Document Upload</h2>
          <p className="mt-1 text-sm text-slate-600">
            Client-side upload preview demonstrating signed-URL vaulting architecture. Do not upload
            real sensitive PHI documents.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Document Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MedicalDocument['category'])}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-[#0B1F3A]"
              >
                <option value="Lab Report">Lab Report</option>
                <option value="Insurance Card">Insurance Card</option>
                <option value="Clinical Summary">Clinical Summary</option>
                <option value="Intake Consent">Intake Consent</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Select Sample File (PDF, PNG, JPG)
              </label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.txt"
                onChange={handleFileChange}
                className="mt-1.5 block w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#EDF9F7] file:px-3 file:py-1 file:font-semibold file:text-[#0B6B61]"
              />
            </div>
          </div>

          {selectedFile && (
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F7FBFE] px-4 py-3 text-xs">
              <span className="font-semibold text-[#0B1F3A]">
                Ready to upload: {selectedFile.name} ({selectedFile.size})
              </span>
              <span className="text-slate-500">Category: {category}</span>
            </div>
          )}

          {error && <p className="mt-3 text-xs font-medium text-red-600">{error}</p>}

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleUpload}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B7C72]"
            >
              <FileUp className="h-4 w-4" />
              Simulate Secure Upload
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-[#0B1F3A]">Document Vault</h3>
          <div className="mt-4 divide-y divide-slate-100">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-4.5 w-4.5 text-[#0D9488]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{doc.title}</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {doc.category} · {doc.fileSize} · {doc.uploadedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#0B6B61]">{doc.status}</span>
                  <button
                    type="button"
                    onClick={() => {
                      downloadTextFile(
                        doc.title.replace('.pdf', '.txt'),
                        `Sample document placeholder: ${doc.title}\nCategory: ${doc.category}`
                      );
                      showToast(`Downloaded sample ${doc.title}.`);
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PatientShell>
  );
}
