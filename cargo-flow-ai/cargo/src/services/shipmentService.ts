import { INITIAL_SHIPMENTS } from '@/data/mockData';
import { readStorage, writeStorage } from '@/services/storage';
import type { Shipment, ShipmentStatus } from '@/types/logistics';

const STORAGE_KEY = 'shipments';

export const shipmentService = {
  getAll(): Shipment[] {
    return readStorage<Shipment[]>(STORAGE_KEY, INITIAL_SHIPMENTS);
  },

  saveAll(shipments: Shipment[]): Shipment[] {
    writeStorage(STORAGE_KEY, shipments);
    return shipments;
  },

  updateStatus(shipmentId: string, status: ShipmentStatus): Shipment[] {
    const updated = this.getAll().map((s) =>
      s.id === shipmentId
        ? {
            ...s,
            status,
            progress: status === 'Delivered' ? 100 : s.progress,
          }
        : s
    );
    return this.saveAll(updated);
  },

  resolveExceptionsByRef(shipmentRef: string): Shipment[] {
    const updated = this.getAll().map((s) => {
      if (s.reference.toLowerCase() !== shipmentRef.toLowerCase()) return s;
      return {
        ...s,
        exceptions: [],
        status: s.status === 'Exception' ? ('In Transit' as ShipmentStatus) : s.status,
        events: [
          {
            id: `ev-${Date.now()}`,
            timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
            location: 'CargoFlow Ops Center',
            title: 'Document Approved & Cleared',
            description: 'Operator verified extracted shipping document and cleared validation exception.',
            type: 'success' as const,
          },
          ...s.events,
        ],
      };
    });
    return this.saveAll(updated);
  },
};
