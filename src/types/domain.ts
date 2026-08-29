// Comprehensive Domain Model Definitions for ERPForge

export type RoleType = 'SuperAdmin' | 'FinancialController' | 'InventoryManager' | 'SalesDirector' | 'HRManager' | 'PlantManager';

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleType;
  department: string;
  avatarUrl: string;
  organizationId: string;
}

export interface Organization {
  id: string;
  name: string;
  code: string;
  currency: string;
  fiscalYearStart: string;
  taxRegistrationNumber: string;
  headquarters: string;
}

// Financials & Accounting Domain Models
export type AccountType = 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';

export interface ChartOfAccount {
  id: string;
  code: string;
  name: string;
  type: AccountType;
  category: string;
  balance: number;
  currency: string;
  isActive: boolean;
}

export interface JournalLine {
  accountId: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  memo: string;
}

export interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  status: 'Draft' | 'Posted' | 'Void';
  postedBy: string;
  lines: JournalLine[];
  totalDebit: number;
  totalCredit: number;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled';
  subtotal: number;
  taxTotal: number;
  grandTotal: number;
  currency: string;
  items: InvoiceItem[];
}

// Supply Chain & Inventory Domain Models
export interface Warehouse {
  id: string;
  code: string;
  name: string;
  location: string;
  capacityUnits: number;
  usedUnits: number;
  managerName: string;
  contactEmail: string;
}

export interface StockItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  warehouseId: string;
  warehouseName: string;
  quantityOnHand: number;
  reorderPoint: number;
  unitCost: number;
  sellingPrice: number;
  valuationMethod: 'FIFO' | 'LIFO' | 'WeightedAverage';
  totalValuation: number;
  unit: string;
  barcode: string;
  lastRestockedDate: string;
}

export interface StockTransfer {
  id: string;
  transferNumber: string;
  sourceWarehouseId: string;
  targetWarehouseId: string;
  sku: string;
  itemName: string;
  quantity: number;
  status: 'Pending' | 'In Transit' | 'Completed' | 'Rejected';
  initiatedBy: string;
  date: string;
}

// CRM & Sales Domain Models
export type DealStage = 'Lead' | 'Qualification' | 'Proposal' | 'Negotiation' | 'ClosedWon' | 'ClosedLost';

export interface Deal {
  id: string;
  title: string;
  companyName: string;
  contactPerson: string;
  email: string;
  stage: DealStage;
  value: number;
  probability: number;
  expectedCloseDate: string;
  assignedSalesRep: string;
  notes: string;
}

// HR & Payroll HCM Domain Models
export interface Employee {
  id: string;
  employeeCode: string;
  fullName: string;
  email: string;
  department: string;
  jobTitle: string;
  joiningDate: string;
  baseSalary: number;
  payFrequency: 'Monthly' | 'BiWeekly';
  employmentType: 'Full-Time' | 'Part-Time' | 'Contractor';
  status: 'Active' | 'On Leave' | 'Terminated';
  avatarUrl: string;
}

export interface PayrollRun {
  id: string;
  runNumber: string;
  period: string;
  processedDate: string;
  employeeCount: number;
  totalGrossSalary: number;
  totalDeductions: number;
  totalNetPayable: number;
  status: 'Draft' | 'Approved' | 'Disbursed';
}

// Manufacturing & MRP Domain Models
export interface BOMItem {
  sku: string;
  itemName: string;
  quantityRequired: number;
  unitCost: number;
  totalCost: number;
}

export interface BillOfMaterials {
  id: string;
  bomNumber: string;
  productSku: string;
  productName: string;
  revision: string;
  version: string;
  totalMaterialCost: number;
  laborHours: number;
  items: BOMItem[];
}

export interface WorkOrder {
  id: string;
  orderNumber: string;
  bomId: string;
  productName: string;
  quantityToProduce: number;
  status: 'Planned' | 'In Progress' | 'Quality Check' | 'Completed' | 'On Hold';
  startDate: string;
  targetCompletionDate: string;
  completedQuantity: number;
  supervisorName: string;
}

// Procurement Domain Models
export interface PurchaseOrderLine {
  sku: string;
  itemName: string;
  quantityOrdered: number;
  unitCost: number;
  lineTotal: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  vendorId: string;
  vendorName: string;
  orderDate: string;
  expectedDeliveryDate: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Received' | 'Cancelled';
  grandTotal: number;
  lines: PurchaseOrderLine[];
}

// AI Automation & Workflows Domain Models
export type WorkflowNodeType = 'Trigger' | 'Condition' | 'Action' | 'Notification';

export interface WorkflowNode {
  id: string;
  title: string;
  type: WorkflowNodeType;
  config: Record<string, unknown>;
  position: { x: number; y: number };
  nextIds: string[];
}

export interface WorkflowGraph {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  triggerEvent: string;
  nodes: Record<string, WorkflowNode>;
  executionCount: number;
}

// Audit, Quality & Testing Domain Models
export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
}

export interface TestCase {
  id: string;
  name: string;
  suite: string;
  status: 'Passed' | 'Failed' | 'Skipped';
  durationMs: number;
  lastRunTime: string;
}

export interface Bug {
  id: string;
  bugCode: string;
  title: string;
  module: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Investigating' | 'In Progress' | 'Fixed' | 'Closed';
  reportedBy: string;
  assignee: string;
  description: string;
  reproductionSteps: string;
}

export interface BuildTask {
  id: string;
  buildNumber: string;
  timestamp: string;
  environment: string;
  status: 'Building' | 'Success' | 'Failed';
  durationSeconds: number;
  artifactPath: string;
  logs: string[];
}

export interface Metric {
  id: string;
  label: string;
  value: string | number;
  changePercent: number;
  trend: 'up' | 'down' | 'neutral';
  period: string;
}

export interface DocArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  codeExample?: string;
}

export interface SystemSettings {
  organizationName: string;
  currency: string;
  theme: 'Dark' | 'Light';
  autoSaveIntervalSeconds: number;
  enableAIAnomalyDetection: boolean;
  enableAuditLogging: boolean;
  storageAdapter: 'IndexedDB';
}
