export type UserRole =
  | 'management'
  | 'procurement'
  | 'accounts'
  | 'warehouse'
  | 'sales';

export type PolymerFamily =
  | 'HDPE'
  | 'LLDPE'
  | 'LDPE'
  | 'MDPE'
  | 'mLLDPE'
  | 'PP Homopolymer'
  | 'PP Impact Copolymer'
  | 'PP Random Copolymer'
  | 'PVC Resin'
  | 'PET Resin'
  | 'EVA'
  | 'Polymer Additives'
  | 'BOPP Film Resin';

export type Producer =
  | 'RIL'
  | 'GAIL'
  | 'IOCL'
  | 'HMEL'
  | 'OPaL'
  | 'HPL'
  | 'MRPL'
  | 'Nayara'
  | 'DCW'
  | 'SABIC'
  | 'ExxonMobil'
  | 'Borouge';

export type ApplicationCategory =
  | 'HM Film'
  | 'Raffia'
  | 'Blow Moulding'
  | 'Injection Moulding'
  | 'Pipes'
  | 'Extrusion'
  | 'Lamination'
  | 'Rotomoulding'
  | 'Monofilament'
  | 'Cable/Wire Compounds';

export type BagSizeKg = 25 | 50 | 750 | 1000;

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  city: string;
  state: string;
  gstin: string;
  regionalHead: string;
  capacityMT: number;
  utilizedMT: number;
  status: 'Active' | 'Planned';
  mapX: number;
  mapY: number;
}

export interface InventoryItem {
  id: string;
  gradeCode: string;
  gradeName: string;
  family: PolymerFamily;
  producer: Producer;
  application: ApplicationCategory;
  sourceOrigin: 'Domestic' | 'Import';
  warehouseId: string;
  subLocation: string;
  lotNumber: string;
  mfgDate: string;
  arrivalDate: string;
  mfi: string;
  density: string;
  specialtySpec?: string;
  bagSizeKg: BagSizeKg;
  tdsUrl: string;
  physicalMT: number;
  reservedMT: number;
  holdMT: number;
  inTransitMT: number;
  safetyStockMT: number;
  avgDailyRunRateMT: number;
  leadTimeDays: number;
  maxCapacityMT: number;
  earliestEta: string;
  unitCostInrPerKg: number;
  sellingPriceInrPerKg: number;
  ageDays: number;
  fsnClass: 'Fast' | 'Slow' | 'Non-Moving';
  abcClass: 'A' | 'B' | 'C';
  portalPublished: boolean;
  portalMode: 'Exact' | 'Status Only';
  hsnCode: string;
}

export type LedgerBucket =
  | 'Physical'
  | 'Reserved'
  | 'Hold/Damaged'
  | 'Available-to-Sell'
  | 'In-Transit';

export interface StockLedgerEntry {
  id: string;
  timestamp: string;
  userId: string;
  userRole: UserRole;
  warehouseId: string;
  gradeCode: string;
  deltaMT: number;
  preQtyMT: number;
  postQtyMT: number;
  bucket: LedgerBucket;
  sourceDocId: string;
  actionType: string;
  remarks: string;
}

export interface StockMovement {
  id: string;
  type: 'GRN' | 'Dispatch' | 'Transfer-Out' | 'Transfer-In' | 'Adjustment' | 'Return QC';
  docNumber: string;
  gradeCode: string;
  family: PolymerFamily;
  warehouseId: string;
  destinationWarehouseId?: string;
  volumeMT: number;
  bagCount: number;
  bagSizeKg: BagSizeKg;
  status: 'Received' | 'Dispatched' | 'In Transit' | 'Allocated' | 'Pending Approval' | 'Quarantine';
  timestamp: string;
  eWayBill?: string;
  transporter?: string;
  vehicleNumber?: string;
  lrNumber?: string;
  varianceMT?: number;
  reasonCode?: string;
  requiresPartnerApproval?: boolean;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  producer: Producer;
  gradeCode: string;
  warehouseId: string;
  contractedMT: number;
  receivedMT: number;
  inTransitMT: number;
  priceTerms: string;
  invoiceNumber: string;
  transporter: string;
  lrNumber: string;
  vehicleNumber: string;
  etd: string;
  eta: string;
  status: 'Open' | 'Domestic In-Transit' | 'Partially Received' | 'Closed';
  unitPriceInrPerKg: number;
}

export interface ImportShipment {
  id: string;
  blNumber: string;
  piReference: string;
  supplier: string;
  country: string;
  currency: 'USD' | 'EUR' | 'INR';
  exchangeRate: number;
  paymentMode: 'Letter of Credit' | 'Direct CAD' | 'Advance';
  shippingLine: 'Maersk' | 'MSC' | 'CMA CGM' | 'Hapag-Lloyd';
  vesselVoyage: string;
  portOfLoading: string;
  portOfDischarge: 'Mundra' | 'Nhava Sheva' | 'Kandla';
  containerCount: number;
  containerSize: '20 ft' | '40 ft';
  gradeCode: string;
  totalMT: number;
  splitAllocations: { warehouseId: string; containers: number; mt: number }[];
  igmFiled: boolean;
  boeNumber: string;
  dutyPaid: boolean;
  oocCleared: boolean;
  status: 'At Sea' | 'At Port/CFS' | 'Customs Cleared' | 'CFS to Hub';
  freeDaysAllowed: number;
  daysElapsedAtPort: number;
  eta: string;
}

export interface SalesOrder {
  id: string;
  soNumber: string;
  customerName: string;
  gradeCode: string;
  warehouseId: string;
  quantityMT: number;
  unitPriceInrPerKg: number;
  paymentTerms: string;
  creditStatus: 'Approved' | 'Review' | 'Credit Hold';
  stage: 'Logged' | 'Allocated' | 'Dispatch Instruction' | 'Loading Verified' | 'Dispatched' | 'Cancelled' | 'Returned';
  splitNote?: string;
  createdAt: string;
}

export interface Reservation {
  id: string;
  customerName: string;
  gradeCode: string;
  warehouseId: string;
  quantityMT: number;
  commercialBasis: 'Confirmed PO' | 'Written Contract' | 'Verbal Agreement Pending Advance';
  expiresInHours: number;
  approvalStatus: 'Auto-Approved' | 'Pending Partner' | 'Approved' | 'Expired' | 'Released';
  accountManager: string;
  justification: string;
  createdAt: string;
}

export interface LostDemandInquiry {
  id: string;
  customerName: string;
  cluster: string;
  closestWarehouseId: string;
  family: PolymerFamily;
  gradeCode: string;
  preferredProducer: string;
  targetMT: number;
  targetPriceInrPerKg?: number;
  source: 'Phone Call' | 'WhatsApp' | 'Direct Email' | 'Exhibition' | 'Website Form';
  reason:
    | 'Stock Out'
    | 'Grade Not Stocked'
    | 'Price Mismatch'
    | 'Credit/Payment Terms Refusal'
    | 'Delivery Lead Time Incompatible'
    | 'MOQ Not Met';
  createdAt: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  facilityCity: string;
  cluster: string;
  nearestWarehouseId: string;
  applications: string[];
  primaryGrades: string[];
  substitutes: string[];
  preferredProducers: Producer[];
  standardOrderMT: number;
  packagingPref: string;
  cadence: 'Weekly' | 'Bi-Weekly' | 'Monthly' | 'Quarterly';
  monthlyTargetMT: number;
  mtdDispatchedMT: number;
  openOrdersMT: number;
  daysSinceLastOrder: number;
  usualIntervalDays: number;
  volumeDropPct: number;
  abandonedGrade?: string;
}

export interface ChurnAlert {
  id: string;
  customerId: string;
  customerName: string;
  type: 'Overdue Purchase' | 'Volume Contraction' | 'Grade Abandonment';
  severity: 'Amber' | 'Critical';
  detail: string;
  status: 'Open' | 'Closed';
  rootCause?: string;
  notes?: string;
}

export interface RoleMeta {
  id: UserRole;
  label: string;
  shortLabel: string;
  description: string;
  canViewCostAndMargin: boolean;
  canApproveHighValue: boolean;
  canViewOtherCustomerNames: boolean;
}
