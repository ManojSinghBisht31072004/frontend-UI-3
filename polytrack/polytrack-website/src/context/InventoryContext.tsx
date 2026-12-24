import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_CHURN_ALERTS,
  INITIAL_CUSTOMERS,
  INITIAL_LOST_DEMAND,
} from '../data/demandData';
import { INITIAL_INVENTORY } from '../data/inventoryData';
import {
  INITIAL_IMPORTS,
  INITIAL_LEDGER,
  INITIAL_MOVEMENTS,
  INITIAL_POS,
  INITIAL_RESERVATIONS,
  INITIAL_SALES_ORDERS,
} from '../data/operationsData';
import { INITIAL_WAREHOUSES, ROLES } from '../data/warehouses';
import type {
  BagSizeKg,
  ChurnAlert,
  CustomerProfile,
  ImportShipment,
  InventoryItem,
  LostDemandInquiry,
  PurchaseOrder,
  Reservation,
  RoleMeta,
  SalesOrder,
  StockLedgerEntry,
  StockMovement,
  UserRole,
  Warehouse,
} from '../types/inventory';
import { bagsToMT, getAvailableToSell, mtToBags } from '../utils/calculations';

interface ToastMessage {
  id: string;
  title: string;
  tone: 'success' | 'warning' | 'error';
}

interface InventoryContextValue {
  role: UserRole;
  roleMeta: RoleMeta;
  setRole: (role: UserRole) => void;
  globalSearch: string;
  setGlobalSearch: (value: string) => void;
  selectedTimeframe: 'Last 7 Days' | 'Last 30 Days' | 'Quarter to Date';
  setSelectedTimeframe: (t: 'Last 7 Days' | 'Last 30 Days' | 'Quarter to Date') => void;
  selectedRegion: string;
  setSelectedRegion: (state: string) => void;
  warehouses: Warehouse[];
  inventory: InventoryItem[];
  movements: StockMovement[];
  ledger: StockLedgerEntry[];
  purchaseOrders: PurchaseOrder[];
  imports: ImportShipment[];
  salesOrders: SalesOrder[];
  reservations: Reservation[];
  lostDemand: LostDemandInquiry[];
  customers: CustomerProfile[];
  churnAlerts: ChurnAlert[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (title: string, tone?: 'success' | 'warning' | 'error') => void;
  // Operations
  addWarehouse: (wh: Omit<Warehouse, 'id' | 'utilizedMT' | 'mapX' | 'mapY'>) => void;
  toggleWarehouseStatus: (id: string) => void;
  recordGRN: (params: {
    inventoryId: string;
    bagCount: number;
    bagSizeKg: BagSizeKg;
    damagedBags: number;
    transporter: string;
    vehicleNumber: string;
    lrNumber: string;
  }) => void;
  createTransfer: (params: {
    inventoryId: string;
    destinationWarehouseId: string;
    volumeMT: number;
    transporter: string;
    vehicleNumber: string;
    eWayBill: string;
  }) => boolean;
  submitAdjustment: (params: {
    inventoryId: string;
    deltaMT: number;
    reasonCode: string;
    remarks: string;
  }) => void;
  approveMovement: (movementId: string) => void;
  createReservation: (params: {
    inventoryId: string;
    customerName: string;
    quantityMT: number;
    commercialBasis: Reservation['commercialBasis'];
    hours: number;
    justification: string;
  }) => boolean;
  updateReservationStatus: (id: string, status: Reservation['approvalStatus']) => void;
  createSalesOrder: (params: {
    inventoryId: string;
    customerName: string;
    quantityMT: number;
    paymentTerms: string;
  }) => boolean;
  advanceOrderStage: (id: string) => void;
  cancelSalesOrder: (id: string) => void;
  logReturnToQC: (id: string) => void;
  logLostDemand: (entry: Omit<LostDemandInquiry, 'id' | 'createdAt'>) => void;
  closeChurnAlert: (id: string, rootCause: string, notes: string) => void;
  togglePortalPublish: (inventoryId: string) => void;
  togglePortalMode: (inventoryId: string) => void;
  convertSuggestionToPO: (inventoryId: string, qtyMT: number) => void;
  markImportMilestone: (id: string, field: 'igmFiled' | 'dutyPaid' | 'oocCleared') => void;
  getWarehouseById: (id: string) => Warehouse | undefined;
}

const InventoryContext = createContext<InventoryContextValue | null>(null);

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('management');
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'Last 7 Days' | 'Last 30 Days' | 'Quarter to Date'>('Last 30 Days');
  const [selectedRegion, setSelectedRegion] = useState('All States');

  const [warehouses, setWarehouses] = useState<Warehouse[]>(INITIAL_WAREHOUSES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [movements, setMovements] = useState<StockMovement[]>(INITIAL_MOVEMENTS);
  const [ledger, setLedger] = useState<StockLedgerEntry[]>(INITIAL_LEDGER);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_POS);
  const [imports, setImports] = useState<ImportShipment[]>(INITIAL_IMPORTS);
  const [salesOrders, setSalesOrders] = useState<SalesOrder[]>(INITIAL_SALES_ORDERS);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [lostDemand, setLostDemand] = useState<LostDemandInquiry[]>(INITIAL_LOST_DEMAND);
  const [customers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);
  const [churnAlerts, setChurnAlerts] = useState<ChurnAlert[]>(INITIAL_CHURN_ALERTS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const roleMeta = useMemo(
    () => ROLES.find((r) => r.id === role) || ROLES[0],
    [role]
  );

  const notify = (title: string, tone: 'success' | 'warning' | 'error' = 'success') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const appendLedger = (entry: Omit<StockLedgerEntry, 'id' | 'timestamp' | 'userId' | 'userRole'>) => {
    const now = new Date().toISOString();
    setLedger((prev) => [
      {
        ...entry,
        id: `ldg-${Date.now()}-${prev.length + 1}`,
        timestamp: now,
        userId: `u-${role}`,
        userRole: role,
      },
      ...prev,
    ]);
  };

  const getWarehouseById = (id: string) => warehouses.find((w) => w.id === id);

  const addWarehouse = (wh: Omit<Warehouse, 'id' | 'utilizedMT' | 'mapX' | 'mapY'>) => {
    const newWh: Warehouse = {
      ...wh,
      id: `wh-${wh.code.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString().slice(-3)}`,
      utilizedMT: 0,
      mapX: 196,
      mapY: 268,
    };
    setWarehouses((prev) => [...prev, newWh]);
    notify(`Warehouse ${newWh.name} added and live across screens.`);
  };

  const toggleWarehouseStatus = (id: string) => {
    setWarehouses((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, status: w.status === 'Active' ? 'Planned' : 'Active' }
          : w
      )
    );
    notify('Warehouse status updated.');
  };

  const recordGRN = ({
    inventoryId,
    bagCount,
    bagSizeKg,
    damagedBags,
    transporter,
    vehicleNumber,
    lrNumber,
  }: {
    inventoryId: string;
    bagCount: number;
    bagSizeKg: BagSizeKg;
    damagedBags: number;
    transporter: string;
    vehicleNumber: string;
    lrNumber: string;
  }) => {
    const target = inventory.find((i) => i.id === inventoryId);
    if (!target) return;

    const totalMT = bagsToMT(bagCount, bagSizeKg);
    const damagedMT = bagsToMT(Math.min(damagedBags, bagCount), bagSizeKg);
    const goodMT = Number((totalMT - damagedMT).toFixed(3));
    const docNo = `GRN-2026-${1185 + movements.length}`;

    setInventory((prev) =>
      prev.map((item) =>
        item.id === inventoryId
          ? {
              ...item,
              physicalMT: Number((item.physicalMT + totalMT).toFixed(3)),
              holdMT: Number((item.holdMT + damagedMT).toFixed(3)),
              inTransitMT: Math.max(0, Number((item.inTransitMT - totalMT).toFixed(3))),
            }
          : item
      )
    );

    setMovements((prev) => [
      {
        id: `mov-${Date.now()}`,
        type: 'GRN',
        docNumber: docNo,
        gradeCode: target.gradeCode,
        family: target.family,
        warehouseId: target.warehouseId,
        volumeMT: totalMT,
        bagCount,
        bagSizeKg,
        status: damagedMT > 0 ? 'Quarantine' : 'Received',
        timestamp: 'Just now',
        transporter,
        vehicleNumber,
        lrNumber,
      },
      ...prev,
    ]);

    appendLedger({
      warehouseId: target.warehouseId,
      gradeCode: target.gradeCode,
      deltaMT: totalMT,
      preQtyMT: target.physicalMT,
      postQtyMT: Number((target.physicalMT + totalMT).toFixed(3)),
      bucket: 'Physical',
      sourceDocId: docNo,
      actionType: `GRN (${bagCount} x ${bagSizeKg}kg)`,
      remarks:
        damagedMT > 0
          ? `${goodMT.toFixed(3)} MT sellable; ${damagedMT.toFixed(3)} MT auto-routed to Quarantine Hold.`
          : `All ${totalMT.toFixed(3)} MT verified clean and available.`,
    });

    notify(`GRN logged: +${totalMT.toFixed(3)} MT (${bagCount} bags).`);
  };

  const createTransfer = ({
    inventoryId,
    destinationWarehouseId,
    volumeMT,
    transporter,
    vehicleNumber,
    eWayBill,
  }: {
    inventoryId: string;
    destinationWarehouseId: string;
    volumeMT: number;
    transporter: string;
    vehicleNumber: string;
    eWayBill: string;
  }): boolean => {
    const target = inventory.find((i) => i.id === inventoryId);
    if (!target) return false;
    const ats = getAvailableToSell(target);
    if (volumeMT > ats) {
      notify(`Rejected: exceeds Net Free Stock (${ats.toFixed(3)} MT).`, 'error');
      return false;
    }
    const docNo = `STR-2026-${413 + movements.length}`;
    setInventory((prev) =>
      prev.map((i) =>
        i.id === inventoryId
          ? { ...i, physicalMT: Number((i.physicalMT - volumeMT).toFixed(3)) }
          : i
      )
    );
    setMovements((prev) => [
      {
        id: `mov-${Date.now()}`,
        type: 'Transfer-Out',
        docNumber: docNo,
        gradeCode: target.gradeCode,
        family: target.family,
        warehouseId: target.warehouseId,
        destinationWarehouseId,
        volumeMT,
        bagCount: mtToBags(volumeMT, target.bagSizeKg),
        bagSizeKg: target.bagSizeKg,
        status: 'In Transit',
        timestamp: 'Just now',
        transporter,
        vehicleNumber,
        eWayBill,
      },
      ...prev,
    ]);
    appendLedger({
      warehouseId: target.warehouseId,
      gradeCode: target.gradeCode,
      deltaMT: -volumeMT,
      preQtyMT: target.physicalMT,
      postQtyMT: Number((target.physicalMT - volumeMT).toFixed(3)),
      bucket: 'Physical',
      sourceDocId: docNo,
      actionType: 'Inter-Warehouse Transfer-Out',
      remarks: `e-Way Bill ${eWayBill} verified; moved to Inter-Warehouse In-Transit.`,
    });
    notify(`Transfer ${docNo} dispatched with e-Way Bill ${eWayBill}.`);
    return true;
  };

  const submitAdjustment = ({
    inventoryId,
    deltaMT,
    reasonCode,
    remarks,
  }: {
    inventoryId: string;
    deltaMT: number;
    reasonCode: string;
    remarks: string;
  }) => {
    const target = inventory.find((i) => i.id === inventoryId);
    if (!target) return;
    const requiresPartner = Math.abs(deltaMT) > 0.5;
    const docNo = `ADJ-2026-${92 + movements.length}`;

    if (!requiresPartner) {
      setInventory((prev) =>
        prev.map((i) =>
          i.id === inventoryId
            ? { ...i, physicalMT: Math.max(0, Number((i.physicalMT + deltaMT).toFixed(3))) }
            : i
        )
      );
      appendLedger({
        warehouseId: target.warehouseId,
        gradeCode: target.gradeCode,
        deltaMT,
        preQtyMT: target.physicalMT,
        postQtyMT: Math.max(0, Number((target.physicalMT + deltaMT).toFixed(3))),
        bucket: 'Physical',
        sourceDocId: docNo,
        actionType: `Cycle Adjustment (${reasonCode})`,
        remarks,
      });
    }

    setMovements((prev) => [
      {
        id: `mov-${Date.now()}`,
        type: 'Adjustment',
        docNumber: docNo,
        gradeCode: target.gradeCode,
        family: target.family,
        warehouseId: target.warehouseId,
        volumeMT: deltaMT,
        bagCount: mtToBags(deltaMT, target.bagSizeKg),
        bagSizeKg: target.bagSizeKg,
        status: requiresPartner ? 'Pending Approval' : 'Received',
        timestamp: 'Just now',
        reasonCode,
        requiresPartnerApproval: requiresPartner,
      },
      ...prev,
    ]);

    notify(
      requiresPartner
        ? `Adjustment ${deltaMT.toFixed(3)} MT queued for Executive Partner sign-off (>0.500 MT).`
        : `Adjustment ${deltaMT.toFixed(3)} MT applied and logged.`,
      requiresPartner ? 'warning' : 'success'
    );
  };

  const approveMovement = (movementId: string) => {
    if (!roleMeta.canApproveHighValue) {
      notify('Executive Partner role required for >0.500 MT approvals.', 'error');
      return;
    }
    const mov = movements.find((m) => m.id === movementId);
    if (!mov) return;
    const item = inventory.find((i) => i.gradeCode === mov.gradeCode && i.warehouseId === mov.warehouseId);
    if (item && mov.type === 'Adjustment') {
      const nextQty = Math.max(0, Number((item.physicalMT + mov.volumeMT).toFixed(3)));
      setInventory((prev) => prev.map((i) => (i.id === item.id ? { ...i, physicalMT: nextQty } : i)));
      appendLedger({
        warehouseId: item.warehouseId,
        gradeCode: item.gradeCode,
        deltaMT: mov.volumeMT,
        preQtyMT: item.physicalMT,
        postQtyMT: nextQty,
        bucket: 'Physical',
        sourceDocId: mov.docNumber,
        actionType: 'Partner-Approved Adjustment',
        remarks: mov.reasonCode || 'Approved by Executive Partner.',
      });
    }
    setMovements((prev) => prev.map((m) => (m.id === movementId ? { ...m, status: 'Received' } : m)));
    notify(`${mov.docNumber} approved and committed to immutable ledger.`);
  };

  const createReservation = ({
    inventoryId,
    customerName,
    quantityMT,
    commercialBasis,
    hours,
    justification,
  }: {
    inventoryId: string;
    customerName: string;
    quantityMT: number;
    commercialBasis: Reservation['commercialBasis'];
    hours: number;
    justification: string;
  }): boolean => {
    const target = inventory.find((i) => i.id === inventoryId);
    if (!target) return false;
    const ats = getAvailableToSell(target);
    if (quantityMT <= 0 || quantityMT > ats) {
      notify(`Double-sell blocked: ${quantityMT.toFixed(3)} MT exceeds Net Free Stock (${ats.toFixed(3)} MT).`, 'error');
      return false;
    }
    const autoApproved = quantityMT <= 10 && hours <= 48;
    const id = `RSV-2026-${310 + reservations.length}`;

    setInventory((prev) =>
      prev.map((i) =>
        i.id === inventoryId
          ? { ...i, reservedMT: Number((i.reservedMT + quantityMT).toFixed(3)) }
          : i
      )
    );
    setReservations((prev) => [
      {
        id,
        customerName,
        gradeCode: target.gradeCode,
        warehouseId: target.warehouseId,
        quantityMT,
        commercialBasis,
        expiresInHours: hours,
        approvalStatus: autoApproved ? 'Auto-Approved' : 'Pending Partner',
        accountManager: 'You',
        justification,
        createdAt: 'Just now',
      },
      ...prev,
    ]);
    appendLedger({
      warehouseId: target.warehouseId,
      gradeCode: target.gradeCode,
      deltaMT: quantityMT,
      preQtyMT: target.reservedMT,
      postQtyMT: Number((target.reservedMT + quantityMT).toFixed(3)),
      bucket: 'Reserved',
      sourceDocId: id,
      actionType: autoApproved ? 'Auto Reservation Lock' : 'Reservation Lock (Approval Req)',
      remarks: justification || `Locked for ${hours}h (${commercialBasis}).`,
    });
    notify(
      autoApproved
        ? `Reservation ${id} locked & auto-approved.`
        : `Reservation ${id} locked — pending Partner approval (>10 MT or >48h).`,
      autoApproved ? 'success' : 'warning'
    );
    return true;
  };

  const updateReservationStatus = (id: string, status: Reservation['approvalStatus']) => {
    const rsv = reservations.find((r) => r.id === id);
    if (!rsv) return;
    if ((status === 'Released' || status === 'Expired') && rsv.approvalStatus !== 'Released' && rsv.approvalStatus !== 'Expired') {
      const target = inventory.find((i) => i.gradeCode === rsv.gradeCode && i.warehouseId === rsv.warehouseId);
      if (target) {
        setInventory((prev) =>
          prev.map((i) =>
            i.id === target.id
              ? { ...i, reservedMT: Math.max(0, Number((i.reservedMT - rsv.quantityMT).toFixed(3))) }
              : i
          )
        );
        appendLedger({
          warehouseId: target.warehouseId,
          gradeCode: target.gradeCode,
          deltaMT: -rsv.quantityMT,
          preQtyMT: target.reservedMT,
          postQtyMT: Math.max(0, Number((target.reservedMT - rsv.quantityMT).toFixed(3))),
          bucket: 'Reserved',
          sourceDocId: id,
          actionType: status === 'Expired' ? 'Reservation Expiry Release' : 'Manual Reservation Release',
          remarks: `Stock returned to Available-to-Sell immediately.`,
        });
      }
    }
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, approvalStatus: status } : r)));
    notify(`Reservation ${id} marked as ${status}.`);
  };

  const createSalesOrder = ({
    inventoryId,
    customerName,
    quantityMT,
    paymentTerms,
  }: {
    inventoryId: string;
    customerName: string;
    quantityMT: number;
    paymentTerms: string;
  }): boolean => {
    const target = inventory.find((i) => i.id === inventoryId);
    if (!target) return false;
    const ats = getAvailableToSell(target);
    if (quantityMT <= 0 || quantityMT > ats) {
      notify(`Order rejected: exceeds Net Free Stock (${ats.toFixed(3)} MT).`, 'error');
      return false;
    }
    const soNo = `SO-2026-${9922 + salesOrders.length}`;
    setInventory((prev) =>
      prev.map((i) =>
        i.id === inventoryId
          ? { ...i, reservedMT: Number((i.reservedMT + quantityMT).toFixed(3)) }
          : i
      )
    );
    setSalesOrders((prev) => [
      {
        id: `so-${Date.now()}`,
        soNumber: soNo,
        customerName,
        gradeCode: target.gradeCode,
        warehouseId: target.warehouseId,
        quantityMT,
        unitPriceInrPerKg: target.sellingPriceInrPerKg,
        paymentTerms,
        creditStatus: 'Approved',
        stage: 'Allocated',
        createdAt: 'Just now',
      },
      ...prev,
    ]);
    appendLedger({
      warehouseId: target.warehouseId,
      gradeCode: target.gradeCode,
      deltaMT: quantityMT,
      preQtyMT: target.reservedMT,
      postQtyMT: Number((target.reservedMT + quantityMT).toFixed(3)),
      bucket: 'Reserved',
      sourceDocId: soNo,
      actionType: 'Sales Order Allocation',
      remarks: `Soft-locked for ${customerName}.`,
    });
    notify(`Sales order ${soNo} created & stock allocated.`);
    return true;
  };

  const advanceOrderStage = (id: string) => {
    const order = salesOrders.find((s) => s.id === id);
    if (!order) return;
    const sequence: SalesOrder['stage'][] = ['Logged', 'Allocated', 'Dispatch Instruction', 'Loading Verified', 'Dispatched'];
    const idx = sequence.indexOf(order.stage);
    if (idx === -1 || idx >= sequence.length - 1) return;
    const nextStage = sequence[idx + 1];

    if (nextStage === 'Dispatched') {
      const target = inventory.find((i) => i.gradeCode === order.gradeCode && i.warehouseId === order.warehouseId);
      if (target) {
        setInventory((prev) =>
          prev.map((i) =>
            i.id === target.id
              ? {
                  ...i,
                  physicalMT: Math.max(0, Number((i.physicalMT - order.quantityMT).toFixed(3))),
                  reservedMT: Math.max(0, Number((i.reservedMT - order.quantityMT).toFixed(3))),
                }
              : i
          )
        );
        appendLedger({
          warehouseId: target.warehouseId,
          gradeCode: target.gradeCode,
          deltaMT: -order.quantityMT,
          preQtyMT: target.physicalMT,
          postQtyMT: Math.max(0, Number((target.physicalMT - order.quantityMT).toFixed(3))),
          bucket: 'Physical',
          sourceDocId: order.soNumber,
          actionType: 'Dispatch Challan & Invoice',
          remarks: `Physical reduced & Reserved cleared for ${order.customerName}.`,
        });
      }
    }
    setSalesOrders((prev) => prev.map((s) => (s.id === id ? { ...s, stage: nextStage } : s)));
    notify(`${order.soNumber} moved to ${nextStage}.`);
  };

  const cancelSalesOrder = (id: string) => {
    const order = salesOrders.find((s) => s.id === id);
    if (!order || order.stage === 'Dispatched' || order.stage === 'Cancelled') return;
    const target = inventory.find((i) => i.gradeCode === order.gradeCode && i.warehouseId === order.warehouseId);
    if (target) {
      setInventory((prev) =>
        prev.map((i) =>
          i.id === target.id
            ? { ...i, reservedMT: Math.max(0, Number((i.reservedMT - order.quantityMT).toFixed(3))) }
            : i
        )
      );
      appendLedger({
        warehouseId: target.warehouseId,
        gradeCode: target.gradeCode,
        deltaMT: -order.quantityMT,
        preQtyMT: target.reservedMT,
        postQtyMT: Math.max(0, Number((target.reservedMT - order.quantityMT).toFixed(3))),
        bucket: 'Reserved',
        sourceDocId: order.soNumber,
        actionType: 'Order Cancellation Release',
        remarks: `Undispatched order cancelled; Reserved released immediately (SAL-04).`,
      });
    }
    setSalesOrders((prev) => prev.map((s) => (s.id === id ? { ...s, stage: 'Cancelled' } : s)));
    notify(`${order.soNumber} cancelled — stock returned to Net Free Stock.`);
  };

  const logReturnToQC = (id: string) => {
    const order = salesOrders.find((s) => s.id === id);
    if (!order) return;
    const target = inventory.find((i) => i.gradeCode === order.gradeCode && i.warehouseId === order.warehouseId);
    if (target) {
      setInventory((prev) =>
        prev.map((i) =>
          i.id === target.id
            ? {
                ...i,
                physicalMT: Number((i.physicalMT + order.quantityMT).toFixed(3)),
                holdMT: Number((i.holdMT + order.quantityMT).toFixed(3)),
              }
            : i
        )
      );
      appendLedger({
        warehouseId: target.warehouseId,
        gradeCode: target.gradeCode,
        deltaMT: order.quantityMT,
        preQtyMT: target.holdMT,
        postQtyMT: Number((target.holdMT + order.quantityMT).toFixed(3)),
        bucket: 'Hold/Damaged',
        sourceDocId: `RTN-${order.soNumber}`,
        actionType: 'Return Pending QC Quarantine',
        remarks: `Customer return blocked from selling until QC grading (SAL-05).`,
      });
    }
    setSalesOrders((prev) => prev.map((s) => (s.id === id ? { ...s, stage: 'Returned' } : s)));
    notify(`Return quarantined under Hold/Pending QC.`);
  };

  const logLostDemand = (entry: Omit<LostDemandInquiry, 'id' | 'createdAt'>) => {
    setLostDemand((prev) => [
      { ...entry, id: `ld-${Date.now()}`, createdAt: 'Just now' },
      ...prev,
    ]);
    notify(`Unfulfilled inquiry logged (${entry.targetMT} MT · ${entry.gradeCode}).`);
  };

  const closeChurnAlert = (id: string, rootCause: string, notes: string) => {
    setChurnAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Closed', rootCause, notes } : a))
    );
    notify('Churn alert closed with audited interaction record.');
  };

  const togglePortalPublish = (inventoryId: string) => {
    setInventory((prev) =>
      prev.map((i) =>
        i.id === inventoryId ? { ...i, portalPublished: !i.portalPublished } : i
      )
    );
  };

  const togglePortalMode = (inventoryId: string) => {
    setInventory((prev) =>
      prev.map((i) =>
        i.id === inventoryId
          ? { ...i, portalMode: i.portalMode === 'Exact' ? 'Status Only' : 'Exact' }
          : i
      )
    );
  };

  const convertSuggestionToPO = (inventoryId: string, qtyMT: number) => {
    const item = inventory.find((i) => i.id === inventoryId);
    if (!item) return;
    const poNo = `PO-DOM-2026-${431 + purchaseOrders.length}`;
    setPurchaseOrders((prev) => [
      {
        id: `po-${Date.now()}`,
        poNumber: poNo,
        producer: item.producer,
        gradeCode: item.gradeCode,
        warehouseId: item.warehouseId,
        contractedMT: qtyMT,
        receivedMT: 0,
        inTransitMT: 0,
        priceTerms: 'Standard Contract · Draft',
        invoiceNumber: 'Pending Dispatch',
        transporter: 'To Be Assigned',
        lrNumber: '—',
        vehicleNumber: '—',
        etd: 'Pending',
        eta: 'TBD',
        status: 'Open',
        unitPriceInrPerKg: item.unitCostInrPerKg,
      },
      ...prev,
    ]);
    notify(`Purchase requisition ${poNo} created for ${qtyMT.toFixed(1)} MT.`);
  };

  const markImportMilestone = (id: string, field: 'igmFiled' | 'dutyPaid' | 'oocCleared') => {
    setImports((prev) =>
      prev.map((imp) => {
        if (imp.id !== id) return imp;
        const updated = { ...imp, [field]: !imp[field] };
        if (updated.oocCleared) updated.status = 'Customs Cleared';
        else if (updated.igmFiled) updated.status = 'At Port/CFS';
        return updated;
      })
    );
    notify('Import milestone updated.');
  };

  return (
    <InventoryContext.Provider
      value={{
        role,
        roleMeta,
        setRole,
        globalSearch,
        setGlobalSearch,
        selectedTimeframe,
        setSelectedTimeframe,
        selectedRegion,
        setSelectedRegion,
        warehouses,
        inventory,
        movements,
        ledger,
        purchaseOrders,
        imports,
        salesOrders,
        reservations,
        lostDemand,
        customers,
        churnAlerts,
        toasts,
        dismissToast,
        notify,
        addWarehouse,
        toggleWarehouseStatus,
        recordGRN,
        createTransfer,
        submitAdjustment,
        approveMovement,
        createReservation,
        updateReservationStatus,
        createSalesOrder,
        advanceOrderStage,
        cancelSalesOrder,
        logReturnToQC,
        logLostDemand,
        closeChurnAlert,
        togglePortalPublish,
        togglePortalMode,
        convertSuggestionToPO,
        markImportMilestone,
        getWarehouseById,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('useInventory must be used within InventoryProvider');
  return ctx;
}
