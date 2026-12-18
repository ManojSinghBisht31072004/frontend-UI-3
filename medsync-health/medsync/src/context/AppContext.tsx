import { createContext, useContext, useState, type ReactNode } from 'react';
import {
  INITIAL_ALERT_HISTORY,
  INITIAL_ALERT_RULES,
  INITIAL_ERROR_LOGS,
  INITIAL_INTEGRATIONS,
  INITIAL_SCHEDULING_PROVIDERS,
  type SchedulingProviderConfig,
} from '@/data/adminData';
import { INITIAL_TEST_CASES, type SampleTestCase } from '@/data/architectureData';
import { DOCTORS } from '@/data/doctors';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_DOCUMENTS,
  INITIAL_LAB_RESULTS,
  INITIAL_PATIENT_PROFILE,
  INITIAL_PRESCRIPTIONS,
  INITIAL_TRANSACTIONS,
} from '@/data/patientData';
import type {
  AlertEvent,
  AlertRule,
  Appointment,
  IntegrationItem,
  LabResult,
  MedicalDocument,
  PatientProfile,
  PaymentTransaction,
  Prescription,
  SyncErrorLog,
  UserRole,
  VisitType,
} from '@/types/healthcare';

interface BookingDraft {
  doctorId: string;
  visitType: VisitType;
  date: string;
  timeSlot: string;
  reason: string;
}

interface ToastMessage {
  id: string;
  title: string;
  tone: 'success' | 'error' | 'info';
}

interface AppContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  patientProfile: PatientProfile;
  updatePatientProfile: (patch: Partial<PatientProfile>) => void;
  appointments: Appointment[];
  createAppointment: (input: {
    doctorId: string;
    visitType: VisitType;
    date: string;
    timeSlot: string;
    reason: string;
    simulateSyncFailure?: boolean;
  }) => Appointment;
  cancelAppointment: (id: string) => void;
  payAppointmentCopay: (appointmentId: string, simulateDecline?: boolean) => boolean;
  labResults: LabResult[];
  prescriptions: Prescription[];
  requestPrescriptionRefill: (id: string) => void;
  documents: MedicalDocument[];
  uploadDocument: (fileName: string, category: MedicalDocument['category'], sizeLabel: string) => void;
  transactions: PaymentTransaction[];
  integrations: IntegrationItem[];
  toggleIntegrationConnection: (id: string) => void;
  testIntegrationConnection: (id: string) => void;
  schedulingProviders: SchedulingProviderConfig[];
  retryProviderSync: (id: string) => void;
  errorLogs: SyncErrorLog[];
  retryErrorLog: (id: string) => void;
  resolveErrorLog: (id: string) => void;
  simulateFailedSyncEvent: () => void;
  alertRules: AlertRule[];
  toggleAlertRule: (id: string) => void;
  alertHistory: AlertEvent[];
  acknowledgeAlert: (id: string) => void;
  testCases: SampleTestCase[];
  runHandoverTestCase: (id: string) => void;
  bookingDraft: BookingDraft;
  setBookingDraft: (draft: Partial<BookingDraft>) => void;
  lastConfirmationId: string | null;
  toast: ToastMessage | null;
  showToast: (title: string, tone?: 'success' | 'error' | 'info') => void;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('patient');
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(INITIAL_PATIENT_PROFILE);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [labResults] = useState<LabResult[]>(INITIAL_LAB_RESULTS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);
  const [documents, setDocuments] = useState<MedicalDocument[]>(INITIAL_DOCUMENTS);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(INITIAL_TRANSACTIONS);
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(INITIAL_INTEGRATIONS);
  const [schedulingProviders, setSchedulingProviders] =
    useState<SchedulingProviderConfig[]>(INITIAL_SCHEDULING_PROVIDERS);
  const [errorLogs, setErrorLogs] = useState<SyncErrorLog[]>(INITIAL_ERROR_LOGS);
  const [alertRules, setAlertRules] = useState<AlertRule[]>(INITIAL_ALERT_RULES);
  const [alertHistory, setAlertHistory] = useState<AlertEvent[]>(INITIAL_ALERT_HISTORY);
  const [testCases, setTestCases] = useState<SampleTestCase[]>(INITIAL_TEST_CASES);
  const [lastConfirmationId, setLastConfirmationId] = useState<string | null>('apt-1001');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [bookingDraft, setBookingDraftState] = useState<BookingDraft>({
    doctorId: 'dr-sarah-lin',
    visitType: 'Video Visit',
    date: '2026-12-18',
    timeSlot: '3:15 PM',
    reason: 'Preventive care & recent lab review',
  });

  const showToast = (title: string, tone: 'success' | 'error' | 'info' = 'success') => {
    const id = String(Date.now());
    setToast({ id, title, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 4200);
  };

  const dismissToast = () => setToast(null);

  const setBookingDraft = (draft: Partial<BookingDraft>) => {
    setBookingDraftState((prev) => ({ ...prev, ...draft }));
  };

  const updatePatientProfile = (patch: Partial<PatientProfile>) => {
    setPatientProfile((prev) => ({ ...prev, ...patch }));
    showToast('Patient profile updated in prototype session.');
  };

  const createAppointment: AppContextValue['createAppointment'] = ({
    doctorId,
    visitType,
    date,
    timeSlot,
    reason,
    simulateSyncFailure = false,
  }) => {
    const doctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];
    const id = `apt-${Math.floor(1100 + Math.random() * 8800)}`;
    const confirmationCode = `MS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newApt: Appointment = {
      id,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      doctorAvatar: doctor.avatar,
      visitType,
      date,
      timeSlot,
      status: simulateSyncFailure ? 'Pending Sync' : 'Confirmed',
      syncProvider: `${doctor.ehrSystem} (Demo)`,
      syncState: simulateSyncFailure ? 'Failed' : 'Synced',
      copayAmount: doctor.copayEstimate,
      paymentStatus: 'Pending',
      reason: reason.trim() || 'General medical consultation',
      confirmationCode,
    };

    setAppointments((prev) => [newApt, ...prev]);
    setLastConfirmationId(id);

    if (simulateSyncFailure) {
      const errId = `ERR-2026-${Math.floor(410 + Math.random() * 500)}`;
      setErrorLogs((prev) => [
        {
          id: errId,
          integrationName: `${doctor.ehrSystem} (Demo)`,
          category: 'Scheduling Sync',
          timestamp: 'Just now',
          httpStatus: 504,
          message: `Simulated EHR appointment sync timeout for ${confirmationCode}.`,
          retryStatus: 'Pending Retry',
          resolved: false,
          payloadPreview: `{ "appointmentId": "${id}", "doctorId": "${doctor.id}", "slot": "${date} ${timeSlot}" }`,
        },
        ...prev,
      ]);
      setAlertHistory((prev) => [
        {
          id: `ALR-${Math.floor(100 + Math.random() * 90)}`,
          title: `Failed scheduling sync for ${confirmationCode} (${errId})`,
          severity: 'Critical',
          timestamp: 'Just now',
          channel: 'Email + Console',
          acknowledged: false,
        },
        ...prev,
      ]);
      showToast('Appointment created locally; simulated EHR sync failed and logged for admin retry.', 'error');
    } else {
      showToast(`Appointment ${confirmationCode} confirmed with ${doctor.name}.`);
    }

    return newApt;
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: 'Cancelled' } : apt))
    );
    showToast('Appointment cancelled in demo schedule.', 'info');
  };

  const payAppointmentCopay = (appointmentId: string, simulateDecline = false) => {
    const target = appointments.find((a) => a.id === appointmentId);
    const amount = target?.copayAmount ?? 25;
    const desc = target
      ? `${target.visitType} Copay — ${target.doctorName}`
      : 'Consultation Copay (Demo)';

    if (simulateDecline) {
      const errId = `ERR-2026-${Math.floor(500 + Math.random() * 400)}`;
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          date: 'Just now',
          description: desc,
          patientName: patientProfile.fullName.replace(' (Sample Patient)', ''),
          amount,
          method: 'Visa •••• 0002 (Test Decline)',
          status: 'Failed',
          stripeIntentId: `pi_demo_declined_${Math.floor(1000 + Math.random() * 8999)}`,
          webhookStatus: 'Failed (502)',
          invoiceNumber: `INV-2026-${Math.floor(4500 + Math.random() * 400)}`,
        },
        ...prev,
      ]);
      setErrorLogs((prev) => [
        {
          id: errId,
          integrationName: 'Stripe Billing & Webhooks',
          category: 'Payment Failure',
          timestamp: 'Just now',
          httpStatus: 402,
          message: `Simulated Stripe Checkout decline for ${desc}.`,
          retryStatus: 'Pending Retry',
          resolved: false,
          payloadPreview: `{ "event": "charge.failed", "amount": ${amount * 100}, "currency": "usd" }`,
        },
        ...prev,
      ]);
      showToast('Simulated payment declined and logged to Admin Error Monitoring.', 'error');
      return false;
    }

    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointmentId ? { ...apt, paymentStatus: 'Paid' } : apt))
    );
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        date: 'Just now',
        description: desc,
        patientName: patientProfile.fullName.replace(' (Sample Patient)', ''),
        amount,
        method: 'Visa •••• 4242 (Test)',
        status: 'Succeeded',
        stripeIntentId: `pi_demo_${Math.floor(10000 + Math.random() * 89999)}`,
        webhookStatus: 'Delivered (200)',
        invoiceNumber: `INV-2026-${Math.floor(4500 + Math.random() * 400)}`,
      },
      ...prev,
    ]);
    showToast(`Simulated $${amount} payment succeeded. Invoice receipt generated.`);
    return true;
  };

  const requestPrescriptionRefill = (id: string) => {
    setPrescriptions((prev) =>
      prev.map((rx) => (rx.id === id ? { ...rx, status: 'Refill Requested' } : rx))
    );
    showToast('Prescription refill request submitted via e-Rx demo workflow.');
  };

  const uploadDocument = (
    fileName: string,
    category: MedicalDocument['category'],
    sizeLabel: string
  ) => {
    setDocuments((prev) => [
      {
        id: `doc-${Date.now()}`,
        title: fileName,
        category,
        uploadedAt: 'Just now',
        fileSize: sizeLabel,
        status: 'Uploaded (Demo)',
      },
      ...prev,
    ]);
    showToast(`${fileName} added to demo document vault.`);
  };

  const toggleIntegrationConnection = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              connected: !item.connected,
              lastSync: !item.connected ? 'Just now' : item.lastSync,
              statusNote: !item.connected
                ? 'Demo connection restored.'
                : 'Manually paused in prototype console.',
            }
          : item
      )
    );
    showToast('Integration connection state updated (demo).', 'info');
  };

  const testIntegrationConnection = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              connected: true,
              lastSync: 'Just now',
              latencyMs: Math.floor(85 + Math.random() * 90),
              statusNote: 'Simulated health probe returned HTTP 200 OK.',
            }
          : item
      )
    );
    showToast('Simulated connection test passed (HTTP 200 OK).');
  };

  const retryProviderSync = (id: string) => {
    setSchedulingProviders((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              connected: true,
              lastSuccessfulSync: 'Just now',
              failedSyncCount: 0,
              responseStatus: '200 OK (Synced)',
            }
          : p
      )
    );
    showToast('Provider synchronization retried and succeeded (demo).');
  };

  const retryErrorLog = (id: string) => {
    setErrorLogs((prev) =>
      prev.map((err) =>
        err.id === id
          ? { ...err, retryStatus: 'Resolved', resolved: true }
          : err
      )
    );
    showToast(`Retry for ${id} completed successfully.`);
  };

  const resolveErrorLog = (id: string) => {
    setErrorLogs((prev) =>
      prev.map((err) =>
        err.id === id ? { ...err, resolved: true, retryStatus: 'Resolved' } : err
      )
    );
    showToast(`Marked ${id} as resolved.`, 'info');
  };

  const simulateFailedSyncEvent = () => {
    const errId = `ERR-2026-${Math.floor(600 + Math.random() * 350)}`;
    setErrorLogs((prev) => [
      {
        id: errId,
        integrationName: 'Epic Systems (Demo)',
        category: 'API Failure',
        timestamp: 'Just now',
        httpStatus: 502,
        message: 'Simulated gateway timeout while polling FHIR Appointment resource.',
        retryStatus: 'Pending Retry',
        resolved: false,
        payloadPreview: `{ "eventId": "${errId}", "endpoint": "/fhir/R4/Appointment", "status": 502 }`,
      },
      ...prev,
    ]);
    setAlertHistory((prev) => [
      {
        id: `ALR-${Math.floor(200 + Math.random() * 80)}`,
        title: `Simulated API sync failure (${errId}) triggered alert`,
        severity: 'Critical',
        timestamp: 'Just now',
        channel: 'Email + Console',
        acknowledged: false,
      },
      ...prev,
    ]);
    showToast(`Simulated sync error ${errId} logged and alert dispatched.`, 'error');
  };

  const toggleAlertRule = (id: string) => {
    setAlertRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
    showToast('Alert notification preference updated.', 'info');
  };

  const acknowledgeAlert = (id: string) => {
    setAlertHistory((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a))
    );
    showToast('Alert acknowledged.');
  };

  const runHandoverTestCase = (id: string) => {
    setTestCases((prev) =>
      prev.map((tc) =>
        tc.id === id ? { ...tc, status: 'Pass', lastRun: 'Just now' } : tc
      )
    );
    showToast(`Sample verification ${id} passed.`);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        patientProfile,
        updatePatientProfile,
        appointments,
        createAppointment,
        cancelAppointment,
        payAppointmentCopay,
        labResults,
        prescriptions,
        requestPrescriptionRefill,
        documents,
        uploadDocument,
        transactions,
        integrations,
        toggleIntegrationConnection,
        testIntegrationConnection,
        schedulingProviders,
        retryProviderSync,
        errorLogs,
        retryErrorLog,
        resolveErrorLog,
        simulateFailedSyncEvent,
        alertRules,
        toggleAlertRule,
        alertHistory,
        acknowledgeAlert,
        testCases,
        runHandoverTestCase,
        bookingDraft,
        setBookingDraft,
        lastConfirmationId,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
