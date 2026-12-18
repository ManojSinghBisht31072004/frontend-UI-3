import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_ACCOUNTS,
  INITIAL_API_ENDPOINTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BENEFICIARIES,
  INITIAL_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SESSIONS,
  INITIAL_TRANSACTIONS,
  INITIAL_TRANSFERS,
} from '@/data/mockFinanceData';
import {
  ActiveSession,
  ApiEndpointConfig,
  AuditLogEvent,
  BankAccount,
  Beneficiary,
  Customer,
  DateRangeOption,
  NotificationItem,
  PaymentMethod,
  Transaction,
  TransferRecord,
  UserRole,
} from '@/types/finance';

export interface ToastMessage {
  id: string;
  title: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface FinexaContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  dateRange: DateRangeOption;
  setDateRange: (range: DateRangeOption) => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  transactions: Transaction[];
  accounts: BankAccount[];
  beneficiaries: Beneficiary[];
  transfers: TransferRecord[];
  customers: Customer[];
  auditLogs: AuditLogEvent[];
  sessions: ActiveSession[];
  apiEndpoints: ApiEndpointConfig[];
  notifications: NotificationItem[];
  selectedCustomerId: string;
  setSelectedCustomerId: (id: string) => void;
  toasts: ToastMessage[];
  pushToast: (title: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  approveTransaction: (txId: string) => void;
  flagTransaction: (txId: string) => void;
  retryTransaction: (txId: string) => void;
  createPayment: (payload: {
    customerName: string;
    customerId: string;
    amount: number;
    currency: 'USD' | 'EUR' | 'GBP';
    method: PaymentMethod;
    direction: 'Incoming' | 'Outgoing';
  }) => void;
  createTransfer: (payload: {
    fromAccount: string;
    toLabel: string;
    type: 'Internal' | 'Beneficiary Wire';
    amount: number;
    currency: 'USD' | 'EUR' | 'GBP';
    rail: PaymentMethod;
    memo: string;
  }) => void;
  addBeneficiary: (beneficiary: Omit<Beneficiary, 'id' | 'verified'>) => void;
  revokeSession: (sessionId: string) => void;
  testApiEndpoint: (endpointId: string) => void;
  markAllNotificationsRead: () => void;
}

const FinexaContext = createContext<FinexaContextValue | null>(null);

export function FinexaProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>('Administrator');
  const [dateRange, setDateRange] = useState<DateRangeOption>('30d');
  const [globalSearch, setGlobalSearch] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [accounts, setAccounts] = useState<BankAccount[]>(INITIAL_ACCOUNTS);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(INITIAL_BENEFICIARIES);
  const [transfers, setTransfers] = useState<TransferRecord[]>(INITIAL_TRANSFERS);
  const [customers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEvent[]>(INITIAL_AUDIT_LOGS);
  const [sessions, setSessions] = useState<ActiveSession[]>(INITIAL_SESSIONS);
  const [apiEndpoints, setApiEndpoints] = useState<ApiEndpointConfig[]>(INITIAL_API_ENDPOINTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(INITIAL_CUSTOMERS[0].id);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = (title: string, type: ToastMessage['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const appendAuditLog = (
    action: string,
    category: AuditLogEvent['category'],
    resource: string,
    status: AuditLogEvent['status'] = 'Success'
  ) => {
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const newLog: AuditLogEvent = {
      id: `LOG-${Math.floor(8850 + Math.random() * 900)}`,
      timestamp: now,
      actor: 'Manoj Kumar',
      actorRole: role,
      category,
      action,
      resource,
      ipAddress: '172.58.140.22',
      status,
      requestId: `req_${Math.random().toString(36).slice(2, 11)}`,
      payloadSummary: JSON.stringify({ actorRole: role, resource, action }),
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const setRole = (nextRole: UserRole) => {
    setRoleState(nextRole);
    pushToast(`Switched active workspace role to ${nextRole}`, 'info');
    appendAuditLog(`Switched simulated RBAC role to ${nextRole}`, 'User Action', 'auth/role');
  };

  const approveTransaction = (txId: string) => {
    if (role === 'Read-only Viewer') {
      pushToast('Read-only Viewer cannot approve transactions.', 'error');
      return;
    }
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === txId
          ? {
              ...tx,
              status: 'Completed',
              flaggedReason: undefined,
              timeline: [
                ...tx.timeline.slice(0, 2),
                {
                  label: 'Approved & Settled',
                  timestamp: 'Just now',
                  state: 'done',
                  detail: `Approved by ${role}`,
                },
              ],
            }
          : tx
      )
    );
    appendAuditLog(`Approved transaction #${txId}`, 'Transaction Event', `tx/${txId}`);
    pushToast(`Transaction #${txId} approved and settled.`, 'success');
  };

  const flagTransaction = (txId: string) => {
    if (role === 'Read-only Viewer') {
      pushToast('Read-only Viewer cannot modify transaction holds.', 'error');
      return;
    }
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === txId
          ? {
              ...tx,
              status: 'Pending',
              flaggedReason: 'Manually held by operations for secondary compliance review.',
            }
          : tx
      )
    );
    appendAuditLog(`Placed compliance hold on #${txId}`, 'Transaction Event', `tx/${txId}`, 'Warning');
    pushToast(`Transaction #${txId} placed on compliance hold.`, 'warning');
  };

  const retryTransaction = (txId: string) => {
    if (role === 'Read-only Viewer') {
      pushToast('Read-only Viewer cannot retry payments.', 'error');
      return;
    }
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === txId
          ? {
              ...tx,
              status: 'Processing',
              errorDetail: undefined,
              apiResponseCode: 202,
              timeline: [
                ...tx.timeline,
                {
                  label: 'Retry Queued',
                  timestamp: 'Just now',
                  state: 'current',
                  detail: 'Resubmitted via payment rail',
                },
              ],
            }
          : tx
      )
    );
    appendAuditLog(`Retried failed payment #${txId}`, 'Transaction Event', `tx/${txId}`);
    pushToast(`Payment #${txId} queued for retry.`, 'info');
  };

  const createPayment: FinexaContextValue['createPayment'] = ({
    customerName,
    customerId,
    amount,
    currency,
    method,
    direction,
  }) => {
    const newId = `TX-${Math.floor(98430 + Math.random() * 500)}`;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const newTx: Transaction = {
      id: newId,
      reference: `FX-20261216-${newId.slice(3)}`,
      counterparty:
        direction === 'Incoming'
          ? `${customerName} → Finexa Operating`
          : `Finexa Operating → ${customerName}`,
      customerId,
      customerName,
      customerEmail: 'operations@finexa.example',
      direction,
      amount,
      currency,
      method,
      date: '2026-12-16',
      time: nowTime,
      status: method === 'FedNow' || method === 'Card' ? 'Completed' : 'Processing',
      fee: Number((amount * 0.0005).toFixed(2)),
      apiResponseCode: 200,
      apiLatencyMs: 115,
      apiSummary: `POST /v1/payments · ${method} instruction accepted.`,
      timeline: [
        { label: 'Payment Created', timestamp: nowTime, state: 'done', detail: `Submitted by ${role}` },
        {
          label: 'Rail Dispatch',
          timestamp: nowTime,
          state: method === 'FedNow' || method === 'Card' ? 'done' : 'current',
          detail: `Routed via ${method}`,
        },
      ],
      relatedEvents: [`EVT-${Math.floor(45000 + Math.random() * 500)} Payment created`],
    };
    setTransactions((prev) => [newTx, ...prev]);
    appendAuditLog(`Created ${direction.toLowerCase()} payment #${newId} (${method})`, 'Transaction Event', `tx/${newId}`);
    pushToast(`Payment #${newId} submitted via ${method}.`, 'success');
  };

  const createTransfer: FinexaContextValue['createTransfer'] = ({
    fromAccount,
    toLabel,
    type,
    amount,
    currency,
    rail,
    memo,
  }) => {
    const id = `TRF-${Math.floor(5020 + Math.random() * 500)}`;
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const record: TransferRecord = {
      id,
      fromAccount,
      toLabel,
      type,
      amount,
      currency,
      rail,
      date: now,
      status: type === 'Internal' ? 'Completed' : 'Processing',
      memo: memo || 'Treasury liquidity transfer',
    };
    setTransfers((prev) => [record, ...prev]);

    setAccounts((prev) =>
      prev.map((acc) => {
        if (fromAccount.includes(acc.accountNumber)) {
          return {
            ...acc,
            balance: Math.max(0, acc.balance - amount),
            availableBalance: Math.max(0, acc.availableBalance - amount),
          };
        }
        if (type === 'Internal' && toLabel.includes(acc.accountNumber)) {
          return {
            ...acc,
            balance: acc.balance + amount,
            availableBalance: acc.availableBalance + amount,
          };
        }
        return acc;
      })
    );

    appendAuditLog(`Initiated ${type} #${id} (${rail})`, 'Transaction Event', `transfers/${id}`);
    pushToast(`Transfer #${id} initiated.`, 'success');
  };

  const addBeneficiary: FinexaContextValue['addBeneficiary'] = (beneficiary) => {
    const next: Beneficiary = {
      ...beneficiary,
      id: `BEN-0${beneficiaries.length + 1}`,
      verified: true,
    };
    setBeneficiaries((prev) => [next, ...prev]);
    appendAuditLog(`Verified new beneficiary ${beneficiary.name}`, 'User Action', `beneficiaries/${next.id}`);
    pushToast(`Beneficiary ${beneficiary.name} added.`, 'success');
  };

  const revokeSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    appendAuditLog(`Revoked active session ${sessionId}`, 'Login Event', `auth/sessions/${sessionId}`);
    pushToast('Session terminated.', 'info');
  };

  const testApiEndpoint = (endpointId: string) => {
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC';
    setApiEndpoints((prev) =>
      prev.map((ep) =>
        ep.id === endpointId
          ? {
              ...ep,
              status: 'Connected',
              lastSuccessfulRequest: now,
              avgLatencyMs: Math.floor(85 + Math.random() * 60),
            }
          : ep
      )
    );
    appendAuditLog(`Tested API endpoint connection (${endpointId})`, 'API Event', `settings/api/${endpointId}`);
    pushToast('API health check returned 200 OK.', 'success');
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <FinexaContext.Provider
      value={{
        role,
        setRole,
        dateRange,
        setDateRange,
        globalSearch,
        setGlobalSearch,
        transactions,
        accounts,
        beneficiaries,
        transfers,
        customers,
        auditLogs,
        sessions,
        apiEndpoints,
        notifications,
        selectedCustomerId,
        setSelectedCustomerId,
        toasts,
        pushToast,
        dismissToast,
        approveTransaction,
        flagTransaction,
        retryTransaction,
        createPayment,
        createTransfer,
        addBeneficiary,
        revokeSession,
        testApiEndpoint,
        markAllNotificationsRead,
      }}
    >
      {children}
    </FinexaContext.Provider>
  );
}

export function useFinexaStore() {
  const ctx = useContext(FinexaContext);
  if (!ctx) {
    throw new Error('useFinexaStore must be used inside FinexaProvider');
  }
  return ctx;
}
