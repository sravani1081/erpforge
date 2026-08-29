import {
  Organization, User, ChartOfAccount, JournalEntry, Invoice,
  Warehouse, StockItem, Deal, Employee, BillOfMaterials,
  WorkOrder, PurchaseOrder, WorkflowGraph, AuditLog, Bug, SystemSettings
} from "../../types/domain";

export const DEMO_ORGANIZATION: Organization = {
  id: "org-global-corp",
  name: "Apex Global Dynamics Inc.",
  code: "APEX-GLOBAL",
  currency: "USD",
  fiscalYearStart: "2026-01-01",
  taxRegistrationNumber: "US-TAX-8849201",
  headquarters: "New York, USA",
};

export const DEMO_USER: User = {
  id: "user-admin-1",
  name: "Alex Vance",
  email: "alex.vance@apexglobal.com",
  role: "SuperAdmin",
  department: "Executive Operations",
  avatarUrl: "💼",
  organizationId: DEMO_ORGANIZATION.id,
};

export const DEMO_CHART_OF_ACCOUNTS: ChartOfAccount[] = [
  { id: "acc-1010", code: "1010", name: "Operating Cash & Bank", type: "Asset", category: "Current Assets", balance: 1450000, currency: "USD", isActive: true },
  { id: "acc-1100", code: "1100", name: "Accounts Receivable", type: "Asset", category: "Current Assets", balance: 680000, currency: "USD", isActive: true },
  { id: "acc-1300", code: "1300", name: "Raw Material Inventory", type: "Asset", category: "Inventory Assets", balance: 420000, currency: "USD", isActive: true },
  { id: "acc-1400", code: "1400", name: "Finished Goods Inventory", type: "Asset", category: "Inventory Assets", balance: 890000, currency: "USD", isActive: true },
  { id: "acc-2010", code: "2010", name: "Accounts Payable", type: "Liability", category: "Current Liabilities", balance: 310000, currency: "USD", isActive: true },
  { id: "acc-2200", code: "2200", name: "Accrued Payroll Taxes", type: "Liability", category: "Payroll Liabilities", balance: 95000, currency: "USD", isActive: true },
  { id: "acc-3010", code: "3010", name: "Common Paid-in Capital", type: "Equity", category: "Shareholder Equity", balance: 2000000, currency: "USD", isActive: true },
  { id: "acc-4010", code: "4010", name: "Enterprise Product Sales Revenue", type: "Revenue", category: "Operating Revenue", balance: 3400000, currency: "USD", isActive: true },
  { id: "acc-5010", code: "5010", name: "Cost of Goods Sold (COGS)", type: "Expense", category: "Direct Costs", balance: 1650000, currency: "USD", isActive: true },
  { id: "acc-6010", code: "6010", name: "R&D and Engineering Salaries", type: "Expense", category: "Operating Expense", balance: 480000, currency: "USD", isActive: true },
];

export const DEMO_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "je-2026-001",
    entryNumber: "JE-2026-001",
    date: "2026-08-15",
    description: "Enterprise Q3 Software License Revenue Settlement",
    status: "Posted",
    postedBy: "Alex Vance",
    totalDebit: 150000,
    totalCredit: 150000,
    lines: [
      { accountId: "acc-1010", accountCode: "1010", accountName: "Operating Cash & Bank", debit: 150000, credit: 0, memo: "Wire transfer payment from CyberTech Corp" },
      { accountId: "acc-4010", accountCode: "4010", accountName: "Enterprise Product Sales Revenue", debit: 0, credit: 150000, memo: "Q3 Software license settlement" }
    ]
  },
  {
    id: "je-2026-002",
    entryNumber: "JE-2026-002",
    date: "2026-08-20",
    description: "Raw Material Procurement Dispatch Payment",
    status: "Posted",
    postedBy: "Alex Vance",
    totalDebit: 45000,
    totalCredit: 45000,
    lines: [
      { accountId: "acc-1300", accountCode: "1300", accountName: "Raw Material Inventory", debit: 45000, credit: 0, memo: "Titanium Alloy Shipment #889" },
      { accountId: "acc-2010", accountCode: "2010", accountName: "Accounts Payable", debit: 0, credit: 45000, memo: "Invoice payable to MetalCorp Industries" }
    ]
  }
];

export const DEMO_INVOICES: Invoice[] = [
  {
    id: "inv-2026-101",
    invoiceNumber: "INV-2026-101",
    customerId: "cust-1",
    customerName: "OmniTech Solutions Inc.",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 120000,
    taxTotal: 12000,
    grandTotal: 132000,
    currency: "USD",
    items: [
      { id: "ii-1", description: "ERPForge Enterprise License (100 Seats)", quantity: 1, unitPrice: 100000, taxRate: 0.1, amount: 110000 },
      { id: "ii-2", description: "Dedicated Cloud SLA & Priority Support", quantity: 1, unitPrice: 20000, taxRate: 0.1, amount: 22000 }
    ]
  },
  {
    id: "inv-2026-102",
    invoiceNumber: "INV-2026-102",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-15",
    dueDate: "2026-09-15",
    status: "Sent",
    subtotal: 85000,
    taxTotal: 8500,
    grandTotal: 93500,
    currency: "USD",
    items: [
      { id: "ii-3", description: "MRP Industrial Workstation Hardware Module", quantity: 5, unitPrice: 17000, taxRate: 0.1, amount: 93500 }
    ]
  }
];

export const DEMO_WAREHOUSES: Warehouse[] = [
  { id: "wh-01", code: "WH-EAST", name: "New York Central Logistics Hub", location: "Queens, NY", capacityUnits: 50000, usedUnits: 32400, managerName: "Marcus Brody", contactEmail: "m.brody@apexglobal.com" },
  { id: "wh-02", code: "WH-WEST", name: "Silicon Valley Tech Depot", location: "San Jose, CA", capacityUnits: 35000, usedUnits: 21000, managerName: "Elena Rostova", contactEmail: "e.rostova@apexglobal.com" },
  { id: "wh-03", code: "WH-EU", name: "Rotterdam International Freight Terminal", location: "Rotterdam, Netherlands", capacityUnits: 80000, usedUnits: 58900, managerName: "Jan de Jong", contactEmail: "j.dejong@apexglobal.com" }
];

export const DEMO_STOCK_ITEMS: StockItem[] = [
  {
    id: "stock-1",
    sku: "COMP-CPU-9900X",
    name: "Enterprise Neural Compute Processor 9900X",
    category: "Semiconductors",
    warehouseId: "wh-01",
    warehouseName: "New York Central Logistics Hub",
    quantityOnHand: 450,
    reorderPoint: 100,
    unitCost: 650,
    sellingPrice: 1200,
    valuationMethod: "FIFO",
    totalValuation: 292500,
    unit: "Units",
    barcode: "SKU-9900X-BARCODE-01",
    lastRestockedDate: "2026-08-10"
  },
  {
    id: "stock-2",
    sku: "RAW-TITANIUM-INGOT",
    name: "Aerospace Grade Titanium Ingot (Grade 5)",
    category: "Raw Metals",
    warehouseId: "wh-01",
    warehouseName: "New York Central Logistics Hub",
    quantityOnHand: 1200,
    reorderPoint: 300,
    unitCost: 180,
    sellingPrice: 320,
    valuationMethod: "WeightedAverage",
    totalValuation: 216000,
    unit: "Kg",
    barcode: "SKU-TIT-INGOT-02",
    lastRestockedDate: "2026-08-18"
  },
  {
    id: "stock-3",
    sku: "OPT-SENSOR-ARRAY",
    name: "LiDAR Precision Spatial Sensor Array",
    category: "Sensory Electronics",
    warehouseId: "wh-02",
    warehouseName: "Silicon Valley Tech Depot",
    quantityOnHand: 80,
    reorderPoint: 120, // Triggers Low Stock Alert
    unitCost: 850,
    sellingPrice: 1650,
    valuationMethod: "FIFO",
    totalValuation: 68000,
    unit: "Units",
    barcode: "SKU-LIDAR-SENS-03",
    lastRestockedDate: "2026-07-25"
  }
];

export const DEMO_DEALS: Deal[] = [
  {
    id: "deal-1",
    title: "Global Supply Chain Modernization Contract",
    companyName: "Aethelgard Logistics Group",
    contactPerson: "Lord Sterling",
    email: "sterling@aethelgard.org",
    stage: "Negotiation",
    value: 450000,
    probability: 85,
    expectedCloseDate: "2026-09-15",
    assignedSalesRep: "Sarah Jenkins",
    notes: "Client reviewing SLA terms for multi-warehouse automation module."
  },
  {
    id: "deal-2",
    title: "Automated MRP Shop Floor Rollout",
    companyName: "Titan Motors Ltd.",
    contactPerson: "Claire Redfield",
    email: "c.redfield@titanmotors.com",
    stage: "Proposal",
    value: 280000,
    probability: 60,
    expectedCloseDate: "2026-09-30",
    assignedSalesRep: "David Kim",
    notes: "Demonstrated BOM hierarchy and Work Order scheduling lab."
  }
];

export const DEMO_EMPLOYEES: Employee[] = [
  { id: "emp-101", employeeCode: "EMP-101", fullName: "Dr. Aris Thorne", email: "a.thorne@apexglobal.com", department: "Engineering & R&D", jobTitle: "Chief Technology Architect", joiningDate: "2022-03-01", baseSalary: 185000, payFrequency: "Monthly", employmentType: "Full-Time", status: "Active", avatarUrl: "👨‍💻" },
  { id: "emp-102", employeeCode: "EMP-102", fullName: "Samantha Reed", email: "s.reed@apexglobal.com", department: "Financial Operations", jobTitle: "Senior Controller", joiningDate: "2023-01-15", baseSalary: 140000, payFrequency: "Monthly", employmentType: "Full-Time", status: "Active", avatarUrl: "👩‍💼" },
  { id: "emp-103", employeeCode: "EMP-103", fullName: "Viktor Vance", email: "v.vance@apexglobal.com", department: "Supply Chain & Logistics", jobTitle: "Logistics Director", joiningDate: "2021-11-10", baseSalary: 155000, payFrequency: "Monthly", employmentType: "Full-Time", status: "Active", avatarUrl: "📦" }
];

export const DEMO_BOMS: BillOfMaterials[] = [
  {
    id: "bom-01",
    bomNumber: "BOM-ROBOTIC-ARM-V4",
    productSku: "PROD-ARM-V4",
    productName: "Autonomous Industrial Robotic Assembly Arm V4",
    revision: "4.2",
    version: "2026.1",
    totalMaterialCost: 12500,
    laborHours: 45,
    items: [
      { sku: "RAW-TITANIUM-INGOT", itemName: "Aerospace Titanium Ingot", quantityRequired: 25, unitCost: 180, totalCost: 4500 },
      { sku: "COMP-CPU-9900X", itemName: "Neural Compute Processor", quantityRequired: 2, unitCost: 650, totalCost: 1300 },
      { sku: "OPT-SENSOR-ARRAY", itemName: "LiDAR Precision Spatial Sensor", quantityRequired: 4, unitCost: 850, totalCost: 3400 }
    ]
  }
];

export const DEMO_WORK_ORDERS: WorkOrder[] = [
  {
    id: "wo-8801",
    orderNumber: "WO-2026-8801",
    bomId: "bom-01",
    productName: "Autonomous Industrial Robotic Assembly Arm V4",
    quantityToProduce: 10,
    status: "In Progress",
    startDate: "2026-08-20",
    targetCompletionDate: "2026-09-05",
    completedQuantity: 4,
    supervisorName: "Karl Urban"
  }
];

export const DEMO_PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: "po-5501",
    poNumber: "PO-2026-5501",
    vendorId: "v-1",
    vendorName: "MetalCorp Industries Corp",
    orderDate: "2026-08-10",
    expectedDeliveryDate: "2026-09-01",
    status: "Approved",
    grandTotal: 45000,
    lines: [
      { sku: "RAW-TITANIUM-INGOT", itemName: "Aerospace Titanium Ingot Grade 5", quantityOrdered: 250, unitCost: 180, lineTotal: 45000 }
    ]
  }
];

export const DEMO_WORKFLOWS: WorkflowGraph[] = [
  {
    id: "wf-101",
    name: "Automated Reorder Point Trigger & PO Draft",
    description: "Triggers a Purchase Order draft whenever stock drops below specified reorder thresholds.",
    isActive: true,
    triggerEvent: "INVENTORY_LOW_STOCK",
    executionCount: 142,
    nodes: {
      "node-1": { id: "node-1", title: "Low Stock Event Listener", type: "Trigger", config: { threshold: "ReorderPoint" }, position: { x: 100, y: 100 }, nextIds: ["node-2"] },
      "node-2": { id: "node-2", title: "Check Supplier Contract SLA", type: "Condition", config: { minRating: 4.5 }, position: { x: 350, y: 100 }, nextIds: ["node-3"] },
      "node-3": { id: "node-3", title: "Generate Draft Purchase Order", type: "Action", config: { autoApproveUnder: 50000 }, position: { x: 600, y: 100 }, nextIds: [] }
    }
  }
];

export const DEMO_AUDIT_LOGS: AuditLog[] = [
  { id: "al-1", timestamp: "2026-08-29 14:22:10", userId: "user-admin-1", userName: "Alex Vance", action: "POSTED_JOURNAL_ENTRY", module: "Financials", details: "Posted JE-2026-001 ($150,000)", ipAddress: "192.168.1.45" },
  { id: "al-2", timestamp: "2026-08-29 16:05:40", userId: "user-admin-1", userName: "Alex Vance", action: "APPROVED_WORK_ORDER", module: "Manufacturing", details: "Approved WO-2026-8801 for 10 units", ipAddress: "192.168.1.45" }
];

export const DEMO_BUGS: Bug[] = [
  { id: "bug-1", bugCode: "ERP-BUG-101", title: "LIFO Valuation Rounding Variance in Multi-Currency Ledger", module: "Financials", severity: "High", status: "In Progress", reportedBy: "Samantha Reed", assignee: "Dr. Aris Thorne", description: "LIFO valuation engine exhibits 0.01 cent rounding discrepancy during foreign currency conversions.", reproductionSteps: "1. Create foreign PO\\n2. Receive stock using LIFO\\n3. Verify ledger posting" }
];

export const DEMO_SETTINGS: SystemSettings = {
  organizationName: "Apex Global Dynamics Inc.",
  currency: "USD",
  theme: "Dark",
  autoSaveIntervalSeconds: 15,
  enableAIAnomalyDetection: true,
  enableAuditLogging: true,
  storageAdapter: "IndexedDB"
};
