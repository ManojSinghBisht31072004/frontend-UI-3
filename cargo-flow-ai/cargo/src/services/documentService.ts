import { INITIAL_DOCUMENTS } from '@/data/mockData';
import { readStorage, writeStorage } from '@/services/storage';
import type {
  DocumentType,
  ExtractedField,
  LogisticsDocument,
  ValidationStatus,
} from '@/types/logistics';

const STORAGE_KEY = 'documents';

function detectDocumentTypeFromName(fileName: string, fallback?: DocumentType): DocumentType {
  const lower = fileName.toLowerCase();
  if (lower.includes('bol') || lower.includes('lading')) return 'Bill of Lading (BOL)';
  if (lower.includes('awb') || lower.includes('air')) return 'Air Waybill (AWB)';
  if (lower.includes('pod') || lower.includes('delivery')) return 'Proof of Delivery (POD)';
  if (lower.includes('inv') || lower.includes('invoice')) return 'Commercial Invoice';
  return fallback ?? 'Commercial Invoice';
}

function defaultPreviewForType(docType: DocumentType): string {
  switch (docType) {
    case 'Bill of Lading (BOL)':
      return '/images/sample-bol.svg';
    case 'Air Waybill (AWB)':
      return '/images/sample-awb.svg';
    case 'Proof of Delivery (POD)':
      return '/images/sample-pod.svg';
    default:
      return '/images/sample-invoice.svg';
  }
}

function buildDemoExtractedFields(docType: DocumentType, fileName: string): ExtractedField[] {
  const seed = fileName.length % 3;
  const nowDate = new Date().toISOString().slice(0, 10);
  const docNumPrefix =
    docType === 'Commercial Invoice'
      ? 'INV'
      : docType === 'Bill of Lading (BOL)'
      ? 'BOL'
      : docType === 'Air Waybill (AWB)'
      ? '176'
      : 'POD';
  const docNum = `${docNumPrefix}-${Math.floor(100000 + Math.random() * 899999)}`;

  const shipments = ['SF-1001', 'SF-1003', 'SF-1005'];
  const shippers = [
    'Pacific Maritime Exports Ltd',
    'Shenzhen Precision Electronics',
    'Rheinland Logistics GmbH',
  ];
  const consignees = [
    'Global Trade Co. UK Ltd',
    'Meridian Retail Group',
    'Horizon Automotive Inc.',
  ];
  const origins = ['Shanghai, CN', 'Rotterdam, NL', 'Hamburg, DE'];
  const destinations = ['Los Angeles, US', 'London Gateway, GB', 'Savannah, US'];

  return [
    { key: 'documentNumber', label: 'Document Number', value: docNum, confidence: 98, status: 'verified' },
    { key: 'shipper', label: 'Shipper', value: shippers[seed], confidence: 95, status: 'verified' },
    { key: 'consignee', label: 'Consignee', value: consignees[seed], confidence: 96, status: 'verified' },
    { key: 'origin', label: 'Origin', value: origins[seed], confidence: 93, status: 'verified' },
    { key: 'destination', label: 'Destination', value: destinations[seed], confidence: 91, status: 'verified' },
    {
      key: 'shipmentReference',
      label: 'Shipment Reference',
      value: shipments[seed],
      confidence: seed === 1 ? 68 : 94,
      status: seed === 1 ? 'warning' : 'verified',
      note: seed === 1 ? 'Low OCR contrast on reference stamp — verify shipment ID' : undefined,
    },
    { key: 'issueDate', label: 'Issue Date', value: nowDate, confidence: 97, status: 'verified' },
    {
      key: 'totalAmount',
      label: 'Total Amount',
      value: docType === 'Proof of Delivery (POD)' ? '0.00' : seed === 2 ? '' : '32,450.00',
      confidence: docType === 'Proof of Delivery (POD)' ? 90 : seed === 2 ? 0 : 79,
      status: docType === 'Proof of Delivery (POD)' ? 'verified' : seed === 2 ? 'missing' : 'warning',
      note:
        seed === 2 && docType !== 'Proof of Delivery (POD)'
          ? 'Amount field not detected in uploaded document (Demo OCR)'
          : docType !== 'Proof of Delivery (POD)'
          ? 'Cross-check declared amount against purchase order'
          : undefined,
    },
    { key: 'currency', label: 'Currency', value: 'USD', confidence: 97, status: 'verified' },
    { key: 'packageCount', label: 'Package Count', value: '28', confidence: 92, status: 'verified' },
    { key: 'weight', label: 'Weight', value: '1,640 kg', confidence: 89, status: 'verified' },
  ];
}

export const documentService = {
  getAll(): LogisticsDocument[] {
    return readStorage<LogisticsDocument[]>(STORAGE_KEY, INITIAL_DOCUMENTS);
  },

  saveAll(docs: LogisticsDocument[]): LogisticsDocument[] {
    writeStorage(STORAGE_KEY, docs);
    return docs;
  },

  /**
   * Simulates calling a Python FastAPI OCR + OpenAI structured extraction pipeline.
   * Replace the body with `fetch(`${APP_CONFIG.env.pythonOcrApiUrl}/extract`, ...)` in production.
   */
  async processUploadedFile(
    file: File,
    docTypeHint?: DocumentType
  ): Promise<LogisticsDocument> {
    await new Promise((resolve) => setTimeout(resolve, 1400));

    const ext = file.name.split('.').pop()?.toUpperCase();
    const fileType: LogisticsDocument['fileType'] =
      ext === 'JPG' || ext === 'JPEG'
        ? 'JPG'
        : ext === 'PNG'
        ? 'PNG'
        : 'PDF';

    const resolvedType = detectDocumentTypeFromName(file.name, docTypeHint);
    const isImage = fileType === 'JPG' || fileType === 'PNG';
    const previewUrl = isImage
      ? URL.createObjectURL(file)
      : defaultPreviewForType(resolvedType);

    const fields = buildDemoExtractedFields(resolvedType, file.name);
    const hasMissingOrWarning = fields.some(
      (f) => f.status === 'missing' || f.status === 'warning'
    );
    const avgConfidence = Math.round(
      fields.reduce((acc, f) => acc + f.confidence, 0) / fields.length
    );

    const sizeKb = Math.max(12, Math.round(file.size / 1024));
    const fileSize = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

    const newDoc: LogisticsDocument = {
      id: `doc-${Date.now()}`,
      fileName: file.name,
      fileType,
      fileSize,
      previewUrl,
      documentType: resolvedType,
      uploadedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      validationStatus: hasMissingOrWarning ? 'Needs Review' : 'Validated',
      overallConfidence: avgConfidence,
      fields,
      isUserUploaded: true,
      reviewerNotes: hasMissingOrWarning
        ? 'Demo OCR flagged missing or low-confidence fields for operator verification.'
        : 'All extracted fields passed demo validation rules.',
    };

    const current = this.getAll();
    this.saveAll([newDoc, ...current]);
    return newDoc;
  },

  updateFields(
    docId: string,
    updatedFields: ExtractedField[],
    status?: ValidationStatus
  ): LogisticsDocument[] {
    const docs = this.getAll().map((doc) => {
      if (doc.id !== docId) return doc;
      const recalculated = Math.round(
        updatedFields.reduce((acc, f) => acc + f.confidence, 0) / updatedFields.length
      );
      const hasIssues = updatedFields.some(
        (f) => f.status === 'missing' || f.status === 'warning'
      );
      return {
        ...doc,
        fields: updatedFields,
        overallConfidence: recalculated,
        validationStatus: status ?? (hasIssues ? 'Needs Review' : 'Validated'),
      };
    });
    return this.saveAll(docs);
  },

  setStatus(docId: string, status: ValidationStatus): LogisticsDocument[] {
    const docs = this.getAll().map((doc) =>
      doc.id === docId ? { ...doc, validationStatus: status } : doc
    );
    return this.saveAll(docs);
  },
};
