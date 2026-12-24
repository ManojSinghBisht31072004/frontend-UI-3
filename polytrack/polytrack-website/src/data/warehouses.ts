import type { RoleMeta, Warehouse } from '../types/inventory';

export const ROLES: RoleMeta[] = [
  {
    id: 'management',
    label: 'Management / Partners',
    shortLabel: 'Executive',
    description: 'All 16 stock points, purchase pricing, margins, high-value approvals, audit logs, and analytics.',
    canViewCostAndMargin: true,
    canApproveHighValue: true,
    canViewOtherCustomerNames: true,
  },
  {
    id: 'procurement',
    label: 'Central Procurement & Import Desk',
    shortLabel: 'Procurement',
    description: 'Domestic POs, import B/L contracts, customs milestones, detention alerts, and replenishment.',
    canViewCostAndMargin: true,
    canApproveHighValue: false,
    canViewOtherCustomerNames: false,
  },
  {
    id: 'accounts',
    label: 'Accounts & Billing',
    shortLabel: 'Accounts',
    description: 'Sales invoices, e-Way Bills, credit holds, and Tally ERP reconciliation sync.',
    canViewCostAndMargin: false,
    canApproveHighValue: false,
    canViewOtherCustomerNames: true,
  },
  {
    id: 'warehouse',
    label: 'Warehouse In-Charge',
    shortLabel: 'Storekeeper',
    description: 'GRNs, weighbridge receipts, dispatches, cycle counts, and transfers at assigned hub.',
    canViewCostAndMargin: false,
    canApproveHighValue: false,
    canViewOtherCustomerNames: false,
  },
  {
    id: 'sales',
    label: 'Regional Marketing & Sales',
    shortLabel: 'Sales',
    description: 'Live Free Stock visibility, reservations, lost demand logs, and customer churn follow-ups.',
    canViewCostAndMargin: false,
    canApproveHighValue: false,
    canViewOtherCustomerNames: false,
  },
];

/** Exact 16 stock points across 6 states per BRD Appendix A:
 *  Gujarat: 8, Maharashtra: 4, Rajasthan: 1, West Bengal: 1, Madhya Pradesh: 1, Telangana (planned): 1
 */
export const INITIAL_WAREHOUSES: Warehouse[] = [
  { id: 'wh-amd', code: 'GJ-AMD', name: 'Ahmedabad Central Hub', city: 'Ahmedabad', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Rajesh Patel', capacityMT: 1100, utilizedMT: 842.5, status: 'Active', mapX: 118, mapY: 205 },
  { id: 'wh-vad', code: 'GJ-VAD', name: 'Vadodara Makarpura', city: 'Vadodara', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Rajesh Patel', capacityMT: 900, utilizedMT: 645.25, status: 'Active', mapX: 132, mapY: 222 },
  { id: 'wh-vap', code: 'GJ-VAP', name: 'Vapi Industrial Park', city: 'Vapi', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Nilesh Desai', capacityMT: 750, utilizedMT: 584.75, status: 'Active', mapX: 134, mapY: 242 },
  { id: 'wh-mun', code: 'GJ-MUN', name: 'Mundra Port Bonded Yard', city: 'Mundra', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Kiran Jadeja', capacityMT: 1200, utilizedMT: 768.0, status: 'Active', mapX: 74, mapY: 202 },
  { id: 'wh-raj', code: 'GJ-RAJ', name: 'Rajkot Metoda Depot', city: 'Rajkot', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Hitesh Solanki', capacityMT: 600, utilizedMT: 402.5, status: 'Active', mapX: 92, mapY: 218 },
  { id: 'wh-hal', code: 'GJ-HAL', name: 'Halol Polymer Yard', city: 'Halol', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Nilesh Desai', capacityMT: 650, utilizedMT: 438.0, status: 'Active', mapX: 145, mapY: 214 },
  { id: 'wh-srt', code: 'GJ-SRT', name: 'Surat Sachin Terminal', city: 'Surat', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Meena Shah', capacityMT: 700, utilizedMT: 512.0, status: 'Active', mapX: 128, mapY: 234 },
  { id: 'wh-ank', code: 'GJ-ANK', name: 'Ankleshwar GIDC Stock', city: 'Ankleshwar', state: 'Gujarat', gstin: '24AAACP1234A1Z5', regionalHead: 'Meena Shah', capacityMT: 550, utilizedMT: 356.0, status: 'Active', mapX: 139, mapY: 229 },
  { id: 'wh-bhi', code: 'MH-BHI', name: 'Mumbai Bhiwandi Hub', city: 'Bhiwandi', state: 'Maharashtra', gstin: '27AAACP1234A1Z9', regionalHead: 'Sanjay Kulkarni', capacityMT: 1350, utilizedMT: 1188.0, status: 'Active', mapX: 137, mapY: 268 },
  { id: 'wh-pun', code: 'MH-PUN', name: 'Pune Chakan Logistics', city: 'Pune', state: 'Maharashtra', gstin: '27AAACP1234A1Z9', regionalHead: 'Prakash Joshi', capacityMT: 850, utilizedMT: 618.5, status: 'Active', mapX: 152, mapY: 282 },
  { id: 'wh-nsh', code: 'MH-NSH', name: 'Nhava Sheva CFS Annex', city: 'Navi Mumbai', state: 'Maharashtra', gstin: '27AAACP1234A1Z9', regionalHead: 'Sanjay Kulkarni', capacityMT: 950, utilizedMT: 724.0, status: 'Active', mapX: 130, mapY: 274 },
  { id: 'wh-nag', code: 'MH-NAG', name: 'Nagpur Hingna Depot', city: 'Nagpur', state: 'Maharashtra', gstin: '27AAACP1234A1Z9', regionalHead: 'Prakash Joshi', capacityMT: 500, utilizedMT: 294.5, status: 'Active', mapX: 204, mapY: 248 },
  { id: 'wh-jai', code: 'RJ-JAI', name: 'Jaipur Sitapura Hub', city: 'Jaipur', state: 'Rajasthan', gstin: '08AAACP1234A1Z2', regionalHead: 'Arvind Rathore', capacityMT: 650, utilizedMT: 412.0, status: 'Active', mapX: 162, mapY: 148 },
  { id: 'wh-kol', code: 'WB-KOL', name: 'Kolkata Dankuni Terminal', city: 'Kolkata', state: 'West Bengal', gstin: '19AAACP1234A1Z6', regionalHead: 'Debashish Roy', capacityMT: 750, utilizedMT: 446.0, status: 'Active', mapX: 302, mapY: 222 },
  { id: 'wh-ind', code: 'MP-IND', name: 'Indore Pithampur Hub', city: 'Indore', state: 'Madhya Pradesh', gstin: '23AAACP1234A1Z4', regionalHead: 'Vivek Sharma', capacityMT: 620, utilizedMT: 318.0, status: 'Active', mapX: 170, mapY: 214 },
  { id: 'wh-hyd', code: 'TS-HYD', name: 'Hyderabad Patancheru (Planned)', city: 'Hyderabad', state: 'Telangana', gstin: '36AAACP1234A1Z8', regionalHead: 'Pending Assignment', capacityMT: 800, utilizedMT: 0, status: 'Planned', mapX: 196, mapY: 304 },
];
