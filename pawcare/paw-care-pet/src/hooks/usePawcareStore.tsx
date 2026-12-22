import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { INITIAL_APPOINTMENTS } from '@/data/appointments';
import { INITIAL_FAQS, INITIAL_SITE_CONTENT, INITIAL_TESTIMONIALS } from '@/data/content';
import { INITIAL_SERVICES } from '@/data/services';
import { INITIAL_VETS } from '@/data/vets';
import type {
  AppointmentRequest,
  AppointmentStatus,
  ContactMessage,
  PawcareState,
  ServiceItem,
  SiteContent,
  Veterinarian,
} from '@/types';
import { generateRequestId, slugify } from '@/utils/format';
import { clearState, loadState, saveState } from '@/utils/storage';

const getDefaultState = (): PawcareState => ({
  appointments: INITIAL_APPOINTMENTS,
  services: INITIAL_SERVICES,
  vets: INITIAL_VETS,
  siteContent: INITIAL_SITE_CONTENT,
  testimonials: INITIAL_TESTIMONIALS,
  faqs: INITIAL_FAQS,
  contactMessages: [],
});

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

interface PawcareContextValue extends PawcareState {
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
  dismissToast: () => void;
  addAppointment: (
    payload: Omit<AppointmentRequest, 'id' | 'createdAt' | 'status'>,
  ) => AppointmentRequest;
  updateAppointmentStatus: (
    id: string,
    status: AppointmentStatus,
    adminNotes?: string,
  ) => void;
  deleteAppointment: (id: string) => void;
  saveService: (service: Omit<ServiceItem, 'id' | 'slug'> & { id?: string }) => void;
  toggleServiceActive: (id: string) => void;
  saveVet: (vet: Omit<Veterinarian, 'id'> & { id?: string }) => void;
  deleteVet: (id: string) => void;
  updateSiteContent: (patch: Partial<SiteContent>) => void;
  updateContactDetails: (patch: Partial<SiteContent['contact']>) => void;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
  resetDemoData: () => void;
}

const PawcareContext = createContext<PawcareContextValue | null>(null);

export function PawcareProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PawcareState>(() => {
    const saved = loadState();
    if (!saved) return getDefaultState();
    return {
      ...getDefaultState(),
      ...saved,
      siteContent: {
        ...INITIAL_SITE_CONTENT,
        ...saved.siteContent,
        contact: {
          ...INITIAL_SITE_CONTENT.contact,
          ...(saved.siteContent?.contact ?? {}),
        },
      },
    };
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ id: Date.now(), text, tone });
  };

  const dismissToast = () => setToast(null);

  const addAppointment: PawcareContextValue['addAppointment'] = (payload) => {
    const newReq: AppointmentRequest = {
      ...payload,
      id: generateRequestId(state.appointments),
      createdAt: new Date().toISOString(),
      status: 'Pending',
    };
    setState((prev) => ({
      ...prev,
      appointments: [newReq, ...prev.appointments],
    }));
    showToast(`Appointment request ${newReq.id} saved.`);
    return newReq;
  };

  const updateAppointmentStatus: PawcareContextValue['updateAppointmentStatus'] = (
    id,
    status,
    adminNotes,
  ) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              adminNotes: adminNotes !== undefined ? adminNotes : item.adminNotes,
            }
          : item,
      ),
    }));
    showToast(`Request ${id} updated to ${status}.`);
  };

  const deleteAppointment = (id: string) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.filter((item) => item.id !== id),
    }));
    showToast(`Request ${id} removed.`, 'info');
  };

  const saveService: PawcareContextValue['saveService'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          services: prev.services.map((srv) =>
            srv.id === input.id
              ? {
                  ...srv,
                  ...input,
                  id: srv.id,
                  slug: slugify(input.title) || srv.slug,
                }
              : srv,
          ),
        };
      }
      const created: ServiceItem = {
        ...input,
        id: `srv-${Date.now()}`,
        slug: slugify(input.title) || `service-${Date.now()}`,
      };
      return {
        ...prev,
        services: [...prev.services, created],
      };
    });
    showToast(input.id ? 'Service updated.' : 'New service added.');
  };

  const toggleServiceActive = (id: string) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.map((srv) =>
        srv.id === id ? { ...srv, active: !srv.active } : srv,
      ),
    }));
    showToast('Service visibility updated.');
  };

  const saveVet: PawcareContextValue['saveVet'] = (input) => {
    setState((prev) => {
      if (input.id) {
        return {
          ...prev,
          vets: prev.vets.map((v) =>
            v.id === input.id ? { ...v, ...input, id: v.id } : v,
          ),
        };
      }
      const created: Veterinarian = {
        ...input,
        id: `vet-${Date.now()}`,
      };
      return {
        ...prev,
        vets: [...prev.vets, created],
      };
    });
    showToast(input.id ? 'Veterinarian profile updated.' : 'Team member added.');
  };

  const deleteVet = (id: string) => {
    setState((prev) => ({
      ...prev,
      vets: prev.vets.filter((v) => v.id !== id),
    }));
    showToast('Team member removed.', 'info');
  };

  const updateSiteContent = (patch: Partial<SiteContent>) => {
    setState((prev) => ({
      ...prev,
      siteContent: { ...prev.siteContent, ...patch },
    }));
    showToast('Website content saved.');
  };

  const updateContactDetails = (patch: Partial<SiteContent['contact']>) => {
    setState((prev) => ({
      ...prev,
      siteContent: {
        ...prev.siteContent,
        contact: { ...prev.siteContent.contact, ...patch },
      },
    }));
    showToast('Clinic contact details updated.');
  };

  const addContactMessage = (msg: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    const entry: ContactMessage = {
      ...msg,
      id: `MSG-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      contactMessages: [entry, ...prev.contactMessages],
    }));
    showToast('Message received in demo inbox.');
  };

  const resetDemoData = () => {
    clearState();
    setState(getDefaultState());
    showToast('Demo data restored to defaults.', 'info');
  };

  return (
    <PawcareContext.Provider
      value={{
        ...state,
        toast,
        showToast,
        dismissToast,
        addAppointment,
        updateAppointmentStatus,
        deleteAppointment,
        saveService,
        toggleServiceActive,
        saveVet,
        deleteVet,
        updateSiteContent,
        updateContactDetails,
        addContactMessage,
        resetDemoData,
      }}
    >
      {children}
    </PawcareContext.Provider>
  );
}

export function usePawcareStore(): PawcareContextValue {
  const ctx = useContext(PawcareContext);
  if (!ctx) {
    throw new Error('usePawcareStore must be used inside PawcareProvider');
  }
  return ctx;
}
