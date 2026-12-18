import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  AlertCircle,
  Check,
  Loader2,
  Save,
  Upload,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { useApp } from '@/context/AppContext';
import type { DocumentType, ExtractedField, LogisticsDocument } from '@/types/logistics';

const DOC_TYPES: DocumentType[] = [
  'Commercial Invoice',
  'Bill of Lading (BOL)',
  'Air Waybill (AWB)',
  'Proof of Delivery (POD)',
];

const PROCESSING_STEPS = [
  'Normalizing document file...',
  'Classifying document type...',
  'Running demo OCR field extraction...',
  'Validating totals & shipment reference...',
];

export const DocumentsPage: React.FC = () => {
  const {
    documents,
    globalSearch,
    uploadDocument,
    updateDocumentFields,
    approveDocument,
    rejectDocument,
  } = useApp();

  const [selectedDocId, setSelectedDocId] = useState<string>(documents[0]?.id || '');
  const [docTypeFilter, setDocTypeFilter] = useState<'All' | DocumentType>('All');
  const [uploadTypeHint, setUploadTypeHint] = useState<DocumentType>('Commercial Invoice');
  const [showUploadBox, setShowUploadBox] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStepIdx, setProcessingStepIdx] = useState(0);
  const [editableFields, setEditableFields] = useState<ExtractedField[]>([]);
  const [zoom, setZoom] = useState(1);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const filteredDocuments = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return documents.filter((d) => {
      const matchesType = docTypeFilter === 'All' || d.documentType === docTypeFilter;
      const matchesSearch =
        !q ||
        d.fileName.toLowerCase().includes(q) ||
        d.documentType.toLowerCase().includes(q) ||
        d.fields.some((f) => f.value.toLowerCase().includes(q));
      return matchesType && matchesSearch;
    });
  }, [docTypeFilter, documents, globalSearch]);

  const activeDoc: LogisticsDocument | undefined = useMemo(
    () => documents.find((d) => d.id === selectedDocId) || filteredDocuments[0] || documents[0],
    [documents, filteredDocuments, selectedDocId]
  );

  useEffect(() => {
    if (activeDoc) {
      setEditableFields(activeDoc.fields.map((f) => ({ ...f })));
    }
  }, [activeDoc]);

  const handleUploadFiles = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;
      setIsProcessing(true);
      setProcessingStepIdx(0);

      const stepTimer = window.setInterval(() => {
        setProcessingStepIdx((prev) =>
          prev < PROCESSING_STEPS.length - 1 ? prev + 1 : prev
        );
      }, 340);

      try {
        const created = await uploadDocument(file, uploadTypeHint);
        setSelectedDocId(created.id);
        setShowUploadBox(false);
      } finally {
        window.clearInterval(stepTimer);
        setIsProcessing(false);
      }
    },
    [uploadDocument, uploadTypeHint]
  );

  const { getRootProps, getInputProps, open, isDragActive } = useDropzone({
    onDrop: handleUploadFiles,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
    },
    maxFiles: 1,
    disabled: isProcessing,
  });

  const handleSimulateSampleUpload = async (sampleType: DocumentType) => {
    const fileMap: Record<DocumentType, string> = {
      'Commercial Invoice': 'INV-2026-DEMO-9012.pdf',
      'Bill of Lading (BOL)': 'BOL-2026-DEMO-4410.png',
      'Air Waybill (AWB)': 'AWB-2026-DEMO-7712.pdf',
      'Proof of Delivery (POD)': 'POD-2026-DEMO-3305.jpg',
    };
    const fakeBlob = new Blob(['Demo sample logistics document'], {
      type: sampleType.includes('BOL') ? 'image/png' : 'application/pdf',
    });
    const fakeFile = new File([fakeBlob], fileMap[sampleType], { type: fakeBlob.type });
    setUploadTypeHint(sampleType);
    await handleUploadFiles([fakeFile]);
  };

  const handleFieldChange = (key: ExtractedField['key'], newValue: string) => {
    setEditableFields((prev) =>
      prev.map((field) => {
        if (field.key !== key) return field;
        const trimmed = newValue.trim();
        return {
          ...field,
          value: newValue,
          status: trimmed ? 'verified' : 'missing',
          confidence: trimmed ? Math.max(field.confidence, 95) : 0,
          note: trimmed ? undefined : 'Required field is empty',
        };
      })
    );
  };

  const handleSaveCorrections = () => {
    if (!activeDoc) return;
    updateDocumentFields(activeDoc.id, editableFields);
  };

  const handleApprove = () => {
    if (!activeDoc) return;
    updateDocumentFields(activeDoc.id, editableFields, 'Approved');
    approveDocument(activeDoc.id);
  };

  const handleConfirmReject = () => {
    if (!activeDoc) return;
    rejectDocument(activeDoc.id, rejectReason.trim() || undefined);
    setRejectReason('');
    setRejectModalOpen(false);
  };

  const issueCount = editableFields.filter(
    (f) => f.status === 'warning' || f.status === 'missing'
  ).length;

  const getFieldVal = (doc: LogisticsDocument, key: ExtractedField['key']) =>
    doc.fields.find((f) => f.key === key)?.value || '—';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#172033]">Documents</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Demo extraction workspace for invoices, BOLs, AWBs, and PODs (simulated OCR/LLM).
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowUploadBox((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Upload document</span>
          </button>
          <button
            type="button"
            disabled={isProcessing}
            onClick={() => handleSimulateSampleUpload('Commercial Invoice')}
            className="rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700 hover:bg-violet-100 transition-colors cursor-pointer"
          >
            + Test sample invoice
          </button>
        </div>
      </div>

      {/* Collapsible Upload Dropzone */}
      {(showUploadBox || isProcessing) && (
        <section className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div
              {...getRootProps()}
              className={`lg:col-span-9 rounded-lg border-2 border-dashed px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 transition-colors cursor-pointer ${
                isDragActive
                  ? 'border-[#3B82F6] bg-blue-50'
                  : 'border-sky-300 bg-white hover:border-[#3B82F6]'
              }`}
            >
              <input {...getInputProps()} />
              <div>
                <p className="text-xs font-semibold text-[#172033]">
                  Drop PDF, JPG, or PNG file here to run demo extraction
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Structured for future FastAPI OCR / OpenAI API connection
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  open();
                }}
                className="rounded-lg bg-[#3B82F6] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#2563EB] cursor-pointer"
              >
                Browse file
              </button>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                Document type
              </label>
              <select
                value={uploadTypeHint}
                onChange={(e) => setUploadTypeHint(e.target.value as DocumentType)}
                className="w-full rounded-lg border border-[#E8EAF0] bg-white px-2.5 py-2 text-xs text-[#172033] focus:border-[#3B82F6] focus:outline-none"
              >
                {DOC_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isProcessing && (
            <div className="flex items-center gap-2.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2.5 text-xs text-[#172033]">
              <Loader2 className="h-4 w-4 text-[#3B82F6] animate-spin shrink-0" />
              <span>{PROCESSING_STEPS[processingStepIdx]}</span>
            </div>
          )}
        </section>
      )}

      {/* Document Type Filter Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['All', ...DOC_TYPES] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setDocTypeFilter(type)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                docTypeFilter === type
                  ? 'bg-[#3B82F6] text-white'
                  : 'border border-[#E8EAF0] bg-white text-[#64748B] hover:text-[#172033]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#64748B] tabular-nums">
          {filteredDocuments.length} documents
        </span>
      </div>

      {/* Document Table */}
      <div className="rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-[#E8EAF0] text-[#64748B] font-medium">
              <tr>
                <th className="px-4 py-2.5">Document reference</th>
                <th className="px-4 py-2.5">Type</th>
                <th className="px-4 py-2.5">Shipment ref</th>
                <th className="px-4 py-2.5">Upload date</th>
                <th className="px-4 py-2.5">Processing</th>
                <th className="px-4 py-2.5 text-right">Validation status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAF0]">
              {filteredDocuments.map((doc) => {
                const isSelected = activeDoc?.id === doc.id;
                return (
                  <tr
                    key={doc.id}
                    onClick={() => {
                      setSelectedDocId(doc.id);
                      setZoom(1);
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-sky-50/70' : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="px-4 py-3">
                      <p className="font-mono font-semibold text-[#172033]">
                        {getFieldVal(doc, 'documentNumber')}
                      </p>
                      <p className="text-[11px] text-[#64748B] truncate max-w-[220px]">
                        {doc.fileName}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-[#172033]">{doc.documentType}</td>
                    <td className="px-4 py-3 font-mono text-[#3B82F6] font-medium">
                      {getFieldVal(doc, 'shipmentReference')}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#64748B] tabular-nums">
                      {doc.uploadedAt}
                    </td>
                    <td className="px-4 py-3 text-[#64748B] font-mono tabular-nums">
                      Extracted · {doc.overallConfidence}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      <StatusBadge status={doc.validationStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Document Two-Column Inspector */}
      {activeDoc && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Document Preview */}
          <section className="lg:col-span-5 rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E8EAF0] bg-slate-50">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#172033] truncate">
                  {activeDoc.fileName}
                </p>
                <p className="text-[11px] text-[#64748B]">
                  {activeDoc.documentType} · {activeDoc.fileSize}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, z - 0.15))}
                  aria-label="Zoom out"
                  className="rounded p-1 text-[#64748B] hover:bg-white hover:text-[#172033]"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="text-[11px] font-mono text-[#64748B] w-10 text-center tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))}
                  aria-label="Zoom in"
                  className="rounded p-1 text-[#64748B] hover:bg-white hover:text-[#172033]"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-slate-100 p-4 overflow-auto max-h-[600px] flex justify-center">
              <div
                style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
                className="transition-transform duration-150 bg-white border border-[#E8EAF0] rounded-lg shadow-xs"
              >
                <img
                  src={activeDoc.previewUrl}
                  alt={`Preview of ${activeDoc.fileName}`}
                  className="max-w-full w-[420px] h-auto block"
                />
              </div>
            </div>
          </section>

          {/* Right: Extracted Information */}
          <section className="lg:col-span-7 rounded-xl border border-[#E8EAF0] bg-white overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E8EAF0] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#172033]">
                  Extracted information (Demo)
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Average confidence{' '}
                  <span className="font-mono font-semibold text-[#172033] tabular-nums">
                    {activeDoc.overallConfidence}%
                  </span>{' '}
                  · {issueCount === 0 ? 'No warnings' : `${issueCount} warning(s)`}
                </p>
              </div>
              <StatusBadge status={activeDoc.validationStatus} />
            </div>

            {issueCount > 0 && (
              <div className="mx-5 mt-4 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900">
                  {activeDoc.reviewerNotes ||
                    `${issueCount} field(s) require verification before approval.`}
                </p>
              </div>
            )}

            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[480px] overflow-y-auto">
              {editableFields.map((field) => {
                const isMissing = field.status === 'missing';
                const isWarning = field.status === 'warning';
                const barColor = isMissing
                  ? 'bg-rose-500'
                  : isWarning
                  ? 'bg-amber-500'
                  : 'bg-emerald-500';
                return (
                  <div
                    key={field.key}
                    className={`rounded-lg border p-3 ${
                      isMissing
                        ? 'border-rose-200 bg-rose-50/50'
                        : isWarning
                        ? 'border-amber-200 bg-amber-50/50'
                        : 'border-[#E8EAF0] bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor={`field-${field.key}`}
                        className="text-[11px] font-medium text-[#64748B]"
                      >
                        {field.label}
                      </label>
                      <div className="flex items-center gap-1.5">
                        <div className="w-10 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full ${barColor}`}
                            style={{ width: `${field.confidence}%` }}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            isMissing
                              ? 'text-rose-700'
                              : isWarning
                              ? 'text-amber-700'
                              : 'text-emerald-700'
                          }`}
                        >
                          {field.confidence}%
                        </span>
                      </div>
                    </div>
                    <input
                      id={`field-${field.key}`}
                      type="text"
                      value={field.value}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      placeholder={isMissing ? 'Missing — enter value' : ''}
                      className="w-full rounded-md border border-[#E8EAF0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#172033] focus:border-[#3B82F6] focus:outline-none"
                    />
                    {field.note && (
                      <p
                        className={`mt-1.5 text-[11px] ${
                          isMissing ? 'text-rose-700' : 'text-amber-800'
                        }`}
                      >
                        {field.note}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-[#E8EAF0] flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={handleSaveCorrections}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8EAF0] bg-white px-3 py-1.5 text-xs font-medium text-[#172033] hover:bg-slate-100 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Edit & save</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRejectModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  <span>Reject</span>
                </button>
                <button
                  type="button"
                  onClick={handleApprove}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-600 cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Approve</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Reject Modal */}
      {rejectModalOpen && activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/35 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#E8EAF0] bg-white p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-semibold text-[#172033]">
              Reject {activeDoc.fileName}
            </h3>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Reason for rejection..."
              className="w-full rounded-lg border border-[#E8EAF0] p-2.5 text-xs text-[#172033] focus:border-[#3B82F6] focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRejectModalOpen(false)}
                className="rounded-lg border border-[#E8EAF0] px-3 py-1.5 text-xs font-medium text-[#64748B]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReject}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700"
              >
                Confirm reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
