import React, { createContext, useCallback, useContext, useState } from 'react';
import { activityService } from '@/services/activityService';
import { automationService } from '@/services/automationService';
import { documentService } from '@/services/documentService';
import { settingsService } from '@/services/settingsService';
import { shipmentService } from '@/services/shipmentService';
import { clearAllDemoStorage } from '@/services/storage';
import type {
  ActivityLog,
  AutomationTemplate,
  DocumentType,
  ExtractedField,
  IntegrationConfig,
  LogisticsDocument,
  Shipment,
  ToastMessage,
  ValidationStatus,
} from '@/types/logistics';

interface AppContextValue {
  documents: LogisticsDocument[];
  shipments: Shipment[];
  automations: AutomationTemplate[];
  activityLogs: ActivityLog[];
  integrations: IntegrationConfig[];
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  uploadDocument: (file: File, docTypeHint?: DocumentType) => Promise<LogisticsDocument>;
  updateDocumentFields: (docId: string, fields: ExtractedField[], status?: ValidationStatus) => void;
  approveDocument: (docId: string) => void;
  rejectDocument: (docId: string, reason?: string) => void;
  toggleAutomation: (id: string) => void;
  runAutomationDemo: (id: string) => void;
  addActivityLog: (entry: Omit<ActivityLog, 'id' | 'timestamp'>) => void;
  updateIntegration: (id: string, endpointUrl: string, apiKeyInput: string) => void;
  resetAllDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [documents, setDocuments] = useState<LogisticsDocument[]>(() => documentService.getAll());
  const [shipments, setShipments] = useState<Shipment[]>(() => shipmentService.getAll());
  const [automations, setAutomations] = useState<AutomationTemplate[]>(() =>
    automationService.getAll()
  );
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => activityService.getAll());
  const [integrations, setIntegrations] = useState<IntegrationConfig[]>(() =>
    settingsService.getIntegrations()
  );
  const [globalSearch, setGlobalSearch] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const addActivityLog = useCallback((entry: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    const updated = activityService.addLog(entry);
    setActivityLogs(updated);
  }, []);

  const uploadDocument = useCallback(
    async (file: File, docTypeHint?: DocumentType) => {
      const doc = await documentService.processUploadedFile(file, docTypeHint);
      setDocuments(documentService.getAll());
      const docNum = doc.fields.find((f) => f.key === 'documentNumber')?.value || doc.fileName;
      addActivityLog({
        workflowName: `${doc.documentType} Extraction`,
        trigger: 'Manual Portal Upload',
        reference: docNum,
        status: doc.validationStatus === 'Needs Review' ? 'Pending' : 'Success',
        duration: '1.4s',
      });
      addToast({
        title: 'Demo extraction completed',
        description: `${doc.fileName} classified as ${doc.documentType} (${doc.overallConfidence}% avg confidence).`,
        variant: doc.validationStatus === 'Needs Review' ? 'warning' : 'success',
      });
      return doc;
    },
    [addActivityLog, addToast]
  );

  const updateDocumentFields = useCallback(
    (docId: string, fields: ExtractedField[], status?: ValidationStatus) => {
      const updated = documentService.updateFields(docId, fields, status);
      setDocuments(updated);
      addToast({
        title: 'Extracted fields saved',
        description: 'Changes persisted locally in demo storage.',
        variant: 'info',
      });
    },
    [addToast]
  );

  const approveDocument = useCallback(
    (docId: string) => {
      const target = documents.find((d) => d.id === docId);
      const updatedDocs = documentService.setStatus(docId, 'Approved');
      setDocuments(updatedDocs);
      const ref = target?.fields.find((f) => f.key === 'shipmentReference')?.value;
      if (ref) {
        setShipments(shipmentService.resolveExceptionsByRef(ref));
      }
      addActivityLog({
        workflowName: 'Document Approval Gate',
        trigger: 'Operator Approval',
        reference: `${target?.fileName || docId}${ref ? ` / ${ref}` : ''}`,
        status: 'Success',
        duration: '0.4s',
      });
      addToast({
        title: 'Document approved',
        description: ref
          ? `Linked shipment ${ref} synced and validation cleared.`
          : 'Document marked as Approved.',
        variant: 'success',
      });
    },
    [addActivityLog, addToast, documents]
  );

  const rejectDocument = useCallback(
    (docId: string, reason?: string) => {
      const target = documents.find((d) => d.id === docId);
      const updatedDocs = documentService.setStatus(docId, 'Rejected');
      setDocuments(updatedDocs);
      addActivityLog({
        workflowName: 'Document Approval Gate',
        trigger: 'Operator Rejection',
        reference: target?.fileName || docId,
        status: 'Failed',
        duration: '0.3s',
        errorDetails: reason || 'Rejected during operator review due to field discrepancy.',
      });
      addToast({
        title: 'Document rejected',
        description: 'Logged rejection event in Activity Logs.',
        variant: 'error',
      });
    },
    [addActivityLog, addToast, documents]
  );

  const toggleAutomation = useCallback(
    (id: string) => {
      const updated = automationService.toggleStatus(id);
      setAutomations(updated);
      const item = updated.find((a) => a.id === id);
      if (item) {
        addToast({
          title: `${item.name} ${item.status === 'Active' ? 'enabled' : 'paused'}`,
          variant: item.status === 'Active' ? 'success' : 'info',
        });
      }
    },
    [addToast]
  );

  const runAutomationDemo = useCallback(
    (id: string) => {
      const updated = automationService.recordExecution(id);
      setAutomations(updated);
      const item = updated.find((a) => a.id === id);
      if (item) {
        addActivityLog({
          workflowName: item.name,
          trigger: 'Manual Demo Trigger',
          reference: `AUTO-${item.executions}`,
          status: 'Success',
          duration: item.avgDuration,
        });
        addToast({
          title: `Executed ${item.name}`,
          description: 'Demo run completed and recorded in Activity Logs.',
          variant: 'success',
        });
      }
    },
    [addActivityLog, addToast]
  );

  const updateIntegration = useCallback(
    (id: string, endpointUrl: string, apiKeyInput: string) => {
      const updated = settingsService.updateIntegration(id, endpointUrl, apiKeyInput);
      setIntegrations(updated);
      const item = updated.find((i) => i.id === id);
      addToast({
        title: `${item?.name || 'Integration'} configuration updated`,
        description: 'Endpoint stored in demo state; production keys belong in server environment variables.',
        variant: 'success',
      });
    },
    [addToast]
  );

  const resetAllDemoData = useCallback(() => {
    clearAllDemoStorage();
    setDocuments(documentService.getAll());
    setShipments(shipmentService.getAll());
    setAutomations(automationService.getAll());
    setActivityLogs(activityService.getAll());
    setIntegrations(settingsService.getIntegrations());
    addToast({
      title: 'Demo workspace reset',
      description: 'Restored initial sample logistics records.',
      variant: 'info',
    });
  }, [addToast]);

  return (
    <AppContext.Provider
      value={{
        documents,
        shipments,
        automations,
        activityLogs,
        integrations,
        globalSearch,
        setGlobalSearch,
        toasts,
        addToast,
        dismissToast,
        uploadDocument,
        updateDocumentFields,
        approveDocument,
        rejectDocument,
        toggleAutomation,
        runAutomationDemo,
        addActivityLog,
        updateIntegration,
        resetAllDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
