import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  APPLICATION_TYPES,
  EMPTY_DRAFT,
  INITIAL_APPLICATIONS,
  INITIAL_CUSTOMERS,
  INITIAL_FIELD_MAPPINGS,
  INITIAL_GDPR_REQUESTS,
  INITIAL_INTEGRATION_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYMENTS,
} from '../data/mockData';
import type {
  AppNotification,
  ApplicationDraft,
  ApplicationRecord,
  CookiePreferences,
  CustomerProfile,
  FieldMappingItem,
  GdprRequestRecord,
  IntegrationLogRecord,
  LanguageCode,
  PaymentMethod,
  PaymentRecord,
  PaymentStatus,
  SubmissionStatus,
} from '../types';
import { generateReferenceNumber, generateTransactionRef } from '../utils/formatters';

interface IntegrationSettingsState {
  platformName: string;
  endpointUrl: string;
  connectionState: 'sandbox_ready' | 'paused' | 'disconnected';
  autoRetryEnabled: boolean;
  maxRetries: number;
  backoffSeconds: number;
  timeoutSeconds: number;
  lastChecked: string;
}

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  activeUser: CustomerProfile;
  updateActiveUser: (updates: Partial<CustomerProfile>) => void;
  applications: ApplicationRecord[];
  payments: PaymentRecord[];
  integrationLogs: IntegrationLogRecord[];
  fieldMappings: FieldMappingItem[];
  customers: CustomerProfile[];
  notifications: AppNotification[];
  gdprRequests: GdprRequestRecord[];
  draft: ApplicationDraft;
  lastSavedAt: string | null;
  updateDraft: (updates: Partial<ApplicationDraft>) => void;
  resetDraft: () => void;
  submitDraftApplication: () => ApplicationRecord;
  updateApplicationStatus: (id: string, status: SubmissionStatus, note?: string) => void;
  addAdminNote: (id: string, note: string) => void;
  retrySubmission: (id: string) => void;
  updatePaymentSimulation: (
    referenceNumber: string,
    method: PaymentMethod,
    nextStatus: PaymentStatus,
  ) => PaymentRecord | null;
  toggleFieldMapping: (id: string) => void;
  updateFieldMapping: (id: string, updates: Partial<FieldMappingItem>) => void;
  addFieldMapping: (mapping: Omit<FieldMappingItem, 'id'>) => void;
  integrationSettings: IntegrationSettingsState;
  updateIntegrationSettings: (updates: Partial<IntegrationSettingsState>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  cookiePreferences: CookiePreferences;
  saveCookiePreferences: (prefs: Pick<CookiePreferences, 'functional' | 'analytics'>) => void;
  cookieModalOpen: boolean;
  setCookieModalOpen: (open: boolean) => void;
  submitGdprRequest: (
    type: GdprRequestRecord['type'],
    requesterEmail: string,
    details: string,
  ) => GdprRequestRecord;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const DRAFT_STORAGE_KEY = 'flowbridge_draft_v1';
const COOKIE_STORAGE_KEY = 'flowbridge_cookies_v1';

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [applications, setApplications] = useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [payments, setPayments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS);
  const [integrationLogs, setIntegrationLogs] =
    useState<IntegrationLogRecord[]>(INITIAL_INTEGRATION_LOGS);
  const [fieldMappings, setFieldMappings] = useState<FieldMappingItem[]>(INITIAL_FIELD_MAPPINGS);
  const [customers, setCustomers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);
  const [activeUser, setActiveUser] = useState<CustomerProfile>(INITIAL_CUSTOMERS[0]);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [gdprRequests, setGdprRequests] = useState<GdprRequestRecord[]>(INITIAL_GDPR_REQUESTS);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const [integrationSettings, setIntegrationSettings] = useState<IntegrationSettingsState>({
    platformName: 'Partner Portal Sandbox (Mock)',
    endpointUrl: 'https://sandbox.partner-example.eu/v1/applications',
    connectionState: 'sandbox_ready',
    autoRetryEnabled: true,
    maxRetries: 3,
    backoffSeconds: 30,
    timeoutSeconds: 10,
    lastChecked: '23 Dec 2026 · 16:42 CET',
  });

  const [draft, setDraft] = useState<ApplicationDraft>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        return { ...EMPTY_DRAFT, ...(JSON.parse(saved) as Partial<ApplicationDraft>) };
      }
    } catch {
      // Ignore storage parsing issues and start fresh.
    }
    return EMPTY_DRAFT;
  });

  const [cookiePreferences, setCookiePreferences] = useState<CookiePreferences>(() => {
    try {
      const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CookiePreferences;
      }
    } catch {
      // Ignore storage errors.
    }
    return {
      necessary: true,
      functional: false,
      analytics: false,
      consentRecorded: false,
    };
  });

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const updateDraft = (updates: Partial<ApplicationDraft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors.
      }
      const now = new Date();
      setLastSavedAt(
        now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      );
      return next;
    });
  };

  const resetDraft = () => {
    setDraft(EMPTY_DRAFT);
    setLastSavedAt(null);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const calculateFee = (typeLabel: string, priority: ApplicationDraft['priority']): number => {
    const base = APPLICATION_TYPES.find((item) => item.label === typeLabel)?.feeEur ?? 185;
    if (priority === 'Priority') return base + 40;
    if (priority === 'Express') return base + 60;
    return base;
  };

  const submitDraftApplication = (): ApplicationRecord => {
    const refNumber = generateReferenceNumber();
    const txRef = generateTransactionRef(draft.paymentMethod);
    const fee = calculateFee(draft.applicationType, draft.priority);
    const timestamp = '24 Dec 2026 · 10:15';
    const shortDate = '2026-12-24';

    const newApp: ApplicationRecord = {
      id: `app-${Date.now()}`,
      referenceNumber: refNumber,
      customerId: activeUser.id,
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      country: draft.country,
      companyName: draft.companyName.trim() || 'Independent Applicant',
      dateOfBirth: draft.dateOfBirth,
      applicationType: draft.applicationType,
      preferredDate: draft.preferredDate,
      priority: draft.priority,
      serviceFeeEur: fee,
      notes: draft.notes.trim(),
      consentAccuracy: draft.consentAccuracy,
      consentTransfer: draft.consentTransfer,
      files: draft.files,
      status: 'processing',
      paymentStatus: 'pending',
      paymentMethod: draft.paymentMethod,
      transactionRef: txRef,
      createdAt: `${shortDate} 10:15`,
      submittedAt: `${shortDate} 10:15`,
      updatedAt: `${shortDate} 10:15`,
      integrationResponseCode: '202 Accepted (Simulated)',
      integrationResponseSummary:
        'Application validated locally and queued in the mock external integration sandbox.',
      adminNotes: [],
      timeline: [
        {
          id: `t-${Date.now()}-1`,
          title: 'Application submitted',
          description: `Reference ${refNumber} created via guided intake form.`,
          timestamp,
          state: 'completed',
        },
        {
          id: `t-${Date.now()}-2`,
          title: 'Payment preview pending',
          description: `Complete the ${draft.paymentMethod} demonstration step to simulate settlement.`,
          timestamp,
          state: 'warning',
        },
        {
          id: `t-${Date.now()}-3`,
          title: 'Queued for authorized transfer preview',
          description: 'Mapped payload prepared for partner sandbox.',
          timestamp,
          state: 'active',
        },
        {
          id: `t-${Date.now()}-4`,
          title: 'Final confirmation',
          description: 'Receipt generated once mock review finishes.',
          timestamp: 'Pending',
          state: 'upcoming',
        },
      ],
    };

    const newPayment: PaymentRecord = {
      id: `pay-${Date.now()}`,
      transactionRef: txRef,
      applicationId: newApp.id,
      referenceNumber: refNumber,
      customerName: newApp.fullName,
      customerEmail: newApp.email,
      method: draft.paymentMethod,
      amountEur: fee,
      feeEur: draft.paymentMethod === 'Wise' ? 1.55 : Number((fee * 0.029).toFixed(2)),
      status: 'pending',
      date: shortDate,
      description: `${draft.applicationType} · ${draft.priority}`,
    };

    const newLog: IntegrationLogRecord = {
      id: `log-${Date.now()}`,
      timestamp: `${shortDate} 10:15:08`,
      requestId: `req_mock_${Math.random().toString(36).slice(2, 8)}`,
      referenceNumber: refNumber,
      endpointLabel: 'POST /sandbox/v1/applications',
      status: 'queued',
      httpCode: 202,
      durationMs: 284,
      retryCount: 0,
      retryHistory: [],
    };

    const newNotification: AppNotification = {
      id: `notif-${Date.now()}`,
      title: `Application ${refNumber} received`,
      message: 'Your submission is now in the processing preview queue.',
      timestamp: 'Just now',
      read: false,
      category: 'status',
      relatedRef: refNumber,
    };

    setApplications((prev) => [newApp, ...prev]);
    setPayments((prev) => [newPayment, ...prev]);
    setIntegrationLogs((prev) => [newLog, ...prev]);
    setNotifications((prev) => [newNotification, ...prev]);
    resetDraft();
    showToast(`Application ${refNumber} created in demo mode.`);
    return newApp;
  };

  const updateApplicationStatus = (id: string, status: SubmissionStatus, note?: string) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== id) return app;
        const nextTimeline = [
          ...app.timeline.map((item) =>
            item.state === 'active' ? { ...item, state: 'completed' as const } : item,
          ),
          {
            id: `t-${Date.now()}`,
            title: `Status updated: ${status.replace(/_/g, ' ')}`,
            description: note || 'Updated manually in the prototype status console.',
            timestamp: 'Just now',
            state:
              status === 'failed'
                ? ('error' as const)
                : status === 'requires_attention'
                  ? ('warning' as const)
                  : ('active' as const),
          },
        ];
        return {
          ...app,
          status,
          updatedAt: '2026-12-24 10:20',
          errorMessage:
            status === 'failed'
              ? note || 'Simulated HTTP 504 timeout from mock external platform.'
              : status === 'requires_attention'
                ? note || 'Additional supporting document requested before dispatch.'
                : undefined,
          timeline: nextTimeline,
        };
      }),
    );
    showToast('Submission status updated.');
  };

  const addAdminNote = (id: string, note: string) => {
    const trimmed = note.trim();
    if (!trimmed) return;
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, adminNotes: [trimmed, ...app.adminNotes] } : app,
      ),
    );
    showToast('Note added to application record.');
  };

  const retrySubmission = (id: string) => {
    const target = applications.find((item) => item.id === id);
    if (!target) return;

    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status: 'submitted',
              errorMessage: undefined,
              integrationResponseCode: '200 OK (Simulated Retry)',
              integrationResponseSummary:
                'Mock retry succeeded. All mapped fields acknowledged by sandbox endpoint.',
              updatedAt: '2026-12-24 10:22',
              timeline: [
                ...app.timeline.map((t) => ({
                  ...t,
                  state: t.state === 'error' ? ('completed' as const) : t.state,
                })),
                {
                  id: `t-${Date.now()}`,
                  title: 'Retry succeeded (Simulated)',
                  description: 'Mock external platform accepted payload on retry attempt.',
                  timestamp: 'Just now',
                  state: 'completed',
                },
              ],
            }
          : app,
      ),
    );

    const retryLog: IntegrationLogRecord = {
      id: `log-${Date.now()}`,
      timestamp: '2026-12-24 10:22:14',
      requestId: `req_retry_${Math.random().toString(36).slice(2, 8)}`,
      referenceNumber: target.referenceNumber,
      endpointLabel: 'POST /sandbox/v1/applications',
      status: 'delivered',
      httpCode: 200,
      durationMs: 362,
      retryCount: 1,
      retryHistory: [
        { attempt: 1, timestamp: 'Just now', outcome: '200 OK (Simulated)' },
      ],
    };
    setIntegrationLogs((prev) => [retryLog, ...prev]);
    showToast(`Retry completed for ${target.referenceNumber} (simulated).`);
  };

  const updatePaymentSimulation = (
    referenceNumber: string,
    method: PaymentMethod,
    nextStatus: PaymentStatus,
  ): PaymentRecord | null => {
    const txRef = generateTransactionRef(method);
    const matchingApp = applications.find((a) => a.referenceNumber === referenceNumber);

    setApplications((prev) =>
      prev.map((app) =>
        app.referenceNumber === referenceNumber
          ? { ...app, paymentMethod: method, paymentStatus: nextStatus, transactionRef: txRef }
          : app,
      ),
    );

    const existing = payments.find((p) => p.referenceNumber === referenceNumber);
    let updatedRecord: PaymentRecord | null = null;

    if (existing) {
      updatedRecord = {
        ...existing,
        method,
        status: nextStatus,
        transactionRef: txRef,
        feeEur: method === 'Wise' ? 1.55 : Number((existing.amountEur * 0.029).toFixed(2)),
        date: '2026-12-24',
      };
      setPayments((prev) =>
        prev.map((p) => (p.referenceNumber === referenceNumber ? updatedRecord! : p)),
      );
    } else if (matchingApp) {
      updatedRecord = {
        id: `pay-${Date.now()}`,
        transactionRef: txRef,
        applicationId: matchingApp.id,
        referenceNumber,
        customerName: matchingApp.fullName,
        customerEmail: matchingApp.email,
        method,
        amountEur: matchingApp.serviceFeeEur,
        feeEur: method === 'Wise' ? 1.55 : Number((matchingApp.serviceFeeEur * 0.029).toFixed(2)),
        status: nextStatus,
        date: '2026-12-24',
        description: `${matchingApp.applicationType} · ${matchingApp.priority}`,
      };
      setPayments((prev) => [updatedRecord!, ...prev]);
    }

    showToast(`Demo payment preview updated to ${nextStatus}.`);
    return updatedRecord;
  };

  const toggleFieldMapping = (id: string) => {
    setFieldMappings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
    );
  };

  const updateFieldMapping = (id: string, updates: Partial<FieldMappingItem>) => {
    setFieldMappings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  };

  const addFieldMapping = (mapping: Omit<FieldMappingItem, 'id'>) => {
    setFieldMappings((prev) => [...prev, { ...mapping, id: `map-${Date.now()}` }]);
    showToast('Field mapping row added.');
  };

  const updateIntegrationSettings = (updates: Partial<IntegrationSettingsState>) => {
    setIntegrationSettings((prev) => ({
      ...prev,
      ...updates,
      lastChecked: '24 Dec 2026 · 10:25 CET',
    }));
    showToast('Integration preview configuration saved.');
  };

  const updateActiveUser = (updates: Partial<CustomerProfile>) => {
    setActiveUser((prev) => {
      const next = { ...prev, ...updates };
      setCustomers((list) => list.map((c) => (c.id === next.id ? next : c)));
      return next;
    });
    showToast('Profile preferences updated.');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const saveCookiePreferences = (prefs: Pick<CookiePreferences, 'functional' | 'analytics'>) => {
    const next: CookiePreferences = {
      necessary: true,
      functional: prefs.functional,
      analytics: prefs.analytics,
      consentRecorded: true,
      updatedAt: '2026-12-24',
    };
    setCookiePreferences(next);
    setCookieModalOpen(false);
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
    showToast('Cookie preferences saved.');
  };

  const submitGdprRequest = (
    type: GdprRequestRecord['type'],
    requesterEmail: string,
    details: string,
  ): GdprRequestRecord => {
    const record: GdprRequestRecord = {
      id: `gdpr-${Math.floor(200 + Math.random() * 799)}`,
      type,
      requesterEmail,
      details,
      status: 'received',
      submittedAt: '2026-12-24',
    };
    setGdprRequests((prev) => [record, ...prev]);
    showToast(`Data ${type} request logged (demo).`);
    return record;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        activeUser,
        updateActiveUser,
        applications,
        payments,
        integrationLogs,
        fieldMappings,
        customers,
        notifications,
        gdprRequests,
        draft,
        lastSavedAt,
        updateDraft,
        resetDraft,
        submitDraftApplication,
        updateApplicationStatus,
        addAdminNote,
        retrySubmission,
        updatePaymentSimulation,
        toggleFieldMapping,
        updateFieldMapping,
        addFieldMapping,
        integrationSettings,
        updateIntegrationSettings,
        markNotificationRead,
        markAllNotificationsRead,
        cookiePreferences,
        saveCookiePreferences,
        cookieModalOpen,
        setCookieModalOpen,
        submitGdprRequest,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return context;
}
