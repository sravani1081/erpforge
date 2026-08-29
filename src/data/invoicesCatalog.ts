import { Invoice } from "../types/domain";

export const INVOICES_CATALOG: Invoice[] = [
  {
    id: "inv-cat-1",
    invoiceNumber: "INV-2026-0001",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 16599,
    taxTotal: 1659,
    grandTotal: 18258,
    currency: "USD",
    items: [
      { id: "ii-cat-1-1", description: "ERPForge Enterprise Module Billing #1", quantity: 1, unitPrice: 8299, taxRate: 0.1, amount: 16599 }
    ]
  },
  {
    id: "inv-cat-2",
    invoiceNumber: "INV-2026-0002",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 338500,
    taxTotal: 33850,
    grandTotal: 372350,
    currency: "USD",
    items: [
      { id: "ii-cat-2-1", description: "ERPForge Enterprise Module Billing #2", quantity: 5, unitPrice: 169250, taxRate: 0.1, amount: 338500 }
    ]
  },
  {
    id: "inv-cat-3",
    invoiceNumber: "INV-2026-0003",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 306069,
    taxTotal: 30606,
    grandTotal: 336675,
    currency: "USD",
    items: [
      { id: "ii-cat-3-1", description: "ERPForge Enterprise Module Billing #3", quantity: 3, unitPrice: 153034, taxRate: 0.1, amount: 306069 }
    ]
  },
  {
    id: "inv-cat-4",
    invoiceNumber: "INV-2026-0004",
    customerId: "cust-5",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 122023,
    taxTotal: 12202,
    grandTotal: 134225,
    currency: "USD",
    items: [
      { id: "ii-cat-4-1", description: "ERPForge Enterprise Module Billing #4", quantity: 4, unitPrice: 61011, taxRate: 0.1, amount: 122023 }
    ]
  },
  {
    id: "inv-cat-5",
    invoiceNumber: "INV-2026-0005",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 452490,
    taxTotal: 45249,
    grandTotal: 497739,
    currency: "USD",
    items: [
      { id: "ii-cat-5-1", description: "ERPForge Enterprise Module Billing #5", quantity: 1, unitPrice: 226245, taxRate: 0.1, amount: 452490 }
    ]
  },
  {
    id: "inv-cat-6",
    invoiceNumber: "INV-2026-0006",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 172027,
    taxTotal: 17202,
    grandTotal: 189229,
    currency: "USD",
    items: [
      { id: "ii-cat-6-1", description: "ERPForge Enterprise Module Billing #6", quantity: 1, unitPrice: 86013, taxRate: 0.1, amount: 172027 }
    ]
  },
  {
    id: "inv-cat-7",
    invoiceNumber: "INV-2026-0007",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 426098,
    taxTotal: 42609,
    grandTotal: 468707,
    currency: "USD",
    items: [
      { id: "ii-cat-7-1", description: "ERPForge Enterprise Module Billing #7", quantity: 5, unitPrice: 213049, taxRate: 0.1, amount: 426098 }
    ]
  },
  {
    id: "inv-cat-8",
    invoiceNumber: "INV-2026-0008",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 275055,
    taxTotal: 27505,
    grandTotal: 302560,
    currency: "USD",
    items: [
      { id: "ii-cat-8-1", description: "ERPForge Enterprise Module Billing #8", quantity: 8, unitPrice: 137527, taxRate: 0.1, amount: 275055 }
    ]
  },
  {
    id: "inv-cat-9",
    invoiceNumber: "INV-2026-0009",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 376397,
    taxTotal: 37639,
    grandTotal: 414036,
    currency: "USD",
    items: [
      { id: "ii-cat-9-1", description: "ERPForge Enterprise Module Billing #9", quantity: 10, unitPrice: 188198, taxRate: 0.1, amount: 376397 }
    ]
  },
  {
    id: "inv-cat-10",
    invoiceNumber: "INV-2026-0010",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 479858,
    taxTotal: 47985,
    grandTotal: 527843,
    currency: "USD",
    items: [
      { id: "ii-cat-10-1", description: "ERPForge Enterprise Module Billing #10", quantity: 4, unitPrice: 239929, taxRate: 0.1, amount: 479858 }
    ]
  },
  {
    id: "inv-cat-11",
    invoiceNumber: "INV-2026-0011",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 245690,
    taxTotal: 24569,
    grandTotal: 270259,
    currency: "USD",
    items: [
      { id: "ii-cat-11-1", description: "ERPForge Enterprise Module Billing #11", quantity: 5, unitPrice: 122845, taxRate: 0.1, amount: 245690 }
    ]
  },
  {
    id: "inv-cat-12",
    invoiceNumber: "INV-2026-0012",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 315228,
    taxTotal: 31522,
    grandTotal: 346750,
    currency: "USD",
    items: [
      { id: "ii-cat-12-1", description: "ERPForge Enterprise Module Billing #12", quantity: 9, unitPrice: 157614, taxRate: 0.1, amount: 315228 }
    ]
  },
  {
    id: "inv-cat-13",
    invoiceNumber: "INV-2026-0013",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 472691,
    taxTotal: 47269,
    grandTotal: 519960,
    currency: "USD",
    items: [
      { id: "ii-cat-13-1", description: "ERPForge Enterprise Module Billing #13", quantity: 10, unitPrice: 236345, taxRate: 0.1, amount: 472691 }
    ]
  },
  {
    id: "inv-cat-14",
    invoiceNumber: "INV-2026-0014",
    customerId: "cust-5",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 292309,
    taxTotal: 29230,
    grandTotal: 321539,
    currency: "USD",
    items: [
      { id: "ii-cat-14-1", description: "ERPForge Enterprise Module Billing #14", quantity: 9, unitPrice: 146154, taxRate: 0.1, amount: 292309 }
    ]
  },
  {
    id: "inv-cat-15",
    invoiceNumber: "INV-2026-0015",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 321712,
    taxTotal: 32171,
    grandTotal: 353883,
    currency: "USD",
    items: [
      { id: "ii-cat-15-1", description: "ERPForge Enterprise Module Billing #15", quantity: 6, unitPrice: 160856, taxRate: 0.1, amount: 321712 }
    ]
  },
  {
    id: "inv-cat-16",
    invoiceNumber: "INV-2026-0016",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 43870,
    taxTotal: 4387,
    grandTotal: 48257,
    currency: "USD",
    items: [
      { id: "ii-cat-16-1", description: "ERPForge Enterprise Module Billing #16", quantity: 6, unitPrice: 21935, taxRate: 0.1, amount: 43870 }
    ]
  },
  {
    id: "inv-cat-17",
    invoiceNumber: "INV-2026-0017",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 254784,
    taxTotal: 25478,
    grandTotal: 280262,
    currency: "USD",
    items: [
      { id: "ii-cat-17-1", description: "ERPForge Enterprise Module Billing #17", quantity: 10, unitPrice: 127392, taxRate: 0.1, amount: 254784 }
    ]
  },
  {
    id: "inv-cat-18",
    invoiceNumber: "INV-2026-0018",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 372378,
    taxTotal: 37237,
    grandTotal: 409615,
    currency: "USD",
    items: [
      { id: "ii-cat-18-1", description: "ERPForge Enterprise Module Billing #18", quantity: 4, unitPrice: 186189, taxRate: 0.1, amount: 372378 }
    ]
  },
  {
    id: "inv-cat-19",
    invoiceNumber: "INV-2026-0019",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 407971,
    taxTotal: 40797,
    grandTotal: 448768,
    currency: "USD",
    items: [
      { id: "ii-cat-19-1", description: "ERPForge Enterprise Module Billing #19", quantity: 5, unitPrice: 203985, taxRate: 0.1, amount: 407971 }
    ]
  },
  {
    id: "inv-cat-20",
    invoiceNumber: "INV-2026-0020",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 141390,
    taxTotal: 14139,
    grandTotal: 155529,
    currency: "USD",
    items: [
      { id: "ii-cat-20-1", description: "ERPForge Enterprise Module Billing #20", quantity: 1, unitPrice: 70695, taxRate: 0.1, amount: 141390 }
    ]
  },
  {
    id: "inv-cat-21",
    invoiceNumber: "INV-2026-0021",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 103952,
    taxTotal: 10395,
    grandTotal: 114347,
    currency: "USD",
    items: [
      { id: "ii-cat-21-1", description: "ERPForge Enterprise Module Billing #21", quantity: 4, unitPrice: 51976, taxRate: 0.1, amount: 103952 }
    ]
  },
  {
    id: "inv-cat-22",
    invoiceNumber: "INV-2026-0022",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 336121,
    taxTotal: 33612,
    grandTotal: 369733,
    currency: "USD",
    items: [
      { id: "ii-cat-22-1", description: "ERPForge Enterprise Module Billing #22", quantity: 5, unitPrice: 168060, taxRate: 0.1, amount: 336121 }
    ]
  },
  {
    id: "inv-cat-23",
    invoiceNumber: "INV-2026-0023",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 38607,
    taxTotal: 3860,
    grandTotal: 42467,
    currency: "USD",
    items: [
      { id: "ii-cat-23-1", description: "ERPForge Enterprise Module Billing #23", quantity: 2, unitPrice: 19303, taxRate: 0.1, amount: 38607 }
    ]
  },
  {
    id: "inv-cat-24",
    invoiceNumber: "INV-2026-0024",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 216427,
    taxTotal: 21642,
    grandTotal: 238069,
    currency: "USD",
    items: [
      { id: "ii-cat-24-1", description: "ERPForge Enterprise Module Billing #24", quantity: 6, unitPrice: 108213, taxRate: 0.1, amount: 216427 }
    ]
  },
  {
    id: "inv-cat-25",
    invoiceNumber: "INV-2026-0025",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 183127,
    taxTotal: 18312,
    grandTotal: 201439,
    currency: "USD",
    items: [
      { id: "ii-cat-25-1", description: "ERPForge Enterprise Module Billing #25", quantity: 5, unitPrice: 91563, taxRate: 0.1, amount: 183127 }
    ]
  },
  {
    id: "inv-cat-26",
    invoiceNumber: "INV-2026-0026",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 448411,
    taxTotal: 44841,
    grandTotal: 493252,
    currency: "USD",
    items: [
      { id: "ii-cat-26-1", description: "ERPForge Enterprise Module Billing #26", quantity: 7, unitPrice: 224205, taxRate: 0.1, amount: 448411 }
    ]
  },
  {
    id: "inv-cat-27",
    invoiceNumber: "INV-2026-0027",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 75177,
    taxTotal: 7517,
    grandTotal: 82694,
    currency: "USD",
    items: [
      { id: "ii-cat-27-1", description: "ERPForge Enterprise Module Billing #27", quantity: 1, unitPrice: 37588, taxRate: 0.1, amount: 75177 }
    ]
  },
  {
    id: "inv-cat-28",
    invoiceNumber: "INV-2026-0028",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 37743,
    taxTotal: 3774,
    grandTotal: 41517,
    currency: "USD",
    items: [
      { id: "ii-cat-28-1", description: "ERPForge Enterprise Module Billing #28", quantity: 5, unitPrice: 18871, taxRate: 0.1, amount: 37743 }
    ]
  },
  {
    id: "inv-cat-29",
    invoiceNumber: "INV-2026-0029",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 211170,
    taxTotal: 21117,
    grandTotal: 232287,
    currency: "USD",
    items: [
      { id: "ii-cat-29-1", description: "ERPForge Enterprise Module Billing #29", quantity: 5, unitPrice: 105585, taxRate: 0.1, amount: 211170 }
    ]
  },
  {
    id: "inv-cat-30",
    invoiceNumber: "INV-2026-0030",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 60887,
    taxTotal: 6088,
    grandTotal: 66975,
    currency: "USD",
    items: [
      { id: "ii-cat-30-1", description: "ERPForge Enterprise Module Billing #30", quantity: 3, unitPrice: 30443, taxRate: 0.1, amount: 60887 }
    ]
  },
  {
    id: "inv-cat-31",
    invoiceNumber: "INV-2026-0031",
    customerId: "cust-2",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 263792,
    taxTotal: 26379,
    grandTotal: 290171,
    currency: "USD",
    items: [
      { id: "ii-cat-31-1", description: "ERPForge Enterprise Module Billing #31", quantity: 4, unitPrice: 131896, taxRate: 0.1, amount: 263792 }
    ]
  },
  {
    id: "inv-cat-32",
    invoiceNumber: "INV-2026-0032",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 294649,
    taxTotal: 29464,
    grandTotal: 324113,
    currency: "USD",
    items: [
      { id: "ii-cat-32-1", description: "ERPForge Enterprise Module Billing #32", quantity: 7, unitPrice: 147324, taxRate: 0.1, amount: 294649 }
    ]
  },
  {
    id: "inv-cat-33",
    invoiceNumber: "INV-2026-0033",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 34950,
    taxTotal: 3495,
    grandTotal: 38445,
    currency: "USD",
    items: [
      { id: "ii-cat-33-1", description: "ERPForge Enterprise Module Billing #33", quantity: 10, unitPrice: 17475, taxRate: 0.1, amount: 34950 }
    ]
  },
  {
    id: "inv-cat-34",
    invoiceNumber: "INV-2026-0034",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 375485,
    taxTotal: 37548,
    grandTotal: 413033,
    currency: "USD",
    items: [
      { id: "ii-cat-34-1", description: "ERPForge Enterprise Module Billing #34", quantity: 8, unitPrice: 187742, taxRate: 0.1, amount: 375485 }
    ]
  },
  {
    id: "inv-cat-35",
    invoiceNumber: "INV-2026-0035",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 179367,
    taxTotal: 17936,
    grandTotal: 197303,
    currency: "USD",
    items: [
      { id: "ii-cat-35-1", description: "ERPForge Enterprise Module Billing #35", quantity: 9, unitPrice: 89683, taxRate: 0.1, amount: 179367 }
    ]
  },
  {
    id: "inv-cat-36",
    invoiceNumber: "INV-2026-0036",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 274125,
    taxTotal: 27412,
    grandTotal: 301537,
    currency: "USD",
    items: [
      { id: "ii-cat-36-1", description: "ERPForge Enterprise Module Billing #36", quantity: 8, unitPrice: 137062, taxRate: 0.1, amount: 274125 }
    ]
  },
  {
    id: "inv-cat-37",
    invoiceNumber: "INV-2026-0037",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 254322,
    taxTotal: 25432,
    grandTotal: 279754,
    currency: "USD",
    items: [
      { id: "ii-cat-37-1", description: "ERPForge Enterprise Module Billing #37", quantity: 10, unitPrice: 127161, taxRate: 0.1, amount: 254322 }
    ]
  },
  {
    id: "inv-cat-38",
    invoiceNumber: "INV-2026-0038",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 457347,
    taxTotal: 45734,
    grandTotal: 503081,
    currency: "USD",
    items: [
      { id: "ii-cat-38-1", description: "ERPForge Enterprise Module Billing #38", quantity: 5, unitPrice: 228673, taxRate: 0.1, amount: 457347 }
    ]
  },
  {
    id: "inv-cat-39",
    invoiceNumber: "INV-2026-0039",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 436046,
    taxTotal: 43604,
    grandTotal: 479650,
    currency: "USD",
    items: [
      { id: "ii-cat-39-1", description: "ERPForge Enterprise Module Billing #39", quantity: 4, unitPrice: 218023, taxRate: 0.1, amount: 436046 }
    ]
  },
  {
    id: "inv-cat-40",
    invoiceNumber: "INV-2026-0040",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 487792,
    taxTotal: 48779,
    grandTotal: 536571,
    currency: "USD",
    items: [
      { id: "ii-cat-40-1", description: "ERPForge Enterprise Module Billing #40", quantity: 7, unitPrice: 243896, taxRate: 0.1, amount: 487792 }
    ]
  },
  {
    id: "inv-cat-41",
    invoiceNumber: "INV-2026-0041",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 164865,
    taxTotal: 16486,
    grandTotal: 181351,
    currency: "USD",
    items: [
      { id: "ii-cat-41-1", description: "ERPForge Enterprise Module Billing #41", quantity: 8, unitPrice: 82432, taxRate: 0.1, amount: 164865 }
    ]
  },
  {
    id: "inv-cat-42",
    invoiceNumber: "INV-2026-0042",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 362169,
    taxTotal: 36216,
    grandTotal: 398385,
    currency: "USD",
    items: [
      { id: "ii-cat-42-1", description: "ERPForge Enterprise Module Billing #42", quantity: 8, unitPrice: 181084, taxRate: 0.1, amount: 362169 }
    ]
  },
  {
    id: "inv-cat-43",
    invoiceNumber: "INV-2026-0043",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 417469,
    taxTotal: 41746,
    grandTotal: 459215,
    currency: "USD",
    items: [
      { id: "ii-cat-43-1", description: "ERPForge Enterprise Module Billing #43", quantity: 4, unitPrice: 208734, taxRate: 0.1, amount: 417469 }
    ]
  },
  {
    id: "inv-cat-44",
    invoiceNumber: "INV-2026-0044",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 117667,
    taxTotal: 11766,
    grandTotal: 129433,
    currency: "USD",
    items: [
      { id: "ii-cat-44-1", description: "ERPForge Enterprise Module Billing #44", quantity: 2, unitPrice: 58833, taxRate: 0.1, amount: 117667 }
    ]
  },
  {
    id: "inv-cat-45",
    invoiceNumber: "INV-2026-0045",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 170499,
    taxTotal: 17049,
    grandTotal: 187548,
    currency: "USD",
    items: [
      { id: "ii-cat-45-1", description: "ERPForge Enterprise Module Billing #45", quantity: 3, unitPrice: 85249, taxRate: 0.1, amount: 170499 }
    ]
  },
  {
    id: "inv-cat-46",
    invoiceNumber: "INV-2026-0046",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 137836,
    taxTotal: 13783,
    grandTotal: 151619,
    currency: "USD",
    items: [
      { id: "ii-cat-46-1", description: "ERPForge Enterprise Module Billing #46", quantity: 6, unitPrice: 68918, taxRate: 0.1, amount: 137836 }
    ]
  },
  {
    id: "inv-cat-47",
    invoiceNumber: "INV-2026-0047",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 15173,
    taxTotal: 1517,
    grandTotal: 16690,
    currency: "USD",
    items: [
      { id: "ii-cat-47-1", description: "ERPForge Enterprise Module Billing #47", quantity: 8, unitPrice: 7586, taxRate: 0.1, amount: 15173 }
    ]
  },
  {
    id: "inv-cat-48",
    invoiceNumber: "INV-2026-0048",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 172855,
    taxTotal: 17285,
    grandTotal: 190140,
    currency: "USD",
    items: [
      { id: "ii-cat-48-1", description: "ERPForge Enterprise Module Billing #48", quantity: 6, unitPrice: 86427, taxRate: 0.1, amount: 172855 }
    ]
  },
  {
    id: "inv-cat-49",
    invoiceNumber: "INV-2026-0049",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 262023,
    taxTotal: 26202,
    grandTotal: 288225,
    currency: "USD",
    items: [
      { id: "ii-cat-49-1", description: "ERPForge Enterprise Module Billing #49", quantity: 9, unitPrice: 131011, taxRate: 0.1, amount: 262023 }
    ]
  },
  {
    id: "inv-cat-50",
    invoiceNumber: "INV-2026-0050",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 196106,
    taxTotal: 19610,
    grandTotal: 215716,
    currency: "USD",
    items: [
      { id: "ii-cat-50-1", description: "ERPForge Enterprise Module Billing #50", quantity: 7, unitPrice: 98053, taxRate: 0.1, amount: 196106 }
    ]
  },
  {
    id: "inv-cat-51",
    invoiceNumber: "INV-2026-0051",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 74112,
    taxTotal: 7411,
    grandTotal: 81523,
    currency: "USD",
    items: [
      { id: "ii-cat-51-1", description: "ERPForge Enterprise Module Billing #51", quantity: 10, unitPrice: 37056, taxRate: 0.1, amount: 74112 }
    ]
  },
  {
    id: "inv-cat-52",
    invoiceNumber: "INV-2026-0052",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 324328,
    taxTotal: 32432,
    grandTotal: 356760,
    currency: "USD",
    items: [
      { id: "ii-cat-52-1", description: "ERPForge Enterprise Module Billing #52", quantity: 3, unitPrice: 162164, taxRate: 0.1, amount: 324328 }
    ]
  },
  {
    id: "inv-cat-53",
    invoiceNumber: "INV-2026-0053",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 155691,
    taxTotal: 15569,
    grandTotal: 171260,
    currency: "USD",
    items: [
      { id: "ii-cat-53-1", description: "ERPForge Enterprise Module Billing #53", quantity: 7, unitPrice: 77845, taxRate: 0.1, amount: 155691 }
    ]
  },
  {
    id: "inv-cat-54",
    invoiceNumber: "INV-2026-0054",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 387952,
    taxTotal: 38795,
    grandTotal: 426747,
    currency: "USD",
    items: [
      { id: "ii-cat-54-1", description: "ERPForge Enterprise Module Billing #54", quantity: 2, unitPrice: 193976, taxRate: 0.1, amount: 387952 }
    ]
  },
  {
    id: "inv-cat-55",
    invoiceNumber: "INV-2026-0055",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 184943,
    taxTotal: 18494,
    grandTotal: 203437,
    currency: "USD",
    items: [
      { id: "ii-cat-55-1", description: "ERPForge Enterprise Module Billing #55", quantity: 10, unitPrice: 92471, taxRate: 0.1, amount: 184943 }
    ]
  },
  {
    id: "inv-cat-56",
    invoiceNumber: "INV-2026-0056",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 288991,
    taxTotal: 28899,
    grandTotal: 317890,
    currency: "USD",
    items: [
      { id: "ii-cat-56-1", description: "ERPForge Enterprise Module Billing #56", quantity: 1, unitPrice: 144495, taxRate: 0.1, amount: 288991 }
    ]
  },
  {
    id: "inv-cat-57",
    invoiceNumber: "INV-2026-0057",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 26307,
    taxTotal: 2630,
    grandTotal: 28937,
    currency: "USD",
    items: [
      { id: "ii-cat-57-1", description: "ERPForge Enterprise Module Billing #57", quantity: 6, unitPrice: 13153, taxRate: 0.1, amount: 26307 }
    ]
  },
  {
    id: "inv-cat-58",
    invoiceNumber: "INV-2026-0058",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 140161,
    taxTotal: 14016,
    grandTotal: 154177,
    currency: "USD",
    items: [
      { id: "ii-cat-58-1", description: "ERPForge Enterprise Module Billing #58", quantity: 1, unitPrice: 70080, taxRate: 0.1, amount: 140161 }
    ]
  },
  {
    id: "inv-cat-59",
    invoiceNumber: "INV-2026-0059",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 15433,
    taxTotal: 1543,
    grandTotal: 16976,
    currency: "USD",
    items: [
      { id: "ii-cat-59-1", description: "ERPForge Enterprise Module Billing #59", quantity: 5, unitPrice: 7716, taxRate: 0.1, amount: 15433 }
    ]
  },
  {
    id: "inv-cat-60",
    invoiceNumber: "INV-2026-0060",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 482347,
    taxTotal: 48234,
    grandTotal: 530581,
    currency: "USD",
    items: [
      { id: "ii-cat-60-1", description: "ERPForge Enterprise Module Billing #60", quantity: 2, unitPrice: 241173, taxRate: 0.1, amount: 482347 }
    ]
  },
  {
    id: "inv-cat-61",
    invoiceNumber: "INV-2026-0061",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 416499,
    taxTotal: 41649,
    grandTotal: 458148,
    currency: "USD",
    items: [
      { id: "ii-cat-61-1", description: "ERPForge Enterprise Module Billing #61", quantity: 2, unitPrice: 208249, taxRate: 0.1, amount: 416499 }
    ]
  },
  {
    id: "inv-cat-62",
    invoiceNumber: "INV-2026-0062",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 73089,
    taxTotal: 7308,
    grandTotal: 80397,
    currency: "USD",
    items: [
      { id: "ii-cat-62-1", description: "ERPForge Enterprise Module Billing #62", quantity: 10, unitPrice: 36544, taxRate: 0.1, amount: 73089 }
    ]
  },
  {
    id: "inv-cat-63",
    invoiceNumber: "INV-2026-0063",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 489281,
    taxTotal: 48928,
    grandTotal: 538209,
    currency: "USD",
    items: [
      { id: "ii-cat-63-1", description: "ERPForge Enterprise Module Billing #63", quantity: 3, unitPrice: 244640, taxRate: 0.1, amount: 489281 }
    ]
  },
  {
    id: "inv-cat-64",
    invoiceNumber: "INV-2026-0064",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 421125,
    taxTotal: 42112,
    grandTotal: 463237,
    currency: "USD",
    items: [
      { id: "ii-cat-64-1", description: "ERPForge Enterprise Module Billing #64", quantity: 6, unitPrice: 210562, taxRate: 0.1, amount: 421125 }
    ]
  },
  {
    id: "inv-cat-65",
    invoiceNumber: "INV-2026-0065",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 331744,
    taxTotal: 33174,
    grandTotal: 364918,
    currency: "USD",
    items: [
      { id: "ii-cat-65-1", description: "ERPForge Enterprise Module Billing #65", quantity: 1, unitPrice: 165872, taxRate: 0.1, amount: 331744 }
    ]
  },
  {
    id: "inv-cat-66",
    invoiceNumber: "INV-2026-0066",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 191146,
    taxTotal: 19114,
    grandTotal: 210260,
    currency: "USD",
    items: [
      { id: "ii-cat-66-1", description: "ERPForge Enterprise Module Billing #66", quantity: 9, unitPrice: 95573, taxRate: 0.1, amount: 191146 }
    ]
  },
  {
    id: "inv-cat-67",
    invoiceNumber: "INV-2026-0067",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 379109,
    taxTotal: 37910,
    grandTotal: 417019,
    currency: "USD",
    items: [
      { id: "ii-cat-67-1", description: "ERPForge Enterprise Module Billing #67", quantity: 1, unitPrice: 189554, taxRate: 0.1, amount: 379109 }
    ]
  },
  {
    id: "inv-cat-68",
    invoiceNumber: "INV-2026-0068",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 436708,
    taxTotal: 43670,
    grandTotal: 480378,
    currency: "USD",
    items: [
      { id: "ii-cat-68-1", description: "ERPForge Enterprise Module Billing #68", quantity: 6, unitPrice: 218354, taxRate: 0.1, amount: 436708 }
    ]
  },
  {
    id: "inv-cat-69",
    invoiceNumber: "INV-2026-0069",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 185818,
    taxTotal: 18581,
    grandTotal: 204399,
    currency: "USD",
    items: [
      { id: "ii-cat-69-1", description: "ERPForge Enterprise Module Billing #69", quantity: 8, unitPrice: 92909, taxRate: 0.1, amount: 185818 }
    ]
  },
  {
    id: "inv-cat-70",
    invoiceNumber: "INV-2026-0070",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 412549,
    taxTotal: 41254,
    grandTotal: 453803,
    currency: "USD",
    items: [
      { id: "ii-cat-70-1", description: "ERPForge Enterprise Module Billing #70", quantity: 7, unitPrice: 206274, taxRate: 0.1, amount: 412549 }
    ]
  },
  {
    id: "inv-cat-71",
    invoiceNumber: "INV-2026-0071",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 497421,
    taxTotal: 49742,
    grandTotal: 547163,
    currency: "USD",
    items: [
      { id: "ii-cat-71-1", description: "ERPForge Enterprise Module Billing #71", quantity: 5, unitPrice: 248710, taxRate: 0.1, amount: 497421 }
    ]
  },
  {
    id: "inv-cat-72",
    invoiceNumber: "INV-2026-0072",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 404188,
    taxTotal: 40418,
    grandTotal: 444606,
    currency: "USD",
    items: [
      { id: "ii-cat-72-1", description: "ERPForge Enterprise Module Billing #72", quantity: 6, unitPrice: 202094, taxRate: 0.1, amount: 404188 }
    ]
  },
  {
    id: "inv-cat-73",
    invoiceNumber: "INV-2026-0073",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 460225,
    taxTotal: 46022,
    grandTotal: 506247,
    currency: "USD",
    items: [
      { id: "ii-cat-73-1", description: "ERPForge Enterprise Module Billing #73", quantity: 7, unitPrice: 230112, taxRate: 0.1, amount: 460225 }
    ]
  },
  {
    id: "inv-cat-74",
    invoiceNumber: "INV-2026-0074",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 259779,
    taxTotal: 25977,
    grandTotal: 285756,
    currency: "USD",
    items: [
      { id: "ii-cat-74-1", description: "ERPForge Enterprise Module Billing #74", quantity: 9, unitPrice: 129889, taxRate: 0.1, amount: 259779 }
    ]
  },
  {
    id: "inv-cat-75",
    invoiceNumber: "INV-2026-0075",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 288014,
    taxTotal: 28801,
    grandTotal: 316815,
    currency: "USD",
    items: [
      { id: "ii-cat-75-1", description: "ERPForge Enterprise Module Billing #75", quantity: 4, unitPrice: 144007, taxRate: 0.1, amount: 288014 }
    ]
  },
  {
    id: "inv-cat-76",
    invoiceNumber: "INV-2026-0076",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 288258,
    taxTotal: 28825,
    grandTotal: 317083,
    currency: "USD",
    items: [
      { id: "ii-cat-76-1", description: "ERPForge Enterprise Module Billing #76", quantity: 7, unitPrice: 144129, taxRate: 0.1, amount: 288258 }
    ]
  },
  {
    id: "inv-cat-77",
    invoiceNumber: "INV-2026-0077",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 26137,
    taxTotal: 2613,
    grandTotal: 28750,
    currency: "USD",
    items: [
      { id: "ii-cat-77-1", description: "ERPForge Enterprise Module Billing #77", quantity: 10, unitPrice: 13068, taxRate: 0.1, amount: 26137 }
    ]
  },
  {
    id: "inv-cat-78",
    invoiceNumber: "INV-2026-0078",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 484752,
    taxTotal: 48475,
    grandTotal: 533227,
    currency: "USD",
    items: [
      { id: "ii-cat-78-1", description: "ERPForge Enterprise Module Billing #78", quantity: 5, unitPrice: 242376, taxRate: 0.1, amount: 484752 }
    ]
  },
  {
    id: "inv-cat-79",
    invoiceNumber: "INV-2026-0079",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 316943,
    taxTotal: 31694,
    grandTotal: 348637,
    currency: "USD",
    items: [
      { id: "ii-cat-79-1", description: "ERPForge Enterprise Module Billing #79", quantity: 1, unitPrice: 158471, taxRate: 0.1, amount: 316943 }
    ]
  },
  {
    id: "inv-cat-80",
    invoiceNumber: "INV-2026-0080",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 270408,
    taxTotal: 27040,
    grandTotal: 297448,
    currency: "USD",
    items: [
      { id: "ii-cat-80-1", description: "ERPForge Enterprise Module Billing #80", quantity: 7, unitPrice: 135204, taxRate: 0.1, amount: 270408 }
    ]
  },
  {
    id: "inv-cat-81",
    invoiceNumber: "INV-2026-0081",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 284273,
    taxTotal: 28427,
    grandTotal: 312700,
    currency: "USD",
    items: [
      { id: "ii-cat-81-1", description: "ERPForge Enterprise Module Billing #81", quantity: 4, unitPrice: 142136, taxRate: 0.1, amount: 284273 }
    ]
  },
  {
    id: "inv-cat-82",
    invoiceNumber: "INV-2026-0082",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 12400,
    taxTotal: 1240,
    grandTotal: 13640,
    currency: "USD",
    items: [
      { id: "ii-cat-82-1", description: "ERPForge Enterprise Module Billing #82", quantity: 10, unitPrice: 6200, taxRate: 0.1, amount: 12400 }
    ]
  },
  {
    id: "inv-cat-83",
    invoiceNumber: "INV-2026-0083",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 137049,
    taxTotal: 13704,
    grandTotal: 150753,
    currency: "USD",
    items: [
      { id: "ii-cat-83-1", description: "ERPForge Enterprise Module Billing #83", quantity: 8, unitPrice: 68524, taxRate: 0.1, amount: 137049 }
    ]
  },
  {
    id: "inv-cat-84",
    invoiceNumber: "INV-2026-0084",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 204730,
    taxTotal: 20473,
    grandTotal: 225203,
    currency: "USD",
    items: [
      { id: "ii-cat-84-1", description: "ERPForge Enterprise Module Billing #84", quantity: 10, unitPrice: 102365, taxRate: 0.1, amount: 204730 }
    ]
  },
  {
    id: "inv-cat-85",
    invoiceNumber: "INV-2026-0085",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 335408,
    taxTotal: 33540,
    grandTotal: 368948,
    currency: "USD",
    items: [
      { id: "ii-cat-85-1", description: "ERPForge Enterprise Module Billing #85", quantity: 1, unitPrice: 167704, taxRate: 0.1, amount: 335408 }
    ]
  },
  {
    id: "inv-cat-86",
    invoiceNumber: "INV-2026-0086",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 343576,
    taxTotal: 34357,
    grandTotal: 377933,
    currency: "USD",
    items: [
      { id: "ii-cat-86-1", description: "ERPForge Enterprise Module Billing #86", quantity: 9, unitPrice: 171788, taxRate: 0.1, amount: 343576 }
    ]
  },
  {
    id: "inv-cat-87",
    invoiceNumber: "INV-2026-0087",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 176816,
    taxTotal: 17681,
    grandTotal: 194497,
    currency: "USD",
    items: [
      { id: "ii-cat-87-1", description: "ERPForge Enterprise Module Billing #87", quantity: 6, unitPrice: 88408, taxRate: 0.1, amount: 176816 }
    ]
  },
  {
    id: "inv-cat-88",
    invoiceNumber: "INV-2026-0088",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 312125,
    taxTotal: 31212,
    grandTotal: 343337,
    currency: "USD",
    items: [
      { id: "ii-cat-88-1", description: "ERPForge Enterprise Module Billing #88", quantity: 7, unitPrice: 156062, taxRate: 0.1, amount: 312125 }
    ]
  },
  {
    id: "inv-cat-89",
    invoiceNumber: "INV-2026-0089",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 489555,
    taxTotal: 48955,
    grandTotal: 538510,
    currency: "USD",
    items: [
      { id: "ii-cat-89-1", description: "ERPForge Enterprise Module Billing #89", quantity: 9, unitPrice: 244777, taxRate: 0.1, amount: 489555 }
    ]
  },
  {
    id: "inv-cat-90",
    invoiceNumber: "INV-2026-0090",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 406228,
    taxTotal: 40622,
    grandTotal: 446850,
    currency: "USD",
    items: [
      { id: "ii-cat-90-1", description: "ERPForge Enterprise Module Billing #90", quantity: 6, unitPrice: 203114, taxRate: 0.1, amount: 406228 }
    ]
  },
  {
    id: "inv-cat-91",
    invoiceNumber: "INV-2026-0091",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 369735,
    taxTotal: 36973,
    grandTotal: 406708,
    currency: "USD",
    items: [
      { id: "ii-cat-91-1", description: "ERPForge Enterprise Module Billing #91", quantity: 4, unitPrice: 184867, taxRate: 0.1, amount: 369735 }
    ]
  },
  {
    id: "inv-cat-92",
    invoiceNumber: "INV-2026-0092",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 377105,
    taxTotal: 37710,
    grandTotal: 414815,
    currency: "USD",
    items: [
      { id: "ii-cat-92-1", description: "ERPForge Enterprise Module Billing #92", quantity: 10, unitPrice: 188552, taxRate: 0.1, amount: 377105 }
    ]
  },
  {
    id: "inv-cat-93",
    invoiceNumber: "INV-2026-0093",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 483096,
    taxTotal: 48309,
    grandTotal: 531405,
    currency: "USD",
    items: [
      { id: "ii-cat-93-1", description: "ERPForge Enterprise Module Billing #93", quantity: 10, unitPrice: 241548, taxRate: 0.1, amount: 483096 }
    ]
  },
  {
    id: "inv-cat-94",
    invoiceNumber: "INV-2026-0094",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 279335,
    taxTotal: 27933,
    grandTotal: 307268,
    currency: "USD",
    items: [
      { id: "ii-cat-94-1", description: "ERPForge Enterprise Module Billing #94", quantity: 9, unitPrice: 139667, taxRate: 0.1, amount: 279335 }
    ]
  },
  {
    id: "inv-cat-95",
    invoiceNumber: "INV-2026-0095",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 281065,
    taxTotal: 28106,
    grandTotal: 309171,
    currency: "USD",
    items: [
      { id: "ii-cat-95-1", description: "ERPForge Enterprise Module Billing #95", quantity: 1, unitPrice: 140532, taxRate: 0.1, amount: 281065 }
    ]
  },
  {
    id: "inv-cat-96",
    invoiceNumber: "INV-2026-0096",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 117070,
    taxTotal: 11707,
    grandTotal: 128777,
    currency: "USD",
    items: [
      { id: "ii-cat-96-1", description: "ERPForge Enterprise Module Billing #96", quantity: 4, unitPrice: 58535, taxRate: 0.1, amount: 117070 }
    ]
  },
  {
    id: "inv-cat-97",
    invoiceNumber: "INV-2026-0097",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 364943,
    taxTotal: 36494,
    grandTotal: 401437,
    currency: "USD",
    items: [
      { id: "ii-cat-97-1", description: "ERPForge Enterprise Module Billing #97", quantity: 10, unitPrice: 182471, taxRate: 0.1, amount: 364943 }
    ]
  },
  {
    id: "inv-cat-98",
    invoiceNumber: "INV-2026-0098",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 56585,
    taxTotal: 5658,
    grandTotal: 62243,
    currency: "USD",
    items: [
      { id: "ii-cat-98-1", description: "ERPForge Enterprise Module Billing #98", quantity: 6, unitPrice: 28292, taxRate: 0.1, amount: 56585 }
    ]
  },
  {
    id: "inv-cat-99",
    invoiceNumber: "INV-2026-0099",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 143542,
    taxTotal: 14354,
    grandTotal: 157896,
    currency: "USD",
    items: [
      { id: "ii-cat-99-1", description: "ERPForge Enterprise Module Billing #99", quantity: 2, unitPrice: 71771, taxRate: 0.1, amount: 143542 }
    ]
  },
  {
    id: "inv-cat-100",
    invoiceNumber: "INV-2026-0100",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 418332,
    taxTotal: 41833,
    grandTotal: 460165,
    currency: "USD",
    items: [
      { id: "ii-cat-100-1", description: "ERPForge Enterprise Module Billing #100", quantity: 5, unitPrice: 209166, taxRate: 0.1, amount: 418332 }
    ]
  },
  {
    id: "inv-cat-101",
    invoiceNumber: "INV-2026-0101",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 87876,
    taxTotal: 8787,
    grandTotal: 96663,
    currency: "USD",
    items: [
      { id: "ii-cat-101-1", description: "ERPForge Enterprise Module Billing #101", quantity: 8, unitPrice: 43938, taxRate: 0.1, amount: 87876 }
    ]
  },
  {
    id: "inv-cat-102",
    invoiceNumber: "INV-2026-0102",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 381550,
    taxTotal: 38155,
    grandTotal: 419705,
    currency: "USD",
    items: [
      { id: "ii-cat-102-1", description: "ERPForge Enterprise Module Billing #102", quantity: 3, unitPrice: 190775, taxRate: 0.1, amount: 381550 }
    ]
  },
  {
    id: "inv-cat-103",
    invoiceNumber: "INV-2026-0103",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 211761,
    taxTotal: 21176,
    grandTotal: 232937,
    currency: "USD",
    items: [
      { id: "ii-cat-103-1", description: "ERPForge Enterprise Module Billing #103", quantity: 6, unitPrice: 105880, taxRate: 0.1, amount: 211761 }
    ]
  },
  {
    id: "inv-cat-104",
    invoiceNumber: "INV-2026-0104",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 371981,
    taxTotal: 37198,
    grandTotal: 409179,
    currency: "USD",
    items: [
      { id: "ii-cat-104-1", description: "ERPForge Enterprise Module Billing #104", quantity: 1, unitPrice: 185990, taxRate: 0.1, amount: 371981 }
    ]
  },
  {
    id: "inv-cat-105",
    invoiceNumber: "INV-2026-0105",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 85593,
    taxTotal: 8559,
    grandTotal: 94152,
    currency: "USD",
    items: [
      { id: "ii-cat-105-1", description: "ERPForge Enterprise Module Billing #105", quantity: 8, unitPrice: 42796, taxRate: 0.1, amount: 85593 }
    ]
  },
  {
    id: "inv-cat-106",
    invoiceNumber: "INV-2026-0106",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 157524,
    taxTotal: 15752,
    grandTotal: 173276,
    currency: "USD",
    items: [
      { id: "ii-cat-106-1", description: "ERPForge Enterprise Module Billing #106", quantity: 9, unitPrice: 78762, taxRate: 0.1, amount: 157524 }
    ]
  },
  {
    id: "inv-cat-107",
    invoiceNumber: "INV-2026-0107",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 253170,
    taxTotal: 25317,
    grandTotal: 278487,
    currency: "USD",
    items: [
      { id: "ii-cat-107-1", description: "ERPForge Enterprise Module Billing #107", quantity: 4, unitPrice: 126585, taxRate: 0.1, amount: 253170 }
    ]
  },
  {
    id: "inv-cat-108",
    invoiceNumber: "INV-2026-0108",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 365254,
    taxTotal: 36525,
    grandTotal: 401779,
    currency: "USD",
    items: [
      { id: "ii-cat-108-1", description: "ERPForge Enterprise Module Billing #108", quantity: 5, unitPrice: 182627, taxRate: 0.1, amount: 365254 }
    ]
  },
  {
    id: "inv-cat-109",
    invoiceNumber: "INV-2026-0109",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 311373,
    taxTotal: 31137,
    grandTotal: 342510,
    currency: "USD",
    items: [
      { id: "ii-cat-109-1", description: "ERPForge Enterprise Module Billing #109", quantity: 10, unitPrice: 155686, taxRate: 0.1, amount: 311373 }
    ]
  },
  {
    id: "inv-cat-110",
    invoiceNumber: "INV-2026-0110",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 192111,
    taxTotal: 19211,
    grandTotal: 211322,
    currency: "USD",
    items: [
      { id: "ii-cat-110-1", description: "ERPForge Enterprise Module Billing #110", quantity: 2, unitPrice: 96055, taxRate: 0.1, amount: 192111 }
    ]
  },
  {
    id: "inv-cat-111",
    invoiceNumber: "INV-2026-0111",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 165731,
    taxTotal: 16573,
    grandTotal: 182304,
    currency: "USD",
    items: [
      { id: "ii-cat-111-1", description: "ERPForge Enterprise Module Billing #111", quantity: 8, unitPrice: 82865, taxRate: 0.1, amount: 165731 }
    ]
  },
  {
    id: "inv-cat-112",
    invoiceNumber: "INV-2026-0112",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 243592,
    taxTotal: 24359,
    grandTotal: 267951,
    currency: "USD",
    items: [
      { id: "ii-cat-112-1", description: "ERPForge Enterprise Module Billing #112", quantity: 9, unitPrice: 121796, taxRate: 0.1, amount: 243592 }
    ]
  },
  {
    id: "inv-cat-113",
    invoiceNumber: "INV-2026-0113",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 190236,
    taxTotal: 19023,
    grandTotal: 209259,
    currency: "USD",
    items: [
      { id: "ii-cat-113-1", description: "ERPForge Enterprise Module Billing #113", quantity: 7, unitPrice: 95118, taxRate: 0.1, amount: 190236 }
    ]
  },
  {
    id: "inv-cat-114",
    invoiceNumber: "INV-2026-0114",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 320947,
    taxTotal: 32094,
    grandTotal: 353041,
    currency: "USD",
    items: [
      { id: "ii-cat-114-1", description: "ERPForge Enterprise Module Billing #114", quantity: 8, unitPrice: 160473, taxRate: 0.1, amount: 320947 }
    ]
  },
  {
    id: "inv-cat-115",
    invoiceNumber: "INV-2026-0115",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 385026,
    taxTotal: 38502,
    grandTotal: 423528,
    currency: "USD",
    items: [
      { id: "ii-cat-115-1", description: "ERPForge Enterprise Module Billing #115", quantity: 10, unitPrice: 192513, taxRate: 0.1, amount: 385026 }
    ]
  },
  {
    id: "inv-cat-116",
    invoiceNumber: "INV-2026-0116",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 53475,
    taxTotal: 5347,
    grandTotal: 58822,
    currency: "USD",
    items: [
      { id: "ii-cat-116-1", description: "ERPForge Enterprise Module Billing #116", quantity: 3, unitPrice: 26737, taxRate: 0.1, amount: 53475 }
    ]
  },
  {
    id: "inv-cat-117",
    invoiceNumber: "INV-2026-0117",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 22732,
    taxTotal: 2273,
    grandTotal: 25005,
    currency: "USD",
    items: [
      { id: "ii-cat-117-1", description: "ERPForge Enterprise Module Billing #117", quantity: 10, unitPrice: 11366, taxRate: 0.1, amount: 22732 }
    ]
  },
  {
    id: "inv-cat-118",
    invoiceNumber: "INV-2026-0118",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 168086,
    taxTotal: 16808,
    grandTotal: 184894,
    currency: "USD",
    items: [
      { id: "ii-cat-118-1", description: "ERPForge Enterprise Module Billing #118", quantity: 9, unitPrice: 84043, taxRate: 0.1, amount: 168086 }
    ]
  },
  {
    id: "inv-cat-119",
    invoiceNumber: "INV-2026-0119",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 460083,
    taxTotal: 46008,
    grandTotal: 506091,
    currency: "USD",
    items: [
      { id: "ii-cat-119-1", description: "ERPForge Enterprise Module Billing #119", quantity: 3, unitPrice: 230041, taxRate: 0.1, amount: 460083 }
    ]
  },
  {
    id: "inv-cat-120",
    invoiceNumber: "INV-2026-0120",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 301168,
    taxTotal: 30116,
    grandTotal: 331284,
    currency: "USD",
    items: [
      { id: "ii-cat-120-1", description: "ERPForge Enterprise Module Billing #120", quantity: 1, unitPrice: 150584, taxRate: 0.1, amount: 301168 }
    ]
  },
  {
    id: "inv-cat-121",
    invoiceNumber: "INV-2026-0121",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 274689,
    taxTotal: 27468,
    grandTotal: 302157,
    currency: "USD",
    items: [
      { id: "ii-cat-121-1", description: "ERPForge Enterprise Module Billing #121", quantity: 6, unitPrice: 137344, taxRate: 0.1, amount: 274689 }
    ]
  },
  {
    id: "inv-cat-122",
    invoiceNumber: "INV-2026-0122",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 455174,
    taxTotal: 45517,
    grandTotal: 500691,
    currency: "USD",
    items: [
      { id: "ii-cat-122-1", description: "ERPForge Enterprise Module Billing #122", quantity: 5, unitPrice: 227587, taxRate: 0.1, amount: 455174 }
    ]
  },
  {
    id: "inv-cat-123",
    invoiceNumber: "INV-2026-0123",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 499228,
    taxTotal: 49922,
    grandTotal: 549150,
    currency: "USD",
    items: [
      { id: "ii-cat-123-1", description: "ERPForge Enterprise Module Billing #123", quantity: 1, unitPrice: 249614, taxRate: 0.1, amount: 499228 }
    ]
  },
  {
    id: "inv-cat-124",
    invoiceNumber: "INV-2026-0124",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 369622,
    taxTotal: 36962,
    grandTotal: 406584,
    currency: "USD",
    items: [
      { id: "ii-cat-124-1", description: "ERPForge Enterprise Module Billing #124", quantity: 1, unitPrice: 184811, taxRate: 0.1, amount: 369622 }
    ]
  },
  {
    id: "inv-cat-125",
    invoiceNumber: "INV-2026-0125",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 280125,
    taxTotal: 28012,
    grandTotal: 308137,
    currency: "USD",
    items: [
      { id: "ii-cat-125-1", description: "ERPForge Enterprise Module Billing #125", quantity: 9, unitPrice: 140062, taxRate: 0.1, amount: 280125 }
    ]
  },
  {
    id: "inv-cat-126",
    invoiceNumber: "INV-2026-0126",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 336578,
    taxTotal: 33657,
    grandTotal: 370235,
    currency: "USD",
    items: [
      { id: "ii-cat-126-1", description: "ERPForge Enterprise Module Billing #126", quantity: 5, unitPrice: 168289, taxRate: 0.1, amount: 336578 }
    ]
  },
  {
    id: "inv-cat-127",
    invoiceNumber: "INV-2026-0127",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 103294,
    taxTotal: 10329,
    grandTotal: 113623,
    currency: "USD",
    items: [
      { id: "ii-cat-127-1", description: "ERPForge Enterprise Module Billing #127", quantity: 1, unitPrice: 51647, taxRate: 0.1, amount: 103294 }
    ]
  },
  {
    id: "inv-cat-128",
    invoiceNumber: "INV-2026-0128",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 446299,
    taxTotal: 44629,
    grandTotal: 490928,
    currency: "USD",
    items: [
      { id: "ii-cat-128-1", description: "ERPForge Enterprise Module Billing #128", quantity: 7, unitPrice: 223149, taxRate: 0.1, amount: 446299 }
    ]
  },
  {
    id: "inv-cat-129",
    invoiceNumber: "INV-2026-0129",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 295061,
    taxTotal: 29506,
    grandTotal: 324567,
    currency: "USD",
    items: [
      { id: "ii-cat-129-1", description: "ERPForge Enterprise Module Billing #129", quantity: 2, unitPrice: 147530, taxRate: 0.1, amount: 295061 }
    ]
  },
  {
    id: "inv-cat-130",
    invoiceNumber: "INV-2026-0130",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 243653,
    taxTotal: 24365,
    grandTotal: 268018,
    currency: "USD",
    items: [
      { id: "ii-cat-130-1", description: "ERPForge Enterprise Module Billing #130", quantity: 3, unitPrice: 121826, taxRate: 0.1, amount: 243653 }
    ]
  },
  {
    id: "inv-cat-131",
    invoiceNumber: "INV-2026-0131",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 147088,
    taxTotal: 14708,
    grandTotal: 161796,
    currency: "USD",
    items: [
      { id: "ii-cat-131-1", description: "ERPForge Enterprise Module Billing #131", quantity: 3, unitPrice: 73544, taxRate: 0.1, amount: 147088 }
    ]
  },
  {
    id: "inv-cat-132",
    invoiceNumber: "INV-2026-0132",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 37967,
    taxTotal: 3796,
    grandTotal: 41763,
    currency: "USD",
    items: [
      { id: "ii-cat-132-1", description: "ERPForge Enterprise Module Billing #132", quantity: 6, unitPrice: 18983, taxRate: 0.1, amount: 37967 }
    ]
  },
  {
    id: "inv-cat-133",
    invoiceNumber: "INV-2026-0133",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 125680,
    taxTotal: 12568,
    grandTotal: 138248,
    currency: "USD",
    items: [
      { id: "ii-cat-133-1", description: "ERPForge Enterprise Module Billing #133", quantity: 5, unitPrice: 62840, taxRate: 0.1, amount: 125680 }
    ]
  },
  {
    id: "inv-cat-134",
    invoiceNumber: "INV-2026-0134",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 466519,
    taxTotal: 46651,
    grandTotal: 513170,
    currency: "USD",
    items: [
      { id: "ii-cat-134-1", description: "ERPForge Enterprise Module Billing #134", quantity: 7, unitPrice: 233259, taxRate: 0.1, amount: 466519 }
    ]
  },
  {
    id: "inv-cat-135",
    invoiceNumber: "INV-2026-0135",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 24057,
    taxTotal: 2405,
    grandTotal: 26462,
    currency: "USD",
    items: [
      { id: "ii-cat-135-1", description: "ERPForge Enterprise Module Billing #135", quantity: 3, unitPrice: 12028, taxRate: 0.1, amount: 24057 }
    ]
  },
  {
    id: "inv-cat-136",
    invoiceNumber: "INV-2026-0136",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 494791,
    taxTotal: 49479,
    grandTotal: 544270,
    currency: "USD",
    items: [
      { id: "ii-cat-136-1", description: "ERPForge Enterprise Module Billing #136", quantity: 5, unitPrice: 247395, taxRate: 0.1, amount: 494791 }
    ]
  },
  {
    id: "inv-cat-137",
    invoiceNumber: "INV-2026-0137",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 153719,
    taxTotal: 15371,
    grandTotal: 169090,
    currency: "USD",
    items: [
      { id: "ii-cat-137-1", description: "ERPForge Enterprise Module Billing #137", quantity: 2, unitPrice: 76859, taxRate: 0.1, amount: 153719 }
    ]
  },
  {
    id: "inv-cat-138",
    invoiceNumber: "INV-2026-0138",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 429848,
    taxTotal: 42984,
    grandTotal: 472832,
    currency: "USD",
    items: [
      { id: "ii-cat-138-1", description: "ERPForge Enterprise Module Billing #138", quantity: 3, unitPrice: 214924, taxRate: 0.1, amount: 429848 }
    ]
  },
  {
    id: "inv-cat-139",
    invoiceNumber: "INV-2026-0139",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 495100,
    taxTotal: 49510,
    grandTotal: 544610,
    currency: "USD",
    items: [
      { id: "ii-cat-139-1", description: "ERPForge Enterprise Module Billing #139", quantity: 4, unitPrice: 247550, taxRate: 0.1, amount: 495100 }
    ]
  },
  {
    id: "inv-cat-140",
    invoiceNumber: "INV-2026-0140",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 44737,
    taxTotal: 4473,
    grandTotal: 49210,
    currency: "USD",
    items: [
      { id: "ii-cat-140-1", description: "ERPForge Enterprise Module Billing #140", quantity: 2, unitPrice: 22368, taxRate: 0.1, amount: 44737 }
    ]
  },
  {
    id: "inv-cat-141",
    invoiceNumber: "INV-2026-0141",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 302822,
    taxTotal: 30282,
    grandTotal: 333104,
    currency: "USD",
    items: [
      { id: "ii-cat-141-1", description: "ERPForge Enterprise Module Billing #141", quantity: 9, unitPrice: 151411, taxRate: 0.1, amount: 302822 }
    ]
  },
  {
    id: "inv-cat-142",
    invoiceNumber: "INV-2026-0142",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 82782,
    taxTotal: 8278,
    grandTotal: 91060,
    currency: "USD",
    items: [
      { id: "ii-cat-142-1", description: "ERPForge Enterprise Module Billing #142", quantity: 10, unitPrice: 41391, taxRate: 0.1, amount: 82782 }
    ]
  },
  {
    id: "inv-cat-143",
    invoiceNumber: "INV-2026-0143",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 293080,
    taxTotal: 29308,
    grandTotal: 322388,
    currency: "USD",
    items: [
      { id: "ii-cat-143-1", description: "ERPForge Enterprise Module Billing #143", quantity: 4, unitPrice: 146540, taxRate: 0.1, amount: 293080 }
    ]
  },
  {
    id: "inv-cat-144",
    invoiceNumber: "INV-2026-0144",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 147665,
    taxTotal: 14766,
    grandTotal: 162431,
    currency: "USD",
    items: [
      { id: "ii-cat-144-1", description: "ERPForge Enterprise Module Billing #144", quantity: 9, unitPrice: 73832, taxRate: 0.1, amount: 147665 }
    ]
  },
  {
    id: "inv-cat-145",
    invoiceNumber: "INV-2026-0145",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 69921,
    taxTotal: 6992,
    grandTotal: 76913,
    currency: "USD",
    items: [
      { id: "ii-cat-145-1", description: "ERPForge Enterprise Module Billing #145", quantity: 2, unitPrice: 34960, taxRate: 0.1, amount: 69921 }
    ]
  },
  {
    id: "inv-cat-146",
    invoiceNumber: "INV-2026-0146",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 290539,
    taxTotal: 29053,
    grandTotal: 319592,
    currency: "USD",
    items: [
      { id: "ii-cat-146-1", description: "ERPForge Enterprise Module Billing #146", quantity: 3, unitPrice: 145269, taxRate: 0.1, amount: 290539 }
    ]
  },
  {
    id: "inv-cat-147",
    invoiceNumber: "INV-2026-0147",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 261994,
    taxTotal: 26199,
    grandTotal: 288193,
    currency: "USD",
    items: [
      { id: "ii-cat-147-1", description: "ERPForge Enterprise Module Billing #147", quantity: 4, unitPrice: 130997, taxRate: 0.1, amount: 261994 }
    ]
  },
  {
    id: "inv-cat-148",
    invoiceNumber: "INV-2026-0148",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 236439,
    taxTotal: 23643,
    grandTotal: 260082,
    currency: "USD",
    items: [
      { id: "ii-cat-148-1", description: "ERPForge Enterprise Module Billing #148", quantity: 6, unitPrice: 118219, taxRate: 0.1, amount: 236439 }
    ]
  },
  {
    id: "inv-cat-149",
    invoiceNumber: "INV-2026-0149",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 216364,
    taxTotal: 21636,
    grandTotal: 238000,
    currency: "USD",
    items: [
      { id: "ii-cat-149-1", description: "ERPForge Enterprise Module Billing #149", quantity: 2, unitPrice: 108182, taxRate: 0.1, amount: 216364 }
    ]
  },
  {
    id: "inv-cat-150",
    invoiceNumber: "INV-2026-0150",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 292873,
    taxTotal: 29287,
    grandTotal: 322160,
    currency: "USD",
    items: [
      { id: "ii-cat-150-1", description: "ERPForge Enterprise Module Billing #150", quantity: 3, unitPrice: 146436, taxRate: 0.1, amount: 292873 }
    ]
  },
  {
    id: "inv-cat-151",
    invoiceNumber: "INV-2026-0151",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 173765,
    taxTotal: 17376,
    grandTotal: 191141,
    currency: "USD",
    items: [
      { id: "ii-cat-151-1", description: "ERPForge Enterprise Module Billing #151", quantity: 2, unitPrice: 86882, taxRate: 0.1, amount: 173765 }
    ]
  },
  {
    id: "inv-cat-152",
    invoiceNumber: "INV-2026-0152",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 296846,
    taxTotal: 29684,
    grandTotal: 326530,
    currency: "USD",
    items: [
      { id: "ii-cat-152-1", description: "ERPForge Enterprise Module Billing #152", quantity: 9, unitPrice: 148423, taxRate: 0.1, amount: 296846 }
    ]
  },
  {
    id: "inv-cat-153",
    invoiceNumber: "INV-2026-0153",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 25983,
    taxTotal: 2598,
    grandTotal: 28581,
    currency: "USD",
    items: [
      { id: "ii-cat-153-1", description: "ERPForge Enterprise Module Billing #153", quantity: 6, unitPrice: 12991, taxRate: 0.1, amount: 25983 }
    ]
  },
  {
    id: "inv-cat-154",
    invoiceNumber: "INV-2026-0154",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 170812,
    taxTotal: 17081,
    grandTotal: 187893,
    currency: "USD",
    items: [
      { id: "ii-cat-154-1", description: "ERPForge Enterprise Module Billing #154", quantity: 9, unitPrice: 85406, taxRate: 0.1, amount: 170812 }
    ]
  },
  {
    id: "inv-cat-155",
    invoiceNumber: "INV-2026-0155",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 398391,
    taxTotal: 39839,
    grandTotal: 438230,
    currency: "USD",
    items: [
      { id: "ii-cat-155-1", description: "ERPForge Enterprise Module Billing #155", quantity: 9, unitPrice: 199195, taxRate: 0.1, amount: 398391 }
    ]
  },
  {
    id: "inv-cat-156",
    invoiceNumber: "INV-2026-0156",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 178182,
    taxTotal: 17818,
    grandTotal: 196000,
    currency: "USD",
    items: [
      { id: "ii-cat-156-1", description: "ERPForge Enterprise Module Billing #156", quantity: 3, unitPrice: 89091, taxRate: 0.1, amount: 178182 }
    ]
  },
  {
    id: "inv-cat-157",
    invoiceNumber: "INV-2026-0157",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 228459,
    taxTotal: 22845,
    grandTotal: 251304,
    currency: "USD",
    items: [
      { id: "ii-cat-157-1", description: "ERPForge Enterprise Module Billing #157", quantity: 4, unitPrice: 114229, taxRate: 0.1, amount: 228459 }
    ]
  },
  {
    id: "inv-cat-158",
    invoiceNumber: "INV-2026-0158",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 34461,
    taxTotal: 3446,
    grandTotal: 37907,
    currency: "USD",
    items: [
      { id: "ii-cat-158-1", description: "ERPForge Enterprise Module Billing #158", quantity: 2, unitPrice: 17230, taxRate: 0.1, amount: 34461 }
    ]
  },
  {
    id: "inv-cat-159",
    invoiceNumber: "INV-2026-0159",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 130468,
    taxTotal: 13046,
    grandTotal: 143514,
    currency: "USD",
    items: [
      { id: "ii-cat-159-1", description: "ERPForge Enterprise Module Billing #159", quantity: 8, unitPrice: 65234, taxRate: 0.1, amount: 130468 }
    ]
  },
  {
    id: "inv-cat-160",
    invoiceNumber: "INV-2026-0160",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 463469,
    taxTotal: 46346,
    grandTotal: 509815,
    currency: "USD",
    items: [
      { id: "ii-cat-160-1", description: "ERPForge Enterprise Module Billing #160", quantity: 1, unitPrice: 231734, taxRate: 0.1, amount: 463469 }
    ]
  },
  {
    id: "inv-cat-161",
    invoiceNumber: "INV-2026-0161",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 417425,
    taxTotal: 41742,
    grandTotal: 459167,
    currency: "USD",
    items: [
      { id: "ii-cat-161-1", description: "ERPForge Enterprise Module Billing #161", quantity: 10, unitPrice: 208712, taxRate: 0.1, amount: 417425 }
    ]
  },
  {
    id: "inv-cat-162",
    invoiceNumber: "INV-2026-0162",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 417579,
    taxTotal: 41757,
    grandTotal: 459336,
    currency: "USD",
    items: [
      { id: "ii-cat-162-1", description: "ERPForge Enterprise Module Billing #162", quantity: 7, unitPrice: 208789, taxRate: 0.1, amount: 417579 }
    ]
  },
  {
    id: "inv-cat-163",
    invoiceNumber: "INV-2026-0163",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 435865,
    taxTotal: 43586,
    grandTotal: 479451,
    currency: "USD",
    items: [
      { id: "ii-cat-163-1", description: "ERPForge Enterprise Module Billing #163", quantity: 8, unitPrice: 217932, taxRate: 0.1, amount: 435865 }
    ]
  },
  {
    id: "inv-cat-164",
    invoiceNumber: "INV-2026-0164",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 326893,
    taxTotal: 32689,
    grandTotal: 359582,
    currency: "USD",
    items: [
      { id: "ii-cat-164-1", description: "ERPForge Enterprise Module Billing #164", quantity: 10, unitPrice: 163446, taxRate: 0.1, amount: 326893 }
    ]
  },
  {
    id: "inv-cat-165",
    invoiceNumber: "INV-2026-0165",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 145978,
    taxTotal: 14597,
    grandTotal: 160575,
    currency: "USD",
    items: [
      { id: "ii-cat-165-1", description: "ERPForge Enterprise Module Billing #165", quantity: 10, unitPrice: 72989, taxRate: 0.1, amount: 145978 }
    ]
  },
  {
    id: "inv-cat-166",
    invoiceNumber: "INV-2026-0166",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 218759,
    taxTotal: 21875,
    grandTotal: 240634,
    currency: "USD",
    items: [
      { id: "ii-cat-166-1", description: "ERPForge Enterprise Module Billing #166", quantity: 10, unitPrice: 109379, taxRate: 0.1, amount: 218759 }
    ]
  },
  {
    id: "inv-cat-167",
    invoiceNumber: "INV-2026-0167",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 408961,
    taxTotal: 40896,
    grandTotal: 449857,
    currency: "USD",
    items: [
      { id: "ii-cat-167-1", description: "ERPForge Enterprise Module Billing #167", quantity: 3, unitPrice: 204480, taxRate: 0.1, amount: 408961 }
    ]
  },
  {
    id: "inv-cat-168",
    invoiceNumber: "INV-2026-0168",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 349925,
    taxTotal: 34992,
    grandTotal: 384917,
    currency: "USD",
    items: [
      { id: "ii-cat-168-1", description: "ERPForge Enterprise Module Billing #168", quantity: 9, unitPrice: 174962, taxRate: 0.1, amount: 349925 }
    ]
  },
  {
    id: "inv-cat-169",
    invoiceNumber: "INV-2026-0169",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 236592,
    taxTotal: 23659,
    grandTotal: 260251,
    currency: "USD",
    items: [
      { id: "ii-cat-169-1", description: "ERPForge Enterprise Module Billing #169", quantity: 2, unitPrice: 118296, taxRate: 0.1, amount: 236592 }
    ]
  },
  {
    id: "inv-cat-170",
    invoiceNumber: "INV-2026-0170",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 386885,
    taxTotal: 38688,
    grandTotal: 425573,
    currency: "USD",
    items: [
      { id: "ii-cat-170-1", description: "ERPForge Enterprise Module Billing #170", quantity: 2, unitPrice: 193442, taxRate: 0.1, amount: 386885 }
    ]
  },
  {
    id: "inv-cat-171",
    invoiceNumber: "INV-2026-0171",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 85121,
    taxTotal: 8512,
    grandTotal: 93633,
    currency: "USD",
    items: [
      { id: "ii-cat-171-1", description: "ERPForge Enterprise Module Billing #171", quantity: 7, unitPrice: 42560, taxRate: 0.1, amount: 85121 }
    ]
  },
  {
    id: "inv-cat-172",
    invoiceNumber: "INV-2026-0172",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 308744,
    taxTotal: 30874,
    grandTotal: 339618,
    currency: "USD",
    items: [
      { id: "ii-cat-172-1", description: "ERPForge Enterprise Module Billing #172", quantity: 5, unitPrice: 154372, taxRate: 0.1, amount: 308744 }
    ]
  },
  {
    id: "inv-cat-173",
    invoiceNumber: "INV-2026-0173",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 471211,
    taxTotal: 47121,
    grandTotal: 518332,
    currency: "USD",
    items: [
      { id: "ii-cat-173-1", description: "ERPForge Enterprise Module Billing #173", quantity: 9, unitPrice: 235605, taxRate: 0.1, amount: 471211 }
    ]
  },
  {
    id: "inv-cat-174",
    invoiceNumber: "INV-2026-0174",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 11272,
    taxTotal: 1127,
    grandTotal: 12399,
    currency: "USD",
    items: [
      { id: "ii-cat-174-1", description: "ERPForge Enterprise Module Billing #174", quantity: 10, unitPrice: 5636, taxRate: 0.1, amount: 11272 }
    ]
  },
  {
    id: "inv-cat-175",
    invoiceNumber: "INV-2026-0175",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 478978,
    taxTotal: 47897,
    grandTotal: 526875,
    currency: "USD",
    items: [
      { id: "ii-cat-175-1", description: "ERPForge Enterprise Module Billing #175", quantity: 7, unitPrice: 239489, taxRate: 0.1, amount: 478978 }
    ]
  },
  {
    id: "inv-cat-176",
    invoiceNumber: "INV-2026-0176",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 311516,
    taxTotal: 31151,
    grandTotal: 342667,
    currency: "USD",
    items: [
      { id: "ii-cat-176-1", description: "ERPForge Enterprise Module Billing #176", quantity: 10, unitPrice: 155758, taxRate: 0.1, amount: 311516 }
    ]
  },
  {
    id: "inv-cat-177",
    invoiceNumber: "INV-2026-0177",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 58188,
    taxTotal: 5818,
    grandTotal: 64006,
    currency: "USD",
    items: [
      { id: "ii-cat-177-1", description: "ERPForge Enterprise Module Billing #177", quantity: 8, unitPrice: 29094, taxRate: 0.1, amount: 58188 }
    ]
  },
  {
    id: "inv-cat-178",
    invoiceNumber: "INV-2026-0178",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 274253,
    taxTotal: 27425,
    grandTotal: 301678,
    currency: "USD",
    items: [
      { id: "ii-cat-178-1", description: "ERPForge Enterprise Module Billing #178", quantity: 8, unitPrice: 137126, taxRate: 0.1, amount: 274253 }
    ]
  },
  {
    id: "inv-cat-179",
    invoiceNumber: "INV-2026-0179",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 465431,
    taxTotal: 46543,
    grandTotal: 511974,
    currency: "USD",
    items: [
      { id: "ii-cat-179-1", description: "ERPForge Enterprise Module Billing #179", quantity: 9, unitPrice: 232715, taxRate: 0.1, amount: 465431 }
    ]
  },
  {
    id: "inv-cat-180",
    invoiceNumber: "INV-2026-0180",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 368714,
    taxTotal: 36871,
    grandTotal: 405585,
    currency: "USD",
    items: [
      { id: "ii-cat-180-1", description: "ERPForge Enterprise Module Billing #180", quantity: 2, unitPrice: 184357, taxRate: 0.1, amount: 368714 }
    ]
  },
  {
    id: "inv-cat-181",
    invoiceNumber: "INV-2026-0181",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 386294,
    taxTotal: 38629,
    grandTotal: 424923,
    currency: "USD",
    items: [
      { id: "ii-cat-181-1", description: "ERPForge Enterprise Module Billing #181", quantity: 3, unitPrice: 193147, taxRate: 0.1, amount: 386294 }
    ]
  },
  {
    id: "inv-cat-182",
    invoiceNumber: "INV-2026-0182",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 137660,
    taxTotal: 13766,
    grandTotal: 151426,
    currency: "USD",
    items: [
      { id: "ii-cat-182-1", description: "ERPForge Enterprise Module Billing #182", quantity: 4, unitPrice: 68830, taxRate: 0.1, amount: 137660 }
    ]
  },
  {
    id: "inv-cat-183",
    invoiceNumber: "INV-2026-0183",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 357309,
    taxTotal: 35730,
    grandTotal: 393039,
    currency: "USD",
    items: [
      { id: "ii-cat-183-1", description: "ERPForge Enterprise Module Billing #183", quantity: 3, unitPrice: 178654, taxRate: 0.1, amount: 357309 }
    ]
  },
  {
    id: "inv-cat-184",
    invoiceNumber: "INV-2026-0184",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 80671,
    taxTotal: 8067,
    grandTotal: 88738,
    currency: "USD",
    items: [
      { id: "ii-cat-184-1", description: "ERPForge Enterprise Module Billing #184", quantity: 10, unitPrice: 40335, taxRate: 0.1, amount: 80671 }
    ]
  },
  {
    id: "inv-cat-185",
    invoiceNumber: "INV-2026-0185",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 31842,
    taxTotal: 3184,
    grandTotal: 35026,
    currency: "USD",
    items: [
      { id: "ii-cat-185-1", description: "ERPForge Enterprise Module Billing #185", quantity: 3, unitPrice: 15921, taxRate: 0.1, amount: 31842 }
    ]
  },
  {
    id: "inv-cat-186",
    invoiceNumber: "INV-2026-0186",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 74021,
    taxTotal: 7402,
    grandTotal: 81423,
    currency: "USD",
    items: [
      { id: "ii-cat-186-1", description: "ERPForge Enterprise Module Billing #186", quantity: 8, unitPrice: 37010, taxRate: 0.1, amount: 74021 }
    ]
  },
  {
    id: "inv-cat-187",
    invoiceNumber: "INV-2026-0187",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 316035,
    taxTotal: 31603,
    grandTotal: 347638,
    currency: "USD",
    items: [
      { id: "ii-cat-187-1", description: "ERPForge Enterprise Module Billing #187", quantity: 4, unitPrice: 158017, taxRate: 0.1, amount: 316035 }
    ]
  },
  {
    id: "inv-cat-188",
    invoiceNumber: "INV-2026-0188",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 417890,
    taxTotal: 41789,
    grandTotal: 459679,
    currency: "USD",
    items: [
      { id: "ii-cat-188-1", description: "ERPForge Enterprise Module Billing #188", quantity: 4, unitPrice: 208945, taxRate: 0.1, amount: 417890 }
    ]
  },
  {
    id: "inv-cat-189",
    invoiceNumber: "INV-2026-0189",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 13854,
    taxTotal: 1385,
    grandTotal: 15239,
    currency: "USD",
    items: [
      { id: "ii-cat-189-1", description: "ERPForge Enterprise Module Billing #189", quantity: 3, unitPrice: 6927, taxRate: 0.1, amount: 13854 }
    ]
  },
  {
    id: "inv-cat-190",
    invoiceNumber: "INV-2026-0190",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 28270,
    taxTotal: 2827,
    grandTotal: 31097,
    currency: "USD",
    items: [
      { id: "ii-cat-190-1", description: "ERPForge Enterprise Module Billing #190", quantity: 10, unitPrice: 14135, taxRate: 0.1, amount: 28270 }
    ]
  },
  {
    id: "inv-cat-191",
    invoiceNumber: "INV-2026-0191",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 411472,
    taxTotal: 41147,
    grandTotal: 452619,
    currency: "USD",
    items: [
      { id: "ii-cat-191-1", description: "ERPForge Enterprise Module Billing #191", quantity: 6, unitPrice: 205736, taxRate: 0.1, amount: 411472 }
    ]
  },
  {
    id: "inv-cat-192",
    invoiceNumber: "INV-2026-0192",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 445735,
    taxTotal: 44573,
    grandTotal: 490308,
    currency: "USD",
    items: [
      { id: "ii-cat-192-1", description: "ERPForge Enterprise Module Billing #192", quantity: 2, unitPrice: 222867, taxRate: 0.1, amount: 445735 }
    ]
  },
  {
    id: "inv-cat-193",
    invoiceNumber: "INV-2026-0193",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 229380,
    taxTotal: 22938,
    grandTotal: 252318,
    currency: "USD",
    items: [
      { id: "ii-cat-193-1", description: "ERPForge Enterprise Module Billing #193", quantity: 9, unitPrice: 114690, taxRate: 0.1, amount: 229380 }
    ]
  },
  {
    id: "inv-cat-194",
    invoiceNumber: "INV-2026-0194",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 367908,
    taxTotal: 36790,
    grandTotal: 404698,
    currency: "USD",
    items: [
      { id: "ii-cat-194-1", description: "ERPForge Enterprise Module Billing #194", quantity: 2, unitPrice: 183954, taxRate: 0.1, amount: 367908 }
    ]
  },
  {
    id: "inv-cat-195",
    invoiceNumber: "INV-2026-0195",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 490335,
    taxTotal: 49033,
    grandTotal: 539368,
    currency: "USD",
    items: [
      { id: "ii-cat-195-1", description: "ERPForge Enterprise Module Billing #195", quantity: 10, unitPrice: 245167, taxRate: 0.1, amount: 490335 }
    ]
  },
  {
    id: "inv-cat-196",
    invoiceNumber: "INV-2026-0196",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 408321,
    taxTotal: 40832,
    grandTotal: 449153,
    currency: "USD",
    items: [
      { id: "ii-cat-196-1", description: "ERPForge Enterprise Module Billing #196", quantity: 1, unitPrice: 204160, taxRate: 0.1, amount: 408321 }
    ]
  },
  {
    id: "inv-cat-197",
    invoiceNumber: "INV-2026-0197",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 352530,
    taxTotal: 35253,
    grandTotal: 387783,
    currency: "USD",
    items: [
      { id: "ii-cat-197-1", description: "ERPForge Enterprise Module Billing #197", quantity: 10, unitPrice: 176265, taxRate: 0.1, amount: 352530 }
    ]
  },
  {
    id: "inv-cat-198",
    invoiceNumber: "INV-2026-0198",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 450777,
    taxTotal: 45077,
    grandTotal: 495854,
    currency: "USD",
    items: [
      { id: "ii-cat-198-1", description: "ERPForge Enterprise Module Billing #198", quantity: 4, unitPrice: 225388, taxRate: 0.1, amount: 450777 }
    ]
  },
  {
    id: "inv-cat-199",
    invoiceNumber: "INV-2026-0199",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 401469,
    taxTotal: 40146,
    grandTotal: 441615,
    currency: "USD",
    items: [
      { id: "ii-cat-199-1", description: "ERPForge Enterprise Module Billing #199", quantity: 3, unitPrice: 200734, taxRate: 0.1, amount: 401469 }
    ]
  },
  {
    id: "inv-cat-200",
    invoiceNumber: "INV-2026-0200",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 175408,
    taxTotal: 17540,
    grandTotal: 192948,
    currency: "USD",
    items: [
      { id: "ii-cat-200-1", description: "ERPForge Enterprise Module Billing #200", quantity: 7, unitPrice: 87704, taxRate: 0.1, amount: 175408 }
    ]
  },
  {
    id: "inv-cat-201",
    invoiceNumber: "INV-2026-0201",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 102596,
    taxTotal: 10259,
    grandTotal: 112855,
    currency: "USD",
    items: [
      { id: "ii-cat-201-1", description: "ERPForge Enterprise Module Billing #201", quantity: 7, unitPrice: 51298, taxRate: 0.1, amount: 102596 }
    ]
  },
  {
    id: "inv-cat-202",
    invoiceNumber: "INV-2026-0202",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 107359,
    taxTotal: 10735,
    grandTotal: 118094,
    currency: "USD",
    items: [
      { id: "ii-cat-202-1", description: "ERPForge Enterprise Module Billing #202", quantity: 2, unitPrice: 53679, taxRate: 0.1, amount: 107359 }
    ]
  },
  {
    id: "inv-cat-203",
    invoiceNumber: "INV-2026-0203",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 456832,
    taxTotal: 45683,
    grandTotal: 502515,
    currency: "USD",
    items: [
      { id: "ii-cat-203-1", description: "ERPForge Enterprise Module Billing #203", quantity: 3, unitPrice: 228416, taxRate: 0.1, amount: 456832 }
    ]
  },
  {
    id: "inv-cat-204",
    invoiceNumber: "INV-2026-0204",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 226353,
    taxTotal: 22635,
    grandTotal: 248988,
    currency: "USD",
    items: [
      { id: "ii-cat-204-1", description: "ERPForge Enterprise Module Billing #204", quantity: 9, unitPrice: 113176, taxRate: 0.1, amount: 226353 }
    ]
  },
  {
    id: "inv-cat-205",
    invoiceNumber: "INV-2026-0205",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 463329,
    taxTotal: 46332,
    grandTotal: 509661,
    currency: "USD",
    items: [
      { id: "ii-cat-205-1", description: "ERPForge Enterprise Module Billing #205", quantity: 2, unitPrice: 231664, taxRate: 0.1, amount: 463329 }
    ]
  },
  {
    id: "inv-cat-206",
    invoiceNumber: "INV-2026-0206",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 41595,
    taxTotal: 4159,
    grandTotal: 45754,
    currency: "USD",
    items: [
      { id: "ii-cat-206-1", description: "ERPForge Enterprise Module Billing #206", quantity: 4, unitPrice: 20797, taxRate: 0.1, amount: 41595 }
    ]
  },
  {
    id: "inv-cat-207",
    invoiceNumber: "INV-2026-0207",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 415933,
    taxTotal: 41593,
    grandTotal: 457526,
    currency: "USD",
    items: [
      { id: "ii-cat-207-1", description: "ERPForge Enterprise Module Billing #207", quantity: 3, unitPrice: 207966, taxRate: 0.1, amount: 415933 }
    ]
  },
  {
    id: "inv-cat-208",
    invoiceNumber: "INV-2026-0208",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 117038,
    taxTotal: 11703,
    grandTotal: 128741,
    currency: "USD",
    items: [
      { id: "ii-cat-208-1", description: "ERPForge Enterprise Module Billing #208", quantity: 6, unitPrice: 58519, taxRate: 0.1, amount: 117038 }
    ]
  },
  {
    id: "inv-cat-209",
    invoiceNumber: "INV-2026-0209",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 385935,
    taxTotal: 38593,
    grandTotal: 424528,
    currency: "USD",
    items: [
      { id: "ii-cat-209-1", description: "ERPForge Enterprise Module Billing #209", quantity: 1, unitPrice: 192967, taxRate: 0.1, amount: 385935 }
    ]
  },
  {
    id: "inv-cat-210",
    invoiceNumber: "INV-2026-0210",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 244680,
    taxTotal: 24468,
    grandTotal: 269148,
    currency: "USD",
    items: [
      { id: "ii-cat-210-1", description: "ERPForge Enterprise Module Billing #210", quantity: 9, unitPrice: 122340, taxRate: 0.1, amount: 244680 }
    ]
  },
  {
    id: "inv-cat-211",
    invoiceNumber: "INV-2026-0211",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 72169,
    taxTotal: 7216,
    grandTotal: 79385,
    currency: "USD",
    items: [
      { id: "ii-cat-211-1", description: "ERPForge Enterprise Module Billing #211", quantity: 8, unitPrice: 36084, taxRate: 0.1, amount: 72169 }
    ]
  },
  {
    id: "inv-cat-212",
    invoiceNumber: "INV-2026-0212",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 110412,
    taxTotal: 11041,
    grandTotal: 121453,
    currency: "USD",
    items: [
      { id: "ii-cat-212-1", description: "ERPForge Enterprise Module Billing #212", quantity: 6, unitPrice: 55206, taxRate: 0.1, amount: 110412 }
    ]
  },
  {
    id: "inv-cat-213",
    invoiceNumber: "INV-2026-0213",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 92294,
    taxTotal: 9229,
    grandTotal: 101523,
    currency: "USD",
    items: [
      { id: "ii-cat-213-1", description: "ERPForge Enterprise Module Billing #213", quantity: 3, unitPrice: 46147, taxRate: 0.1, amount: 92294 }
    ]
  },
  {
    id: "inv-cat-214",
    invoiceNumber: "INV-2026-0214",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 311992,
    taxTotal: 31199,
    grandTotal: 343191,
    currency: "USD",
    items: [
      { id: "ii-cat-214-1", description: "ERPForge Enterprise Module Billing #214", quantity: 7, unitPrice: 155996, taxRate: 0.1, amount: 311992 }
    ]
  },
  {
    id: "inv-cat-215",
    invoiceNumber: "INV-2026-0215",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 374015,
    taxTotal: 37401,
    grandTotal: 411416,
    currency: "USD",
    items: [
      { id: "ii-cat-215-1", description: "ERPForge Enterprise Module Billing #215", quantity: 5, unitPrice: 187007, taxRate: 0.1, amount: 374015 }
    ]
  },
  {
    id: "inv-cat-216",
    invoiceNumber: "INV-2026-0216",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 323143,
    taxTotal: 32314,
    grandTotal: 355457,
    currency: "USD",
    items: [
      { id: "ii-cat-216-1", description: "ERPForge Enterprise Module Billing #216", quantity: 10, unitPrice: 161571, taxRate: 0.1, amount: 323143 }
    ]
  },
  {
    id: "inv-cat-217",
    invoiceNumber: "INV-2026-0217",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 408096,
    taxTotal: 40809,
    grandTotal: 448905,
    currency: "USD",
    items: [
      { id: "ii-cat-217-1", description: "ERPForge Enterprise Module Billing #217", quantity: 6, unitPrice: 204048, taxRate: 0.1, amount: 408096 }
    ]
  },
  {
    id: "inv-cat-218",
    invoiceNumber: "INV-2026-0218",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 123039,
    taxTotal: 12303,
    grandTotal: 135342,
    currency: "USD",
    items: [
      { id: "ii-cat-218-1", description: "ERPForge Enterprise Module Billing #218", quantity: 3, unitPrice: 61519, taxRate: 0.1, amount: 123039 }
    ]
  },
  {
    id: "inv-cat-219",
    invoiceNumber: "INV-2026-0219",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 124256,
    taxTotal: 12425,
    grandTotal: 136681,
    currency: "USD",
    items: [
      { id: "ii-cat-219-1", description: "ERPForge Enterprise Module Billing #219", quantity: 5, unitPrice: 62128, taxRate: 0.1, amount: 124256 }
    ]
  },
  {
    id: "inv-cat-220",
    invoiceNumber: "INV-2026-0220",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 106854,
    taxTotal: 10685,
    grandTotal: 117539,
    currency: "USD",
    items: [
      { id: "ii-cat-220-1", description: "ERPForge Enterprise Module Billing #220", quantity: 2, unitPrice: 53427, taxRate: 0.1, amount: 106854 }
    ]
  },
  {
    id: "inv-cat-221",
    invoiceNumber: "INV-2026-0221",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 246430,
    taxTotal: 24643,
    grandTotal: 271073,
    currency: "USD",
    items: [
      { id: "ii-cat-221-1", description: "ERPForge Enterprise Module Billing #221", quantity: 8, unitPrice: 123215, taxRate: 0.1, amount: 246430 }
    ]
  },
  {
    id: "inv-cat-222",
    invoiceNumber: "INV-2026-0222",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 377537,
    taxTotal: 37753,
    grandTotal: 415290,
    currency: "USD",
    items: [
      { id: "ii-cat-222-1", description: "ERPForge Enterprise Module Billing #222", quantity: 2, unitPrice: 188768, taxRate: 0.1, amount: 377537 }
    ]
  },
  {
    id: "inv-cat-223",
    invoiceNumber: "INV-2026-0223",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 176087,
    taxTotal: 17608,
    grandTotal: 193695,
    currency: "USD",
    items: [
      { id: "ii-cat-223-1", description: "ERPForge Enterprise Module Billing #223", quantity: 8, unitPrice: 88043, taxRate: 0.1, amount: 176087 }
    ]
  },
  {
    id: "inv-cat-224",
    invoiceNumber: "INV-2026-0224",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 480763,
    taxTotal: 48076,
    grandTotal: 528839,
    currency: "USD",
    items: [
      { id: "ii-cat-224-1", description: "ERPForge Enterprise Module Billing #224", quantity: 10, unitPrice: 240381, taxRate: 0.1, amount: 480763 }
    ]
  },
  {
    id: "inv-cat-225",
    invoiceNumber: "INV-2026-0225",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 391759,
    taxTotal: 39175,
    grandTotal: 430934,
    currency: "USD",
    items: [
      { id: "ii-cat-225-1", description: "ERPForge Enterprise Module Billing #225", quantity: 9, unitPrice: 195879, taxRate: 0.1, amount: 391759 }
    ]
  },
  {
    id: "inv-cat-226",
    invoiceNumber: "INV-2026-0226",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 171072,
    taxTotal: 17107,
    grandTotal: 188179,
    currency: "USD",
    items: [
      { id: "ii-cat-226-1", description: "ERPForge Enterprise Module Billing #226", quantity: 7, unitPrice: 85536, taxRate: 0.1, amount: 171072 }
    ]
  },
  {
    id: "inv-cat-227",
    invoiceNumber: "INV-2026-0227",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 430447,
    taxTotal: 43044,
    grandTotal: 473491,
    currency: "USD",
    items: [
      { id: "ii-cat-227-1", description: "ERPForge Enterprise Module Billing #227", quantity: 8, unitPrice: 215223, taxRate: 0.1, amount: 430447 }
    ]
  },
  {
    id: "inv-cat-228",
    invoiceNumber: "INV-2026-0228",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 255605,
    taxTotal: 25560,
    grandTotal: 281165,
    currency: "USD",
    items: [
      { id: "ii-cat-228-1", description: "ERPForge Enterprise Module Billing #228", quantity: 7, unitPrice: 127802, taxRate: 0.1, amount: 255605 }
    ]
  },
  {
    id: "inv-cat-229",
    invoiceNumber: "INV-2026-0229",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 447861,
    taxTotal: 44786,
    grandTotal: 492647,
    currency: "USD",
    items: [
      { id: "ii-cat-229-1", description: "ERPForge Enterprise Module Billing #229", quantity: 6, unitPrice: 223930, taxRate: 0.1, amount: 447861 }
    ]
  },
  {
    id: "inv-cat-230",
    invoiceNumber: "INV-2026-0230",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 424075,
    taxTotal: 42407,
    grandTotal: 466482,
    currency: "USD",
    items: [
      { id: "ii-cat-230-1", description: "ERPForge Enterprise Module Billing #230", quantity: 7, unitPrice: 212037, taxRate: 0.1, amount: 424075 }
    ]
  },
  {
    id: "inv-cat-231",
    invoiceNumber: "INV-2026-0231",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 302250,
    taxTotal: 30225,
    grandTotal: 332475,
    currency: "USD",
    items: [
      { id: "ii-cat-231-1", description: "ERPForge Enterprise Module Billing #231", quantity: 6, unitPrice: 151125, taxRate: 0.1, amount: 302250 }
    ]
  },
  {
    id: "inv-cat-232",
    invoiceNumber: "INV-2026-0232",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 395334,
    taxTotal: 39533,
    grandTotal: 434867,
    currency: "USD",
    items: [
      { id: "ii-cat-232-1", description: "ERPForge Enterprise Module Billing #232", quantity: 6, unitPrice: 197667, taxRate: 0.1, amount: 395334 }
    ]
  },
  {
    id: "inv-cat-233",
    invoiceNumber: "INV-2026-0233",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 169194,
    taxTotal: 16919,
    grandTotal: 186113,
    currency: "USD",
    items: [
      { id: "ii-cat-233-1", description: "ERPForge Enterprise Module Billing #233", quantity: 1, unitPrice: 84597, taxRate: 0.1, amount: 169194 }
    ]
  },
  {
    id: "inv-cat-234",
    invoiceNumber: "INV-2026-0234",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 377209,
    taxTotal: 37720,
    grandTotal: 414929,
    currency: "USD",
    items: [
      { id: "ii-cat-234-1", description: "ERPForge Enterprise Module Billing #234", quantity: 5, unitPrice: 188604, taxRate: 0.1, amount: 377209 }
    ]
  },
  {
    id: "inv-cat-235",
    invoiceNumber: "INV-2026-0235",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 392025,
    taxTotal: 39202,
    grandTotal: 431227,
    currency: "USD",
    items: [
      { id: "ii-cat-235-1", description: "ERPForge Enterprise Module Billing #235", quantity: 6, unitPrice: 196012, taxRate: 0.1, amount: 392025 }
    ]
  },
  {
    id: "inv-cat-236",
    invoiceNumber: "INV-2026-0236",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 150691,
    taxTotal: 15069,
    grandTotal: 165760,
    currency: "USD",
    items: [
      { id: "ii-cat-236-1", description: "ERPForge Enterprise Module Billing #236", quantity: 9, unitPrice: 75345, taxRate: 0.1, amount: 150691 }
    ]
  },
  {
    id: "inv-cat-237",
    invoiceNumber: "INV-2026-0237",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 129775,
    taxTotal: 12977,
    grandTotal: 142752,
    currency: "USD",
    items: [
      { id: "ii-cat-237-1", description: "ERPForge Enterprise Module Billing #237", quantity: 3, unitPrice: 64887, taxRate: 0.1, amount: 129775 }
    ]
  },
  {
    id: "inv-cat-238",
    invoiceNumber: "INV-2026-0238",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 261062,
    taxTotal: 26106,
    grandTotal: 287168,
    currency: "USD",
    items: [
      { id: "ii-cat-238-1", description: "ERPForge Enterprise Module Billing #238", quantity: 1, unitPrice: 130531, taxRate: 0.1, amount: 261062 }
    ]
  },
  {
    id: "inv-cat-239",
    invoiceNumber: "INV-2026-0239",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 322814,
    taxTotal: 32281,
    grandTotal: 355095,
    currency: "USD",
    items: [
      { id: "ii-cat-239-1", description: "ERPForge Enterprise Module Billing #239", quantity: 3, unitPrice: 161407, taxRate: 0.1, amount: 322814 }
    ]
  },
  {
    id: "inv-cat-240",
    invoiceNumber: "INV-2026-0240",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 345895,
    taxTotal: 34589,
    grandTotal: 380484,
    currency: "USD",
    items: [
      { id: "ii-cat-240-1", description: "ERPForge Enterprise Module Billing #240", quantity: 7, unitPrice: 172947, taxRate: 0.1, amount: 345895 }
    ]
  },
  {
    id: "inv-cat-241",
    invoiceNumber: "INV-2026-0241",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 199554,
    taxTotal: 19955,
    grandTotal: 219509,
    currency: "USD",
    items: [
      { id: "ii-cat-241-1", description: "ERPForge Enterprise Module Billing #241", quantity: 6, unitPrice: 99777, taxRate: 0.1, amount: 199554 }
    ]
  },
  {
    id: "inv-cat-242",
    invoiceNumber: "INV-2026-0242",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 370472,
    taxTotal: 37047,
    grandTotal: 407519,
    currency: "USD",
    items: [
      { id: "ii-cat-242-1", description: "ERPForge Enterprise Module Billing #242", quantity: 9, unitPrice: 185236, taxRate: 0.1, amount: 370472 }
    ]
  },
  {
    id: "inv-cat-243",
    invoiceNumber: "INV-2026-0243",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 156079,
    taxTotal: 15607,
    grandTotal: 171686,
    currency: "USD",
    items: [
      { id: "ii-cat-243-1", description: "ERPForge Enterprise Module Billing #243", quantity: 4, unitPrice: 78039, taxRate: 0.1, amount: 156079 }
    ]
  },
  {
    id: "inv-cat-244",
    invoiceNumber: "INV-2026-0244",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 321804,
    taxTotal: 32180,
    grandTotal: 353984,
    currency: "USD",
    items: [
      { id: "ii-cat-244-1", description: "ERPForge Enterprise Module Billing #244", quantity: 10, unitPrice: 160902, taxRate: 0.1, amount: 321804 }
    ]
  },
  {
    id: "inv-cat-245",
    invoiceNumber: "INV-2026-0245",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 439638,
    taxTotal: 43963,
    grandTotal: 483601,
    currency: "USD",
    items: [
      { id: "ii-cat-245-1", description: "ERPForge Enterprise Module Billing #245", quantity: 7, unitPrice: 219819, taxRate: 0.1, amount: 439638 }
    ]
  },
  {
    id: "inv-cat-246",
    invoiceNumber: "INV-2026-0246",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 158480,
    taxTotal: 15848,
    grandTotal: 174328,
    currency: "USD",
    items: [
      { id: "ii-cat-246-1", description: "ERPForge Enterprise Module Billing #246", quantity: 9, unitPrice: 79240, taxRate: 0.1, amount: 158480 }
    ]
  },
  {
    id: "inv-cat-247",
    invoiceNumber: "INV-2026-0247",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 413920,
    taxTotal: 41392,
    grandTotal: 455312,
    currency: "USD",
    items: [
      { id: "ii-cat-247-1", description: "ERPForge Enterprise Module Billing #247", quantity: 10, unitPrice: 206960, taxRate: 0.1, amount: 413920 }
    ]
  },
  {
    id: "inv-cat-248",
    invoiceNumber: "INV-2026-0248",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 446628,
    taxTotal: 44662,
    grandTotal: 491290,
    currency: "USD",
    items: [
      { id: "ii-cat-248-1", description: "ERPForge Enterprise Module Billing #248", quantity: 9, unitPrice: 223314, taxRate: 0.1, amount: 446628 }
    ]
  },
  {
    id: "inv-cat-249",
    invoiceNumber: "INV-2026-0249",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 432081,
    taxTotal: 43208,
    grandTotal: 475289,
    currency: "USD",
    items: [
      { id: "ii-cat-249-1", description: "ERPForge Enterprise Module Billing #249", quantity: 7, unitPrice: 216040, taxRate: 0.1, amount: 432081 }
    ]
  },
  {
    id: "inv-cat-250",
    invoiceNumber: "INV-2026-0250",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 116828,
    taxTotal: 11682,
    grandTotal: 128510,
    currency: "USD",
    items: [
      { id: "ii-cat-250-1", description: "ERPForge Enterprise Module Billing #250", quantity: 3, unitPrice: 58414, taxRate: 0.1, amount: 116828 }
    ]
  },
  {
    id: "inv-cat-251",
    invoiceNumber: "INV-2026-0251",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 467742,
    taxTotal: 46774,
    grandTotal: 514516,
    currency: "USD",
    items: [
      { id: "ii-cat-251-1", description: "ERPForge Enterprise Module Billing #251", quantity: 9, unitPrice: 233871, taxRate: 0.1, amount: 467742 }
    ]
  },
  {
    id: "inv-cat-252",
    invoiceNumber: "INV-2026-0252",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 431232,
    taxTotal: 43123,
    grandTotal: 474355,
    currency: "USD",
    items: [
      { id: "ii-cat-252-1", description: "ERPForge Enterprise Module Billing #252", quantity: 3, unitPrice: 215616, taxRate: 0.1, amount: 431232 }
    ]
  },
  {
    id: "inv-cat-253",
    invoiceNumber: "INV-2026-0253",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 36069,
    taxTotal: 3606,
    grandTotal: 39675,
    currency: "USD",
    items: [
      { id: "ii-cat-253-1", description: "ERPForge Enterprise Module Billing #253", quantity: 7, unitPrice: 18034, taxRate: 0.1, amount: 36069 }
    ]
  },
  {
    id: "inv-cat-254",
    invoiceNumber: "INV-2026-0254",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 435215,
    taxTotal: 43521,
    grandTotal: 478736,
    currency: "USD",
    items: [
      { id: "ii-cat-254-1", description: "ERPForge Enterprise Module Billing #254", quantity: 5, unitPrice: 217607, taxRate: 0.1, amount: 435215 }
    ]
  },
  {
    id: "inv-cat-255",
    invoiceNumber: "INV-2026-0255",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 387230,
    taxTotal: 38723,
    grandTotal: 425953,
    currency: "USD",
    items: [
      { id: "ii-cat-255-1", description: "ERPForge Enterprise Module Billing #255", quantity: 3, unitPrice: 193615, taxRate: 0.1, amount: 387230 }
    ]
  },
  {
    id: "inv-cat-256",
    invoiceNumber: "INV-2026-0256",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 263934,
    taxTotal: 26393,
    grandTotal: 290327,
    currency: "USD",
    items: [
      { id: "ii-cat-256-1", description: "ERPForge Enterprise Module Billing #256", quantity: 3, unitPrice: 131967, taxRate: 0.1, amount: 263934 }
    ]
  },
  {
    id: "inv-cat-257",
    invoiceNumber: "INV-2026-0257",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 167406,
    taxTotal: 16740,
    grandTotal: 184146,
    currency: "USD",
    items: [
      { id: "ii-cat-257-1", description: "ERPForge Enterprise Module Billing #257", quantity: 5, unitPrice: 83703, taxRate: 0.1, amount: 167406 }
    ]
  },
  {
    id: "inv-cat-258",
    invoiceNumber: "INV-2026-0258",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 74106,
    taxTotal: 7410,
    grandTotal: 81516,
    currency: "USD",
    items: [
      { id: "ii-cat-258-1", description: "ERPForge Enterprise Module Billing #258", quantity: 3, unitPrice: 37053, taxRate: 0.1, amount: 74106 }
    ]
  },
  {
    id: "inv-cat-259",
    invoiceNumber: "INV-2026-0259",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 89465,
    taxTotal: 8946,
    grandTotal: 98411,
    currency: "USD",
    items: [
      { id: "ii-cat-259-1", description: "ERPForge Enterprise Module Billing #259", quantity: 3, unitPrice: 44732, taxRate: 0.1, amount: 89465 }
    ]
  },
  {
    id: "inv-cat-260",
    invoiceNumber: "INV-2026-0260",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 423147,
    taxTotal: 42314,
    grandTotal: 465461,
    currency: "USD",
    items: [
      { id: "ii-cat-260-1", description: "ERPForge Enterprise Module Billing #260", quantity: 9, unitPrice: 211573, taxRate: 0.1, amount: 423147 }
    ]
  },
  {
    id: "inv-cat-261",
    invoiceNumber: "INV-2026-0261",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 457106,
    taxTotal: 45710,
    grandTotal: 502816,
    currency: "USD",
    items: [
      { id: "ii-cat-261-1", description: "ERPForge Enterprise Module Billing #261", quantity: 8, unitPrice: 228553, taxRate: 0.1, amount: 457106 }
    ]
  },
  {
    id: "inv-cat-262",
    invoiceNumber: "INV-2026-0262",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 287468,
    taxTotal: 28746,
    grandTotal: 316214,
    currency: "USD",
    items: [
      { id: "ii-cat-262-1", description: "ERPForge Enterprise Module Billing #262", quantity: 5, unitPrice: 143734, taxRate: 0.1, amount: 287468 }
    ]
  },
  {
    id: "inv-cat-263",
    invoiceNumber: "INV-2026-0263",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 342983,
    taxTotal: 34298,
    grandTotal: 377281,
    currency: "USD",
    items: [
      { id: "ii-cat-263-1", description: "ERPForge Enterprise Module Billing #263", quantity: 10, unitPrice: 171491, taxRate: 0.1, amount: 342983 }
    ]
  },
  {
    id: "inv-cat-264",
    invoiceNumber: "INV-2026-0264",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 274552,
    taxTotal: 27455,
    grandTotal: 302007,
    currency: "USD",
    items: [
      { id: "ii-cat-264-1", description: "ERPForge Enterprise Module Billing #264", quantity: 8, unitPrice: 137276, taxRate: 0.1, amount: 274552 }
    ]
  },
  {
    id: "inv-cat-265",
    invoiceNumber: "INV-2026-0265",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 361850,
    taxTotal: 36185,
    grandTotal: 398035,
    currency: "USD",
    items: [
      { id: "ii-cat-265-1", description: "ERPForge Enterprise Module Billing #265", quantity: 3, unitPrice: 180925, taxRate: 0.1, amount: 361850 }
    ]
  },
  {
    id: "inv-cat-266",
    invoiceNumber: "INV-2026-0266",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 206876,
    taxTotal: 20687,
    grandTotal: 227563,
    currency: "USD",
    items: [
      { id: "ii-cat-266-1", description: "ERPForge Enterprise Module Billing #266", quantity: 1, unitPrice: 103438, taxRate: 0.1, amount: 206876 }
    ]
  },
  {
    id: "inv-cat-267",
    invoiceNumber: "INV-2026-0267",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 162930,
    taxTotal: 16293,
    grandTotal: 179223,
    currency: "USD",
    items: [
      { id: "ii-cat-267-1", description: "ERPForge Enterprise Module Billing #267", quantity: 2, unitPrice: 81465, taxRate: 0.1, amount: 162930 }
    ]
  },
  {
    id: "inv-cat-268",
    invoiceNumber: "INV-2026-0268",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 107045,
    taxTotal: 10704,
    grandTotal: 117749,
    currency: "USD",
    items: [
      { id: "ii-cat-268-1", description: "ERPForge Enterprise Module Billing #268", quantity: 7, unitPrice: 53522, taxRate: 0.1, amount: 107045 }
    ]
  },
  {
    id: "inv-cat-269",
    invoiceNumber: "INV-2026-0269",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 333411,
    taxTotal: 33341,
    grandTotal: 366752,
    currency: "USD",
    items: [
      { id: "ii-cat-269-1", description: "ERPForge Enterprise Module Billing #269", quantity: 8, unitPrice: 166705, taxRate: 0.1, amount: 333411 }
    ]
  },
  {
    id: "inv-cat-270",
    invoiceNumber: "INV-2026-0270",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 25957,
    taxTotal: 2595,
    grandTotal: 28552,
    currency: "USD",
    items: [
      { id: "ii-cat-270-1", description: "ERPForge Enterprise Module Billing #270", quantity: 4, unitPrice: 12978, taxRate: 0.1, amount: 25957 }
    ]
  },
  {
    id: "inv-cat-271",
    invoiceNumber: "INV-2026-0271",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 73693,
    taxTotal: 7369,
    grandTotal: 81062,
    currency: "USD",
    items: [
      { id: "ii-cat-271-1", description: "ERPForge Enterprise Module Billing #271", quantity: 9, unitPrice: 36846, taxRate: 0.1, amount: 73693 }
    ]
  },
  {
    id: "inv-cat-272",
    invoiceNumber: "INV-2026-0272",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 225088,
    taxTotal: 22508,
    grandTotal: 247596,
    currency: "USD",
    items: [
      { id: "ii-cat-272-1", description: "ERPForge Enterprise Module Billing #272", quantity: 2, unitPrice: 112544, taxRate: 0.1, amount: 225088 }
    ]
  },
  {
    id: "inv-cat-273",
    invoiceNumber: "INV-2026-0273",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 141757,
    taxTotal: 14175,
    grandTotal: 155932,
    currency: "USD",
    items: [
      { id: "ii-cat-273-1", description: "ERPForge Enterprise Module Billing #273", quantity: 1, unitPrice: 70878, taxRate: 0.1, amount: 141757 }
    ]
  },
  {
    id: "inv-cat-274",
    invoiceNumber: "INV-2026-0274",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 61267,
    taxTotal: 6126,
    grandTotal: 67393,
    currency: "USD",
    items: [
      { id: "ii-cat-274-1", description: "ERPForge Enterprise Module Billing #274", quantity: 3, unitPrice: 30633, taxRate: 0.1, amount: 61267 }
    ]
  },
  {
    id: "inv-cat-275",
    invoiceNumber: "INV-2026-0275",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 63299,
    taxTotal: 6329,
    grandTotal: 69628,
    currency: "USD",
    items: [
      { id: "ii-cat-275-1", description: "ERPForge Enterprise Module Billing #275", quantity: 3, unitPrice: 31649, taxRate: 0.1, amount: 63299 }
    ]
  },
  {
    id: "inv-cat-276",
    invoiceNumber: "INV-2026-0276",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 248256,
    taxTotal: 24825,
    grandTotal: 273081,
    currency: "USD",
    items: [
      { id: "ii-cat-276-1", description: "ERPForge Enterprise Module Billing #276", quantity: 9, unitPrice: 124128, taxRate: 0.1, amount: 248256 }
    ]
  },
  {
    id: "inv-cat-277",
    invoiceNumber: "INV-2026-0277",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 287977,
    taxTotal: 28797,
    grandTotal: 316774,
    currency: "USD",
    items: [
      { id: "ii-cat-277-1", description: "ERPForge Enterprise Module Billing #277", quantity: 5, unitPrice: 143988, taxRate: 0.1, amount: 287977 }
    ]
  },
  {
    id: "inv-cat-278",
    invoiceNumber: "INV-2026-0278",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 371306,
    taxTotal: 37130,
    grandTotal: 408436,
    currency: "USD",
    items: [
      { id: "ii-cat-278-1", description: "ERPForge Enterprise Module Billing #278", quantity: 2, unitPrice: 185653, taxRate: 0.1, amount: 371306 }
    ]
  },
  {
    id: "inv-cat-279",
    invoiceNumber: "INV-2026-0279",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 78391,
    taxTotal: 7839,
    grandTotal: 86230,
    currency: "USD",
    items: [
      { id: "ii-cat-279-1", description: "ERPForge Enterprise Module Billing #279", quantity: 5, unitPrice: 39195, taxRate: 0.1, amount: 78391 }
    ]
  },
  {
    id: "inv-cat-280",
    invoiceNumber: "INV-2026-0280",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 370262,
    taxTotal: 37026,
    grandTotal: 407288,
    currency: "USD",
    items: [
      { id: "ii-cat-280-1", description: "ERPForge Enterprise Module Billing #280", quantity: 4, unitPrice: 185131, taxRate: 0.1, amount: 370262 }
    ]
  },
  {
    id: "inv-cat-281",
    invoiceNumber: "INV-2026-0281",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 129315,
    taxTotal: 12931,
    grandTotal: 142246,
    currency: "USD",
    items: [
      { id: "ii-cat-281-1", description: "ERPForge Enterprise Module Billing #281", quantity: 3, unitPrice: 64657, taxRate: 0.1, amount: 129315 }
    ]
  },
  {
    id: "inv-cat-282",
    invoiceNumber: "INV-2026-0282",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 424487,
    taxTotal: 42448,
    grandTotal: 466935,
    currency: "USD",
    items: [
      { id: "ii-cat-282-1", description: "ERPForge Enterprise Module Billing #282", quantity: 2, unitPrice: 212243, taxRate: 0.1, amount: 424487 }
    ]
  },
  {
    id: "inv-cat-283",
    invoiceNumber: "INV-2026-0283",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 222008,
    taxTotal: 22200,
    grandTotal: 244208,
    currency: "USD",
    items: [
      { id: "ii-cat-283-1", description: "ERPForge Enterprise Module Billing #283", quantity: 4, unitPrice: 111004, taxRate: 0.1, amount: 222008 }
    ]
  },
  {
    id: "inv-cat-284",
    invoiceNumber: "INV-2026-0284",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 248030,
    taxTotal: 24803,
    grandTotal: 272833,
    currency: "USD",
    items: [
      { id: "ii-cat-284-1", description: "ERPForge Enterprise Module Billing #284", quantity: 4, unitPrice: 124015, taxRate: 0.1, amount: 248030 }
    ]
  },
  {
    id: "inv-cat-285",
    invoiceNumber: "INV-2026-0285",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 130420,
    taxTotal: 13042,
    grandTotal: 143462,
    currency: "USD",
    items: [
      { id: "ii-cat-285-1", description: "ERPForge Enterprise Module Billing #285", quantity: 3, unitPrice: 65210, taxRate: 0.1, amount: 130420 }
    ]
  },
  {
    id: "inv-cat-286",
    invoiceNumber: "INV-2026-0286",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 219856,
    taxTotal: 21985,
    grandTotal: 241841,
    currency: "USD",
    items: [
      { id: "ii-cat-286-1", description: "ERPForge Enterprise Module Billing #286", quantity: 2, unitPrice: 109928, taxRate: 0.1, amount: 219856 }
    ]
  },
  {
    id: "inv-cat-287",
    invoiceNumber: "INV-2026-0287",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 177509,
    taxTotal: 17750,
    grandTotal: 195259,
    currency: "USD",
    items: [
      { id: "ii-cat-287-1", description: "ERPForge Enterprise Module Billing #287", quantity: 4, unitPrice: 88754, taxRate: 0.1, amount: 177509 }
    ]
  },
  {
    id: "inv-cat-288",
    invoiceNumber: "INV-2026-0288",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 430218,
    taxTotal: 43021,
    grandTotal: 473239,
    currency: "USD",
    items: [
      { id: "ii-cat-288-1", description: "ERPForge Enterprise Module Billing #288", quantity: 7, unitPrice: 215109, taxRate: 0.1, amount: 430218 }
    ]
  },
  {
    id: "inv-cat-289",
    invoiceNumber: "INV-2026-0289",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 243170,
    taxTotal: 24317,
    grandTotal: 267487,
    currency: "USD",
    items: [
      { id: "ii-cat-289-1", description: "ERPForge Enterprise Module Billing #289", quantity: 10, unitPrice: 121585, taxRate: 0.1, amount: 243170 }
    ]
  },
  {
    id: "inv-cat-290",
    invoiceNumber: "INV-2026-0290",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 67789,
    taxTotal: 6778,
    grandTotal: 74567,
    currency: "USD",
    items: [
      { id: "ii-cat-290-1", description: "ERPForge Enterprise Module Billing #290", quantity: 8, unitPrice: 33894, taxRate: 0.1, amount: 67789 }
    ]
  },
  {
    id: "inv-cat-291",
    invoiceNumber: "INV-2026-0291",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 173249,
    taxTotal: 17324,
    grandTotal: 190573,
    currency: "USD",
    items: [
      { id: "ii-cat-291-1", description: "ERPForge Enterprise Module Billing #291", quantity: 4, unitPrice: 86624, taxRate: 0.1, amount: 173249 }
    ]
  },
  {
    id: "inv-cat-292",
    invoiceNumber: "INV-2026-0292",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 350046,
    taxTotal: 35004,
    grandTotal: 385050,
    currency: "USD",
    items: [
      { id: "ii-cat-292-1", description: "ERPForge Enterprise Module Billing #292", quantity: 3, unitPrice: 175023, taxRate: 0.1, amount: 350046 }
    ]
  },
  {
    id: "inv-cat-293",
    invoiceNumber: "INV-2026-0293",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 20199,
    taxTotal: 2019,
    grandTotal: 22218,
    currency: "USD",
    items: [
      { id: "ii-cat-293-1", description: "ERPForge Enterprise Module Billing #293", quantity: 2, unitPrice: 10099, taxRate: 0.1, amount: 20199 }
    ]
  },
  {
    id: "inv-cat-294",
    invoiceNumber: "INV-2026-0294",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 123506,
    taxTotal: 12350,
    grandTotal: 135856,
    currency: "USD",
    items: [
      { id: "ii-cat-294-1", description: "ERPForge Enterprise Module Billing #294", quantity: 1, unitPrice: 61753, taxRate: 0.1, amount: 123506 }
    ]
  },
  {
    id: "inv-cat-295",
    invoiceNumber: "INV-2026-0295",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 139201,
    taxTotal: 13920,
    grandTotal: 153121,
    currency: "USD",
    items: [
      { id: "ii-cat-295-1", description: "ERPForge Enterprise Module Billing #295", quantity: 2, unitPrice: 69600, taxRate: 0.1, amount: 139201 }
    ]
  },
  {
    id: "inv-cat-296",
    invoiceNumber: "INV-2026-0296",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 118299,
    taxTotal: 11829,
    grandTotal: 130128,
    currency: "USD",
    items: [
      { id: "ii-cat-296-1", description: "ERPForge Enterprise Module Billing #296", quantity: 8, unitPrice: 59149, taxRate: 0.1, amount: 118299 }
    ]
  },
  {
    id: "inv-cat-297",
    invoiceNumber: "INV-2026-0297",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 67539,
    taxTotal: 6753,
    grandTotal: 74292,
    currency: "USD",
    items: [
      { id: "ii-cat-297-1", description: "ERPForge Enterprise Module Billing #297", quantity: 7, unitPrice: 33769, taxRate: 0.1, amount: 67539 }
    ]
  },
  {
    id: "inv-cat-298",
    invoiceNumber: "INV-2026-0298",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 29126,
    taxTotal: 2912,
    grandTotal: 32038,
    currency: "USD",
    items: [
      { id: "ii-cat-298-1", description: "ERPForge Enterprise Module Billing #298", quantity: 7, unitPrice: 14563, taxRate: 0.1, amount: 29126 }
    ]
  },
  {
    id: "inv-cat-299",
    invoiceNumber: "INV-2026-0299",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 442894,
    taxTotal: 44289,
    grandTotal: 487183,
    currency: "USD",
    items: [
      { id: "ii-cat-299-1", description: "ERPForge Enterprise Module Billing #299", quantity: 1, unitPrice: 221447, taxRate: 0.1, amount: 442894 }
    ]
  },
  {
    id: "inv-cat-300",
    invoiceNumber: "INV-2026-0300",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 494173,
    taxTotal: 49417,
    grandTotal: 543590,
    currency: "USD",
    items: [
      { id: "ii-cat-300-1", description: "ERPForge Enterprise Module Billing #300", quantity: 6, unitPrice: 247086, taxRate: 0.1, amount: 494173 }
    ]
  },
  {
    id: "inv-cat-301",
    invoiceNumber: "INV-2026-0301",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 390344,
    taxTotal: 39034,
    grandTotal: 429378,
    currency: "USD",
    items: [
      { id: "ii-cat-301-1", description: "ERPForge Enterprise Module Billing #301", quantity: 2, unitPrice: 195172, taxRate: 0.1, amount: 390344 }
    ]
  },
  {
    id: "inv-cat-302",
    invoiceNumber: "INV-2026-0302",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 228941,
    taxTotal: 22894,
    grandTotal: 251835,
    currency: "USD",
    items: [
      { id: "ii-cat-302-1", description: "ERPForge Enterprise Module Billing #302", quantity: 1, unitPrice: 114470, taxRate: 0.1, amount: 228941 }
    ]
  },
  {
    id: "inv-cat-303",
    invoiceNumber: "INV-2026-0303",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 60276,
    taxTotal: 6027,
    grandTotal: 66303,
    currency: "USD",
    items: [
      { id: "ii-cat-303-1", description: "ERPForge Enterprise Module Billing #303", quantity: 5, unitPrice: 30138, taxRate: 0.1, amount: 60276 }
    ]
  },
  {
    id: "inv-cat-304",
    invoiceNumber: "INV-2026-0304",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 30404,
    taxTotal: 3040,
    grandTotal: 33444,
    currency: "USD",
    items: [
      { id: "ii-cat-304-1", description: "ERPForge Enterprise Module Billing #304", quantity: 2, unitPrice: 15202, taxRate: 0.1, amount: 30404 }
    ]
  },
  {
    id: "inv-cat-305",
    invoiceNumber: "INV-2026-0305",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 258477,
    taxTotal: 25847,
    grandTotal: 284324,
    currency: "USD",
    items: [
      { id: "ii-cat-305-1", description: "ERPForge Enterprise Module Billing #305", quantity: 9, unitPrice: 129238, taxRate: 0.1, amount: 258477 }
    ]
  },
  {
    id: "inv-cat-306",
    invoiceNumber: "INV-2026-0306",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 405953,
    taxTotal: 40595,
    grandTotal: 446548,
    currency: "USD",
    items: [
      { id: "ii-cat-306-1", description: "ERPForge Enterprise Module Billing #306", quantity: 6, unitPrice: 202976, taxRate: 0.1, amount: 405953 }
    ]
  },
  {
    id: "inv-cat-307",
    invoiceNumber: "INV-2026-0307",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 126183,
    taxTotal: 12618,
    grandTotal: 138801,
    currency: "USD",
    items: [
      { id: "ii-cat-307-1", description: "ERPForge Enterprise Module Billing #307", quantity: 4, unitPrice: 63091, taxRate: 0.1, amount: 126183 }
    ]
  },
  {
    id: "inv-cat-308",
    invoiceNumber: "INV-2026-0308",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 110653,
    taxTotal: 11065,
    grandTotal: 121718,
    currency: "USD",
    items: [
      { id: "ii-cat-308-1", description: "ERPForge Enterprise Module Billing #308", quantity: 10, unitPrice: 55326, taxRate: 0.1, amount: 110653 }
    ]
  },
  {
    id: "inv-cat-309",
    invoiceNumber: "INV-2026-0309",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 32754,
    taxTotal: 3275,
    grandTotal: 36029,
    currency: "USD",
    items: [
      { id: "ii-cat-309-1", description: "ERPForge Enterprise Module Billing #309", quantity: 8, unitPrice: 16377, taxRate: 0.1, amount: 32754 }
    ]
  },
  {
    id: "inv-cat-310",
    invoiceNumber: "INV-2026-0310",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 430907,
    taxTotal: 43090,
    grandTotal: 473997,
    currency: "USD",
    items: [
      { id: "ii-cat-310-1", description: "ERPForge Enterprise Module Billing #310", quantity: 2, unitPrice: 215453, taxRate: 0.1, amount: 430907 }
    ]
  },
  {
    id: "inv-cat-311",
    invoiceNumber: "INV-2026-0311",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 302281,
    taxTotal: 30228,
    grandTotal: 332509,
    currency: "USD",
    items: [
      { id: "ii-cat-311-1", description: "ERPForge Enterprise Module Billing #311", quantity: 6, unitPrice: 151140, taxRate: 0.1, amount: 302281 }
    ]
  },
  {
    id: "inv-cat-312",
    invoiceNumber: "INV-2026-0312",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 269112,
    taxTotal: 26911,
    grandTotal: 296023,
    currency: "USD",
    items: [
      { id: "ii-cat-312-1", description: "ERPForge Enterprise Module Billing #312", quantity: 10, unitPrice: 134556, taxRate: 0.1, amount: 269112 }
    ]
  },
  {
    id: "inv-cat-313",
    invoiceNumber: "INV-2026-0313",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 442522,
    taxTotal: 44252,
    grandTotal: 486774,
    currency: "USD",
    items: [
      { id: "ii-cat-313-1", description: "ERPForge Enterprise Module Billing #313", quantity: 1, unitPrice: 221261, taxRate: 0.1, amount: 442522 }
    ]
  },
  {
    id: "inv-cat-314",
    invoiceNumber: "INV-2026-0314",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 72182,
    taxTotal: 7218,
    grandTotal: 79400,
    currency: "USD",
    items: [
      { id: "ii-cat-314-1", description: "ERPForge Enterprise Module Billing #314", quantity: 8, unitPrice: 36091, taxRate: 0.1, amount: 72182 }
    ]
  },
  {
    id: "inv-cat-315",
    invoiceNumber: "INV-2026-0315",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 319487,
    taxTotal: 31948,
    grandTotal: 351435,
    currency: "USD",
    items: [
      { id: "ii-cat-315-1", description: "ERPForge Enterprise Module Billing #315", quantity: 6, unitPrice: 159743, taxRate: 0.1, amount: 319487 }
    ]
  },
  {
    id: "inv-cat-316",
    invoiceNumber: "INV-2026-0316",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 339388,
    taxTotal: 33938,
    grandTotal: 373326,
    currency: "USD",
    items: [
      { id: "ii-cat-316-1", description: "ERPForge Enterprise Module Billing #316", quantity: 4, unitPrice: 169694, taxRate: 0.1, amount: 339388 }
    ]
  },
  {
    id: "inv-cat-317",
    invoiceNumber: "INV-2026-0317",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 349109,
    taxTotal: 34910,
    grandTotal: 384019,
    currency: "USD",
    items: [
      { id: "ii-cat-317-1", description: "ERPForge Enterprise Module Billing #317", quantity: 9, unitPrice: 174554, taxRate: 0.1, amount: 349109 }
    ]
  },
  {
    id: "inv-cat-318",
    invoiceNumber: "INV-2026-0318",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 358834,
    taxTotal: 35883,
    grandTotal: 394717,
    currency: "USD",
    items: [
      { id: "ii-cat-318-1", description: "ERPForge Enterprise Module Billing #318", quantity: 8, unitPrice: 179417, taxRate: 0.1, amount: 358834 }
    ]
  },
  {
    id: "inv-cat-319",
    invoiceNumber: "INV-2026-0319",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 466353,
    taxTotal: 46635,
    grandTotal: 512988,
    currency: "USD",
    items: [
      { id: "ii-cat-319-1", description: "ERPForge Enterprise Module Billing #319", quantity: 1, unitPrice: 233176, taxRate: 0.1, amount: 466353 }
    ]
  },
  {
    id: "inv-cat-320",
    invoiceNumber: "INV-2026-0320",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 327880,
    taxTotal: 32788,
    grandTotal: 360668,
    currency: "USD",
    items: [
      { id: "ii-cat-320-1", description: "ERPForge Enterprise Module Billing #320", quantity: 5, unitPrice: 163940, taxRate: 0.1, amount: 327880 }
    ]
  },
  {
    id: "inv-cat-321",
    invoiceNumber: "INV-2026-0321",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 276256,
    taxTotal: 27625,
    grandTotal: 303881,
    currency: "USD",
    items: [
      { id: "ii-cat-321-1", description: "ERPForge Enterprise Module Billing #321", quantity: 4, unitPrice: 138128, taxRate: 0.1, amount: 276256 }
    ]
  },
  {
    id: "inv-cat-322",
    invoiceNumber: "INV-2026-0322",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 471741,
    taxTotal: 47174,
    grandTotal: 518915,
    currency: "USD",
    items: [
      { id: "ii-cat-322-1", description: "ERPForge Enterprise Module Billing #322", quantity: 2, unitPrice: 235870, taxRate: 0.1, amount: 471741 }
    ]
  },
  {
    id: "inv-cat-323",
    invoiceNumber: "INV-2026-0323",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 434121,
    taxTotal: 43412,
    grandTotal: 477533,
    currency: "USD",
    items: [
      { id: "ii-cat-323-1", description: "ERPForge Enterprise Module Billing #323", quantity: 6, unitPrice: 217060, taxRate: 0.1, amount: 434121 }
    ]
  },
  {
    id: "inv-cat-324",
    invoiceNumber: "INV-2026-0324",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 138561,
    taxTotal: 13856,
    grandTotal: 152417,
    currency: "USD",
    items: [
      { id: "ii-cat-324-1", description: "ERPForge Enterprise Module Billing #324", quantity: 3, unitPrice: 69280, taxRate: 0.1, amount: 138561 }
    ]
  },
  {
    id: "inv-cat-325",
    invoiceNumber: "INV-2026-0325",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 383004,
    taxTotal: 38300,
    grandTotal: 421304,
    currency: "USD",
    items: [
      { id: "ii-cat-325-1", description: "ERPForge Enterprise Module Billing #325", quantity: 5, unitPrice: 191502, taxRate: 0.1, amount: 383004 }
    ]
  },
  {
    id: "inv-cat-326",
    invoiceNumber: "INV-2026-0326",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 213661,
    taxTotal: 21366,
    grandTotal: 235027,
    currency: "USD",
    items: [
      { id: "ii-cat-326-1", description: "ERPForge Enterprise Module Billing #326", quantity: 10, unitPrice: 106830, taxRate: 0.1, amount: 213661 }
    ]
  },
  {
    id: "inv-cat-327",
    invoiceNumber: "INV-2026-0327",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 356648,
    taxTotal: 35664,
    grandTotal: 392312,
    currency: "USD",
    items: [
      { id: "ii-cat-327-1", description: "ERPForge Enterprise Module Billing #327", quantity: 2, unitPrice: 178324, taxRate: 0.1, amount: 356648 }
    ]
  },
  {
    id: "inv-cat-328",
    invoiceNumber: "INV-2026-0328",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 109359,
    taxTotal: 10935,
    grandTotal: 120294,
    currency: "USD",
    items: [
      { id: "ii-cat-328-1", description: "ERPForge Enterprise Module Billing #328", quantity: 2, unitPrice: 54679, taxRate: 0.1, amount: 109359 }
    ]
  },
  {
    id: "inv-cat-329",
    invoiceNumber: "INV-2026-0329",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 427576,
    taxTotal: 42757,
    grandTotal: 470333,
    currency: "USD",
    items: [
      { id: "ii-cat-329-1", description: "ERPForge Enterprise Module Billing #329", quantity: 6, unitPrice: 213788, taxRate: 0.1, amount: 427576 }
    ]
  },
  {
    id: "inv-cat-330",
    invoiceNumber: "INV-2026-0330",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 312048,
    taxTotal: 31204,
    grandTotal: 343252,
    currency: "USD",
    items: [
      { id: "ii-cat-330-1", description: "ERPForge Enterprise Module Billing #330", quantity: 9, unitPrice: 156024, taxRate: 0.1, amount: 312048 }
    ]
  },
  {
    id: "inv-cat-331",
    invoiceNumber: "INV-2026-0331",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 494980,
    taxTotal: 49498,
    grandTotal: 544478,
    currency: "USD",
    items: [
      { id: "ii-cat-331-1", description: "ERPForge Enterprise Module Billing #331", quantity: 8, unitPrice: 247490, taxRate: 0.1, amount: 494980 }
    ]
  },
  {
    id: "inv-cat-332",
    invoiceNumber: "INV-2026-0332",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 368421,
    taxTotal: 36842,
    grandTotal: 405263,
    currency: "USD",
    items: [
      { id: "ii-cat-332-1", description: "ERPForge Enterprise Module Billing #332", quantity: 10, unitPrice: 184210, taxRate: 0.1, amount: 368421 }
    ]
  },
  {
    id: "inv-cat-333",
    invoiceNumber: "INV-2026-0333",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 131276,
    taxTotal: 13127,
    grandTotal: 144403,
    currency: "USD",
    items: [
      { id: "ii-cat-333-1", description: "ERPForge Enterprise Module Billing #333", quantity: 8, unitPrice: 65638, taxRate: 0.1, amount: 131276 }
    ]
  },
  {
    id: "inv-cat-334",
    invoiceNumber: "INV-2026-0334",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 29293,
    taxTotal: 2929,
    grandTotal: 32222,
    currency: "USD",
    items: [
      { id: "ii-cat-334-1", description: "ERPForge Enterprise Module Billing #334", quantity: 6, unitPrice: 14646, taxRate: 0.1, amount: 29293 }
    ]
  },
  {
    id: "inv-cat-335",
    invoiceNumber: "INV-2026-0335",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 85976,
    taxTotal: 8597,
    grandTotal: 94573,
    currency: "USD",
    items: [
      { id: "ii-cat-335-1", description: "ERPForge Enterprise Module Billing #335", quantity: 8, unitPrice: 42988, taxRate: 0.1, amount: 85976 }
    ]
  },
  {
    id: "inv-cat-336",
    invoiceNumber: "INV-2026-0336",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 64670,
    taxTotal: 6467,
    grandTotal: 71137,
    currency: "USD",
    items: [
      { id: "ii-cat-336-1", description: "ERPForge Enterprise Module Billing #336", quantity: 6, unitPrice: 32335, taxRate: 0.1, amount: 64670 }
    ]
  },
  {
    id: "inv-cat-337",
    invoiceNumber: "INV-2026-0337",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 50810,
    taxTotal: 5081,
    grandTotal: 55891,
    currency: "USD",
    items: [
      { id: "ii-cat-337-1", description: "ERPForge Enterprise Module Billing #337", quantity: 3, unitPrice: 25405, taxRate: 0.1, amount: 50810 }
    ]
  },
  {
    id: "inv-cat-338",
    invoiceNumber: "INV-2026-0338",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 148444,
    taxTotal: 14844,
    grandTotal: 163288,
    currency: "USD",
    items: [
      { id: "ii-cat-338-1", description: "ERPForge Enterprise Module Billing #338", quantity: 9, unitPrice: 74222, taxRate: 0.1, amount: 148444 }
    ]
  },
  {
    id: "inv-cat-339",
    invoiceNumber: "INV-2026-0339",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 121975,
    taxTotal: 12197,
    grandTotal: 134172,
    currency: "USD",
    items: [
      { id: "ii-cat-339-1", description: "ERPForge Enterprise Module Billing #339", quantity: 1, unitPrice: 60987, taxRate: 0.1, amount: 121975 }
    ]
  },
  {
    id: "inv-cat-340",
    invoiceNumber: "INV-2026-0340",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 394535,
    taxTotal: 39453,
    grandTotal: 433988,
    currency: "USD",
    items: [
      { id: "ii-cat-340-1", description: "ERPForge Enterprise Module Billing #340", quantity: 7, unitPrice: 197267, taxRate: 0.1, amount: 394535 }
    ]
  },
  {
    id: "inv-cat-341",
    invoiceNumber: "INV-2026-0341",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 167827,
    taxTotal: 16782,
    grandTotal: 184609,
    currency: "USD",
    items: [
      { id: "ii-cat-341-1", description: "ERPForge Enterprise Module Billing #341", quantity: 6, unitPrice: 83913, taxRate: 0.1, amount: 167827 }
    ]
  },
  {
    id: "inv-cat-342",
    invoiceNumber: "INV-2026-0342",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 183393,
    taxTotal: 18339,
    grandTotal: 201732,
    currency: "USD",
    items: [
      { id: "ii-cat-342-1", description: "ERPForge Enterprise Module Billing #342", quantity: 1, unitPrice: 91696, taxRate: 0.1, amount: 183393 }
    ]
  },
  {
    id: "inv-cat-343",
    invoiceNumber: "INV-2026-0343",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 41505,
    taxTotal: 4150,
    grandTotal: 45655,
    currency: "USD",
    items: [
      { id: "ii-cat-343-1", description: "ERPForge Enterprise Module Billing #343", quantity: 9, unitPrice: 20752, taxRate: 0.1, amount: 41505 }
    ]
  },
  {
    id: "inv-cat-344",
    invoiceNumber: "INV-2026-0344",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 110052,
    taxTotal: 11005,
    grandTotal: 121057,
    currency: "USD",
    items: [
      { id: "ii-cat-344-1", description: "ERPForge Enterprise Module Billing #344", quantity: 8, unitPrice: 55026, taxRate: 0.1, amount: 110052 }
    ]
  },
  {
    id: "inv-cat-345",
    invoiceNumber: "INV-2026-0345",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 320157,
    taxTotal: 32015,
    grandTotal: 352172,
    currency: "USD",
    items: [
      { id: "ii-cat-345-1", description: "ERPForge Enterprise Module Billing #345", quantity: 6, unitPrice: 160078, taxRate: 0.1, amount: 320157 }
    ]
  },
  {
    id: "inv-cat-346",
    invoiceNumber: "INV-2026-0346",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 196212,
    taxTotal: 19621,
    grandTotal: 215833,
    currency: "USD",
    items: [
      { id: "ii-cat-346-1", description: "ERPForge Enterprise Module Billing #346", quantity: 8, unitPrice: 98106, taxRate: 0.1, amount: 196212 }
    ]
  },
  {
    id: "inv-cat-347",
    invoiceNumber: "INV-2026-0347",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 315362,
    taxTotal: 31536,
    grandTotal: 346898,
    currency: "USD",
    items: [
      { id: "ii-cat-347-1", description: "ERPForge Enterprise Module Billing #347", quantity: 6, unitPrice: 157681, taxRate: 0.1, amount: 315362 }
    ]
  },
  {
    id: "inv-cat-348",
    invoiceNumber: "INV-2026-0348",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 325122,
    taxTotal: 32512,
    grandTotal: 357634,
    currency: "USD",
    items: [
      { id: "ii-cat-348-1", description: "ERPForge Enterprise Module Billing #348", quantity: 2, unitPrice: 162561, taxRate: 0.1, amount: 325122 }
    ]
  },
  {
    id: "inv-cat-349",
    invoiceNumber: "INV-2026-0349",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 322617,
    taxTotal: 32261,
    grandTotal: 354878,
    currency: "USD",
    items: [
      { id: "ii-cat-349-1", description: "ERPForge Enterprise Module Billing #349", quantity: 6, unitPrice: 161308, taxRate: 0.1, amount: 322617 }
    ]
  },
  {
    id: "inv-cat-350",
    invoiceNumber: "INV-2026-0350",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 37379,
    taxTotal: 3737,
    grandTotal: 41116,
    currency: "USD",
    items: [
      { id: "ii-cat-350-1", description: "ERPForge Enterprise Module Billing #350", quantity: 6, unitPrice: 18689, taxRate: 0.1, amount: 37379 }
    ]
  },
  {
    id: "inv-cat-351",
    invoiceNumber: "INV-2026-0351",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 309689,
    taxTotal: 30968,
    grandTotal: 340657,
    currency: "USD",
    items: [
      { id: "ii-cat-351-1", description: "ERPForge Enterprise Module Billing #351", quantity: 6, unitPrice: 154844, taxRate: 0.1, amount: 309689 }
    ]
  },
  {
    id: "inv-cat-352",
    invoiceNumber: "INV-2026-0352",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 50471,
    taxTotal: 5047,
    grandTotal: 55518,
    currency: "USD",
    items: [
      { id: "ii-cat-352-1", description: "ERPForge Enterprise Module Billing #352", quantity: 3, unitPrice: 25235, taxRate: 0.1, amount: 50471 }
    ]
  },
  {
    id: "inv-cat-353",
    invoiceNumber: "INV-2026-0353",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 84453,
    taxTotal: 8445,
    grandTotal: 92898,
    currency: "USD",
    items: [
      { id: "ii-cat-353-1", description: "ERPForge Enterprise Module Billing #353", quantity: 8, unitPrice: 42226, taxRate: 0.1, amount: 84453 }
    ]
  },
  {
    id: "inv-cat-354",
    invoiceNumber: "INV-2026-0354",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 361522,
    taxTotal: 36152,
    grandTotal: 397674,
    currency: "USD",
    items: [
      { id: "ii-cat-354-1", description: "ERPForge Enterprise Module Billing #354", quantity: 6, unitPrice: 180761, taxRate: 0.1, amount: 361522 }
    ]
  },
  {
    id: "inv-cat-355",
    invoiceNumber: "INV-2026-0355",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 413291,
    taxTotal: 41329,
    grandTotal: 454620,
    currency: "USD",
    items: [
      { id: "ii-cat-355-1", description: "ERPForge Enterprise Module Billing #355", quantity: 3, unitPrice: 206645, taxRate: 0.1, amount: 413291 }
    ]
  },
  {
    id: "inv-cat-356",
    invoiceNumber: "INV-2026-0356",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 26403,
    taxTotal: 2640,
    grandTotal: 29043,
    currency: "USD",
    items: [
      { id: "ii-cat-356-1", description: "ERPForge Enterprise Module Billing #356", quantity: 7, unitPrice: 13201, taxRate: 0.1, amount: 26403 }
    ]
  },
  {
    id: "inv-cat-357",
    invoiceNumber: "INV-2026-0357",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 43196,
    taxTotal: 4319,
    grandTotal: 47515,
    currency: "USD",
    items: [
      { id: "ii-cat-357-1", description: "ERPForge Enterprise Module Billing #357", quantity: 4, unitPrice: 21598, taxRate: 0.1, amount: 43196 }
    ]
  },
  {
    id: "inv-cat-358",
    invoiceNumber: "INV-2026-0358",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 111803,
    taxTotal: 11180,
    grandTotal: 122983,
    currency: "USD",
    items: [
      { id: "ii-cat-358-1", description: "ERPForge Enterprise Module Billing #358", quantity: 6, unitPrice: 55901, taxRate: 0.1, amount: 111803 }
    ]
  },
  {
    id: "inv-cat-359",
    invoiceNumber: "INV-2026-0359",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 325336,
    taxTotal: 32533,
    grandTotal: 357869,
    currency: "USD",
    items: [
      { id: "ii-cat-359-1", description: "ERPForge Enterprise Module Billing #359", quantity: 7, unitPrice: 162668, taxRate: 0.1, amount: 325336 }
    ]
  },
  {
    id: "inv-cat-360",
    invoiceNumber: "INV-2026-0360",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 134631,
    taxTotal: 13463,
    grandTotal: 148094,
    currency: "USD",
    items: [
      { id: "ii-cat-360-1", description: "ERPForge Enterprise Module Billing #360", quantity: 8, unitPrice: 67315, taxRate: 0.1, amount: 134631 }
    ]
  },
  {
    id: "inv-cat-361",
    invoiceNumber: "INV-2026-0361",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 241128,
    taxTotal: 24112,
    grandTotal: 265240,
    currency: "USD",
    items: [
      { id: "ii-cat-361-1", description: "ERPForge Enterprise Module Billing #361", quantity: 10, unitPrice: 120564, taxRate: 0.1, amount: 241128 }
    ]
  },
  {
    id: "inv-cat-362",
    invoiceNumber: "INV-2026-0362",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 107672,
    taxTotal: 10767,
    grandTotal: 118439,
    currency: "USD",
    items: [
      { id: "ii-cat-362-1", description: "ERPForge Enterprise Module Billing #362", quantity: 8, unitPrice: 53836, taxRate: 0.1, amount: 107672 }
    ]
  },
  {
    id: "inv-cat-363",
    invoiceNumber: "INV-2026-0363",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 438221,
    taxTotal: 43822,
    grandTotal: 482043,
    currency: "USD",
    items: [
      { id: "ii-cat-363-1", description: "ERPForge Enterprise Module Billing #363", quantity: 1, unitPrice: 219110, taxRate: 0.1, amount: 438221 }
    ]
  },
  {
    id: "inv-cat-364",
    invoiceNumber: "INV-2026-0364",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 229254,
    taxTotal: 22925,
    grandTotal: 252179,
    currency: "USD",
    items: [
      { id: "ii-cat-364-1", description: "ERPForge Enterprise Module Billing #364", quantity: 6, unitPrice: 114627, taxRate: 0.1, amount: 229254 }
    ]
  },
  {
    id: "inv-cat-365",
    invoiceNumber: "INV-2026-0365",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 290103,
    taxTotal: 29010,
    grandTotal: 319113,
    currency: "USD",
    items: [
      { id: "ii-cat-365-1", description: "ERPForge Enterprise Module Billing #365", quantity: 6, unitPrice: 145051, taxRate: 0.1, amount: 290103 }
    ]
  },
  {
    id: "inv-cat-366",
    invoiceNumber: "INV-2026-0366",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 117534,
    taxTotal: 11753,
    grandTotal: 129287,
    currency: "USD",
    items: [
      { id: "ii-cat-366-1", description: "ERPForge Enterprise Module Billing #366", quantity: 7, unitPrice: 58767, taxRate: 0.1, amount: 117534 }
    ]
  },
  {
    id: "inv-cat-367",
    invoiceNumber: "INV-2026-0367",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 458835,
    taxTotal: 45883,
    grandTotal: 504718,
    currency: "USD",
    items: [
      { id: "ii-cat-367-1", description: "ERPForge Enterprise Module Billing #367", quantity: 8, unitPrice: 229417, taxRate: 0.1, amount: 458835 }
    ]
  },
  {
    id: "inv-cat-368",
    invoiceNumber: "INV-2026-0368",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 469770,
    taxTotal: 46977,
    grandTotal: 516747,
    currency: "USD",
    items: [
      { id: "ii-cat-368-1", description: "ERPForge Enterprise Module Billing #368", quantity: 6, unitPrice: 234885, taxRate: 0.1, amount: 469770 }
    ]
  },
  {
    id: "inv-cat-369",
    invoiceNumber: "INV-2026-0369",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 43934,
    taxTotal: 4393,
    grandTotal: 48327,
    currency: "USD",
    items: [
      { id: "ii-cat-369-1", description: "ERPForge Enterprise Module Billing #369", quantity: 5, unitPrice: 21967, taxRate: 0.1, amount: 43934 }
    ]
  },
  {
    id: "inv-cat-370",
    invoiceNumber: "INV-2026-0370",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 313047,
    taxTotal: 31304,
    grandTotal: 344351,
    currency: "USD",
    items: [
      { id: "ii-cat-370-1", description: "ERPForge Enterprise Module Billing #370", quantity: 6, unitPrice: 156523, taxRate: 0.1, amount: 313047 }
    ]
  },
  {
    id: "inv-cat-371",
    invoiceNumber: "INV-2026-0371",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 405613,
    taxTotal: 40561,
    grandTotal: 446174,
    currency: "USD",
    items: [
      { id: "ii-cat-371-1", description: "ERPForge Enterprise Module Billing #371", quantity: 6, unitPrice: 202806, taxRate: 0.1, amount: 405613 }
    ]
  },
  {
    id: "inv-cat-372",
    invoiceNumber: "INV-2026-0372",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 51921,
    taxTotal: 5192,
    grandTotal: 57113,
    currency: "USD",
    items: [
      { id: "ii-cat-372-1", description: "ERPForge Enterprise Module Billing #372", quantity: 2, unitPrice: 25960, taxRate: 0.1, amount: 51921 }
    ]
  },
  {
    id: "inv-cat-373",
    invoiceNumber: "INV-2026-0373",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 51280,
    taxTotal: 5128,
    grandTotal: 56408,
    currency: "USD",
    items: [
      { id: "ii-cat-373-1", description: "ERPForge Enterprise Module Billing #373", quantity: 9, unitPrice: 25640, taxRate: 0.1, amount: 51280 }
    ]
  },
  {
    id: "inv-cat-374",
    invoiceNumber: "INV-2026-0374",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 458622,
    taxTotal: 45862,
    grandTotal: 504484,
    currency: "USD",
    items: [
      { id: "ii-cat-374-1", description: "ERPForge Enterprise Module Billing #374", quantity: 2, unitPrice: 229311, taxRate: 0.1, amount: 458622 }
    ]
  },
  {
    id: "inv-cat-375",
    invoiceNumber: "INV-2026-0375",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 407392,
    taxTotal: 40739,
    grandTotal: 448131,
    currency: "USD",
    items: [
      { id: "ii-cat-375-1", description: "ERPForge Enterprise Module Billing #375", quantity: 5, unitPrice: 203696, taxRate: 0.1, amount: 407392 }
    ]
  },
  {
    id: "inv-cat-376",
    invoiceNumber: "INV-2026-0376",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 163591,
    taxTotal: 16359,
    grandTotal: 179950,
    currency: "USD",
    items: [
      { id: "ii-cat-376-1", description: "ERPForge Enterprise Module Billing #376", quantity: 2, unitPrice: 81795, taxRate: 0.1, amount: 163591 }
    ]
  },
  {
    id: "inv-cat-377",
    invoiceNumber: "INV-2026-0377",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 102334,
    taxTotal: 10233,
    grandTotal: 112567,
    currency: "USD",
    items: [
      { id: "ii-cat-377-1", description: "ERPForge Enterprise Module Billing #377", quantity: 10, unitPrice: 51167, taxRate: 0.1, amount: 102334 }
    ]
  },
  {
    id: "inv-cat-378",
    invoiceNumber: "INV-2026-0378",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 163780,
    taxTotal: 16378,
    grandTotal: 180158,
    currency: "USD",
    items: [
      { id: "ii-cat-378-1", description: "ERPForge Enterprise Module Billing #378", quantity: 1, unitPrice: 81890, taxRate: 0.1, amount: 163780 }
    ]
  },
  {
    id: "inv-cat-379",
    invoiceNumber: "INV-2026-0379",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 122423,
    taxTotal: 12242,
    grandTotal: 134665,
    currency: "USD",
    items: [
      { id: "ii-cat-379-1", description: "ERPForge Enterprise Module Billing #379", quantity: 10, unitPrice: 61211, taxRate: 0.1, amount: 122423 }
    ]
  },
  {
    id: "inv-cat-380",
    invoiceNumber: "INV-2026-0380",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 58485,
    taxTotal: 5848,
    grandTotal: 64333,
    currency: "USD",
    items: [
      { id: "ii-cat-380-1", description: "ERPForge Enterprise Module Billing #380", quantity: 5, unitPrice: 29242, taxRate: 0.1, amount: 58485 }
    ]
  },
  {
    id: "inv-cat-381",
    invoiceNumber: "INV-2026-0381",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 113453,
    taxTotal: 11345,
    grandTotal: 124798,
    currency: "USD",
    items: [
      { id: "ii-cat-381-1", description: "ERPForge Enterprise Module Billing #381", quantity: 4, unitPrice: 56726, taxRate: 0.1, amount: 113453 }
    ]
  },
  {
    id: "inv-cat-382",
    invoiceNumber: "INV-2026-0382",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 131126,
    taxTotal: 13112,
    grandTotal: 144238,
    currency: "USD",
    items: [
      { id: "ii-cat-382-1", description: "ERPForge Enterprise Module Billing #382", quantity: 7, unitPrice: 65563, taxRate: 0.1, amount: 131126 }
    ]
  },
  {
    id: "inv-cat-383",
    invoiceNumber: "INV-2026-0383",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 58978,
    taxTotal: 5897,
    grandTotal: 64875,
    currency: "USD",
    items: [
      { id: "ii-cat-383-1", description: "ERPForge Enterprise Module Billing #383", quantity: 9, unitPrice: 29489, taxRate: 0.1, amount: 58978 }
    ]
  },
  {
    id: "inv-cat-384",
    invoiceNumber: "INV-2026-0384",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 36806,
    taxTotal: 3680,
    grandTotal: 40486,
    currency: "USD",
    items: [
      { id: "ii-cat-384-1", description: "ERPForge Enterprise Module Billing #384", quantity: 8, unitPrice: 18403, taxRate: 0.1, amount: 36806 }
    ]
  },
  {
    id: "inv-cat-385",
    invoiceNumber: "INV-2026-0385",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 357819,
    taxTotal: 35781,
    grandTotal: 393600,
    currency: "USD",
    items: [
      { id: "ii-cat-385-1", description: "ERPForge Enterprise Module Billing #385", quantity: 9, unitPrice: 178909, taxRate: 0.1, amount: 357819 }
    ]
  },
  {
    id: "inv-cat-386",
    invoiceNumber: "INV-2026-0386",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 395611,
    taxTotal: 39561,
    grandTotal: 435172,
    currency: "USD",
    items: [
      { id: "ii-cat-386-1", description: "ERPForge Enterprise Module Billing #386", quantity: 10, unitPrice: 197805, taxRate: 0.1, amount: 395611 }
    ]
  },
  {
    id: "inv-cat-387",
    invoiceNumber: "INV-2026-0387",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 125245,
    taxTotal: 12524,
    grandTotal: 137769,
    currency: "USD",
    items: [
      { id: "ii-cat-387-1", description: "ERPForge Enterprise Module Billing #387", quantity: 9, unitPrice: 62622, taxRate: 0.1, amount: 125245 }
    ]
  },
  {
    id: "inv-cat-388",
    invoiceNumber: "INV-2026-0388",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 69309,
    taxTotal: 6930,
    grandTotal: 76239,
    currency: "USD",
    items: [
      { id: "ii-cat-388-1", description: "ERPForge Enterprise Module Billing #388", quantity: 7, unitPrice: 34654, taxRate: 0.1, amount: 69309 }
    ]
  },
  {
    id: "inv-cat-389",
    invoiceNumber: "INV-2026-0389",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 263994,
    taxTotal: 26399,
    grandTotal: 290393,
    currency: "USD",
    items: [
      { id: "ii-cat-389-1", description: "ERPForge Enterprise Module Billing #389", quantity: 3, unitPrice: 131997, taxRate: 0.1, amount: 263994 }
    ]
  },
  {
    id: "inv-cat-390",
    invoiceNumber: "INV-2026-0390",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 143460,
    taxTotal: 14346,
    grandTotal: 157806,
    currency: "USD",
    items: [
      { id: "ii-cat-390-1", description: "ERPForge Enterprise Module Billing #390", quantity: 2, unitPrice: 71730, taxRate: 0.1, amount: 143460 }
    ]
  },
  {
    id: "inv-cat-391",
    invoiceNumber: "INV-2026-0391",
    customerId: "cust-2",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 150749,
    taxTotal: 15074,
    grandTotal: 165823,
    currency: "USD",
    items: [
      { id: "ii-cat-391-1", description: "ERPForge Enterprise Module Billing #391", quantity: 9, unitPrice: 75374, taxRate: 0.1, amount: 150749 }
    ]
  },
  {
    id: "inv-cat-392",
    invoiceNumber: "INV-2026-0392",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 392069,
    taxTotal: 39206,
    grandTotal: 431275,
    currency: "USD",
    items: [
      { id: "ii-cat-392-1", description: "ERPForge Enterprise Module Billing #392", quantity: 9, unitPrice: 196034, taxRate: 0.1, amount: 392069 }
    ]
  },
  {
    id: "inv-cat-393",
    invoiceNumber: "INV-2026-0393",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 339864,
    taxTotal: 33986,
    grandTotal: 373850,
    currency: "USD",
    items: [
      { id: "ii-cat-393-1", description: "ERPForge Enterprise Module Billing #393", quantity: 10, unitPrice: 169932, taxRate: 0.1, amount: 339864 }
    ]
  },
  {
    id: "inv-cat-394",
    invoiceNumber: "INV-2026-0394",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 88163,
    taxTotal: 8816,
    grandTotal: 96979,
    currency: "USD",
    items: [
      { id: "ii-cat-394-1", description: "ERPForge Enterprise Module Billing #394", quantity: 4, unitPrice: 44081, taxRate: 0.1, amount: 88163 }
    ]
  },
  {
    id: "inv-cat-395",
    invoiceNumber: "INV-2026-0395",
    customerId: "cust-6",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 238389,
    taxTotal: 23838,
    grandTotal: 262227,
    currency: "USD",
    items: [
      { id: "ii-cat-395-1", description: "ERPForge Enterprise Module Billing #395", quantity: 5, unitPrice: 119194, taxRate: 0.1, amount: 238389 }
    ]
  },
  {
    id: "inv-cat-396",
    invoiceNumber: "INV-2026-0396",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 162851,
    taxTotal: 16285,
    grandTotal: 179136,
    currency: "USD",
    items: [
      { id: "ii-cat-396-1", description: "ERPForge Enterprise Module Billing #396", quantity: 3, unitPrice: 81425, taxRate: 0.1, amount: 162851 }
    ]
  },
  {
    id: "inv-cat-397",
    invoiceNumber: "INV-2026-0397",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 486500,
    taxTotal: 48650,
    grandTotal: 535150,
    currency: "USD",
    items: [
      { id: "ii-cat-397-1", description: "ERPForge Enterprise Module Billing #397", quantity: 10, unitPrice: 243250, taxRate: 0.1, amount: 486500 }
    ]
  },
  {
    id: "inv-cat-398",
    invoiceNumber: "INV-2026-0398",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 15892,
    taxTotal: 1589,
    grandTotal: 17481,
    currency: "USD",
    items: [
      { id: "ii-cat-398-1", description: "ERPForge Enterprise Module Billing #398", quantity: 1, unitPrice: 7946, taxRate: 0.1, amount: 15892 }
    ]
  },
  {
    id: "inv-cat-399",
    invoiceNumber: "INV-2026-0399",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 352731,
    taxTotal: 35273,
    grandTotal: 388004,
    currency: "USD",
    items: [
      { id: "ii-cat-399-1", description: "ERPForge Enterprise Module Billing #399", quantity: 7, unitPrice: 176365, taxRate: 0.1, amount: 352731 }
    ]
  },
  {
    id: "inv-cat-400",
    invoiceNumber: "INV-2026-0400",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 301759,
    taxTotal: 30175,
    grandTotal: 331934,
    currency: "USD",
    items: [
      { id: "ii-cat-400-1", description: "ERPForge Enterprise Module Billing #400", quantity: 9, unitPrice: 150879, taxRate: 0.1, amount: 301759 }
    ]
  },
  {
    id: "inv-cat-401",
    invoiceNumber: "INV-2026-0401",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 104426,
    taxTotal: 10442,
    grandTotal: 114868,
    currency: "USD",
    items: [
      { id: "ii-cat-401-1", description: "ERPForge Enterprise Module Billing #401", quantity: 3, unitPrice: 52213, taxRate: 0.1, amount: 104426 }
    ]
  },
  {
    id: "inv-cat-402",
    invoiceNumber: "INV-2026-0402",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 51012,
    taxTotal: 5101,
    grandTotal: 56113,
    currency: "USD",
    items: [
      { id: "ii-cat-402-1", description: "ERPForge Enterprise Module Billing #402", quantity: 9, unitPrice: 25506, taxRate: 0.1, amount: 51012 }
    ]
  },
  {
    id: "inv-cat-403",
    invoiceNumber: "INV-2026-0403",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 249404,
    taxTotal: 24940,
    grandTotal: 274344,
    currency: "USD",
    items: [
      { id: "ii-cat-403-1", description: "ERPForge Enterprise Module Billing #403", quantity: 2, unitPrice: 124702, taxRate: 0.1, amount: 249404 }
    ]
  },
  {
    id: "inv-cat-404",
    invoiceNumber: "INV-2026-0404",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 256792,
    taxTotal: 25679,
    grandTotal: 282471,
    currency: "USD",
    items: [
      { id: "ii-cat-404-1", description: "ERPForge Enterprise Module Billing #404", quantity: 3, unitPrice: 128396, taxRate: 0.1, amount: 256792 }
    ]
  },
  {
    id: "inv-cat-405",
    invoiceNumber: "INV-2026-0405",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 278135,
    taxTotal: 27813,
    grandTotal: 305948,
    currency: "USD",
    items: [
      { id: "ii-cat-405-1", description: "ERPForge Enterprise Module Billing #405", quantity: 6, unitPrice: 139067, taxRate: 0.1, amount: 278135 }
    ]
  },
  {
    id: "inv-cat-406",
    invoiceNumber: "INV-2026-0406",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 334442,
    taxTotal: 33444,
    grandTotal: 367886,
    currency: "USD",
    items: [
      { id: "ii-cat-406-1", description: "ERPForge Enterprise Module Billing #406", quantity: 3, unitPrice: 167221, taxRate: 0.1, amount: 334442 }
    ]
  },
  {
    id: "inv-cat-407",
    invoiceNumber: "INV-2026-0407",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 172792,
    taxTotal: 17279,
    grandTotal: 190071,
    currency: "USD",
    items: [
      { id: "ii-cat-407-1", description: "ERPForge Enterprise Module Billing #407", quantity: 6, unitPrice: 86396, taxRate: 0.1, amount: 172792 }
    ]
  },
  {
    id: "inv-cat-408",
    invoiceNumber: "INV-2026-0408",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 252720,
    taxTotal: 25272,
    grandTotal: 277992,
    currency: "USD",
    items: [
      { id: "ii-cat-408-1", description: "ERPForge Enterprise Module Billing #408", quantity: 2, unitPrice: 126360, taxRate: 0.1, amount: 252720 }
    ]
  },
  {
    id: "inv-cat-409",
    invoiceNumber: "INV-2026-0409",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 386306,
    taxTotal: 38630,
    grandTotal: 424936,
    currency: "USD",
    items: [
      { id: "ii-cat-409-1", description: "ERPForge Enterprise Module Billing #409", quantity: 8, unitPrice: 193153, taxRate: 0.1, amount: 386306 }
    ]
  },
  {
    id: "inv-cat-410",
    invoiceNumber: "INV-2026-0410",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 472157,
    taxTotal: 47215,
    grandTotal: 519372,
    currency: "USD",
    items: [
      { id: "ii-cat-410-1", description: "ERPForge Enterprise Module Billing #410", quantity: 3, unitPrice: 236078, taxRate: 0.1, amount: 472157 }
    ]
  },
  {
    id: "inv-cat-411",
    invoiceNumber: "INV-2026-0411",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 341607,
    taxTotal: 34160,
    grandTotal: 375767,
    currency: "USD",
    items: [
      { id: "ii-cat-411-1", description: "ERPForge Enterprise Module Billing #411", quantity: 7, unitPrice: 170803, taxRate: 0.1, amount: 341607 }
    ]
  },
  {
    id: "inv-cat-412",
    invoiceNumber: "INV-2026-0412",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 12995,
    taxTotal: 1299,
    grandTotal: 14294,
    currency: "USD",
    items: [
      { id: "ii-cat-412-1", description: "ERPForge Enterprise Module Billing #412", quantity: 7, unitPrice: 6497, taxRate: 0.1, amount: 12995 }
    ]
  },
  {
    id: "inv-cat-413",
    invoiceNumber: "INV-2026-0413",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 202998,
    taxTotal: 20299,
    grandTotal: 223297,
    currency: "USD",
    items: [
      { id: "ii-cat-413-1", description: "ERPForge Enterprise Module Billing #413", quantity: 6, unitPrice: 101499, taxRate: 0.1, amount: 202998 }
    ]
  },
  {
    id: "inv-cat-414",
    invoiceNumber: "INV-2026-0414",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 22810,
    taxTotal: 2281,
    grandTotal: 25091,
    currency: "USD",
    items: [
      { id: "ii-cat-414-1", description: "ERPForge Enterprise Module Billing #414", quantity: 1, unitPrice: 11405, taxRate: 0.1, amount: 22810 }
    ]
  },
  {
    id: "inv-cat-415",
    invoiceNumber: "INV-2026-0415",
    customerId: "cust-6",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 88411,
    taxTotal: 8841,
    grandTotal: 97252,
    currency: "USD",
    items: [
      { id: "ii-cat-415-1", description: "ERPForge Enterprise Module Billing #415", quantity: 5, unitPrice: 44205, taxRate: 0.1, amount: 88411 }
    ]
  },
  {
    id: "inv-cat-416",
    invoiceNumber: "INV-2026-0416",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 93305,
    taxTotal: 9330,
    grandTotal: 102635,
    currency: "USD",
    items: [
      { id: "ii-cat-416-1", description: "ERPForge Enterprise Module Billing #416", quantity: 8, unitPrice: 46652, taxRate: 0.1, amount: 93305 }
    ]
  },
  {
    id: "inv-cat-417",
    invoiceNumber: "INV-2026-0417",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 333065,
    taxTotal: 33306,
    grandTotal: 366371,
    currency: "USD",
    items: [
      { id: "ii-cat-417-1", description: "ERPForge Enterprise Module Billing #417", quantity: 6, unitPrice: 166532, taxRate: 0.1, amount: 333065 }
    ]
  },
  {
    id: "inv-cat-418",
    invoiceNumber: "INV-2026-0418",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 352666,
    taxTotal: 35266,
    grandTotal: 387932,
    currency: "USD",
    items: [
      { id: "ii-cat-418-1", description: "ERPForge Enterprise Module Billing #418", quantity: 1, unitPrice: 176333, taxRate: 0.1, amount: 352666 }
    ]
  },
  {
    id: "inv-cat-419",
    invoiceNumber: "INV-2026-0419",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 378223,
    taxTotal: 37822,
    grandTotal: 416045,
    currency: "USD",
    items: [
      { id: "ii-cat-419-1", description: "ERPForge Enterprise Module Billing #419", quantity: 9, unitPrice: 189111, taxRate: 0.1, amount: 378223 }
    ]
  },
  {
    id: "inv-cat-420",
    invoiceNumber: "INV-2026-0420",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 30748,
    taxTotal: 3074,
    grandTotal: 33822,
    currency: "USD",
    items: [
      { id: "ii-cat-420-1", description: "ERPForge Enterprise Module Billing #420", quantity: 2, unitPrice: 15374, taxRate: 0.1, amount: 30748 }
    ]
  },
  {
    id: "inv-cat-421",
    invoiceNumber: "INV-2026-0421",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 52178,
    taxTotal: 5217,
    grandTotal: 57395,
    currency: "USD",
    items: [
      { id: "ii-cat-421-1", description: "ERPForge Enterprise Module Billing #421", quantity: 6, unitPrice: 26089, taxRate: 0.1, amount: 52178 }
    ]
  },
  {
    id: "inv-cat-422",
    invoiceNumber: "INV-2026-0422",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 28619,
    taxTotal: 2861,
    grandTotal: 31480,
    currency: "USD",
    items: [
      { id: "ii-cat-422-1", description: "ERPForge Enterprise Module Billing #422", quantity: 1, unitPrice: 14309, taxRate: 0.1, amount: 28619 }
    ]
  },
  {
    id: "inv-cat-423",
    invoiceNumber: "INV-2026-0423",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 475584,
    taxTotal: 47558,
    grandTotal: 523142,
    currency: "USD",
    items: [
      { id: "ii-cat-423-1", description: "ERPForge Enterprise Module Billing #423", quantity: 2, unitPrice: 237792, taxRate: 0.1, amount: 475584 }
    ]
  },
  {
    id: "inv-cat-424",
    invoiceNumber: "INV-2026-0424",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 126257,
    taxTotal: 12625,
    grandTotal: 138882,
    currency: "USD",
    items: [
      { id: "ii-cat-424-1", description: "ERPForge Enterprise Module Billing #424", quantity: 1, unitPrice: 63128, taxRate: 0.1, amount: 126257 }
    ]
  },
  {
    id: "inv-cat-425",
    invoiceNumber: "INV-2026-0425",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 391714,
    taxTotal: 39171,
    grandTotal: 430885,
    currency: "USD",
    items: [
      { id: "ii-cat-425-1", description: "ERPForge Enterprise Module Billing #425", quantity: 7, unitPrice: 195857, taxRate: 0.1, amount: 391714 }
    ]
  },
  {
    id: "inv-cat-426",
    invoiceNumber: "INV-2026-0426",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 449903,
    taxTotal: 44990,
    grandTotal: 494893,
    currency: "USD",
    items: [
      { id: "ii-cat-426-1", description: "ERPForge Enterprise Module Billing #426", quantity: 7, unitPrice: 224951, taxRate: 0.1, amount: 449903 }
    ]
  },
  {
    id: "inv-cat-427",
    invoiceNumber: "INV-2026-0427",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 335158,
    taxTotal: 33515,
    grandTotal: 368673,
    currency: "USD",
    items: [
      { id: "ii-cat-427-1", description: "ERPForge Enterprise Module Billing #427", quantity: 7, unitPrice: 167579, taxRate: 0.1, amount: 335158 }
    ]
  },
  {
    id: "inv-cat-428",
    invoiceNumber: "INV-2026-0428",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 93378,
    taxTotal: 9337,
    grandTotal: 102715,
    currency: "USD",
    items: [
      { id: "ii-cat-428-1", description: "ERPForge Enterprise Module Billing #428", quantity: 1, unitPrice: 46689, taxRate: 0.1, amount: 93378 }
    ]
  },
  {
    id: "inv-cat-429",
    invoiceNumber: "INV-2026-0429",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 297068,
    taxTotal: 29706,
    grandTotal: 326774,
    currency: "USD",
    items: [
      { id: "ii-cat-429-1", description: "ERPForge Enterprise Module Billing #429", quantity: 4, unitPrice: 148534, taxRate: 0.1, amount: 297068 }
    ]
  },
  {
    id: "inv-cat-430",
    invoiceNumber: "INV-2026-0430",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 182623,
    taxTotal: 18262,
    grandTotal: 200885,
    currency: "USD",
    items: [
      { id: "ii-cat-430-1", description: "ERPForge Enterprise Module Billing #430", quantity: 5, unitPrice: 91311, taxRate: 0.1, amount: 182623 }
    ]
  },
  {
    id: "inv-cat-431",
    invoiceNumber: "INV-2026-0431",
    customerId: "cust-2",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 215635,
    taxTotal: 21563,
    grandTotal: 237198,
    currency: "USD",
    items: [
      { id: "ii-cat-431-1", description: "ERPForge Enterprise Module Billing #431", quantity: 10, unitPrice: 107817, taxRate: 0.1, amount: 215635 }
    ]
  },
  {
    id: "inv-cat-432",
    invoiceNumber: "INV-2026-0432",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 231136,
    taxTotal: 23113,
    grandTotal: 254249,
    currency: "USD",
    items: [
      { id: "ii-cat-432-1", description: "ERPForge Enterprise Module Billing #432", quantity: 6, unitPrice: 115568, taxRate: 0.1, amount: 231136 }
    ]
  },
  {
    id: "inv-cat-433",
    invoiceNumber: "INV-2026-0433",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 227495,
    taxTotal: 22749,
    grandTotal: 250244,
    currency: "USD",
    items: [
      { id: "ii-cat-433-1", description: "ERPForge Enterprise Module Billing #433", quantity: 2, unitPrice: 113747, taxRate: 0.1, amount: 227495 }
    ]
  },
  {
    id: "inv-cat-434",
    invoiceNumber: "INV-2026-0434",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 331054,
    taxTotal: 33105,
    grandTotal: 364159,
    currency: "USD",
    items: [
      { id: "ii-cat-434-1", description: "ERPForge Enterprise Module Billing #434", quantity: 3, unitPrice: 165527, taxRate: 0.1, amount: 331054 }
    ]
  },
  {
    id: "inv-cat-435",
    invoiceNumber: "INV-2026-0435",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 133926,
    taxTotal: 13392,
    grandTotal: 147318,
    currency: "USD",
    items: [
      { id: "ii-cat-435-1", description: "ERPForge Enterprise Module Billing #435", quantity: 10, unitPrice: 66963, taxRate: 0.1, amount: 133926 }
    ]
  },
  {
    id: "inv-cat-436",
    invoiceNumber: "INV-2026-0436",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 113684,
    taxTotal: 11368,
    grandTotal: 125052,
    currency: "USD",
    items: [
      { id: "ii-cat-436-1", description: "ERPForge Enterprise Module Billing #436", quantity: 7, unitPrice: 56842, taxRate: 0.1, amount: 113684 }
    ]
  },
  {
    id: "inv-cat-437",
    invoiceNumber: "INV-2026-0437",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 61194,
    taxTotal: 6119,
    grandTotal: 67313,
    currency: "USD",
    items: [
      { id: "ii-cat-437-1", description: "ERPForge Enterprise Module Billing #437", quantity: 4, unitPrice: 30597, taxRate: 0.1, amount: 61194 }
    ]
  },
  {
    id: "inv-cat-438",
    invoiceNumber: "INV-2026-0438",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 444035,
    taxTotal: 44403,
    grandTotal: 488438,
    currency: "USD",
    items: [
      { id: "ii-cat-438-1", description: "ERPForge Enterprise Module Billing #438", quantity: 7, unitPrice: 222017, taxRate: 0.1, amount: 444035 }
    ]
  },
  {
    id: "inv-cat-439",
    invoiceNumber: "INV-2026-0439",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 212501,
    taxTotal: 21250,
    grandTotal: 233751,
    currency: "USD",
    items: [
      { id: "ii-cat-439-1", description: "ERPForge Enterprise Module Billing #439", quantity: 3, unitPrice: 106250, taxRate: 0.1, amount: 212501 }
    ]
  },
  {
    id: "inv-cat-440",
    invoiceNumber: "INV-2026-0440",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 472657,
    taxTotal: 47265,
    grandTotal: 519922,
    currency: "USD",
    items: [
      { id: "ii-cat-440-1", description: "ERPForge Enterprise Module Billing #440", quantity: 7, unitPrice: 236328, taxRate: 0.1, amount: 472657 }
    ]
  },
  {
    id: "inv-cat-441",
    invoiceNumber: "INV-2026-0441",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 375231,
    taxTotal: 37523,
    grandTotal: 412754,
    currency: "USD",
    items: [
      { id: "ii-cat-441-1", description: "ERPForge Enterprise Module Billing #441", quantity: 8, unitPrice: 187615, taxRate: 0.1, amount: 375231 }
    ]
  },
  {
    id: "inv-cat-442",
    invoiceNumber: "INV-2026-0442",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 313992,
    taxTotal: 31399,
    grandTotal: 345391,
    currency: "USD",
    items: [
      { id: "ii-cat-442-1", description: "ERPForge Enterprise Module Billing #442", quantity: 3, unitPrice: 156996, taxRate: 0.1, amount: 313992 }
    ]
  },
  {
    id: "inv-cat-443",
    invoiceNumber: "INV-2026-0443",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 360271,
    taxTotal: 36027,
    grandTotal: 396298,
    currency: "USD",
    items: [
      { id: "ii-cat-443-1", description: "ERPForge Enterprise Module Billing #443", quantity: 4, unitPrice: 180135, taxRate: 0.1, amount: 360271 }
    ]
  },
  {
    id: "inv-cat-444",
    invoiceNumber: "INV-2026-0444",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 236753,
    taxTotal: 23675,
    grandTotal: 260428,
    currency: "USD",
    items: [
      { id: "ii-cat-444-1", description: "ERPForge Enterprise Module Billing #444", quantity: 8, unitPrice: 118376, taxRate: 0.1, amount: 236753 }
    ]
  },
  {
    id: "inv-cat-445",
    invoiceNumber: "INV-2026-0445",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 408003,
    taxTotal: 40800,
    grandTotal: 448803,
    currency: "USD",
    items: [
      { id: "ii-cat-445-1", description: "ERPForge Enterprise Module Billing #445", quantity: 9, unitPrice: 204001, taxRate: 0.1, amount: 408003 }
    ]
  },
  {
    id: "inv-cat-446",
    invoiceNumber: "INV-2026-0446",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 125730,
    taxTotal: 12573,
    grandTotal: 138303,
    currency: "USD",
    items: [
      { id: "ii-cat-446-1", description: "ERPForge Enterprise Module Billing #446", quantity: 8, unitPrice: 62865, taxRate: 0.1, amount: 125730 }
    ]
  },
  {
    id: "inv-cat-447",
    invoiceNumber: "INV-2026-0447",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 112795,
    taxTotal: 11279,
    grandTotal: 124074,
    currency: "USD",
    items: [
      { id: "ii-cat-447-1", description: "ERPForge Enterprise Module Billing #447", quantity: 3, unitPrice: 56397, taxRate: 0.1, amount: 112795 }
    ]
  },
  {
    id: "inv-cat-448",
    invoiceNumber: "INV-2026-0448",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 147245,
    taxTotal: 14724,
    grandTotal: 161969,
    currency: "USD",
    items: [
      { id: "ii-cat-448-1", description: "ERPForge Enterprise Module Billing #448", quantity: 7, unitPrice: 73622, taxRate: 0.1, amount: 147245 }
    ]
  },
  {
    id: "inv-cat-449",
    invoiceNumber: "INV-2026-0449",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 229263,
    taxTotal: 22926,
    grandTotal: 252189,
    currency: "USD",
    items: [
      { id: "ii-cat-449-1", description: "ERPForge Enterprise Module Billing #449", quantity: 2, unitPrice: 114631, taxRate: 0.1, amount: 229263 }
    ]
  },
  {
    id: "inv-cat-450",
    invoiceNumber: "INV-2026-0450",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 368916,
    taxTotal: 36891,
    grandTotal: 405807,
    currency: "USD",
    items: [
      { id: "ii-cat-450-1", description: "ERPForge Enterprise Module Billing #450", quantity: 8, unitPrice: 184458, taxRate: 0.1, amount: 368916 }
    ]
  },
  {
    id: "inv-cat-451",
    invoiceNumber: "INV-2026-0451",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 394534,
    taxTotal: 39453,
    grandTotal: 433987,
    currency: "USD",
    items: [
      { id: "ii-cat-451-1", description: "ERPForge Enterprise Module Billing #451", quantity: 2, unitPrice: 197267, taxRate: 0.1, amount: 394534 }
    ]
  },
  {
    id: "inv-cat-452",
    invoiceNumber: "INV-2026-0452",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 160515,
    taxTotal: 16051,
    grandTotal: 176566,
    currency: "USD",
    items: [
      { id: "ii-cat-452-1", description: "ERPForge Enterprise Module Billing #452", quantity: 4, unitPrice: 80257, taxRate: 0.1, amount: 160515 }
    ]
  },
  {
    id: "inv-cat-453",
    invoiceNumber: "INV-2026-0453",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 78633,
    taxTotal: 7863,
    grandTotal: 86496,
    currency: "USD",
    items: [
      { id: "ii-cat-453-1", description: "ERPForge Enterprise Module Billing #453", quantity: 1, unitPrice: 39316, taxRate: 0.1, amount: 78633 }
    ]
  },
  {
    id: "inv-cat-454",
    invoiceNumber: "INV-2026-0454",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 76849,
    taxTotal: 7684,
    grandTotal: 84533,
    currency: "USD",
    items: [
      { id: "ii-cat-454-1", description: "ERPForge Enterprise Module Billing #454", quantity: 6, unitPrice: 38424, taxRate: 0.1, amount: 76849 }
    ]
  },
  {
    id: "inv-cat-455",
    invoiceNumber: "INV-2026-0455",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 121013,
    taxTotal: 12101,
    grandTotal: 133114,
    currency: "USD",
    items: [
      { id: "ii-cat-455-1", description: "ERPForge Enterprise Module Billing #455", quantity: 9, unitPrice: 60506, taxRate: 0.1, amount: 121013 }
    ]
  },
  {
    id: "inv-cat-456",
    invoiceNumber: "INV-2026-0456",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 187960,
    taxTotal: 18796,
    grandTotal: 206756,
    currency: "USD",
    items: [
      { id: "ii-cat-456-1", description: "ERPForge Enterprise Module Billing #456", quantity: 2, unitPrice: 93980, taxRate: 0.1, amount: 187960 }
    ]
  },
  {
    id: "inv-cat-457",
    invoiceNumber: "INV-2026-0457",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 63185,
    taxTotal: 6318,
    grandTotal: 69503,
    currency: "USD",
    items: [
      { id: "ii-cat-457-1", description: "ERPForge Enterprise Module Billing #457", quantity: 9, unitPrice: 31592, taxRate: 0.1, amount: 63185 }
    ]
  },
  {
    id: "inv-cat-458",
    invoiceNumber: "INV-2026-0458",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 68418,
    taxTotal: 6841,
    grandTotal: 75259,
    currency: "USD",
    items: [
      { id: "ii-cat-458-1", description: "ERPForge Enterprise Module Billing #458", quantity: 5, unitPrice: 34209, taxRate: 0.1, amount: 68418 }
    ]
  },
  {
    id: "inv-cat-459",
    invoiceNumber: "INV-2026-0459",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 418603,
    taxTotal: 41860,
    grandTotal: 460463,
    currency: "USD",
    items: [
      { id: "ii-cat-459-1", description: "ERPForge Enterprise Module Billing #459", quantity: 9, unitPrice: 209301, taxRate: 0.1, amount: 418603 }
    ]
  },
  {
    id: "inv-cat-460",
    invoiceNumber: "INV-2026-0460",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 376710,
    taxTotal: 37671,
    grandTotal: 414381,
    currency: "USD",
    items: [
      { id: "ii-cat-460-1", description: "ERPForge Enterprise Module Billing #460", quantity: 1, unitPrice: 188355, taxRate: 0.1, amount: 376710 }
    ]
  },
  {
    id: "inv-cat-461",
    invoiceNumber: "INV-2026-0461",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 135036,
    taxTotal: 13503,
    grandTotal: 148539,
    currency: "USD",
    items: [
      { id: "ii-cat-461-1", description: "ERPForge Enterprise Module Billing #461", quantity: 9, unitPrice: 67518, taxRate: 0.1, amount: 135036 }
    ]
  },
  {
    id: "inv-cat-462",
    invoiceNumber: "INV-2026-0462",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 115316,
    taxTotal: 11531,
    grandTotal: 126847,
    currency: "USD",
    items: [
      { id: "ii-cat-462-1", description: "ERPForge Enterprise Module Billing #462", quantity: 2, unitPrice: 57658, taxRate: 0.1, amount: 115316 }
    ]
  },
  {
    id: "inv-cat-463",
    invoiceNumber: "INV-2026-0463",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 84100,
    taxTotal: 8410,
    grandTotal: 92510,
    currency: "USD",
    items: [
      { id: "ii-cat-463-1", description: "ERPForge Enterprise Module Billing #463", quantity: 5, unitPrice: 42050, taxRate: 0.1, amount: 84100 }
    ]
  },
  {
    id: "inv-cat-464",
    invoiceNumber: "INV-2026-0464",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 94550,
    taxTotal: 9455,
    grandTotal: 104005,
    currency: "USD",
    items: [
      { id: "ii-cat-464-1", description: "ERPForge Enterprise Module Billing #464", quantity: 7, unitPrice: 47275, taxRate: 0.1, amount: 94550 }
    ]
  },
  {
    id: "inv-cat-465",
    invoiceNumber: "INV-2026-0465",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 435710,
    taxTotal: 43571,
    grandTotal: 479281,
    currency: "USD",
    items: [
      { id: "ii-cat-465-1", description: "ERPForge Enterprise Module Billing #465", quantity: 5, unitPrice: 217855, taxRate: 0.1, amount: 435710 }
    ]
  },
  {
    id: "inv-cat-466",
    invoiceNumber: "INV-2026-0466",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 148259,
    taxTotal: 14825,
    grandTotal: 163084,
    currency: "USD",
    items: [
      { id: "ii-cat-466-1", description: "ERPForge Enterprise Module Billing #466", quantity: 7, unitPrice: 74129, taxRate: 0.1, amount: 148259 }
    ]
  },
  {
    id: "inv-cat-467",
    invoiceNumber: "INV-2026-0467",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 315810,
    taxTotal: 31581,
    grandTotal: 347391,
    currency: "USD",
    items: [
      { id: "ii-cat-467-1", description: "ERPForge Enterprise Module Billing #467", quantity: 6, unitPrice: 157905, taxRate: 0.1, amount: 315810 }
    ]
  },
  {
    id: "inv-cat-468",
    invoiceNumber: "INV-2026-0468",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 95643,
    taxTotal: 9564,
    grandTotal: 105207,
    currency: "USD",
    items: [
      { id: "ii-cat-468-1", description: "ERPForge Enterprise Module Billing #468", quantity: 4, unitPrice: 47821, taxRate: 0.1, amount: 95643 }
    ]
  },
  {
    id: "inv-cat-469",
    invoiceNumber: "INV-2026-0469",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 440984,
    taxTotal: 44098,
    grandTotal: 485082,
    currency: "USD",
    items: [
      { id: "ii-cat-469-1", description: "ERPForge Enterprise Module Billing #469", quantity: 7, unitPrice: 220492, taxRate: 0.1, amount: 440984 }
    ]
  },
  {
    id: "inv-cat-470",
    invoiceNumber: "INV-2026-0470",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 414231,
    taxTotal: 41423,
    grandTotal: 455654,
    currency: "USD",
    items: [
      { id: "ii-cat-470-1", description: "ERPForge Enterprise Module Billing #470", quantity: 7, unitPrice: 207115, taxRate: 0.1, amount: 414231 }
    ]
  },
  {
    id: "inv-cat-471",
    invoiceNumber: "INV-2026-0471",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 295029,
    taxTotal: 29502,
    grandTotal: 324531,
    currency: "USD",
    items: [
      { id: "ii-cat-471-1", description: "ERPForge Enterprise Module Billing #471", quantity: 1, unitPrice: 147514, taxRate: 0.1, amount: 295029 }
    ]
  },
  {
    id: "inv-cat-472",
    invoiceNumber: "INV-2026-0472",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 144902,
    taxTotal: 14490,
    grandTotal: 159392,
    currency: "USD",
    items: [
      { id: "ii-cat-472-1", description: "ERPForge Enterprise Module Billing #472", quantity: 1, unitPrice: 72451, taxRate: 0.1, amount: 144902 }
    ]
  },
  {
    id: "inv-cat-473",
    invoiceNumber: "INV-2026-0473",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 170928,
    taxTotal: 17092,
    grandTotal: 188020,
    currency: "USD",
    items: [
      { id: "ii-cat-473-1", description: "ERPForge Enterprise Module Billing #473", quantity: 8, unitPrice: 85464, taxRate: 0.1, amount: 170928 }
    ]
  },
  {
    id: "inv-cat-474",
    invoiceNumber: "INV-2026-0474",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 81702,
    taxTotal: 8170,
    grandTotal: 89872,
    currency: "USD",
    items: [
      { id: "ii-cat-474-1", description: "ERPForge Enterprise Module Billing #474", quantity: 2, unitPrice: 40851, taxRate: 0.1, amount: 81702 }
    ]
  },
  {
    id: "inv-cat-475",
    invoiceNumber: "INV-2026-0475",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 164128,
    taxTotal: 16412,
    grandTotal: 180540,
    currency: "USD",
    items: [
      { id: "ii-cat-475-1", description: "ERPForge Enterprise Module Billing #475", quantity: 2, unitPrice: 82064, taxRate: 0.1, amount: 164128 }
    ]
  },
  {
    id: "inv-cat-476",
    invoiceNumber: "INV-2026-0476",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 174299,
    taxTotal: 17429,
    grandTotal: 191728,
    currency: "USD",
    items: [
      { id: "ii-cat-476-1", description: "ERPForge Enterprise Module Billing #476", quantity: 9, unitPrice: 87149, taxRate: 0.1, amount: 174299 }
    ]
  },
  {
    id: "inv-cat-477",
    invoiceNumber: "INV-2026-0477",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 235721,
    taxTotal: 23572,
    grandTotal: 259293,
    currency: "USD",
    items: [
      { id: "ii-cat-477-1", description: "ERPForge Enterprise Module Billing #477", quantity: 7, unitPrice: 117860, taxRate: 0.1, amount: 235721 }
    ]
  },
  {
    id: "inv-cat-478",
    invoiceNumber: "INV-2026-0478",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 419894,
    taxTotal: 41989,
    grandTotal: 461883,
    currency: "USD",
    items: [
      { id: "ii-cat-478-1", description: "ERPForge Enterprise Module Billing #478", quantity: 1, unitPrice: 209947, taxRate: 0.1, amount: 419894 }
    ]
  },
  {
    id: "inv-cat-479",
    invoiceNumber: "INV-2026-0479",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 401484,
    taxTotal: 40148,
    grandTotal: 441632,
    currency: "USD",
    items: [
      { id: "ii-cat-479-1", description: "ERPForge Enterprise Module Billing #479", quantity: 7, unitPrice: 200742, taxRate: 0.1, amount: 401484 }
    ]
  },
  {
    id: "inv-cat-480",
    invoiceNumber: "INV-2026-0480",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 439819,
    taxTotal: 43981,
    grandTotal: 483800,
    currency: "USD",
    items: [
      { id: "ii-cat-480-1", description: "ERPForge Enterprise Module Billing #480", quantity: 2, unitPrice: 219909, taxRate: 0.1, amount: 439819 }
    ]
  },
  {
    id: "inv-cat-481",
    invoiceNumber: "INV-2026-0481",
    customerId: "cust-2",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 367544,
    taxTotal: 36754,
    grandTotal: 404298,
    currency: "USD",
    items: [
      { id: "ii-cat-481-1", description: "ERPForge Enterprise Module Billing #481", quantity: 10, unitPrice: 183772, taxRate: 0.1, amount: 367544 }
    ]
  },
  {
    id: "inv-cat-482",
    invoiceNumber: "INV-2026-0482",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 280340,
    taxTotal: 28034,
    grandTotal: 308374,
    currency: "USD",
    items: [
      { id: "ii-cat-482-1", description: "ERPForge Enterprise Module Billing #482", quantity: 4, unitPrice: 140170, taxRate: 0.1, amount: 280340 }
    ]
  },
  {
    id: "inv-cat-483",
    invoiceNumber: "INV-2026-0483",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 230211,
    taxTotal: 23021,
    grandTotal: 253232,
    currency: "USD",
    items: [
      { id: "ii-cat-483-1", description: "ERPForge Enterprise Module Billing #483", quantity: 3, unitPrice: 115105, taxRate: 0.1, amount: 230211 }
    ]
  },
  {
    id: "inv-cat-484",
    invoiceNumber: "INV-2026-0484",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 256288,
    taxTotal: 25628,
    grandTotal: 281916,
    currency: "USD",
    items: [
      { id: "ii-cat-484-1", description: "ERPForge Enterprise Module Billing #484", quantity: 4, unitPrice: 128144, taxRate: 0.1, amount: 256288 }
    ]
  },
  {
    id: "inv-cat-485",
    invoiceNumber: "INV-2026-0485",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 262283,
    taxTotal: 26228,
    grandTotal: 288511,
    currency: "USD",
    items: [
      { id: "ii-cat-485-1", description: "ERPForge Enterprise Module Billing #485", quantity: 2, unitPrice: 131141, taxRate: 0.1, amount: 262283 }
    ]
  },
  {
    id: "inv-cat-486",
    invoiceNumber: "INV-2026-0486",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 462796,
    taxTotal: 46279,
    grandTotal: 509075,
    currency: "USD",
    items: [
      { id: "ii-cat-486-1", description: "ERPForge Enterprise Module Billing #486", quantity: 7, unitPrice: 231398, taxRate: 0.1, amount: 462796 }
    ]
  },
  {
    id: "inv-cat-487",
    invoiceNumber: "INV-2026-0487",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 278336,
    taxTotal: 27833,
    grandTotal: 306169,
    currency: "USD",
    items: [
      { id: "ii-cat-487-1", description: "ERPForge Enterprise Module Billing #487", quantity: 8, unitPrice: 139168, taxRate: 0.1, amount: 278336 }
    ]
  },
  {
    id: "inv-cat-488",
    invoiceNumber: "INV-2026-0488",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 84822,
    taxTotal: 8482,
    grandTotal: 93304,
    currency: "USD",
    items: [
      { id: "ii-cat-488-1", description: "ERPForge Enterprise Module Billing #488", quantity: 6, unitPrice: 42411, taxRate: 0.1, amount: 84822 }
    ]
  },
  {
    id: "inv-cat-489",
    invoiceNumber: "INV-2026-0489",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 207202,
    taxTotal: 20720,
    grandTotal: 227922,
    currency: "USD",
    items: [
      { id: "ii-cat-489-1", description: "ERPForge Enterprise Module Billing #489", quantity: 9, unitPrice: 103601, taxRate: 0.1, amount: 207202 }
    ]
  },
  {
    id: "inv-cat-490",
    invoiceNumber: "INV-2026-0490",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 234856,
    taxTotal: 23485,
    grandTotal: 258341,
    currency: "USD",
    items: [
      { id: "ii-cat-490-1", description: "ERPForge Enterprise Module Billing #490", quantity: 8, unitPrice: 117428, taxRate: 0.1, amount: 234856 }
    ]
  },
  {
    id: "inv-cat-491",
    invoiceNumber: "INV-2026-0491",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 188110,
    taxTotal: 18811,
    grandTotal: 206921,
    currency: "USD",
    items: [
      { id: "ii-cat-491-1", description: "ERPForge Enterprise Module Billing #491", quantity: 9, unitPrice: 94055, taxRate: 0.1, amount: 188110 }
    ]
  },
  {
    id: "inv-cat-492",
    invoiceNumber: "INV-2026-0492",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 407759,
    taxTotal: 40775,
    grandTotal: 448534,
    currency: "USD",
    items: [
      { id: "ii-cat-492-1", description: "ERPForge Enterprise Module Billing #492", quantity: 2, unitPrice: 203879, taxRate: 0.1, amount: 407759 }
    ]
  },
  {
    id: "inv-cat-493",
    invoiceNumber: "INV-2026-0493",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 296467,
    taxTotal: 29646,
    grandTotal: 326113,
    currency: "USD",
    items: [
      { id: "ii-cat-493-1", description: "ERPForge Enterprise Module Billing #493", quantity: 10, unitPrice: 148233, taxRate: 0.1, amount: 296467 }
    ]
  },
  {
    id: "inv-cat-494",
    invoiceNumber: "INV-2026-0494",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 262589,
    taxTotal: 26258,
    grandTotal: 288847,
    currency: "USD",
    items: [
      { id: "ii-cat-494-1", description: "ERPForge Enterprise Module Billing #494", quantity: 7, unitPrice: 131294, taxRate: 0.1, amount: 262589 }
    ]
  },
  {
    id: "inv-cat-495",
    invoiceNumber: "INV-2026-0495",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 210625,
    taxTotal: 21062,
    grandTotal: 231687,
    currency: "USD",
    items: [
      { id: "ii-cat-495-1", description: "ERPForge Enterprise Module Billing #495", quantity: 3, unitPrice: 105312, taxRate: 0.1, amount: 210625 }
    ]
  },
  {
    id: "inv-cat-496",
    invoiceNumber: "INV-2026-0496",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 51195,
    taxTotal: 5119,
    grandTotal: 56314,
    currency: "USD",
    items: [
      { id: "ii-cat-496-1", description: "ERPForge Enterprise Module Billing #496", quantity: 3, unitPrice: 25597, taxRate: 0.1, amount: 51195 }
    ]
  },
  {
    id: "inv-cat-497",
    invoiceNumber: "INV-2026-0497",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 284331,
    taxTotal: 28433,
    grandTotal: 312764,
    currency: "USD",
    items: [
      { id: "ii-cat-497-1", description: "ERPForge Enterprise Module Billing #497", quantity: 6, unitPrice: 142165, taxRate: 0.1, amount: 284331 }
    ]
  },
  {
    id: "inv-cat-498",
    invoiceNumber: "INV-2026-0498",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 13102,
    taxTotal: 1310,
    grandTotal: 14412,
    currency: "USD",
    items: [
      { id: "ii-cat-498-1", description: "ERPForge Enterprise Module Billing #498", quantity: 3, unitPrice: 6551, taxRate: 0.1, amount: 13102 }
    ]
  },
  {
    id: "inv-cat-499",
    invoiceNumber: "INV-2026-0499",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 43533,
    taxTotal: 4353,
    grandTotal: 47886,
    currency: "USD",
    items: [
      { id: "ii-cat-499-1", description: "ERPForge Enterprise Module Billing #499", quantity: 8, unitPrice: 21766, taxRate: 0.1, amount: 43533 }
    ]
  },
  {
    id: "inv-cat-500",
    invoiceNumber: "INV-2026-0500",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 305327,
    taxTotal: 30532,
    grandTotal: 335859,
    currency: "USD",
    items: [
      { id: "ii-cat-500-1", description: "ERPForge Enterprise Module Billing #500", quantity: 5, unitPrice: 152663, taxRate: 0.1, amount: 305327 }
    ]
  },
  {
    id: "inv-cat-501",
    invoiceNumber: "INV-2026-0501",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 497467,
    taxTotal: 49746,
    grandTotal: 547213,
    currency: "USD",
    items: [
      { id: "ii-cat-501-1", description: "ERPForge Enterprise Module Billing #501", quantity: 6, unitPrice: 248733, taxRate: 0.1, amount: 497467 }
    ]
  },
  {
    id: "inv-cat-502",
    invoiceNumber: "INV-2026-0502",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 172821,
    taxTotal: 17282,
    grandTotal: 190103,
    currency: "USD",
    items: [
      { id: "ii-cat-502-1", description: "ERPForge Enterprise Module Billing #502", quantity: 9, unitPrice: 86410, taxRate: 0.1, amount: 172821 }
    ]
  },
  {
    id: "inv-cat-503",
    invoiceNumber: "INV-2026-0503",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 56519,
    taxTotal: 5651,
    grandTotal: 62170,
    currency: "USD",
    items: [
      { id: "ii-cat-503-1", description: "ERPForge Enterprise Module Billing #503", quantity: 2, unitPrice: 28259, taxRate: 0.1, amount: 56519 }
    ]
  },
  {
    id: "inv-cat-504",
    invoiceNumber: "INV-2026-0504",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 350315,
    taxTotal: 35031,
    grandTotal: 385346,
    currency: "USD",
    items: [
      { id: "ii-cat-504-1", description: "ERPForge Enterprise Module Billing #504", quantity: 3, unitPrice: 175157, taxRate: 0.1, amount: 350315 }
    ]
  },
  {
    id: "inv-cat-505",
    invoiceNumber: "INV-2026-0505",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 176374,
    taxTotal: 17637,
    grandTotal: 194011,
    currency: "USD",
    items: [
      { id: "ii-cat-505-1", description: "ERPForge Enterprise Module Billing #505", quantity: 4, unitPrice: 88187, taxRate: 0.1, amount: 176374 }
    ]
  },
  {
    id: "inv-cat-506",
    invoiceNumber: "INV-2026-0506",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 489251,
    taxTotal: 48925,
    grandTotal: 538176,
    currency: "USD",
    items: [
      { id: "ii-cat-506-1", description: "ERPForge Enterprise Module Billing #506", quantity: 7, unitPrice: 244625, taxRate: 0.1, amount: 489251 }
    ]
  },
  {
    id: "inv-cat-507",
    invoiceNumber: "INV-2026-0507",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 442762,
    taxTotal: 44276,
    grandTotal: 487038,
    currency: "USD",
    items: [
      { id: "ii-cat-507-1", description: "ERPForge Enterprise Module Billing #507", quantity: 9, unitPrice: 221381, taxRate: 0.1, amount: 442762 }
    ]
  },
  {
    id: "inv-cat-508",
    invoiceNumber: "INV-2026-0508",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 16316,
    taxTotal: 1631,
    grandTotal: 17947,
    currency: "USD",
    items: [
      { id: "ii-cat-508-1", description: "ERPForge Enterprise Module Billing #508", quantity: 7, unitPrice: 8158, taxRate: 0.1, amount: 16316 }
    ]
  },
  {
    id: "inv-cat-509",
    invoiceNumber: "INV-2026-0509",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 54504,
    taxTotal: 5450,
    grandTotal: 59954,
    currency: "USD",
    items: [
      { id: "ii-cat-509-1", description: "ERPForge Enterprise Module Billing #509", quantity: 8, unitPrice: 27252, taxRate: 0.1, amount: 54504 }
    ]
  },
  {
    id: "inv-cat-510",
    invoiceNumber: "INV-2026-0510",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 408499,
    taxTotal: 40849,
    grandTotal: 449348,
    currency: "USD",
    items: [
      { id: "ii-cat-510-1", description: "ERPForge Enterprise Module Billing #510", quantity: 6, unitPrice: 204249, taxRate: 0.1, amount: 408499 }
    ]
  },
  {
    id: "inv-cat-511",
    invoiceNumber: "INV-2026-0511",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 384019,
    taxTotal: 38401,
    grandTotal: 422420,
    currency: "USD",
    items: [
      { id: "ii-cat-511-1", description: "ERPForge Enterprise Module Billing #511", quantity: 5, unitPrice: 192009, taxRate: 0.1, amount: 384019 }
    ]
  },
  {
    id: "inv-cat-512",
    invoiceNumber: "INV-2026-0512",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 51698,
    taxTotal: 5169,
    grandTotal: 56867,
    currency: "USD",
    items: [
      { id: "ii-cat-512-1", description: "ERPForge Enterprise Module Billing #512", quantity: 8, unitPrice: 25849, taxRate: 0.1, amount: 51698 }
    ]
  },
  {
    id: "inv-cat-513",
    invoiceNumber: "INV-2026-0513",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 17295,
    taxTotal: 1729,
    grandTotal: 19024,
    currency: "USD",
    items: [
      { id: "ii-cat-513-1", description: "ERPForge Enterprise Module Billing #513", quantity: 10, unitPrice: 8647, taxRate: 0.1, amount: 17295 }
    ]
  },
  {
    id: "inv-cat-514",
    invoiceNumber: "INV-2026-0514",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 60701,
    taxTotal: 6070,
    grandTotal: 66771,
    currency: "USD",
    items: [
      { id: "ii-cat-514-1", description: "ERPForge Enterprise Module Billing #514", quantity: 2, unitPrice: 30350, taxRate: 0.1, amount: 60701 }
    ]
  },
  {
    id: "inv-cat-515",
    invoiceNumber: "INV-2026-0515",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 219278,
    taxTotal: 21927,
    grandTotal: 241205,
    currency: "USD",
    items: [
      { id: "ii-cat-515-1", description: "ERPForge Enterprise Module Billing #515", quantity: 7, unitPrice: 109639, taxRate: 0.1, amount: 219278 }
    ]
  },
  {
    id: "inv-cat-516",
    invoiceNumber: "INV-2026-0516",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 48599,
    taxTotal: 4859,
    grandTotal: 53458,
    currency: "USD",
    items: [
      { id: "ii-cat-516-1", description: "ERPForge Enterprise Module Billing #516", quantity: 1, unitPrice: 24299, taxRate: 0.1, amount: 48599 }
    ]
  },
  {
    id: "inv-cat-517",
    invoiceNumber: "INV-2026-0517",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 149043,
    taxTotal: 14904,
    grandTotal: 163947,
    currency: "USD",
    items: [
      { id: "ii-cat-517-1", description: "ERPForge Enterprise Module Billing #517", quantity: 7, unitPrice: 74521, taxRate: 0.1, amount: 149043 }
    ]
  },
  {
    id: "inv-cat-518",
    invoiceNumber: "INV-2026-0518",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 472217,
    taxTotal: 47221,
    grandTotal: 519438,
    currency: "USD",
    items: [
      { id: "ii-cat-518-1", description: "ERPForge Enterprise Module Billing #518", quantity: 10, unitPrice: 236108, taxRate: 0.1, amount: 472217 }
    ]
  },
  {
    id: "inv-cat-519",
    invoiceNumber: "INV-2026-0519",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 280624,
    taxTotal: 28062,
    grandTotal: 308686,
    currency: "USD",
    items: [
      { id: "ii-cat-519-1", description: "ERPForge Enterprise Module Billing #519", quantity: 9, unitPrice: 140312, taxRate: 0.1, amount: 280624 }
    ]
  },
  {
    id: "inv-cat-520",
    invoiceNumber: "INV-2026-0520",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 50459,
    taxTotal: 5045,
    grandTotal: 55504,
    currency: "USD",
    items: [
      { id: "ii-cat-520-1", description: "ERPForge Enterprise Module Billing #520", quantity: 9, unitPrice: 25229, taxRate: 0.1, amount: 50459 }
    ]
  },
  {
    id: "inv-cat-521",
    invoiceNumber: "INV-2026-0521",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 64700,
    taxTotal: 6470,
    grandTotal: 71170,
    currency: "USD",
    items: [
      { id: "ii-cat-521-1", description: "ERPForge Enterprise Module Billing #521", quantity: 7, unitPrice: 32350, taxRate: 0.1, amount: 64700 }
    ]
  },
  {
    id: "inv-cat-522",
    invoiceNumber: "INV-2026-0522",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 88235,
    taxTotal: 8823,
    grandTotal: 97058,
    currency: "USD",
    items: [
      { id: "ii-cat-522-1", description: "ERPForge Enterprise Module Billing #522", quantity: 5, unitPrice: 44117, taxRate: 0.1, amount: 88235 }
    ]
  },
  {
    id: "inv-cat-523",
    invoiceNumber: "INV-2026-0523",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 316599,
    taxTotal: 31659,
    grandTotal: 348258,
    currency: "USD",
    items: [
      { id: "ii-cat-523-1", description: "ERPForge Enterprise Module Billing #523", quantity: 2, unitPrice: 158299, taxRate: 0.1, amount: 316599 }
    ]
  },
  {
    id: "inv-cat-524",
    invoiceNumber: "INV-2026-0524",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 425611,
    taxTotal: 42561,
    grandTotal: 468172,
    currency: "USD",
    items: [
      { id: "ii-cat-524-1", description: "ERPForge Enterprise Module Billing #524", quantity: 1, unitPrice: 212805, taxRate: 0.1, amount: 425611 }
    ]
  },
  {
    id: "inv-cat-525",
    invoiceNumber: "INV-2026-0525",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 282261,
    taxTotal: 28226,
    grandTotal: 310487,
    currency: "USD",
    items: [
      { id: "ii-cat-525-1", description: "ERPForge Enterprise Module Billing #525", quantity: 10, unitPrice: 141130, taxRate: 0.1, amount: 282261 }
    ]
  },
  {
    id: "inv-cat-526",
    invoiceNumber: "INV-2026-0526",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 412654,
    taxTotal: 41265,
    grandTotal: 453919,
    currency: "USD",
    items: [
      { id: "ii-cat-526-1", description: "ERPForge Enterprise Module Billing #526", quantity: 5, unitPrice: 206327, taxRate: 0.1, amount: 412654 }
    ]
  },
  {
    id: "inv-cat-527",
    invoiceNumber: "INV-2026-0527",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 272084,
    taxTotal: 27208,
    grandTotal: 299292,
    currency: "USD",
    items: [
      { id: "ii-cat-527-1", description: "ERPForge Enterprise Module Billing #527", quantity: 10, unitPrice: 136042, taxRate: 0.1, amount: 272084 }
    ]
  },
  {
    id: "inv-cat-528",
    invoiceNumber: "INV-2026-0528",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 430183,
    taxTotal: 43018,
    grandTotal: 473201,
    currency: "USD",
    items: [
      { id: "ii-cat-528-1", description: "ERPForge Enterprise Module Billing #528", quantity: 10, unitPrice: 215091, taxRate: 0.1, amount: 430183 }
    ]
  },
  {
    id: "inv-cat-529",
    invoiceNumber: "INV-2026-0529",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 491089,
    taxTotal: 49108,
    grandTotal: 540197,
    currency: "USD",
    items: [
      { id: "ii-cat-529-1", description: "ERPForge Enterprise Module Billing #529", quantity: 6, unitPrice: 245544, taxRate: 0.1, amount: 491089 }
    ]
  },
  {
    id: "inv-cat-530",
    invoiceNumber: "INV-2026-0530",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 341615,
    taxTotal: 34161,
    grandTotal: 375776,
    currency: "USD",
    items: [
      { id: "ii-cat-530-1", description: "ERPForge Enterprise Module Billing #530", quantity: 3, unitPrice: 170807, taxRate: 0.1, amount: 341615 }
    ]
  },
  {
    id: "inv-cat-531",
    invoiceNumber: "INV-2026-0531",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 249040,
    taxTotal: 24904,
    grandTotal: 273944,
    currency: "USD",
    items: [
      { id: "ii-cat-531-1", description: "ERPForge Enterprise Module Billing #531", quantity: 4, unitPrice: 124520, taxRate: 0.1, amount: 249040 }
    ]
  },
  {
    id: "inv-cat-532",
    invoiceNumber: "INV-2026-0532",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 83304,
    taxTotal: 8330,
    grandTotal: 91634,
    currency: "USD",
    items: [
      { id: "ii-cat-532-1", description: "ERPForge Enterprise Module Billing #532", quantity: 5, unitPrice: 41652, taxRate: 0.1, amount: 83304 }
    ]
  },
  {
    id: "inv-cat-533",
    invoiceNumber: "INV-2026-0533",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 477290,
    taxTotal: 47729,
    grandTotal: 525019,
    currency: "USD",
    items: [
      { id: "ii-cat-533-1", description: "ERPForge Enterprise Module Billing #533", quantity: 8, unitPrice: 238645, taxRate: 0.1, amount: 477290 }
    ]
  },
  {
    id: "inv-cat-534",
    invoiceNumber: "INV-2026-0534",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 344032,
    taxTotal: 34403,
    grandTotal: 378435,
    currency: "USD",
    items: [
      { id: "ii-cat-534-1", description: "ERPForge Enterprise Module Billing #534", quantity: 3, unitPrice: 172016, taxRate: 0.1, amount: 344032 }
    ]
  },
  {
    id: "inv-cat-535",
    invoiceNumber: "INV-2026-0535",
    customerId: "cust-6",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 289032,
    taxTotal: 28903,
    grandTotal: 317935,
    currency: "USD",
    items: [
      { id: "ii-cat-535-1", description: "ERPForge Enterprise Module Billing #535", quantity: 7, unitPrice: 144516, taxRate: 0.1, amount: 289032 }
    ]
  },
  {
    id: "inv-cat-536",
    invoiceNumber: "INV-2026-0536",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 122132,
    taxTotal: 12213,
    grandTotal: 134345,
    currency: "USD",
    items: [
      { id: "ii-cat-536-1", description: "ERPForge Enterprise Module Billing #536", quantity: 7, unitPrice: 61066, taxRate: 0.1, amount: 122132 }
    ]
  },
  {
    id: "inv-cat-537",
    invoiceNumber: "INV-2026-0537",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 153210,
    taxTotal: 15321,
    grandTotal: 168531,
    currency: "USD",
    items: [
      { id: "ii-cat-537-1", description: "ERPForge Enterprise Module Billing #537", quantity: 7, unitPrice: 76605, taxRate: 0.1, amount: 153210 }
    ]
  },
  {
    id: "inv-cat-538",
    invoiceNumber: "INV-2026-0538",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 277095,
    taxTotal: 27709,
    grandTotal: 304804,
    currency: "USD",
    items: [
      { id: "ii-cat-538-1", description: "ERPForge Enterprise Module Billing #538", quantity: 1, unitPrice: 138547, taxRate: 0.1, amount: 277095 }
    ]
  },
  {
    id: "inv-cat-539",
    invoiceNumber: "INV-2026-0539",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 466641,
    taxTotal: 46664,
    grandTotal: 513305,
    currency: "USD",
    items: [
      { id: "ii-cat-539-1", description: "ERPForge Enterprise Module Billing #539", quantity: 8, unitPrice: 233320, taxRate: 0.1, amount: 466641 }
    ]
  },
  {
    id: "inv-cat-540",
    invoiceNumber: "INV-2026-0540",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 212626,
    taxTotal: 21262,
    grandTotal: 233888,
    currency: "USD",
    items: [
      { id: "ii-cat-540-1", description: "ERPForge Enterprise Module Billing #540", quantity: 8, unitPrice: 106313, taxRate: 0.1, amount: 212626 }
    ]
  },
  {
    id: "inv-cat-541",
    invoiceNumber: "INV-2026-0541",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 311159,
    taxTotal: 31115,
    grandTotal: 342274,
    currency: "USD",
    items: [
      { id: "ii-cat-541-1", description: "ERPForge Enterprise Module Billing #541", quantity: 9, unitPrice: 155579, taxRate: 0.1, amount: 311159 }
    ]
  },
  {
    id: "inv-cat-542",
    invoiceNumber: "INV-2026-0542",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 268768,
    taxTotal: 26876,
    grandTotal: 295644,
    currency: "USD",
    items: [
      { id: "ii-cat-542-1", description: "ERPForge Enterprise Module Billing #542", quantity: 3, unitPrice: 134384, taxRate: 0.1, amount: 268768 }
    ]
  },
  {
    id: "inv-cat-543",
    invoiceNumber: "INV-2026-0543",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 127135,
    taxTotal: 12713,
    grandTotal: 139848,
    currency: "USD",
    items: [
      { id: "ii-cat-543-1", description: "ERPForge Enterprise Module Billing #543", quantity: 1, unitPrice: 63567, taxRate: 0.1, amount: 127135 }
    ]
  },
  {
    id: "inv-cat-544",
    invoiceNumber: "INV-2026-0544",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 121255,
    taxTotal: 12125,
    grandTotal: 133380,
    currency: "USD",
    items: [
      { id: "ii-cat-544-1", description: "ERPForge Enterprise Module Billing #544", quantity: 7, unitPrice: 60627, taxRate: 0.1, amount: 121255 }
    ]
  },
  {
    id: "inv-cat-545",
    invoiceNumber: "INV-2026-0545",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 60170,
    taxTotal: 6017,
    grandTotal: 66187,
    currency: "USD",
    items: [
      { id: "ii-cat-545-1", description: "ERPForge Enterprise Module Billing #545", quantity: 8, unitPrice: 30085, taxRate: 0.1, amount: 60170 }
    ]
  },
  {
    id: "inv-cat-546",
    invoiceNumber: "INV-2026-0546",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 156839,
    taxTotal: 15683,
    grandTotal: 172522,
    currency: "USD",
    items: [
      { id: "ii-cat-546-1", description: "ERPForge Enterprise Module Billing #546", quantity: 2, unitPrice: 78419, taxRate: 0.1, amount: 156839 }
    ]
  },
  {
    id: "inv-cat-547",
    invoiceNumber: "INV-2026-0547",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 192793,
    taxTotal: 19279,
    grandTotal: 212072,
    currency: "USD",
    items: [
      { id: "ii-cat-547-1", description: "ERPForge Enterprise Module Billing #547", quantity: 9, unitPrice: 96396, taxRate: 0.1, amount: 192793 }
    ]
  },
  {
    id: "inv-cat-548",
    invoiceNumber: "INV-2026-0548",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 42953,
    taxTotal: 4295,
    grandTotal: 47248,
    currency: "USD",
    items: [
      { id: "ii-cat-548-1", description: "ERPForge Enterprise Module Billing #548", quantity: 9, unitPrice: 21476, taxRate: 0.1, amount: 42953 }
    ]
  },
  {
    id: "inv-cat-549",
    invoiceNumber: "INV-2026-0549",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 190748,
    taxTotal: 19074,
    grandTotal: 209822,
    currency: "USD",
    items: [
      { id: "ii-cat-549-1", description: "ERPForge Enterprise Module Billing #549", quantity: 7, unitPrice: 95374, taxRate: 0.1, amount: 190748 }
    ]
  },
  {
    id: "inv-cat-550",
    invoiceNumber: "INV-2026-0550",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 126063,
    taxTotal: 12606,
    grandTotal: 138669,
    currency: "USD",
    items: [
      { id: "ii-cat-550-1", description: "ERPForge Enterprise Module Billing #550", quantity: 1, unitPrice: 63031, taxRate: 0.1, amount: 126063 }
    ]
  },
  {
    id: "inv-cat-551",
    invoiceNumber: "INV-2026-0551",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 91258,
    taxTotal: 9125,
    grandTotal: 100383,
    currency: "USD",
    items: [
      { id: "ii-cat-551-1", description: "ERPForge Enterprise Module Billing #551", quantity: 9, unitPrice: 45629, taxRate: 0.1, amount: 91258 }
    ]
  },
  {
    id: "inv-cat-552",
    invoiceNumber: "INV-2026-0552",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 394891,
    taxTotal: 39489,
    grandTotal: 434380,
    currency: "USD",
    items: [
      { id: "ii-cat-552-1", description: "ERPForge Enterprise Module Billing #552", quantity: 1, unitPrice: 197445, taxRate: 0.1, amount: 394891 }
    ]
  },
  {
    id: "inv-cat-553",
    invoiceNumber: "INV-2026-0553",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 280543,
    taxTotal: 28054,
    grandTotal: 308597,
    currency: "USD",
    items: [
      { id: "ii-cat-553-1", description: "ERPForge Enterprise Module Billing #553", quantity: 6, unitPrice: 140271, taxRate: 0.1, amount: 280543 }
    ]
  },
  {
    id: "inv-cat-554",
    invoiceNumber: "INV-2026-0554",
    customerId: "cust-5",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 218584,
    taxTotal: 21858,
    grandTotal: 240442,
    currency: "USD",
    items: [
      { id: "ii-cat-554-1", description: "ERPForge Enterprise Module Billing #554", quantity: 3, unitPrice: 109292, taxRate: 0.1, amount: 218584 }
    ]
  },
  {
    id: "inv-cat-555",
    invoiceNumber: "INV-2026-0555",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 103794,
    taxTotal: 10379,
    grandTotal: 114173,
    currency: "USD",
    items: [
      { id: "ii-cat-555-1", description: "ERPForge Enterprise Module Billing #555", quantity: 9, unitPrice: 51897, taxRate: 0.1, amount: 103794 }
    ]
  },
  {
    id: "inv-cat-556",
    invoiceNumber: "INV-2026-0556",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 415355,
    taxTotal: 41535,
    grandTotal: 456890,
    currency: "USD",
    items: [
      { id: "ii-cat-556-1", description: "ERPForge Enterprise Module Billing #556", quantity: 6, unitPrice: 207677, taxRate: 0.1, amount: 415355 }
    ]
  },
  {
    id: "inv-cat-557",
    invoiceNumber: "INV-2026-0557",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 27082,
    taxTotal: 2708,
    grandTotal: 29790,
    currency: "USD",
    items: [
      { id: "ii-cat-557-1", description: "ERPForge Enterprise Module Billing #557", quantity: 7, unitPrice: 13541, taxRate: 0.1, amount: 27082 }
    ]
  },
  {
    id: "inv-cat-558",
    invoiceNumber: "INV-2026-0558",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 146712,
    taxTotal: 14671,
    grandTotal: 161383,
    currency: "USD",
    items: [
      { id: "ii-cat-558-1", description: "ERPForge Enterprise Module Billing #558", quantity: 5, unitPrice: 73356, taxRate: 0.1, amount: 146712 }
    ]
  },
  {
    id: "inv-cat-559",
    invoiceNumber: "INV-2026-0559",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 264152,
    taxTotal: 26415,
    grandTotal: 290567,
    currency: "USD",
    items: [
      { id: "ii-cat-559-1", description: "ERPForge Enterprise Module Billing #559", quantity: 1, unitPrice: 132076, taxRate: 0.1, amount: 264152 }
    ]
  },
  {
    id: "inv-cat-560",
    invoiceNumber: "INV-2026-0560",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 59052,
    taxTotal: 5905,
    grandTotal: 64957,
    currency: "USD",
    items: [
      { id: "ii-cat-560-1", description: "ERPForge Enterprise Module Billing #560", quantity: 9, unitPrice: 29526, taxRate: 0.1, amount: 59052 }
    ]
  },
  {
    id: "inv-cat-561",
    invoiceNumber: "INV-2026-0561",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 406037,
    taxTotal: 40603,
    grandTotal: 446640,
    currency: "USD",
    items: [
      { id: "ii-cat-561-1", description: "ERPForge Enterprise Module Billing #561", quantity: 1, unitPrice: 203018, taxRate: 0.1, amount: 406037 }
    ]
  },
  {
    id: "inv-cat-562",
    invoiceNumber: "INV-2026-0562",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 172713,
    taxTotal: 17271,
    grandTotal: 189984,
    currency: "USD",
    items: [
      { id: "ii-cat-562-1", description: "ERPForge Enterprise Module Billing #562", quantity: 9, unitPrice: 86356, taxRate: 0.1, amount: 172713 }
    ]
  },
  {
    id: "inv-cat-563",
    invoiceNumber: "INV-2026-0563",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 298073,
    taxTotal: 29807,
    grandTotal: 327880,
    currency: "USD",
    items: [
      { id: "ii-cat-563-1", description: "ERPForge Enterprise Module Billing #563", quantity: 2, unitPrice: 149036, taxRate: 0.1, amount: 298073 }
    ]
  },
  {
    id: "inv-cat-564",
    invoiceNumber: "INV-2026-0564",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 197313,
    taxTotal: 19731,
    grandTotal: 217044,
    currency: "USD",
    items: [
      { id: "ii-cat-564-1", description: "ERPForge Enterprise Module Billing #564", quantity: 6, unitPrice: 98656, taxRate: 0.1, amount: 197313 }
    ]
  },
  {
    id: "inv-cat-565",
    invoiceNumber: "INV-2026-0565",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 317432,
    taxTotal: 31743,
    grandTotal: 349175,
    currency: "USD",
    items: [
      { id: "ii-cat-565-1", description: "ERPForge Enterprise Module Billing #565", quantity: 8, unitPrice: 158716, taxRate: 0.1, amount: 317432 }
    ]
  },
  {
    id: "inv-cat-566",
    invoiceNumber: "INV-2026-0566",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 56137,
    taxTotal: 5613,
    grandTotal: 61750,
    currency: "USD",
    items: [
      { id: "ii-cat-566-1", description: "ERPForge Enterprise Module Billing #566", quantity: 2, unitPrice: 28068, taxRate: 0.1, amount: 56137 }
    ]
  },
  {
    id: "inv-cat-567",
    invoiceNumber: "INV-2026-0567",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 50557,
    taxTotal: 5055,
    grandTotal: 55612,
    currency: "USD",
    items: [
      { id: "ii-cat-567-1", description: "ERPForge Enterprise Module Billing #567", quantity: 5, unitPrice: 25278, taxRate: 0.1, amount: 50557 }
    ]
  },
  {
    id: "inv-cat-568",
    invoiceNumber: "INV-2026-0568",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 215113,
    taxTotal: 21511,
    grandTotal: 236624,
    currency: "USD",
    items: [
      { id: "ii-cat-568-1", description: "ERPForge Enterprise Module Billing #568", quantity: 8, unitPrice: 107556, taxRate: 0.1, amount: 215113 }
    ]
  },
  {
    id: "inv-cat-569",
    invoiceNumber: "INV-2026-0569",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 72272,
    taxTotal: 7227,
    grandTotal: 79499,
    currency: "USD",
    items: [
      { id: "ii-cat-569-1", description: "ERPForge Enterprise Module Billing #569", quantity: 4, unitPrice: 36136, taxRate: 0.1, amount: 72272 }
    ]
  },
  {
    id: "inv-cat-570",
    invoiceNumber: "INV-2026-0570",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 244294,
    taxTotal: 24429,
    grandTotal: 268723,
    currency: "USD",
    items: [
      { id: "ii-cat-570-1", description: "ERPForge Enterprise Module Billing #570", quantity: 3, unitPrice: 122147, taxRate: 0.1, amount: 244294 }
    ]
  },
  {
    id: "inv-cat-571",
    invoiceNumber: "INV-2026-0571",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 170657,
    taxTotal: 17065,
    grandTotal: 187722,
    currency: "USD",
    items: [
      { id: "ii-cat-571-1", description: "ERPForge Enterprise Module Billing #571", quantity: 10, unitPrice: 85328, taxRate: 0.1, amount: 170657 }
    ]
  },
  {
    id: "inv-cat-572",
    invoiceNumber: "INV-2026-0572",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 456723,
    taxTotal: 45672,
    grandTotal: 502395,
    currency: "USD",
    items: [
      { id: "ii-cat-572-1", description: "ERPForge Enterprise Module Billing #572", quantity: 7, unitPrice: 228361, taxRate: 0.1, amount: 456723 }
    ]
  },
  {
    id: "inv-cat-573",
    invoiceNumber: "INV-2026-0573",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 232157,
    taxTotal: 23215,
    grandTotal: 255372,
    currency: "USD",
    items: [
      { id: "ii-cat-573-1", description: "ERPForge Enterprise Module Billing #573", quantity: 1, unitPrice: 116078, taxRate: 0.1, amount: 232157 }
    ]
  },
  {
    id: "inv-cat-574",
    invoiceNumber: "INV-2026-0574",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 346619,
    taxTotal: 34661,
    grandTotal: 381280,
    currency: "USD",
    items: [
      { id: "ii-cat-574-1", description: "ERPForge Enterprise Module Billing #574", quantity: 9, unitPrice: 173309, taxRate: 0.1, amount: 346619 }
    ]
  },
  {
    id: "inv-cat-575",
    invoiceNumber: "INV-2026-0575",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 369318,
    taxTotal: 36931,
    grandTotal: 406249,
    currency: "USD",
    items: [
      { id: "ii-cat-575-1", description: "ERPForge Enterprise Module Billing #575", quantity: 3, unitPrice: 184659, taxRate: 0.1, amount: 369318 }
    ]
  },
  {
    id: "inv-cat-576",
    invoiceNumber: "INV-2026-0576",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 203395,
    taxTotal: 20339,
    grandTotal: 223734,
    currency: "USD",
    items: [
      { id: "ii-cat-576-1", description: "ERPForge Enterprise Module Billing #576", quantity: 7, unitPrice: 101697, taxRate: 0.1, amount: 203395 }
    ]
  },
  {
    id: "inv-cat-577",
    invoiceNumber: "INV-2026-0577",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 450031,
    taxTotal: 45003,
    grandTotal: 495034,
    currency: "USD",
    items: [
      { id: "ii-cat-577-1", description: "ERPForge Enterprise Module Billing #577", quantity: 3, unitPrice: 225015, taxRate: 0.1, amount: 450031 }
    ]
  },
  {
    id: "inv-cat-578",
    invoiceNumber: "INV-2026-0578",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 361870,
    taxTotal: 36187,
    grandTotal: 398057,
    currency: "USD",
    items: [
      { id: "ii-cat-578-1", description: "ERPForge Enterprise Module Billing #578", quantity: 1, unitPrice: 180935, taxRate: 0.1, amount: 361870 }
    ]
  },
  {
    id: "inv-cat-579",
    invoiceNumber: "INV-2026-0579",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 364087,
    taxTotal: 36408,
    grandTotal: 400495,
    currency: "USD",
    items: [
      { id: "ii-cat-579-1", description: "ERPForge Enterprise Module Billing #579", quantity: 3, unitPrice: 182043, taxRate: 0.1, amount: 364087 }
    ]
  },
  {
    id: "inv-cat-580",
    invoiceNumber: "INV-2026-0580",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 83550,
    taxTotal: 8355,
    grandTotal: 91905,
    currency: "USD",
    items: [
      { id: "ii-cat-580-1", description: "ERPForge Enterprise Module Billing #580", quantity: 4, unitPrice: 41775, taxRate: 0.1, amount: 83550 }
    ]
  },
  {
    id: "inv-cat-581",
    invoiceNumber: "INV-2026-0581",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 404891,
    taxTotal: 40489,
    grandTotal: 445380,
    currency: "USD",
    items: [
      { id: "ii-cat-581-1", description: "ERPForge Enterprise Module Billing #581", quantity: 6, unitPrice: 202445, taxRate: 0.1, amount: 404891 }
    ]
  },
  {
    id: "inv-cat-582",
    invoiceNumber: "INV-2026-0582",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 307384,
    taxTotal: 30738,
    grandTotal: 338122,
    currency: "USD",
    items: [
      { id: "ii-cat-582-1", description: "ERPForge Enterprise Module Billing #582", quantity: 5, unitPrice: 153692, taxRate: 0.1, amount: 307384 }
    ]
  },
  {
    id: "inv-cat-583",
    invoiceNumber: "INV-2026-0583",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 18736,
    taxTotal: 1873,
    grandTotal: 20609,
    currency: "USD",
    items: [
      { id: "ii-cat-583-1", description: "ERPForge Enterprise Module Billing #583", quantity: 2, unitPrice: 9368, taxRate: 0.1, amount: 18736 }
    ]
  },
  {
    id: "inv-cat-584",
    invoiceNumber: "INV-2026-0584",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 67700,
    taxTotal: 6770,
    grandTotal: 74470,
    currency: "USD",
    items: [
      { id: "ii-cat-584-1", description: "ERPForge Enterprise Module Billing #584", quantity: 4, unitPrice: 33850, taxRate: 0.1, amount: 67700 }
    ]
  },
  {
    id: "inv-cat-585",
    invoiceNumber: "INV-2026-0585",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 350771,
    taxTotal: 35077,
    grandTotal: 385848,
    currency: "USD",
    items: [
      { id: "ii-cat-585-1", description: "ERPForge Enterprise Module Billing #585", quantity: 2, unitPrice: 175385, taxRate: 0.1, amount: 350771 }
    ]
  },
  {
    id: "inv-cat-586",
    invoiceNumber: "INV-2026-0586",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 444220,
    taxTotal: 44422,
    grandTotal: 488642,
    currency: "USD",
    items: [
      { id: "ii-cat-586-1", description: "ERPForge Enterprise Module Billing #586", quantity: 3, unitPrice: 222110, taxRate: 0.1, amount: 444220 }
    ]
  },
  {
    id: "inv-cat-587",
    invoiceNumber: "INV-2026-0587",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 431339,
    taxTotal: 43133,
    grandTotal: 474472,
    currency: "USD",
    items: [
      { id: "ii-cat-587-1", description: "ERPForge Enterprise Module Billing #587", quantity: 2, unitPrice: 215669, taxRate: 0.1, amount: 431339 }
    ]
  },
  {
    id: "inv-cat-588",
    invoiceNumber: "INV-2026-0588",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 493273,
    taxTotal: 49327,
    grandTotal: 542600,
    currency: "USD",
    items: [
      { id: "ii-cat-588-1", description: "ERPForge Enterprise Module Billing #588", quantity: 5, unitPrice: 246636, taxRate: 0.1, amount: 493273 }
    ]
  },
  {
    id: "inv-cat-589",
    invoiceNumber: "INV-2026-0589",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 410200,
    taxTotal: 41020,
    grandTotal: 451220,
    currency: "USD",
    items: [
      { id: "ii-cat-589-1", description: "ERPForge Enterprise Module Billing #589", quantity: 7, unitPrice: 205100, taxRate: 0.1, amount: 410200 }
    ]
  },
  {
    id: "inv-cat-590",
    invoiceNumber: "INV-2026-0590",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 339061,
    taxTotal: 33906,
    grandTotal: 372967,
    currency: "USD",
    items: [
      { id: "ii-cat-590-1", description: "ERPForge Enterprise Module Billing #590", quantity: 1, unitPrice: 169530, taxRate: 0.1, amount: 339061 }
    ]
  },
  {
    id: "inv-cat-591",
    invoiceNumber: "INV-2026-0591",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 330827,
    taxTotal: 33082,
    grandTotal: 363909,
    currency: "USD",
    items: [
      { id: "ii-cat-591-1", description: "ERPForge Enterprise Module Billing #591", quantity: 9, unitPrice: 165413, taxRate: 0.1, amount: 330827 }
    ]
  },
  {
    id: "inv-cat-592",
    invoiceNumber: "INV-2026-0592",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 177636,
    taxTotal: 17763,
    grandTotal: 195399,
    currency: "USD",
    items: [
      { id: "ii-cat-592-1", description: "ERPForge Enterprise Module Billing #592", quantity: 6, unitPrice: 88818, taxRate: 0.1, amount: 177636 }
    ]
  },
  {
    id: "inv-cat-593",
    invoiceNumber: "INV-2026-0593",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 479799,
    taxTotal: 47979,
    grandTotal: 527778,
    currency: "USD",
    items: [
      { id: "ii-cat-593-1", description: "ERPForge Enterprise Module Billing #593", quantity: 5, unitPrice: 239899, taxRate: 0.1, amount: 479799 }
    ]
  },
  {
    id: "inv-cat-594",
    invoiceNumber: "INV-2026-0594",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 272717,
    taxTotal: 27271,
    grandTotal: 299988,
    currency: "USD",
    items: [
      { id: "ii-cat-594-1", description: "ERPForge Enterprise Module Billing #594", quantity: 8, unitPrice: 136358, taxRate: 0.1, amount: 272717 }
    ]
  },
  {
    id: "inv-cat-595",
    invoiceNumber: "INV-2026-0595",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 434021,
    taxTotal: 43402,
    grandTotal: 477423,
    currency: "USD",
    items: [
      { id: "ii-cat-595-1", description: "ERPForge Enterprise Module Billing #595", quantity: 1, unitPrice: 217010, taxRate: 0.1, amount: 434021 }
    ]
  },
  {
    id: "inv-cat-596",
    invoiceNumber: "INV-2026-0596",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 434920,
    taxTotal: 43492,
    grandTotal: 478412,
    currency: "USD",
    items: [
      { id: "ii-cat-596-1", description: "ERPForge Enterprise Module Billing #596", quantity: 10, unitPrice: 217460, taxRate: 0.1, amount: 434920 }
    ]
  },
  {
    id: "inv-cat-597",
    invoiceNumber: "INV-2026-0597",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 379255,
    taxTotal: 37925,
    grandTotal: 417180,
    currency: "USD",
    items: [
      { id: "ii-cat-597-1", description: "ERPForge Enterprise Module Billing #597", quantity: 3, unitPrice: 189627, taxRate: 0.1, amount: 379255 }
    ]
  },
  {
    id: "inv-cat-598",
    invoiceNumber: "INV-2026-0598",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 482925,
    taxTotal: 48292,
    grandTotal: 531217,
    currency: "USD",
    items: [
      { id: "ii-cat-598-1", description: "ERPForge Enterprise Module Billing #598", quantity: 4, unitPrice: 241462, taxRate: 0.1, amount: 482925 }
    ]
  },
  {
    id: "inv-cat-599",
    invoiceNumber: "INV-2026-0599",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 108083,
    taxTotal: 10808,
    grandTotal: 118891,
    currency: "USD",
    items: [
      { id: "ii-cat-599-1", description: "ERPForge Enterprise Module Billing #599", quantity: 1, unitPrice: 54041, taxRate: 0.1, amount: 108083 }
    ]
  },
  {
    id: "inv-cat-600",
    invoiceNumber: "INV-2026-0600",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 107978,
    taxTotal: 10797,
    grandTotal: 118775,
    currency: "USD",
    items: [
      { id: "ii-cat-600-1", description: "ERPForge Enterprise Module Billing #600", quantity: 7, unitPrice: 53989, taxRate: 0.1, amount: 107978 }
    ]
  },
  {
    id: "inv-cat-601",
    invoiceNumber: "INV-2026-0601",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 111935,
    taxTotal: 11193,
    grandTotal: 123128,
    currency: "USD",
    items: [
      { id: "ii-cat-601-1", description: "ERPForge Enterprise Module Billing #601", quantity: 7, unitPrice: 55967, taxRate: 0.1, amount: 111935 }
    ]
  },
  {
    id: "inv-cat-602",
    invoiceNumber: "INV-2026-0602",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 305352,
    taxTotal: 30535,
    grandTotal: 335887,
    currency: "USD",
    items: [
      { id: "ii-cat-602-1", description: "ERPForge Enterprise Module Billing #602", quantity: 4, unitPrice: 152676, taxRate: 0.1, amount: 305352 }
    ]
  },
  {
    id: "inv-cat-603",
    invoiceNumber: "INV-2026-0603",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 247268,
    taxTotal: 24726,
    grandTotal: 271994,
    currency: "USD",
    items: [
      { id: "ii-cat-603-1", description: "ERPForge Enterprise Module Billing #603", quantity: 8, unitPrice: 123634, taxRate: 0.1, amount: 247268 }
    ]
  },
  {
    id: "inv-cat-604",
    invoiceNumber: "INV-2026-0604",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 338200,
    taxTotal: 33820,
    grandTotal: 372020,
    currency: "USD",
    items: [
      { id: "ii-cat-604-1", description: "ERPForge Enterprise Module Billing #604", quantity: 10, unitPrice: 169100, taxRate: 0.1, amount: 338200 }
    ]
  },
  {
    id: "inv-cat-605",
    invoiceNumber: "INV-2026-0605",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 371278,
    taxTotal: 37127,
    grandTotal: 408405,
    currency: "USD",
    items: [
      { id: "ii-cat-605-1", description: "ERPForge Enterprise Module Billing #605", quantity: 5, unitPrice: 185639, taxRate: 0.1, amount: 371278 }
    ]
  },
  {
    id: "inv-cat-606",
    invoiceNumber: "INV-2026-0606",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 217442,
    taxTotal: 21744,
    grandTotal: 239186,
    currency: "USD",
    items: [
      { id: "ii-cat-606-1", description: "ERPForge Enterprise Module Billing #606", quantity: 10, unitPrice: 108721, taxRate: 0.1, amount: 217442 }
    ]
  },
  {
    id: "inv-cat-607",
    invoiceNumber: "INV-2026-0607",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 199573,
    taxTotal: 19957,
    grandTotal: 219530,
    currency: "USD",
    items: [
      { id: "ii-cat-607-1", description: "ERPForge Enterprise Module Billing #607", quantity: 4, unitPrice: 99786, taxRate: 0.1, amount: 199573 }
    ]
  },
  {
    id: "inv-cat-608",
    invoiceNumber: "INV-2026-0608",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 356271,
    taxTotal: 35627,
    grandTotal: 391898,
    currency: "USD",
    items: [
      { id: "ii-cat-608-1", description: "ERPForge Enterprise Module Billing #608", quantity: 9, unitPrice: 178135, taxRate: 0.1, amount: 356271 }
    ]
  },
  {
    id: "inv-cat-609",
    invoiceNumber: "INV-2026-0609",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 310267,
    taxTotal: 31026,
    grandTotal: 341293,
    currency: "USD",
    items: [
      { id: "ii-cat-609-1", description: "ERPForge Enterprise Module Billing #609", quantity: 6, unitPrice: 155133, taxRate: 0.1, amount: 310267 }
    ]
  },
  {
    id: "inv-cat-610",
    invoiceNumber: "INV-2026-0610",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 52086,
    taxTotal: 5208,
    grandTotal: 57294,
    currency: "USD",
    items: [
      { id: "ii-cat-610-1", description: "ERPForge Enterprise Module Billing #610", quantity: 3, unitPrice: 26043, taxRate: 0.1, amount: 52086 }
    ]
  },
  {
    id: "inv-cat-611",
    invoiceNumber: "INV-2026-0611",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 167729,
    taxTotal: 16772,
    grandTotal: 184501,
    currency: "USD",
    items: [
      { id: "ii-cat-611-1", description: "ERPForge Enterprise Module Billing #611", quantity: 1, unitPrice: 83864, taxRate: 0.1, amount: 167729 }
    ]
  },
  {
    id: "inv-cat-612",
    invoiceNumber: "INV-2026-0612",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 383107,
    taxTotal: 38310,
    grandTotal: 421417,
    currency: "USD",
    items: [
      { id: "ii-cat-612-1", description: "ERPForge Enterprise Module Billing #612", quantity: 3, unitPrice: 191553, taxRate: 0.1, amount: 383107 }
    ]
  },
  {
    id: "inv-cat-613",
    invoiceNumber: "INV-2026-0613",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 56759,
    taxTotal: 5675,
    grandTotal: 62434,
    currency: "USD",
    items: [
      { id: "ii-cat-613-1", description: "ERPForge Enterprise Module Billing #613", quantity: 1, unitPrice: 28379, taxRate: 0.1, amount: 56759 }
    ]
  },
  {
    id: "inv-cat-614",
    invoiceNumber: "INV-2026-0614",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 147352,
    taxTotal: 14735,
    grandTotal: 162087,
    currency: "USD",
    items: [
      { id: "ii-cat-614-1", description: "ERPForge Enterprise Module Billing #614", quantity: 7, unitPrice: 73676, taxRate: 0.1, amount: 147352 }
    ]
  },
  {
    id: "inv-cat-615",
    invoiceNumber: "INV-2026-0615",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 130640,
    taxTotal: 13064,
    grandTotal: 143704,
    currency: "USD",
    items: [
      { id: "ii-cat-615-1", description: "ERPForge Enterprise Module Billing #615", quantity: 5, unitPrice: 65320, taxRate: 0.1, amount: 130640 }
    ]
  },
  {
    id: "inv-cat-616",
    invoiceNumber: "INV-2026-0616",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 482274,
    taxTotal: 48227,
    grandTotal: 530501,
    currency: "USD",
    items: [
      { id: "ii-cat-616-1", description: "ERPForge Enterprise Module Billing #616", quantity: 9, unitPrice: 241137, taxRate: 0.1, amount: 482274 }
    ]
  },
  {
    id: "inv-cat-617",
    invoiceNumber: "INV-2026-0617",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 318261,
    taxTotal: 31826,
    grandTotal: 350087,
    currency: "USD",
    items: [
      { id: "ii-cat-617-1", description: "ERPForge Enterprise Module Billing #617", quantity: 4, unitPrice: 159130, taxRate: 0.1, amount: 318261 }
    ]
  },
  {
    id: "inv-cat-618",
    invoiceNumber: "INV-2026-0618",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 183330,
    taxTotal: 18333,
    grandTotal: 201663,
    currency: "USD",
    items: [
      { id: "ii-cat-618-1", description: "ERPForge Enterprise Module Billing #618", quantity: 8, unitPrice: 91665, taxRate: 0.1, amount: 183330 }
    ]
  },
  {
    id: "inv-cat-619",
    invoiceNumber: "INV-2026-0619",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 181555,
    taxTotal: 18155,
    grandTotal: 199710,
    currency: "USD",
    items: [
      { id: "ii-cat-619-1", description: "ERPForge Enterprise Module Billing #619", quantity: 1, unitPrice: 90777, taxRate: 0.1, amount: 181555 }
    ]
  },
  {
    id: "inv-cat-620",
    invoiceNumber: "INV-2026-0620",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 270537,
    taxTotal: 27053,
    grandTotal: 297590,
    currency: "USD",
    items: [
      { id: "ii-cat-620-1", description: "ERPForge Enterprise Module Billing #620", quantity: 1, unitPrice: 135268, taxRate: 0.1, amount: 270537 }
    ]
  },
  {
    id: "inv-cat-621",
    invoiceNumber: "INV-2026-0621",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 356180,
    taxTotal: 35618,
    grandTotal: 391798,
    currency: "USD",
    items: [
      { id: "ii-cat-621-1", description: "ERPForge Enterprise Module Billing #621", quantity: 2, unitPrice: 178090, taxRate: 0.1, amount: 356180 }
    ]
  },
  {
    id: "inv-cat-622",
    invoiceNumber: "INV-2026-0622",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 75792,
    taxTotal: 7579,
    grandTotal: 83371,
    currency: "USD",
    items: [
      { id: "ii-cat-622-1", description: "ERPForge Enterprise Module Billing #622", quantity: 3, unitPrice: 37896, taxRate: 0.1, amount: 75792 }
    ]
  },
  {
    id: "inv-cat-623",
    invoiceNumber: "INV-2026-0623",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 385245,
    taxTotal: 38524,
    grandTotal: 423769,
    currency: "USD",
    items: [
      { id: "ii-cat-623-1", description: "ERPForge Enterprise Module Billing #623", quantity: 4, unitPrice: 192622, taxRate: 0.1, amount: 385245 }
    ]
  },
  {
    id: "inv-cat-624",
    invoiceNumber: "INV-2026-0624",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 75181,
    taxTotal: 7518,
    grandTotal: 82699,
    currency: "USD",
    items: [
      { id: "ii-cat-624-1", description: "ERPForge Enterprise Module Billing #624", quantity: 5, unitPrice: 37590, taxRate: 0.1, amount: 75181 }
    ]
  },
  {
    id: "inv-cat-625",
    invoiceNumber: "INV-2026-0625",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 180094,
    taxTotal: 18009,
    grandTotal: 198103,
    currency: "USD",
    items: [
      { id: "ii-cat-625-1", description: "ERPForge Enterprise Module Billing #625", quantity: 1, unitPrice: 90047, taxRate: 0.1, amount: 180094 }
    ]
  },
  {
    id: "inv-cat-626",
    invoiceNumber: "INV-2026-0626",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 71849,
    taxTotal: 7184,
    grandTotal: 79033,
    currency: "USD",
    items: [
      { id: "ii-cat-626-1", description: "ERPForge Enterprise Module Billing #626", quantity: 10, unitPrice: 35924, taxRate: 0.1, amount: 71849 }
    ]
  },
  {
    id: "inv-cat-627",
    invoiceNumber: "INV-2026-0627",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 98767,
    taxTotal: 9876,
    grandTotal: 108643,
    currency: "USD",
    items: [
      { id: "ii-cat-627-1", description: "ERPForge Enterprise Module Billing #627", quantity: 4, unitPrice: 49383, taxRate: 0.1, amount: 98767 }
    ]
  },
  {
    id: "inv-cat-628",
    invoiceNumber: "INV-2026-0628",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 492840,
    taxTotal: 49284,
    grandTotal: 542124,
    currency: "USD",
    items: [
      { id: "ii-cat-628-1", description: "ERPForge Enterprise Module Billing #628", quantity: 5, unitPrice: 246420, taxRate: 0.1, amount: 492840 }
    ]
  },
  {
    id: "inv-cat-629",
    invoiceNumber: "INV-2026-0629",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 171479,
    taxTotal: 17147,
    grandTotal: 188626,
    currency: "USD",
    items: [
      { id: "ii-cat-629-1", description: "ERPForge Enterprise Module Billing #629", quantity: 7, unitPrice: 85739, taxRate: 0.1, amount: 171479 }
    ]
  },
  {
    id: "inv-cat-630",
    invoiceNumber: "INV-2026-0630",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 333911,
    taxTotal: 33391,
    grandTotal: 367302,
    currency: "USD",
    items: [
      { id: "ii-cat-630-1", description: "ERPForge Enterprise Module Billing #630", quantity: 4, unitPrice: 166955, taxRate: 0.1, amount: 333911 }
    ]
  },
  {
    id: "inv-cat-631",
    invoiceNumber: "INV-2026-0631",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 198693,
    taxTotal: 19869,
    grandTotal: 218562,
    currency: "USD",
    items: [
      { id: "ii-cat-631-1", description: "ERPForge Enterprise Module Billing #631", quantity: 4, unitPrice: 99346, taxRate: 0.1, amount: 198693 }
    ]
  },
  {
    id: "inv-cat-632",
    invoiceNumber: "INV-2026-0632",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 330260,
    taxTotal: 33026,
    grandTotal: 363286,
    currency: "USD",
    items: [
      { id: "ii-cat-632-1", description: "ERPForge Enterprise Module Billing #632", quantity: 5, unitPrice: 165130, taxRate: 0.1, amount: 330260 }
    ]
  },
  {
    id: "inv-cat-633",
    invoiceNumber: "INV-2026-0633",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 193138,
    taxTotal: 19313,
    grandTotal: 212451,
    currency: "USD",
    items: [
      { id: "ii-cat-633-1", description: "ERPForge Enterprise Module Billing #633", quantity: 4, unitPrice: 96569, taxRate: 0.1, amount: 193138 }
    ]
  },
  {
    id: "inv-cat-634",
    invoiceNumber: "INV-2026-0634",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 348242,
    taxTotal: 34824,
    grandTotal: 383066,
    currency: "USD",
    items: [
      { id: "ii-cat-634-1", description: "ERPForge Enterprise Module Billing #634", quantity: 5, unitPrice: 174121, taxRate: 0.1, amount: 348242 }
    ]
  },
  {
    id: "inv-cat-635",
    invoiceNumber: "INV-2026-0635",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 38341,
    taxTotal: 3834,
    grandTotal: 42175,
    currency: "USD",
    items: [
      { id: "ii-cat-635-1", description: "ERPForge Enterprise Module Billing #635", quantity: 8, unitPrice: 19170, taxRate: 0.1, amount: 38341 }
    ]
  },
  {
    id: "inv-cat-636",
    invoiceNumber: "INV-2026-0636",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 437526,
    taxTotal: 43752,
    grandTotal: 481278,
    currency: "USD",
    items: [
      { id: "ii-cat-636-1", description: "ERPForge Enterprise Module Billing #636", quantity: 5, unitPrice: 218763, taxRate: 0.1, amount: 437526 }
    ]
  },
  {
    id: "inv-cat-637",
    invoiceNumber: "INV-2026-0637",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 65767,
    taxTotal: 6576,
    grandTotal: 72343,
    currency: "USD",
    items: [
      { id: "ii-cat-637-1", description: "ERPForge Enterprise Module Billing #637", quantity: 7, unitPrice: 32883, taxRate: 0.1, amount: 65767 }
    ]
  },
  {
    id: "inv-cat-638",
    invoiceNumber: "INV-2026-0638",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 139266,
    taxTotal: 13926,
    grandTotal: 153192,
    currency: "USD",
    items: [
      { id: "ii-cat-638-1", description: "ERPForge Enterprise Module Billing #638", quantity: 8, unitPrice: 69633, taxRate: 0.1, amount: 139266 }
    ]
  },
  {
    id: "inv-cat-639",
    invoiceNumber: "INV-2026-0639",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 83278,
    taxTotal: 8327,
    grandTotal: 91605,
    currency: "USD",
    items: [
      { id: "ii-cat-639-1", description: "ERPForge Enterprise Module Billing #639", quantity: 9, unitPrice: 41639, taxRate: 0.1, amount: 83278 }
    ]
  },
  {
    id: "inv-cat-640",
    invoiceNumber: "INV-2026-0640",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 347288,
    taxTotal: 34728,
    grandTotal: 382016,
    currency: "USD",
    items: [
      { id: "ii-cat-640-1", description: "ERPForge Enterprise Module Billing #640", quantity: 7, unitPrice: 173644, taxRate: 0.1, amount: 347288 }
    ]
  },
  {
    id: "inv-cat-641",
    invoiceNumber: "INV-2026-0641",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 240201,
    taxTotal: 24020,
    grandTotal: 264221,
    currency: "USD",
    items: [
      { id: "ii-cat-641-1", description: "ERPForge Enterprise Module Billing #641", quantity: 4, unitPrice: 120100, taxRate: 0.1, amount: 240201 }
    ]
  },
  {
    id: "inv-cat-642",
    invoiceNumber: "INV-2026-0642",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 434413,
    taxTotal: 43441,
    grandTotal: 477854,
    currency: "USD",
    items: [
      { id: "ii-cat-642-1", description: "ERPForge Enterprise Module Billing #642", quantity: 6, unitPrice: 217206, taxRate: 0.1, amount: 434413 }
    ]
  },
  {
    id: "inv-cat-643",
    invoiceNumber: "INV-2026-0643",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 296117,
    taxTotal: 29611,
    grandTotal: 325728,
    currency: "USD",
    items: [
      { id: "ii-cat-643-1", description: "ERPForge Enterprise Module Billing #643", quantity: 3, unitPrice: 148058, taxRate: 0.1, amount: 296117 }
    ]
  },
  {
    id: "inv-cat-644",
    invoiceNumber: "INV-2026-0644",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 68417,
    taxTotal: 6841,
    grandTotal: 75258,
    currency: "USD",
    items: [
      { id: "ii-cat-644-1", description: "ERPForge Enterprise Module Billing #644", quantity: 10, unitPrice: 34208, taxRate: 0.1, amount: 68417 }
    ]
  },
  {
    id: "inv-cat-645",
    invoiceNumber: "INV-2026-0645",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 444342,
    taxTotal: 44434,
    grandTotal: 488776,
    currency: "USD",
    items: [
      { id: "ii-cat-645-1", description: "ERPForge Enterprise Module Billing #645", quantity: 2, unitPrice: 222171, taxRate: 0.1, amount: 444342 }
    ]
  },
  {
    id: "inv-cat-646",
    invoiceNumber: "INV-2026-0646",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 231950,
    taxTotal: 23195,
    grandTotal: 255145,
    currency: "USD",
    items: [
      { id: "ii-cat-646-1", description: "ERPForge Enterprise Module Billing #646", quantity: 8, unitPrice: 115975, taxRate: 0.1, amount: 231950 }
    ]
  },
  {
    id: "inv-cat-647",
    invoiceNumber: "INV-2026-0647",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 81207,
    taxTotal: 8120,
    grandTotal: 89327,
    currency: "USD",
    items: [
      { id: "ii-cat-647-1", description: "ERPForge Enterprise Module Billing #647", quantity: 1, unitPrice: 40603, taxRate: 0.1, amount: 81207 }
    ]
  },
  {
    id: "inv-cat-648",
    invoiceNumber: "INV-2026-0648",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 247290,
    taxTotal: 24729,
    grandTotal: 272019,
    currency: "USD",
    items: [
      { id: "ii-cat-648-1", description: "ERPForge Enterprise Module Billing #648", quantity: 4, unitPrice: 123645, taxRate: 0.1, amount: 247290 }
    ]
  },
  {
    id: "inv-cat-649",
    invoiceNumber: "INV-2026-0649",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 346341,
    taxTotal: 34634,
    grandTotal: 380975,
    currency: "USD",
    items: [
      { id: "ii-cat-649-1", description: "ERPForge Enterprise Module Billing #649", quantity: 8, unitPrice: 173170, taxRate: 0.1, amount: 346341 }
    ]
  },
  {
    id: "inv-cat-650",
    invoiceNumber: "INV-2026-0650",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 407211,
    taxTotal: 40721,
    grandTotal: 447932,
    currency: "USD",
    items: [
      { id: "ii-cat-650-1", description: "ERPForge Enterprise Module Billing #650", quantity: 8, unitPrice: 203605, taxRate: 0.1, amount: 407211 }
    ]
  },
  {
    id: "inv-cat-651",
    invoiceNumber: "INV-2026-0651",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 491412,
    taxTotal: 49141,
    grandTotal: 540553,
    currency: "USD",
    items: [
      { id: "ii-cat-651-1", description: "ERPForge Enterprise Module Billing #651", quantity: 9, unitPrice: 245706, taxRate: 0.1, amount: 491412 }
    ]
  },
  {
    id: "inv-cat-652",
    invoiceNumber: "INV-2026-0652",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 296000,
    taxTotal: 29600,
    grandTotal: 325600,
    currency: "USD",
    items: [
      { id: "ii-cat-652-1", description: "ERPForge Enterprise Module Billing #652", quantity: 2, unitPrice: 148000, taxRate: 0.1, amount: 296000 }
    ]
  },
  {
    id: "inv-cat-653",
    invoiceNumber: "INV-2026-0653",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 73828,
    taxTotal: 7382,
    grandTotal: 81210,
    currency: "USD",
    items: [
      { id: "ii-cat-653-1", description: "ERPForge Enterprise Module Billing #653", quantity: 4, unitPrice: 36914, taxRate: 0.1, amount: 73828 }
    ]
  },
  {
    id: "inv-cat-654",
    invoiceNumber: "INV-2026-0654",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 296049,
    taxTotal: 29604,
    grandTotal: 325653,
    currency: "USD",
    items: [
      { id: "ii-cat-654-1", description: "ERPForge Enterprise Module Billing #654", quantity: 6, unitPrice: 148024, taxRate: 0.1, amount: 296049 }
    ]
  },
  {
    id: "inv-cat-655",
    invoiceNumber: "INV-2026-0655",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 336714,
    taxTotal: 33671,
    grandTotal: 370385,
    currency: "USD",
    items: [
      { id: "ii-cat-655-1", description: "ERPForge Enterprise Module Billing #655", quantity: 9, unitPrice: 168357, taxRate: 0.1, amount: 336714 }
    ]
  },
  {
    id: "inv-cat-656",
    invoiceNumber: "INV-2026-0656",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 293114,
    taxTotal: 29311,
    grandTotal: 322425,
    currency: "USD",
    items: [
      { id: "ii-cat-656-1", description: "ERPForge Enterprise Module Billing #656", quantity: 8, unitPrice: 146557, taxRate: 0.1, amount: 293114 }
    ]
  },
  {
    id: "inv-cat-657",
    invoiceNumber: "INV-2026-0657",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 36850,
    taxTotal: 3685,
    grandTotal: 40535,
    currency: "USD",
    items: [
      { id: "ii-cat-657-1", description: "ERPForge Enterprise Module Billing #657", quantity: 7, unitPrice: 18425, taxRate: 0.1, amount: 36850 }
    ]
  },
  {
    id: "inv-cat-658",
    invoiceNumber: "INV-2026-0658",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 193118,
    taxTotal: 19311,
    grandTotal: 212429,
    currency: "USD",
    items: [
      { id: "ii-cat-658-1", description: "ERPForge Enterprise Module Billing #658", quantity: 7, unitPrice: 96559, taxRate: 0.1, amount: 193118 }
    ]
  },
  {
    id: "inv-cat-659",
    invoiceNumber: "INV-2026-0659",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 391147,
    taxTotal: 39114,
    grandTotal: 430261,
    currency: "USD",
    items: [
      { id: "ii-cat-659-1", description: "ERPForge Enterprise Module Billing #659", quantity: 8, unitPrice: 195573, taxRate: 0.1, amount: 391147 }
    ]
  },
  {
    id: "inv-cat-660",
    invoiceNumber: "INV-2026-0660",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 74007,
    taxTotal: 7400,
    grandTotal: 81407,
    currency: "USD",
    items: [
      { id: "ii-cat-660-1", description: "ERPForge Enterprise Module Billing #660", quantity: 4, unitPrice: 37003, taxRate: 0.1, amount: 74007 }
    ]
  },
  {
    id: "inv-cat-661",
    invoiceNumber: "INV-2026-0661",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 35373,
    taxTotal: 3537,
    grandTotal: 38910,
    currency: "USD",
    items: [
      { id: "ii-cat-661-1", description: "ERPForge Enterprise Module Billing #661", quantity: 2, unitPrice: 17686, taxRate: 0.1, amount: 35373 }
    ]
  },
  {
    id: "inv-cat-662",
    invoiceNumber: "INV-2026-0662",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 399928,
    taxTotal: 39992,
    grandTotal: 439920,
    currency: "USD",
    items: [
      { id: "ii-cat-662-1", description: "ERPForge Enterprise Module Billing #662", quantity: 8, unitPrice: 199964, taxRate: 0.1, amount: 399928 }
    ]
  },
  {
    id: "inv-cat-663",
    invoiceNumber: "INV-2026-0663",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 47893,
    taxTotal: 4789,
    grandTotal: 52682,
    currency: "USD",
    items: [
      { id: "ii-cat-663-1", description: "ERPForge Enterprise Module Billing #663", quantity: 6, unitPrice: 23946, taxRate: 0.1, amount: 47893 }
    ]
  },
  {
    id: "inv-cat-664",
    invoiceNumber: "INV-2026-0664",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 232323,
    taxTotal: 23232,
    grandTotal: 255555,
    currency: "USD",
    items: [
      { id: "ii-cat-664-1", description: "ERPForge Enterprise Module Billing #664", quantity: 9, unitPrice: 116161, taxRate: 0.1, amount: 232323 }
    ]
  },
  {
    id: "inv-cat-665",
    invoiceNumber: "INV-2026-0665",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 380851,
    taxTotal: 38085,
    grandTotal: 418936,
    currency: "USD",
    items: [
      { id: "ii-cat-665-1", description: "ERPForge Enterprise Module Billing #665", quantity: 7, unitPrice: 190425, taxRate: 0.1, amount: 380851 }
    ]
  },
  {
    id: "inv-cat-666",
    invoiceNumber: "INV-2026-0666",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 229790,
    taxTotal: 22979,
    grandTotal: 252769,
    currency: "USD",
    items: [
      { id: "ii-cat-666-1", description: "ERPForge Enterprise Module Billing #666", quantity: 1, unitPrice: 114895, taxRate: 0.1, amount: 229790 }
    ]
  },
  {
    id: "inv-cat-667",
    invoiceNumber: "INV-2026-0667",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 218973,
    taxTotal: 21897,
    grandTotal: 240870,
    currency: "USD",
    items: [
      { id: "ii-cat-667-1", description: "ERPForge Enterprise Module Billing #667", quantity: 9, unitPrice: 109486, taxRate: 0.1, amount: 218973 }
    ]
  },
  {
    id: "inv-cat-668",
    invoiceNumber: "INV-2026-0668",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 141697,
    taxTotal: 14169,
    grandTotal: 155866,
    currency: "USD",
    items: [
      { id: "ii-cat-668-1", description: "ERPForge Enterprise Module Billing #668", quantity: 7, unitPrice: 70848, taxRate: 0.1, amount: 141697 }
    ]
  },
  {
    id: "inv-cat-669",
    invoiceNumber: "INV-2026-0669",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 131429,
    taxTotal: 13142,
    grandTotal: 144571,
    currency: "USD",
    items: [
      { id: "ii-cat-669-1", description: "ERPForge Enterprise Module Billing #669", quantity: 4, unitPrice: 65714, taxRate: 0.1, amount: 131429 }
    ]
  },
  {
    id: "inv-cat-670",
    invoiceNumber: "INV-2026-0670",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 404603,
    taxTotal: 40460,
    grandTotal: 445063,
    currency: "USD",
    items: [
      { id: "ii-cat-670-1", description: "ERPForge Enterprise Module Billing #670", quantity: 2, unitPrice: 202301, taxRate: 0.1, amount: 404603 }
    ]
  },
  {
    id: "inv-cat-671",
    invoiceNumber: "INV-2026-0671",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 117066,
    taxTotal: 11706,
    grandTotal: 128772,
    currency: "USD",
    items: [
      { id: "ii-cat-671-1", description: "ERPForge Enterprise Module Billing #671", quantity: 9, unitPrice: 58533, taxRate: 0.1, amount: 117066 }
    ]
  },
  {
    id: "inv-cat-672",
    invoiceNumber: "INV-2026-0672",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 130928,
    taxTotal: 13092,
    grandTotal: 144020,
    currency: "USD",
    items: [
      { id: "ii-cat-672-1", description: "ERPForge Enterprise Module Billing #672", quantity: 1, unitPrice: 65464, taxRate: 0.1, amount: 130928 }
    ]
  },
  {
    id: "inv-cat-673",
    invoiceNumber: "INV-2026-0673",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 138724,
    taxTotal: 13872,
    grandTotal: 152596,
    currency: "USD",
    items: [
      { id: "ii-cat-673-1", description: "ERPForge Enterprise Module Billing #673", quantity: 7, unitPrice: 69362, taxRate: 0.1, amount: 138724 }
    ]
  },
  {
    id: "inv-cat-674",
    invoiceNumber: "INV-2026-0674",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 460451,
    taxTotal: 46045,
    grandTotal: 506496,
    currency: "USD",
    items: [
      { id: "ii-cat-674-1", description: "ERPForge Enterprise Module Billing #674", quantity: 10, unitPrice: 230225, taxRate: 0.1, amount: 460451 }
    ]
  },
  {
    id: "inv-cat-675",
    invoiceNumber: "INV-2026-0675",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 11416,
    taxTotal: 1141,
    grandTotal: 12557,
    currency: "USD",
    items: [
      { id: "ii-cat-675-1", description: "ERPForge Enterprise Module Billing #675", quantity: 7, unitPrice: 5708, taxRate: 0.1, amount: 11416 }
    ]
  },
  {
    id: "inv-cat-676",
    invoiceNumber: "INV-2026-0676",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 69171,
    taxTotal: 6917,
    grandTotal: 76088,
    currency: "USD",
    items: [
      { id: "ii-cat-676-1", description: "ERPForge Enterprise Module Billing #676", quantity: 9, unitPrice: 34585, taxRate: 0.1, amount: 69171 }
    ]
  },
  {
    id: "inv-cat-677",
    invoiceNumber: "INV-2026-0677",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 496782,
    taxTotal: 49678,
    grandTotal: 546460,
    currency: "USD",
    items: [
      { id: "ii-cat-677-1", description: "ERPForge Enterprise Module Billing #677", quantity: 8, unitPrice: 248391, taxRate: 0.1, amount: 496782 }
    ]
  },
  {
    id: "inv-cat-678",
    invoiceNumber: "INV-2026-0678",
    customerId: "cust-9",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 269581,
    taxTotal: 26958,
    grandTotal: 296539,
    currency: "USD",
    items: [
      { id: "ii-cat-678-1", description: "ERPForge Enterprise Module Billing #678", quantity: 7, unitPrice: 134790, taxRate: 0.1, amount: 269581 }
    ]
  },
  {
    id: "inv-cat-679",
    invoiceNumber: "INV-2026-0679",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 11203,
    taxTotal: 1120,
    grandTotal: 12323,
    currency: "USD",
    items: [
      { id: "ii-cat-679-1", description: "ERPForge Enterprise Module Billing #679", quantity: 8, unitPrice: 5601, taxRate: 0.1, amount: 11203 }
    ]
  },
  {
    id: "inv-cat-680",
    invoiceNumber: "INV-2026-0680",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 48857,
    taxTotal: 4885,
    grandTotal: 53742,
    currency: "USD",
    items: [
      { id: "ii-cat-680-1", description: "ERPForge Enterprise Module Billing #680", quantity: 1, unitPrice: 24428, taxRate: 0.1, amount: 48857 }
    ]
  },
  {
    id: "inv-cat-681",
    invoiceNumber: "INV-2026-0681",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 91205,
    taxTotal: 9120,
    grandTotal: 100325,
    currency: "USD",
    items: [
      { id: "ii-cat-681-1", description: "ERPForge Enterprise Module Billing #681", quantity: 4, unitPrice: 45602, taxRate: 0.1, amount: 91205 }
    ]
  },
  {
    id: "inv-cat-682",
    invoiceNumber: "INV-2026-0682",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 60201,
    taxTotal: 6020,
    grandTotal: 66221,
    currency: "USD",
    items: [
      { id: "ii-cat-682-1", description: "ERPForge Enterprise Module Billing #682", quantity: 10, unitPrice: 30100, taxRate: 0.1, amount: 60201 }
    ]
  },
  {
    id: "inv-cat-683",
    invoiceNumber: "INV-2026-0683",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 421334,
    taxTotal: 42133,
    grandTotal: 463467,
    currency: "USD",
    items: [
      { id: "ii-cat-683-1", description: "ERPForge Enterprise Module Billing #683", quantity: 2, unitPrice: 210667, taxRate: 0.1, amount: 421334 }
    ]
  },
  {
    id: "inv-cat-684",
    invoiceNumber: "INV-2026-0684",
    customerId: "cust-5",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 89245,
    taxTotal: 8924,
    grandTotal: 98169,
    currency: "USD",
    items: [
      { id: "ii-cat-684-1", description: "ERPForge Enterprise Module Billing #684", quantity: 1, unitPrice: 44622, taxRate: 0.1, amount: 89245 }
    ]
  },
  {
    id: "inv-cat-685",
    invoiceNumber: "INV-2026-0685",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 393663,
    taxTotal: 39366,
    grandTotal: 433029,
    currency: "USD",
    items: [
      { id: "ii-cat-685-1", description: "ERPForge Enterprise Module Billing #685", quantity: 5, unitPrice: 196831, taxRate: 0.1, amount: 393663 }
    ]
  },
  {
    id: "inv-cat-686",
    invoiceNumber: "INV-2026-0686",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 400713,
    taxTotal: 40071,
    grandTotal: 440784,
    currency: "USD",
    items: [
      { id: "ii-cat-686-1", description: "ERPForge Enterprise Module Billing #686", quantity: 4, unitPrice: 200356, taxRate: 0.1, amount: 400713 }
    ]
  },
  {
    id: "inv-cat-687",
    invoiceNumber: "INV-2026-0687",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 160547,
    taxTotal: 16054,
    grandTotal: 176601,
    currency: "USD",
    items: [
      { id: "ii-cat-687-1", description: "ERPForge Enterprise Module Billing #687", quantity: 6, unitPrice: 80273, taxRate: 0.1, amount: 160547 }
    ]
  },
  {
    id: "inv-cat-688",
    invoiceNumber: "INV-2026-0688",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 183774,
    taxTotal: 18377,
    grandTotal: 202151,
    currency: "USD",
    items: [
      { id: "ii-cat-688-1", description: "ERPForge Enterprise Module Billing #688", quantity: 4, unitPrice: 91887, taxRate: 0.1, amount: 183774 }
    ]
  },
  {
    id: "inv-cat-689",
    invoiceNumber: "INV-2026-0689",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 50210,
    taxTotal: 5021,
    grandTotal: 55231,
    currency: "USD",
    items: [
      { id: "ii-cat-689-1", description: "ERPForge Enterprise Module Billing #689", quantity: 4, unitPrice: 25105, taxRate: 0.1, amount: 50210 }
    ]
  },
  {
    id: "inv-cat-690",
    invoiceNumber: "INV-2026-0690",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 473754,
    taxTotal: 47375,
    grandTotal: 521129,
    currency: "USD",
    items: [
      { id: "ii-cat-690-1", description: "ERPForge Enterprise Module Billing #690", quantity: 9, unitPrice: 236877, taxRate: 0.1, amount: 473754 }
    ]
  },
  {
    id: "inv-cat-691",
    invoiceNumber: "INV-2026-0691",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 420759,
    taxTotal: 42075,
    grandTotal: 462834,
    currency: "USD",
    items: [
      { id: "ii-cat-691-1", description: "ERPForge Enterprise Module Billing #691", quantity: 4, unitPrice: 210379, taxRate: 0.1, amount: 420759 }
    ]
  },
  {
    id: "inv-cat-692",
    invoiceNumber: "INV-2026-0692",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 259824,
    taxTotal: 25982,
    grandTotal: 285806,
    currency: "USD",
    items: [
      { id: "ii-cat-692-1", description: "ERPForge Enterprise Module Billing #692", quantity: 2, unitPrice: 129912, taxRate: 0.1, amount: 259824 }
    ]
  },
  {
    id: "inv-cat-693",
    invoiceNumber: "INV-2026-0693",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 402405,
    taxTotal: 40240,
    grandTotal: 442645,
    currency: "USD",
    items: [
      { id: "ii-cat-693-1", description: "ERPForge Enterprise Module Billing #693", quantity: 2, unitPrice: 201202, taxRate: 0.1, amount: 402405 }
    ]
  },
  {
    id: "inv-cat-694",
    invoiceNumber: "INV-2026-0694",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 278016,
    taxTotal: 27801,
    grandTotal: 305817,
    currency: "USD",
    items: [
      { id: "ii-cat-694-1", description: "ERPForge Enterprise Module Billing #694", quantity: 10, unitPrice: 139008, taxRate: 0.1, amount: 278016 }
    ]
  },
  {
    id: "inv-cat-695",
    invoiceNumber: "INV-2026-0695",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 97925,
    taxTotal: 9792,
    grandTotal: 107717,
    currency: "USD",
    items: [
      { id: "ii-cat-695-1", description: "ERPForge Enterprise Module Billing #695", quantity: 2, unitPrice: 48962, taxRate: 0.1, amount: 97925 }
    ]
  },
  {
    id: "inv-cat-696",
    invoiceNumber: "INV-2026-0696",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 82357,
    taxTotal: 8235,
    grandTotal: 90592,
    currency: "USD",
    items: [
      { id: "ii-cat-696-1", description: "ERPForge Enterprise Module Billing #696", quantity: 2, unitPrice: 41178, taxRate: 0.1, amount: 82357 }
    ]
  },
  {
    id: "inv-cat-697",
    invoiceNumber: "INV-2026-0697",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 76370,
    taxTotal: 7637,
    grandTotal: 84007,
    currency: "USD",
    items: [
      { id: "ii-cat-697-1", description: "ERPForge Enterprise Module Billing #697", quantity: 8, unitPrice: 38185, taxRate: 0.1, amount: 76370 }
    ]
  },
  {
    id: "inv-cat-698",
    invoiceNumber: "INV-2026-0698",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 376382,
    taxTotal: 37638,
    grandTotal: 414020,
    currency: "USD",
    items: [
      { id: "ii-cat-698-1", description: "ERPForge Enterprise Module Billing #698", quantity: 3, unitPrice: 188191, taxRate: 0.1, amount: 376382 }
    ]
  },
  {
    id: "inv-cat-699",
    invoiceNumber: "INV-2026-0699",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 117559,
    taxTotal: 11755,
    grandTotal: 129314,
    currency: "USD",
    items: [
      { id: "ii-cat-699-1", description: "ERPForge Enterprise Module Billing #699", quantity: 2, unitPrice: 58779, taxRate: 0.1, amount: 117559 }
    ]
  },
  {
    id: "inv-cat-700",
    invoiceNumber: "INV-2026-0700",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 190509,
    taxTotal: 19050,
    grandTotal: 209559,
    currency: "USD",
    items: [
      { id: "ii-cat-700-1", description: "ERPForge Enterprise Module Billing #700", quantity: 5, unitPrice: 95254, taxRate: 0.1, amount: 190509 }
    ]
  },
  {
    id: "inv-cat-701",
    invoiceNumber: "INV-2026-0701",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 134814,
    taxTotal: 13481,
    grandTotal: 148295,
    currency: "USD",
    items: [
      { id: "ii-cat-701-1", description: "ERPForge Enterprise Module Billing #701", quantity: 1, unitPrice: 67407, taxRate: 0.1, amount: 134814 }
    ]
  },
  {
    id: "inv-cat-702",
    invoiceNumber: "INV-2026-0702",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 389346,
    taxTotal: 38934,
    grandTotal: 428280,
    currency: "USD",
    items: [
      { id: "ii-cat-702-1", description: "ERPForge Enterprise Module Billing #702", quantity: 9, unitPrice: 194673, taxRate: 0.1, amount: 389346 }
    ]
  },
  {
    id: "inv-cat-703",
    invoiceNumber: "INV-2026-0703",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 297572,
    taxTotal: 29757,
    grandTotal: 327329,
    currency: "USD",
    items: [
      { id: "ii-cat-703-1", description: "ERPForge Enterprise Module Billing #703", quantity: 8, unitPrice: 148786, taxRate: 0.1, amount: 297572 }
    ]
  },
  {
    id: "inv-cat-704",
    invoiceNumber: "INV-2026-0704",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 189915,
    taxTotal: 18991,
    grandTotal: 208906,
    currency: "USD",
    items: [
      { id: "ii-cat-704-1", description: "ERPForge Enterprise Module Billing #704", quantity: 7, unitPrice: 94957, taxRate: 0.1, amount: 189915 }
    ]
  },
  {
    id: "inv-cat-705",
    invoiceNumber: "INV-2026-0705",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 296667,
    taxTotal: 29666,
    grandTotal: 326333,
    currency: "USD",
    items: [
      { id: "ii-cat-705-1", description: "ERPForge Enterprise Module Billing #705", quantity: 1, unitPrice: 148333, taxRate: 0.1, amount: 296667 }
    ]
  },
  {
    id: "inv-cat-706",
    invoiceNumber: "INV-2026-0706",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 328986,
    taxTotal: 32898,
    grandTotal: 361884,
    currency: "USD",
    items: [
      { id: "ii-cat-706-1", description: "ERPForge Enterprise Module Billing #706", quantity: 10, unitPrice: 164493, taxRate: 0.1, amount: 328986 }
    ]
  },
  {
    id: "inv-cat-707",
    invoiceNumber: "INV-2026-0707",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 168441,
    taxTotal: 16844,
    grandTotal: 185285,
    currency: "USD",
    items: [
      { id: "ii-cat-707-1", description: "ERPForge Enterprise Module Billing #707", quantity: 10, unitPrice: 84220, taxRate: 0.1, amount: 168441 }
    ]
  },
  {
    id: "inv-cat-708",
    invoiceNumber: "INV-2026-0708",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 132854,
    taxTotal: 13285,
    grandTotal: 146139,
    currency: "USD",
    items: [
      { id: "ii-cat-708-1", description: "ERPForge Enterprise Module Billing #708", quantity: 10, unitPrice: 66427, taxRate: 0.1, amount: 132854 }
    ]
  },
  {
    id: "inv-cat-709",
    invoiceNumber: "INV-2026-0709",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 490224,
    taxTotal: 49022,
    grandTotal: 539246,
    currency: "USD",
    items: [
      { id: "ii-cat-709-1", description: "ERPForge Enterprise Module Billing #709", quantity: 1, unitPrice: 245112, taxRate: 0.1, amount: 490224 }
    ]
  },
  {
    id: "inv-cat-710",
    invoiceNumber: "INV-2026-0710",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 212271,
    taxTotal: 21227,
    grandTotal: 233498,
    currency: "USD",
    items: [
      { id: "ii-cat-710-1", description: "ERPForge Enterprise Module Billing #710", quantity: 5, unitPrice: 106135, taxRate: 0.1, amount: 212271 }
    ]
  },
  {
    id: "inv-cat-711",
    invoiceNumber: "INV-2026-0711",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 65028,
    taxTotal: 6502,
    grandTotal: 71530,
    currency: "USD",
    items: [
      { id: "ii-cat-711-1", description: "ERPForge Enterprise Module Billing #711", quantity: 3, unitPrice: 32514, taxRate: 0.1, amount: 65028 }
    ]
  },
  {
    id: "inv-cat-712",
    invoiceNumber: "INV-2026-0712",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 150450,
    taxTotal: 15045,
    grandTotal: 165495,
    currency: "USD",
    items: [
      { id: "ii-cat-712-1", description: "ERPForge Enterprise Module Billing #712", quantity: 5, unitPrice: 75225, taxRate: 0.1, amount: 150450 }
    ]
  },
  {
    id: "inv-cat-713",
    invoiceNumber: "INV-2026-0713",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 454342,
    taxTotal: 45434,
    grandTotal: 499776,
    currency: "USD",
    items: [
      { id: "ii-cat-713-1", description: "ERPForge Enterprise Module Billing #713", quantity: 10, unitPrice: 227171, taxRate: 0.1, amount: 454342 }
    ]
  },
  {
    id: "inv-cat-714",
    invoiceNumber: "INV-2026-0714",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 300943,
    taxTotal: 30094,
    grandTotal: 331037,
    currency: "USD",
    items: [
      { id: "ii-cat-714-1", description: "ERPForge Enterprise Module Billing #714", quantity: 5, unitPrice: 150471, taxRate: 0.1, amount: 300943 }
    ]
  },
  {
    id: "inv-cat-715",
    invoiceNumber: "INV-2026-0715",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 146521,
    taxTotal: 14652,
    grandTotal: 161173,
    currency: "USD",
    items: [
      { id: "ii-cat-715-1", description: "ERPForge Enterprise Module Billing #715", quantity: 9, unitPrice: 73260, taxRate: 0.1, amount: 146521 }
    ]
  },
  {
    id: "inv-cat-716",
    invoiceNumber: "INV-2026-0716",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 406516,
    taxTotal: 40651,
    grandTotal: 447167,
    currency: "USD",
    items: [
      { id: "ii-cat-716-1", description: "ERPForge Enterprise Module Billing #716", quantity: 1, unitPrice: 203258, taxRate: 0.1, amount: 406516 }
    ]
  },
  {
    id: "inv-cat-717",
    invoiceNumber: "INV-2026-0717",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 206489,
    taxTotal: 20648,
    grandTotal: 227137,
    currency: "USD",
    items: [
      { id: "ii-cat-717-1", description: "ERPForge Enterprise Module Billing #717", quantity: 2, unitPrice: 103244, taxRate: 0.1, amount: 206489 }
    ]
  },
  {
    id: "inv-cat-718",
    invoiceNumber: "INV-2026-0718",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 56094,
    taxTotal: 5609,
    grandTotal: 61703,
    currency: "USD",
    items: [
      { id: "ii-cat-718-1", description: "ERPForge Enterprise Module Billing #718", quantity: 1, unitPrice: 28047, taxRate: 0.1, amount: 56094 }
    ]
  },
  {
    id: "inv-cat-719",
    invoiceNumber: "INV-2026-0719",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 377612,
    taxTotal: 37761,
    grandTotal: 415373,
    currency: "USD",
    items: [
      { id: "ii-cat-719-1", description: "ERPForge Enterprise Module Billing #719", quantity: 8, unitPrice: 188806, taxRate: 0.1, amount: 377612 }
    ]
  },
  {
    id: "inv-cat-720",
    invoiceNumber: "INV-2026-0720",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 492370,
    taxTotal: 49237,
    grandTotal: 541607,
    currency: "USD",
    items: [
      { id: "ii-cat-720-1", description: "ERPForge Enterprise Module Billing #720", quantity: 4, unitPrice: 246185, taxRate: 0.1, amount: 492370 }
    ]
  },
  {
    id: "inv-cat-721",
    invoiceNumber: "INV-2026-0721",
    customerId: "cust-2",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 60359,
    taxTotal: 6035,
    grandTotal: 66394,
    currency: "USD",
    items: [
      { id: "ii-cat-721-1", description: "ERPForge Enterprise Module Billing #721", quantity: 7, unitPrice: 30179, taxRate: 0.1, amount: 60359 }
    ]
  },
  {
    id: "inv-cat-722",
    invoiceNumber: "INV-2026-0722",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 489232,
    taxTotal: 48923,
    grandTotal: 538155,
    currency: "USD",
    items: [
      { id: "ii-cat-722-1", description: "ERPForge Enterprise Module Billing #722", quantity: 3, unitPrice: 244616, taxRate: 0.1, amount: 489232 }
    ]
  },
  {
    id: "inv-cat-723",
    invoiceNumber: "INV-2026-0723",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 223621,
    taxTotal: 22362,
    grandTotal: 245983,
    currency: "USD",
    items: [
      { id: "ii-cat-723-1", description: "ERPForge Enterprise Module Billing #723", quantity: 5, unitPrice: 111810, taxRate: 0.1, amount: 223621 }
    ]
  },
  {
    id: "inv-cat-724",
    invoiceNumber: "INV-2026-0724",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 430471,
    taxTotal: 43047,
    grandTotal: 473518,
    currency: "USD",
    items: [
      { id: "ii-cat-724-1", description: "ERPForge Enterprise Module Billing #724", quantity: 1, unitPrice: 215235, taxRate: 0.1, amount: 430471 }
    ]
  },
  {
    id: "inv-cat-725",
    invoiceNumber: "INV-2026-0725",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 340420,
    taxTotal: 34042,
    grandTotal: 374462,
    currency: "USD",
    items: [
      { id: "ii-cat-725-1", description: "ERPForge Enterprise Module Billing #725", quantity: 7, unitPrice: 170210, taxRate: 0.1, amount: 340420 }
    ]
  },
  {
    id: "inv-cat-726",
    invoiceNumber: "INV-2026-0726",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 341555,
    taxTotal: 34155,
    grandTotal: 375710,
    currency: "USD",
    items: [
      { id: "ii-cat-726-1", description: "ERPForge Enterprise Module Billing #726", quantity: 1, unitPrice: 170777, taxRate: 0.1, amount: 341555 }
    ]
  },
  {
    id: "inv-cat-727",
    invoiceNumber: "INV-2026-0727",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 28726,
    taxTotal: 2872,
    grandTotal: 31598,
    currency: "USD",
    items: [
      { id: "ii-cat-727-1", description: "ERPForge Enterprise Module Billing #727", quantity: 5, unitPrice: 14363, taxRate: 0.1, amount: 28726 }
    ]
  },
  {
    id: "inv-cat-728",
    invoiceNumber: "INV-2026-0728",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 73561,
    taxTotal: 7356,
    grandTotal: 80917,
    currency: "USD",
    items: [
      { id: "ii-cat-728-1", description: "ERPForge Enterprise Module Billing #728", quantity: 3, unitPrice: 36780, taxRate: 0.1, amount: 73561 }
    ]
  },
  {
    id: "inv-cat-729",
    invoiceNumber: "INV-2026-0729",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 457682,
    taxTotal: 45768,
    grandTotal: 503450,
    currency: "USD",
    items: [
      { id: "ii-cat-729-1", description: "ERPForge Enterprise Module Billing #729", quantity: 1, unitPrice: 228841, taxRate: 0.1, amount: 457682 }
    ]
  },
  {
    id: "inv-cat-730",
    invoiceNumber: "INV-2026-0730",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 347147,
    taxTotal: 34714,
    grandTotal: 381861,
    currency: "USD",
    items: [
      { id: "ii-cat-730-1", description: "ERPForge Enterprise Module Billing #730", quantity: 10, unitPrice: 173573, taxRate: 0.1, amount: 347147 }
    ]
  },
  {
    id: "inv-cat-731",
    invoiceNumber: "INV-2026-0731",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 297712,
    taxTotal: 29771,
    grandTotal: 327483,
    currency: "USD",
    items: [
      { id: "ii-cat-731-1", description: "ERPForge Enterprise Module Billing #731", quantity: 1, unitPrice: 148856, taxRate: 0.1, amount: 297712 }
    ]
  },
  {
    id: "inv-cat-732",
    invoiceNumber: "INV-2026-0732",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 431719,
    taxTotal: 43171,
    grandTotal: 474890,
    currency: "USD",
    items: [
      { id: "ii-cat-732-1", description: "ERPForge Enterprise Module Billing #732", quantity: 5, unitPrice: 215859, taxRate: 0.1, amount: 431719 }
    ]
  },
  {
    id: "inv-cat-733",
    invoiceNumber: "INV-2026-0733",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 371185,
    taxTotal: 37118,
    grandTotal: 408303,
    currency: "USD",
    items: [
      { id: "ii-cat-733-1", description: "ERPForge Enterprise Module Billing #733", quantity: 1, unitPrice: 185592, taxRate: 0.1, amount: 371185 }
    ]
  },
  {
    id: "inv-cat-734",
    invoiceNumber: "INV-2026-0734",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 158255,
    taxTotal: 15825,
    grandTotal: 174080,
    currency: "USD",
    items: [
      { id: "ii-cat-734-1", description: "ERPForge Enterprise Module Billing #734", quantity: 10, unitPrice: 79127, taxRate: 0.1, amount: 158255 }
    ]
  },
  {
    id: "inv-cat-735",
    invoiceNumber: "INV-2026-0735",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 459219,
    taxTotal: 45921,
    grandTotal: 505140,
    currency: "USD",
    items: [
      { id: "ii-cat-735-1", description: "ERPForge Enterprise Module Billing #735", quantity: 10, unitPrice: 229609, taxRate: 0.1, amount: 459219 }
    ]
  },
  {
    id: "inv-cat-736",
    invoiceNumber: "INV-2026-0736",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 407108,
    taxTotal: 40710,
    grandTotal: 447818,
    currency: "USD",
    items: [
      { id: "ii-cat-736-1", description: "ERPForge Enterprise Module Billing #736", quantity: 9, unitPrice: 203554, taxRate: 0.1, amount: 407108 }
    ]
  },
  {
    id: "inv-cat-737",
    invoiceNumber: "INV-2026-0737",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 191281,
    taxTotal: 19128,
    grandTotal: 210409,
    currency: "USD",
    items: [
      { id: "ii-cat-737-1", description: "ERPForge Enterprise Module Billing #737", quantity: 4, unitPrice: 95640, taxRate: 0.1, amount: 191281 }
    ]
  },
  {
    id: "inv-cat-738",
    invoiceNumber: "INV-2026-0738",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 99507,
    taxTotal: 9950,
    grandTotal: 109457,
    currency: "USD",
    items: [
      { id: "ii-cat-738-1", description: "ERPForge Enterprise Module Billing #738", quantity: 5, unitPrice: 49753, taxRate: 0.1, amount: 99507 }
    ]
  },
  {
    id: "inv-cat-739",
    invoiceNumber: "INV-2026-0739",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 233907,
    taxTotal: 23390,
    grandTotal: 257297,
    currency: "USD",
    items: [
      { id: "ii-cat-739-1", description: "ERPForge Enterprise Module Billing #739", quantity: 7, unitPrice: 116953, taxRate: 0.1, amount: 233907 }
    ]
  },
  {
    id: "inv-cat-740",
    invoiceNumber: "INV-2026-0740",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 78629,
    taxTotal: 7862,
    grandTotal: 86491,
    currency: "USD",
    items: [
      { id: "ii-cat-740-1", description: "ERPForge Enterprise Module Billing #740", quantity: 7, unitPrice: 39314, taxRate: 0.1, amount: 78629 }
    ]
  },
  {
    id: "inv-cat-741",
    invoiceNumber: "INV-2026-0741",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 360623,
    taxTotal: 36062,
    grandTotal: 396685,
    currency: "USD",
    items: [
      { id: "ii-cat-741-1", description: "ERPForge Enterprise Module Billing #741", quantity: 5, unitPrice: 180311, taxRate: 0.1, amount: 360623 }
    ]
  },
  {
    id: "inv-cat-742",
    invoiceNumber: "INV-2026-0742",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 431526,
    taxTotal: 43152,
    grandTotal: 474678,
    currency: "USD",
    items: [
      { id: "ii-cat-742-1", description: "ERPForge Enterprise Module Billing #742", quantity: 10, unitPrice: 215763, taxRate: 0.1, amount: 431526 }
    ]
  },
  {
    id: "inv-cat-743",
    invoiceNumber: "INV-2026-0743",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 258071,
    taxTotal: 25807,
    grandTotal: 283878,
    currency: "USD",
    items: [
      { id: "ii-cat-743-1", description: "ERPForge Enterprise Module Billing #743", quantity: 6, unitPrice: 129035, taxRate: 0.1, amount: 258071 }
    ]
  },
  {
    id: "inv-cat-744",
    invoiceNumber: "INV-2026-0744",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 437692,
    taxTotal: 43769,
    grandTotal: 481461,
    currency: "USD",
    items: [
      { id: "ii-cat-744-1", description: "ERPForge Enterprise Module Billing #744", quantity: 10, unitPrice: 218846, taxRate: 0.1, amount: 437692 }
    ]
  },
  {
    id: "inv-cat-745",
    invoiceNumber: "INV-2026-0745",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 414366,
    taxTotal: 41436,
    grandTotal: 455802,
    currency: "USD",
    items: [
      { id: "ii-cat-745-1", description: "ERPForge Enterprise Module Billing #745", quantity: 10, unitPrice: 207183, taxRate: 0.1, amount: 414366 }
    ]
  },
  {
    id: "inv-cat-746",
    invoiceNumber: "INV-2026-0746",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 225032,
    taxTotal: 22503,
    grandTotal: 247535,
    currency: "USD",
    items: [
      { id: "ii-cat-746-1", description: "ERPForge Enterprise Module Billing #746", quantity: 9, unitPrice: 112516, taxRate: 0.1, amount: 225032 }
    ]
  },
  {
    id: "inv-cat-747",
    invoiceNumber: "INV-2026-0747",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 15469,
    taxTotal: 1546,
    grandTotal: 17015,
    currency: "USD",
    items: [
      { id: "ii-cat-747-1", description: "ERPForge Enterprise Module Billing #747", quantity: 1, unitPrice: 7734, taxRate: 0.1, amount: 15469 }
    ]
  },
  {
    id: "inv-cat-748",
    invoiceNumber: "INV-2026-0748",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 45504,
    taxTotal: 4550,
    grandTotal: 50054,
    currency: "USD",
    items: [
      { id: "ii-cat-748-1", description: "ERPForge Enterprise Module Billing #748", quantity: 5, unitPrice: 22752, taxRate: 0.1, amount: 45504 }
    ]
  },
  {
    id: "inv-cat-749",
    invoiceNumber: "INV-2026-0749",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 135527,
    taxTotal: 13552,
    grandTotal: 149079,
    currency: "USD",
    items: [
      { id: "ii-cat-749-1", description: "ERPForge Enterprise Module Billing #749", quantity: 9, unitPrice: 67763, taxRate: 0.1, amount: 135527 }
    ]
  },
  {
    id: "inv-cat-750",
    invoiceNumber: "INV-2026-0750",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 314320,
    taxTotal: 31432,
    grandTotal: 345752,
    currency: "USD",
    items: [
      { id: "ii-cat-750-1", description: "ERPForge Enterprise Module Billing #750", quantity: 8, unitPrice: 157160, taxRate: 0.1, amount: 314320 }
    ]
  },
  {
    id: "inv-cat-751",
    invoiceNumber: "INV-2026-0751",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 150792,
    taxTotal: 15079,
    grandTotal: 165871,
    currency: "USD",
    items: [
      { id: "ii-cat-751-1", description: "ERPForge Enterprise Module Billing #751", quantity: 8, unitPrice: 75396, taxRate: 0.1, amount: 150792 }
    ]
  },
  {
    id: "inv-cat-752",
    invoiceNumber: "INV-2026-0752",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 353959,
    taxTotal: 35395,
    grandTotal: 389354,
    currency: "USD",
    items: [
      { id: "ii-cat-752-1", description: "ERPForge Enterprise Module Billing #752", quantity: 8, unitPrice: 176979, taxRate: 0.1, amount: 353959 }
    ]
  },
  {
    id: "inv-cat-753",
    invoiceNumber: "INV-2026-0753",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 382021,
    taxTotal: 38202,
    grandTotal: 420223,
    currency: "USD",
    items: [
      { id: "ii-cat-753-1", description: "ERPForge Enterprise Module Billing #753", quantity: 10, unitPrice: 191010, taxRate: 0.1, amount: 382021 }
    ]
  },
  {
    id: "inv-cat-754",
    invoiceNumber: "INV-2026-0754",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 250573,
    taxTotal: 25057,
    grandTotal: 275630,
    currency: "USD",
    items: [
      { id: "ii-cat-754-1", description: "ERPForge Enterprise Module Billing #754", quantity: 3, unitPrice: 125286, taxRate: 0.1, amount: 250573 }
    ]
  },
  {
    id: "inv-cat-755",
    invoiceNumber: "INV-2026-0755",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 42451,
    taxTotal: 4245,
    grandTotal: 46696,
    currency: "USD",
    items: [
      { id: "ii-cat-755-1", description: "ERPForge Enterprise Module Billing #755", quantity: 3, unitPrice: 21225, taxRate: 0.1, amount: 42451 }
    ]
  },
  {
    id: "inv-cat-756",
    invoiceNumber: "INV-2026-0756",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 262231,
    taxTotal: 26223,
    grandTotal: 288454,
    currency: "USD",
    items: [
      { id: "ii-cat-756-1", description: "ERPForge Enterprise Module Billing #756", quantity: 4, unitPrice: 131115, taxRate: 0.1, amount: 262231 }
    ]
  },
  {
    id: "inv-cat-757",
    invoiceNumber: "INV-2026-0757",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 123752,
    taxTotal: 12375,
    grandTotal: 136127,
    currency: "USD",
    items: [
      { id: "ii-cat-757-1", description: "ERPForge Enterprise Module Billing #757", quantity: 7, unitPrice: 61876, taxRate: 0.1, amount: 123752 }
    ]
  },
  {
    id: "inv-cat-758",
    invoiceNumber: "INV-2026-0758",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 122650,
    taxTotal: 12265,
    grandTotal: 134915,
    currency: "USD",
    items: [
      { id: "ii-cat-758-1", description: "ERPForge Enterprise Module Billing #758", quantity: 1, unitPrice: 61325, taxRate: 0.1, amount: 122650 }
    ]
  },
  {
    id: "inv-cat-759",
    invoiceNumber: "INV-2026-0759",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 377004,
    taxTotal: 37700,
    grandTotal: 414704,
    currency: "USD",
    items: [
      { id: "ii-cat-759-1", description: "ERPForge Enterprise Module Billing #759", quantity: 10, unitPrice: 188502, taxRate: 0.1, amount: 377004 }
    ]
  },
  {
    id: "inv-cat-760",
    invoiceNumber: "INV-2026-0760",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 386656,
    taxTotal: 38665,
    grandTotal: 425321,
    currency: "USD",
    items: [
      { id: "ii-cat-760-1", description: "ERPForge Enterprise Module Billing #760", quantity: 9, unitPrice: 193328, taxRate: 0.1, amount: 386656 }
    ]
  },
  {
    id: "inv-cat-761",
    invoiceNumber: "INV-2026-0761",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 104644,
    taxTotal: 10464,
    grandTotal: 115108,
    currency: "USD",
    items: [
      { id: "ii-cat-761-1", description: "ERPForge Enterprise Module Billing #761", quantity: 7, unitPrice: 52322, taxRate: 0.1, amount: 104644 }
    ]
  },
  {
    id: "inv-cat-762",
    invoiceNumber: "INV-2026-0762",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 257647,
    taxTotal: 25764,
    grandTotal: 283411,
    currency: "USD",
    items: [
      { id: "ii-cat-762-1", description: "ERPForge Enterprise Module Billing #762", quantity: 2, unitPrice: 128823, taxRate: 0.1, amount: 257647 }
    ]
  },
  {
    id: "inv-cat-763",
    invoiceNumber: "INV-2026-0763",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 95301,
    taxTotal: 9530,
    grandTotal: 104831,
    currency: "USD",
    items: [
      { id: "ii-cat-763-1", description: "ERPForge Enterprise Module Billing #763", quantity: 10, unitPrice: 47650, taxRate: 0.1, amount: 95301 }
    ]
  },
  {
    id: "inv-cat-764",
    invoiceNumber: "INV-2026-0764",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 121879,
    taxTotal: 12187,
    grandTotal: 134066,
    currency: "USD",
    items: [
      { id: "ii-cat-764-1", description: "ERPForge Enterprise Module Billing #764", quantity: 2, unitPrice: 60939, taxRate: 0.1, amount: 121879 }
    ]
  },
  {
    id: "inv-cat-765",
    invoiceNumber: "INV-2026-0765",
    customerId: "cust-6",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 31801,
    taxTotal: 3180,
    grandTotal: 34981,
    currency: "USD",
    items: [
      { id: "ii-cat-765-1", description: "ERPForge Enterprise Module Billing #765", quantity: 4, unitPrice: 15900, taxRate: 0.1, amount: 31801 }
    ]
  },
  {
    id: "inv-cat-766",
    invoiceNumber: "INV-2026-0766",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 298031,
    taxTotal: 29803,
    grandTotal: 327834,
    currency: "USD",
    items: [
      { id: "ii-cat-766-1", description: "ERPForge Enterprise Module Billing #766", quantity: 1, unitPrice: 149015, taxRate: 0.1, amount: 298031 }
    ]
  },
  {
    id: "inv-cat-767",
    invoiceNumber: "INV-2026-0767",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 309338,
    taxTotal: 30933,
    grandTotal: 340271,
    currency: "USD",
    items: [
      { id: "ii-cat-767-1", description: "ERPForge Enterprise Module Billing #767", quantity: 9, unitPrice: 154669, taxRate: 0.1, amount: 309338 }
    ]
  },
  {
    id: "inv-cat-768",
    invoiceNumber: "INV-2026-0768",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 484743,
    taxTotal: 48474,
    grandTotal: 533217,
    currency: "USD",
    items: [
      { id: "ii-cat-768-1", description: "ERPForge Enterprise Module Billing #768", quantity: 3, unitPrice: 242371, taxRate: 0.1, amount: 484743 }
    ]
  },
  {
    id: "inv-cat-769",
    invoiceNumber: "INV-2026-0769",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 35056,
    taxTotal: 3505,
    grandTotal: 38561,
    currency: "USD",
    items: [
      { id: "ii-cat-769-1", description: "ERPForge Enterprise Module Billing #769", quantity: 7, unitPrice: 17528, taxRate: 0.1, amount: 35056 }
    ]
  },
  {
    id: "inv-cat-770",
    invoiceNumber: "INV-2026-0770",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 286173,
    taxTotal: 28617,
    grandTotal: 314790,
    currency: "USD",
    items: [
      { id: "ii-cat-770-1", description: "ERPForge Enterprise Module Billing #770", quantity: 10, unitPrice: 143086, taxRate: 0.1, amount: 286173 }
    ]
  },
  {
    id: "inv-cat-771",
    invoiceNumber: "INV-2026-0771",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 16806,
    taxTotal: 1680,
    grandTotal: 18486,
    currency: "USD",
    items: [
      { id: "ii-cat-771-1", description: "ERPForge Enterprise Module Billing #771", quantity: 4, unitPrice: 8403, taxRate: 0.1, amount: 16806 }
    ]
  },
  {
    id: "inv-cat-772",
    invoiceNumber: "INV-2026-0772",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 377228,
    taxTotal: 37722,
    grandTotal: 414950,
    currency: "USD",
    items: [
      { id: "ii-cat-772-1", description: "ERPForge Enterprise Module Billing #772", quantity: 2, unitPrice: 188614, taxRate: 0.1, amount: 377228 }
    ]
  },
  {
    id: "inv-cat-773",
    invoiceNumber: "INV-2026-0773",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 351604,
    taxTotal: 35160,
    grandTotal: 386764,
    currency: "USD",
    items: [
      { id: "ii-cat-773-1", description: "ERPForge Enterprise Module Billing #773", quantity: 1, unitPrice: 175802, taxRate: 0.1, amount: 351604 }
    ]
  },
  {
    id: "inv-cat-774",
    invoiceNumber: "INV-2026-0774",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 295475,
    taxTotal: 29547,
    grandTotal: 325022,
    currency: "USD",
    items: [
      { id: "ii-cat-774-1", description: "ERPForge Enterprise Module Billing #774", quantity: 8, unitPrice: 147737, taxRate: 0.1, amount: 295475 }
    ]
  },
  {
    id: "inv-cat-775",
    invoiceNumber: "INV-2026-0775",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 291442,
    taxTotal: 29144,
    grandTotal: 320586,
    currency: "USD",
    items: [
      { id: "ii-cat-775-1", description: "ERPForge Enterprise Module Billing #775", quantity: 8, unitPrice: 145721, taxRate: 0.1, amount: 291442 }
    ]
  },
  {
    id: "inv-cat-776",
    invoiceNumber: "INV-2026-0776",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 377339,
    taxTotal: 37733,
    grandTotal: 415072,
    currency: "USD",
    items: [
      { id: "ii-cat-776-1", description: "ERPForge Enterprise Module Billing #776", quantity: 10, unitPrice: 188669, taxRate: 0.1, amount: 377339 }
    ]
  },
  {
    id: "inv-cat-777",
    invoiceNumber: "INV-2026-0777",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 223242,
    taxTotal: 22324,
    grandTotal: 245566,
    currency: "USD",
    items: [
      { id: "ii-cat-777-1", description: "ERPForge Enterprise Module Billing #777", quantity: 3, unitPrice: 111621, taxRate: 0.1, amount: 223242 }
    ]
  },
  {
    id: "inv-cat-778",
    invoiceNumber: "INV-2026-0778",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 192886,
    taxTotal: 19288,
    grandTotal: 212174,
    currency: "USD",
    items: [
      { id: "ii-cat-778-1", description: "ERPForge Enterprise Module Billing #778", quantity: 8, unitPrice: 96443, taxRate: 0.1, amount: 192886 }
    ]
  },
  {
    id: "inv-cat-779",
    invoiceNumber: "INV-2026-0779",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 189448,
    taxTotal: 18944,
    grandTotal: 208392,
    currency: "USD",
    items: [
      { id: "ii-cat-779-1", description: "ERPForge Enterprise Module Billing #779", quantity: 10, unitPrice: 94724, taxRate: 0.1, amount: 189448 }
    ]
  },
  {
    id: "inv-cat-780",
    invoiceNumber: "INV-2026-0780",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 109486,
    taxTotal: 10948,
    grandTotal: 120434,
    currency: "USD",
    items: [
      { id: "ii-cat-780-1", description: "ERPForge Enterprise Module Billing #780", quantity: 2, unitPrice: 54743, taxRate: 0.1, amount: 109486 }
    ]
  },
  {
    id: "inv-cat-781",
    invoiceNumber: "INV-2026-0781",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 273305,
    taxTotal: 27330,
    grandTotal: 300635,
    currency: "USD",
    items: [
      { id: "ii-cat-781-1", description: "ERPForge Enterprise Module Billing #781", quantity: 3, unitPrice: 136652, taxRate: 0.1, amount: 273305 }
    ]
  },
  {
    id: "inv-cat-782",
    invoiceNumber: "INV-2026-0782",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 430255,
    taxTotal: 43025,
    grandTotal: 473280,
    currency: "USD",
    items: [
      { id: "ii-cat-782-1", description: "ERPForge Enterprise Module Billing #782", quantity: 10, unitPrice: 215127, taxRate: 0.1, amount: 430255 }
    ]
  },
  {
    id: "inv-cat-783",
    invoiceNumber: "INV-2026-0783",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 419885,
    taxTotal: 41988,
    grandTotal: 461873,
    currency: "USD",
    items: [
      { id: "ii-cat-783-1", description: "ERPForge Enterprise Module Billing #783", quantity: 10, unitPrice: 209942, taxRate: 0.1, amount: 419885 }
    ]
  },
  {
    id: "inv-cat-784",
    invoiceNumber: "INV-2026-0784",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 26179,
    taxTotal: 2617,
    grandTotal: 28796,
    currency: "USD",
    items: [
      { id: "ii-cat-784-1", description: "ERPForge Enterprise Module Billing #784", quantity: 4, unitPrice: 13089, taxRate: 0.1, amount: 26179 }
    ]
  },
  {
    id: "inv-cat-785",
    invoiceNumber: "INV-2026-0785",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 159938,
    taxTotal: 15993,
    grandTotal: 175931,
    currency: "USD",
    items: [
      { id: "ii-cat-785-1", description: "ERPForge Enterprise Module Billing #785", quantity: 10, unitPrice: 79969, taxRate: 0.1, amount: 159938 }
    ]
  },
  {
    id: "inv-cat-786",
    invoiceNumber: "INV-2026-0786",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 368688,
    taxTotal: 36868,
    grandTotal: 405556,
    currency: "USD",
    items: [
      { id: "ii-cat-786-1", description: "ERPForge Enterprise Module Billing #786", quantity: 9, unitPrice: 184344, taxRate: 0.1, amount: 368688 }
    ]
  },
  {
    id: "inv-cat-787",
    invoiceNumber: "INV-2026-0787",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 108076,
    taxTotal: 10807,
    grandTotal: 118883,
    currency: "USD",
    items: [
      { id: "ii-cat-787-1", description: "ERPForge Enterprise Module Billing #787", quantity: 4, unitPrice: 54038, taxRate: 0.1, amount: 108076 }
    ]
  },
  {
    id: "inv-cat-788",
    invoiceNumber: "INV-2026-0788",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 463076,
    taxTotal: 46307,
    grandTotal: 509383,
    currency: "USD",
    items: [
      { id: "ii-cat-788-1", description: "ERPForge Enterprise Module Billing #788", quantity: 1, unitPrice: 231538, taxRate: 0.1, amount: 463076 }
    ]
  },
  {
    id: "inv-cat-789",
    invoiceNumber: "INV-2026-0789",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 364492,
    taxTotal: 36449,
    grandTotal: 400941,
    currency: "USD",
    items: [
      { id: "ii-cat-789-1", description: "ERPForge Enterprise Module Billing #789", quantity: 2, unitPrice: 182246, taxRate: 0.1, amount: 364492 }
    ]
  },
  {
    id: "inv-cat-790",
    invoiceNumber: "INV-2026-0790",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 256266,
    taxTotal: 25626,
    grandTotal: 281892,
    currency: "USD",
    items: [
      { id: "ii-cat-790-1", description: "ERPForge Enterprise Module Billing #790", quantity: 9, unitPrice: 128133, taxRate: 0.1, amount: 256266 }
    ]
  },
  {
    id: "inv-cat-791",
    invoiceNumber: "INV-2026-0791",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 228665,
    taxTotal: 22866,
    grandTotal: 251531,
    currency: "USD",
    items: [
      { id: "ii-cat-791-1", description: "ERPForge Enterprise Module Billing #791", quantity: 5, unitPrice: 114332, taxRate: 0.1, amount: 228665 }
    ]
  },
  {
    id: "inv-cat-792",
    invoiceNumber: "INV-2026-0792",
    customerId: "cust-3",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 118092,
    taxTotal: 11809,
    grandTotal: 129901,
    currency: "USD",
    items: [
      { id: "ii-cat-792-1", description: "ERPForge Enterprise Module Billing #792", quantity: 9, unitPrice: 59046, taxRate: 0.1, amount: 118092 }
    ]
  },
  {
    id: "inv-cat-793",
    invoiceNumber: "INV-2026-0793",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 475115,
    taxTotal: 47511,
    grandTotal: 522626,
    currency: "USD",
    items: [
      { id: "ii-cat-793-1", description: "ERPForge Enterprise Module Billing #793", quantity: 3, unitPrice: 237557, taxRate: 0.1, amount: 475115 }
    ]
  },
  {
    id: "inv-cat-794",
    invoiceNumber: "INV-2026-0794",
    customerId: "cust-5",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 337577,
    taxTotal: 33757,
    grandTotal: 371334,
    currency: "USD",
    items: [
      { id: "ii-cat-794-1", description: "ERPForge Enterprise Module Billing #794", quantity: 10, unitPrice: 168788, taxRate: 0.1, amount: 337577 }
    ]
  },
  {
    id: "inv-cat-795",
    invoiceNumber: "INV-2026-0795",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 339695,
    taxTotal: 33969,
    grandTotal: 373664,
    currency: "USD",
    items: [
      { id: "ii-cat-795-1", description: "ERPForge Enterprise Module Billing #795", quantity: 4, unitPrice: 169847, taxRate: 0.1, amount: 339695 }
    ]
  },
  {
    id: "inv-cat-796",
    invoiceNumber: "INV-2026-0796",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 495118,
    taxTotal: 49511,
    grandTotal: 544629,
    currency: "USD",
    items: [
      { id: "ii-cat-796-1", description: "ERPForge Enterprise Module Billing #796", quantity: 6, unitPrice: 247559, taxRate: 0.1, amount: 495118 }
    ]
  },
  {
    id: "inv-cat-797",
    invoiceNumber: "INV-2026-0797",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 395280,
    taxTotal: 39528,
    grandTotal: 434808,
    currency: "USD",
    items: [
      { id: "ii-cat-797-1", description: "ERPForge Enterprise Module Billing #797", quantity: 6, unitPrice: 197640, taxRate: 0.1, amount: 395280 }
    ]
  },
  {
    id: "inv-cat-798",
    invoiceNumber: "INV-2026-0798",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 427814,
    taxTotal: 42781,
    grandTotal: 470595,
    currency: "USD",
    items: [
      { id: "ii-cat-798-1", description: "ERPForge Enterprise Module Billing #798", quantity: 3, unitPrice: 213907, taxRate: 0.1, amount: 427814 }
    ]
  },
  {
    id: "inv-cat-799",
    invoiceNumber: "INV-2026-0799",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 123428,
    taxTotal: 12342,
    grandTotal: 135770,
    currency: "USD",
    items: [
      { id: "ii-cat-799-1", description: "ERPForge Enterprise Module Billing #799", quantity: 3, unitPrice: 61714, taxRate: 0.1, amount: 123428 }
    ]
  },
  {
    id: "inv-cat-800",
    invoiceNumber: "INV-2026-0800",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 460889,
    taxTotal: 46088,
    grandTotal: 506977,
    currency: "USD",
    items: [
      { id: "ii-cat-800-1", description: "ERPForge Enterprise Module Billing #800", quantity: 2, unitPrice: 230444, taxRate: 0.1, amount: 460889 }
    ]
  },
  {
    id: "inv-cat-801",
    invoiceNumber: "INV-2026-0801",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 28074,
    taxTotal: 2807,
    grandTotal: 30881,
    currency: "USD",
    items: [
      { id: "ii-cat-801-1", description: "ERPForge Enterprise Module Billing #801", quantity: 7, unitPrice: 14037, taxRate: 0.1, amount: 28074 }
    ]
  },
  {
    id: "inv-cat-802",
    invoiceNumber: "INV-2026-0802",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 274033,
    taxTotal: 27403,
    grandTotal: 301436,
    currency: "USD",
    items: [
      { id: "ii-cat-802-1", description: "ERPForge Enterprise Module Billing #802", quantity: 4, unitPrice: 137016, taxRate: 0.1, amount: 274033 }
    ]
  },
  {
    id: "inv-cat-803",
    invoiceNumber: "INV-2026-0803",
    customerId: "cust-4",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 497954,
    taxTotal: 49795,
    grandTotal: 547749,
    currency: "USD",
    items: [
      { id: "ii-cat-803-1", description: "ERPForge Enterprise Module Billing #803", quantity: 9, unitPrice: 248977, taxRate: 0.1, amount: 497954 }
    ]
  },
  {
    id: "inv-cat-804",
    invoiceNumber: "INV-2026-0804",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 127211,
    taxTotal: 12721,
    grandTotal: 139932,
    currency: "USD",
    items: [
      { id: "ii-cat-804-1", description: "ERPForge Enterprise Module Billing #804", quantity: 1, unitPrice: 63605, taxRate: 0.1, amount: 127211 }
    ]
  },
  {
    id: "inv-cat-805",
    invoiceNumber: "INV-2026-0805",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 21022,
    taxTotal: 2102,
    grandTotal: 23124,
    currency: "USD",
    items: [
      { id: "ii-cat-805-1", description: "ERPForge Enterprise Module Billing #805", quantity: 8, unitPrice: 10511, taxRate: 0.1, amount: 21022 }
    ]
  },
  {
    id: "inv-cat-806",
    invoiceNumber: "INV-2026-0806",
    customerId: "cust-7",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 353108,
    taxTotal: 35310,
    grandTotal: 388418,
    currency: "USD",
    items: [
      { id: "ii-cat-806-1", description: "ERPForge Enterprise Module Billing #806", quantity: 9, unitPrice: 176554, taxRate: 0.1, amount: 353108 }
    ]
  },
  {
    id: "inv-cat-807",
    invoiceNumber: "INV-2026-0807",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 303716,
    taxTotal: 30371,
    grandTotal: 334087,
    currency: "USD",
    items: [
      { id: "ii-cat-807-1", description: "ERPForge Enterprise Module Billing #807", quantity: 2, unitPrice: 151858, taxRate: 0.1, amount: 303716 }
    ]
  },
  {
    id: "inv-cat-808",
    invoiceNumber: "INV-2026-0808",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 219409,
    taxTotal: 21940,
    grandTotal: 241349,
    currency: "USD",
    items: [
      { id: "ii-cat-808-1", description: "ERPForge Enterprise Module Billing #808", quantity: 9, unitPrice: 109704, taxRate: 0.1, amount: 219409 }
    ]
  },
  {
    id: "inv-cat-809",
    invoiceNumber: "INV-2026-0809",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 102355,
    taxTotal: 10235,
    grandTotal: 112590,
    currency: "USD",
    items: [
      { id: "ii-cat-809-1", description: "ERPForge Enterprise Module Billing #809", quantity: 4, unitPrice: 51177, taxRate: 0.1, amount: 102355 }
    ]
  },
  {
    id: "inv-cat-810",
    invoiceNumber: "INV-2026-0810",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 415834,
    taxTotal: 41583,
    grandTotal: 457417,
    currency: "USD",
    items: [
      { id: "ii-cat-810-1", description: "ERPForge Enterprise Module Billing #810", quantity: 4, unitPrice: 207917, taxRate: 0.1, amount: 415834 }
    ]
  },
  {
    id: "inv-cat-811",
    invoiceNumber: "INV-2026-0811",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 156781,
    taxTotal: 15678,
    grandTotal: 172459,
    currency: "USD",
    items: [
      { id: "ii-cat-811-1", description: "ERPForge Enterprise Module Billing #811", quantity: 4, unitPrice: 78390, taxRate: 0.1, amount: 156781 }
    ]
  },
  {
    id: "inv-cat-812",
    invoiceNumber: "INV-2026-0812",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 228973,
    taxTotal: 22897,
    grandTotal: 251870,
    currency: "USD",
    items: [
      { id: "ii-cat-812-1", description: "ERPForge Enterprise Module Billing #812", quantity: 9, unitPrice: 114486, taxRate: 0.1, amount: 228973 }
    ]
  },
  {
    id: "inv-cat-813",
    invoiceNumber: "INV-2026-0813",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 74555,
    taxTotal: 7455,
    grandTotal: 82010,
    currency: "USD",
    items: [
      { id: "ii-cat-813-1", description: "ERPForge Enterprise Module Billing #813", quantity: 3, unitPrice: 37277, taxRate: 0.1, amount: 74555 }
    ]
  },
  {
    id: "inv-cat-814",
    invoiceNumber: "INV-2026-0814",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 350985,
    taxTotal: 35098,
    grandTotal: 386083,
    currency: "USD",
    items: [
      { id: "ii-cat-814-1", description: "ERPForge Enterprise Module Billing #814", quantity: 4, unitPrice: 175492, taxRate: 0.1, amount: 350985 }
    ]
  },
  {
    id: "inv-cat-815",
    invoiceNumber: "INV-2026-0815",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 48243,
    taxTotal: 4824,
    grandTotal: 53067,
    currency: "USD",
    items: [
      { id: "ii-cat-815-1", description: "ERPForge Enterprise Module Billing #815", quantity: 5, unitPrice: 24121, taxRate: 0.1, amount: 48243 }
    ]
  },
  {
    id: "inv-cat-816",
    invoiceNumber: "INV-2026-0816",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 212629,
    taxTotal: 21262,
    grandTotal: 233891,
    currency: "USD",
    items: [
      { id: "ii-cat-816-1", description: "ERPForge Enterprise Module Billing #816", quantity: 9, unitPrice: 106314, taxRate: 0.1, amount: 212629 }
    ]
  },
  {
    id: "inv-cat-817",
    invoiceNumber: "INV-2026-0817",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 407542,
    taxTotal: 40754,
    grandTotal: 448296,
    currency: "USD",
    items: [
      { id: "ii-cat-817-1", description: "ERPForge Enterprise Module Billing #817", quantity: 8, unitPrice: 203771, taxRate: 0.1, amount: 407542 }
    ]
  },
  {
    id: "inv-cat-818",
    invoiceNumber: "INV-2026-0818",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 43126,
    taxTotal: 4312,
    grandTotal: 47438,
    currency: "USD",
    items: [
      { id: "ii-cat-818-1", description: "ERPForge Enterprise Module Billing #818", quantity: 3, unitPrice: 21563, taxRate: 0.1, amount: 43126 }
    ]
  },
  {
    id: "inv-cat-819",
    invoiceNumber: "INV-2026-0819",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 460015,
    taxTotal: 46001,
    grandTotal: 506016,
    currency: "USD",
    items: [
      { id: "ii-cat-819-1", description: "ERPForge Enterprise Module Billing #819", quantity: 9, unitPrice: 230007, taxRate: 0.1, amount: 460015 }
    ]
  },
  {
    id: "inv-cat-820",
    invoiceNumber: "INV-2026-0820",
    customerId: "cust-1",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 272086,
    taxTotal: 27208,
    grandTotal: 299294,
    currency: "USD",
    items: [
      { id: "ii-cat-820-1", description: "ERPForge Enterprise Module Billing #820", quantity: 1, unitPrice: 136043, taxRate: 0.1, amount: 272086 }
    ]
  },
  {
    id: "inv-cat-821",
    invoiceNumber: "INV-2026-0821",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 123292,
    taxTotal: 12329,
    grandTotal: 135621,
    currency: "USD",
    items: [
      { id: "ii-cat-821-1", description: "ERPForge Enterprise Module Billing #821", quantity: 1, unitPrice: 61646, taxRate: 0.1, amount: 123292 }
    ]
  },
  {
    id: "inv-cat-822",
    invoiceNumber: "INV-2026-0822",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 158343,
    taxTotal: 15834,
    grandTotal: 174177,
    currency: "USD",
    items: [
      { id: "ii-cat-822-1", description: "ERPForge Enterprise Module Billing #822", quantity: 8, unitPrice: 79171, taxRate: 0.1, amount: 158343 }
    ]
  },
  {
    id: "inv-cat-823",
    invoiceNumber: "INV-2026-0823",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 64357,
    taxTotal: 6435,
    grandTotal: 70792,
    currency: "USD",
    items: [
      { id: "ii-cat-823-1", description: "ERPForge Enterprise Module Billing #823", quantity: 9, unitPrice: 32178, taxRate: 0.1, amount: 64357 }
    ]
  },
  {
    id: "inv-cat-824",
    invoiceNumber: "INV-2026-0824",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 461308,
    taxTotal: 46130,
    grandTotal: 507438,
    currency: "USD",
    items: [
      { id: "ii-cat-824-1", description: "ERPForge Enterprise Module Billing #824", quantity: 4, unitPrice: 230654, taxRate: 0.1, amount: 461308 }
    ]
  },
  {
    id: "inv-cat-825",
    invoiceNumber: "INV-2026-0825",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 73614,
    taxTotal: 7361,
    grandTotal: 80975,
    currency: "USD",
    items: [
      { id: "ii-cat-825-1", description: "ERPForge Enterprise Module Billing #825", quantity: 6, unitPrice: 36807, taxRate: 0.1, amount: 73614 }
    ]
  },
  {
    id: "inv-cat-826",
    invoiceNumber: "INV-2026-0826",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 77730,
    taxTotal: 7773,
    grandTotal: 85503,
    currency: "USD",
    items: [
      { id: "ii-cat-826-1", description: "ERPForge Enterprise Module Billing #826", quantity: 6, unitPrice: 38865, taxRate: 0.1, amount: 77730 }
    ]
  },
  {
    id: "inv-cat-827",
    invoiceNumber: "INV-2026-0827",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 360362,
    taxTotal: 36036,
    grandTotal: 396398,
    currency: "USD",
    items: [
      { id: "ii-cat-827-1", description: "ERPForge Enterprise Module Billing #827", quantity: 1, unitPrice: 180181, taxRate: 0.1, amount: 360362 }
    ]
  },
  {
    id: "inv-cat-828",
    invoiceNumber: "INV-2026-0828",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 292134,
    taxTotal: 29213,
    grandTotal: 321347,
    currency: "USD",
    items: [
      { id: "ii-cat-828-1", description: "ERPForge Enterprise Module Billing #828", quantity: 5, unitPrice: 146067, taxRate: 0.1, amount: 292134 }
    ]
  },
  {
    id: "inv-cat-829",
    invoiceNumber: "INV-2026-0829",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 224783,
    taxTotal: 22478,
    grandTotal: 247261,
    currency: "USD",
    items: [
      { id: "ii-cat-829-1", description: "ERPForge Enterprise Module Billing #829", quantity: 8, unitPrice: 112391, taxRate: 0.1, amount: 224783 }
    ]
  },
  {
    id: "inv-cat-830",
    invoiceNumber: "INV-2026-0830",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 137317,
    taxTotal: 13731,
    grandTotal: 151048,
    currency: "USD",
    items: [
      { id: "ii-cat-830-1", description: "ERPForge Enterprise Module Billing #830", quantity: 2, unitPrice: 68658, taxRate: 0.1, amount: 137317 }
    ]
  },
  {
    id: "inv-cat-831",
    invoiceNumber: "INV-2026-0831",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 250225,
    taxTotal: 25022,
    grandTotal: 275247,
    currency: "USD",
    items: [
      { id: "ii-cat-831-1", description: "ERPForge Enterprise Module Billing #831", quantity: 8, unitPrice: 125112, taxRate: 0.1, amount: 250225 }
    ]
  },
  {
    id: "inv-cat-832",
    invoiceNumber: "INV-2026-0832",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 125364,
    taxTotal: 12536,
    grandTotal: 137900,
    currency: "USD",
    items: [
      { id: "ii-cat-832-1", description: "ERPForge Enterprise Module Billing #832", quantity: 7, unitPrice: 62682, taxRate: 0.1, amount: 125364 }
    ]
  },
  {
    id: "inv-cat-833",
    invoiceNumber: "INV-2026-0833",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 207226,
    taxTotal: 20722,
    grandTotal: 227948,
    currency: "USD",
    items: [
      { id: "ii-cat-833-1", description: "ERPForge Enterprise Module Billing #833", quantity: 9, unitPrice: 103613, taxRate: 0.1, amount: 207226 }
    ]
  },
  {
    id: "inv-cat-834",
    invoiceNumber: "INV-2026-0834",
    customerId: "cust-5",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 463410,
    taxTotal: 46341,
    grandTotal: 509751,
    currency: "USD",
    items: [
      { id: "ii-cat-834-1", description: "ERPForge Enterprise Module Billing #834", quantity: 9, unitPrice: 231705, taxRate: 0.1, amount: 463410 }
    ]
  },
  {
    id: "inv-cat-835",
    invoiceNumber: "INV-2026-0835",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 326607,
    taxTotal: 32660,
    grandTotal: 359267,
    currency: "USD",
    items: [
      { id: "ii-cat-835-1", description: "ERPForge Enterprise Module Billing #835", quantity: 9, unitPrice: 163303, taxRate: 0.1, amount: 326607 }
    ]
  },
  {
    id: "inv-cat-836",
    invoiceNumber: "INV-2026-0836",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 309716,
    taxTotal: 30971,
    grandTotal: 340687,
    currency: "USD",
    items: [
      { id: "ii-cat-836-1", description: "ERPForge Enterprise Module Billing #836", quantity: 3, unitPrice: 154858, taxRate: 0.1, amount: 309716 }
    ]
  },
  {
    id: "inv-cat-837",
    invoiceNumber: "INV-2026-0837",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 241009,
    taxTotal: 24100,
    grandTotal: 265109,
    currency: "USD",
    items: [
      { id: "ii-cat-837-1", description: "ERPForge Enterprise Module Billing #837", quantity: 10, unitPrice: 120504, taxRate: 0.1, amount: 241009 }
    ]
  },
  {
    id: "inv-cat-838",
    invoiceNumber: "INV-2026-0838",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 322399,
    taxTotal: 32239,
    grandTotal: 354638,
    currency: "USD",
    items: [
      { id: "ii-cat-838-1", description: "ERPForge Enterprise Module Billing #838", quantity: 4, unitPrice: 161199, taxRate: 0.1, amount: 322399 }
    ]
  },
  {
    id: "inv-cat-839",
    invoiceNumber: "INV-2026-0839",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 82417,
    taxTotal: 8241,
    grandTotal: 90658,
    currency: "USD",
    items: [
      { id: "ii-cat-839-1", description: "ERPForge Enterprise Module Billing #839", quantity: 1, unitPrice: 41208, taxRate: 0.1, amount: 82417 }
    ]
  },
  {
    id: "inv-cat-840",
    invoiceNumber: "INV-2026-0840",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 473936,
    taxTotal: 47393,
    grandTotal: 521329,
    currency: "USD",
    items: [
      { id: "ii-cat-840-1", description: "ERPForge Enterprise Module Billing #840", quantity: 10, unitPrice: 236968, taxRate: 0.1, amount: 473936 }
    ]
  },
  {
    id: "inv-cat-841",
    invoiceNumber: "INV-2026-0841",
    customerId: "cust-2",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 216794,
    taxTotal: 21679,
    grandTotal: 238473,
    currency: "USD",
    items: [
      { id: "ii-cat-841-1", description: "ERPForge Enterprise Module Billing #841", quantity: 7, unitPrice: 108397, taxRate: 0.1, amount: 216794 }
    ]
  },
  {
    id: "inv-cat-842",
    invoiceNumber: "INV-2026-0842",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 391130,
    taxTotal: 39113,
    grandTotal: 430243,
    currency: "USD",
    items: [
      { id: "ii-cat-842-1", description: "ERPForge Enterprise Module Billing #842", quantity: 8, unitPrice: 195565, taxRate: 0.1, amount: 391130 }
    ]
  },
  {
    id: "inv-cat-843",
    invoiceNumber: "INV-2026-0843",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 443356,
    taxTotal: 44335,
    grandTotal: 487691,
    currency: "USD",
    items: [
      { id: "ii-cat-843-1", description: "ERPForge Enterprise Module Billing #843", quantity: 9, unitPrice: 221678, taxRate: 0.1, amount: 443356 }
    ]
  },
  {
    id: "inv-cat-844",
    invoiceNumber: "INV-2026-0844",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 488266,
    taxTotal: 48826,
    grandTotal: 537092,
    currency: "USD",
    items: [
      { id: "ii-cat-844-1", description: "ERPForge Enterprise Module Billing #844", quantity: 10, unitPrice: 244133, taxRate: 0.1, amount: 488266 }
    ]
  },
  {
    id: "inv-cat-845",
    invoiceNumber: "INV-2026-0845",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 63116,
    taxTotal: 6311,
    grandTotal: 69427,
    currency: "USD",
    items: [
      { id: "ii-cat-845-1", description: "ERPForge Enterprise Module Billing #845", quantity: 4, unitPrice: 31558, taxRate: 0.1, amount: 63116 }
    ]
  },
  {
    id: "inv-cat-846",
    invoiceNumber: "INV-2026-0846",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 258977,
    taxTotal: 25897,
    grandTotal: 284874,
    currency: "USD",
    items: [
      { id: "ii-cat-846-1", description: "ERPForge Enterprise Module Billing #846", quantity: 3, unitPrice: 129488, taxRate: 0.1, amount: 258977 }
    ]
  },
  {
    id: "inv-cat-847",
    invoiceNumber: "INV-2026-0847",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 192858,
    taxTotal: 19285,
    grandTotal: 212143,
    currency: "USD",
    items: [
      { id: "ii-cat-847-1", description: "ERPForge Enterprise Module Billing #847", quantity: 4, unitPrice: 96429, taxRate: 0.1, amount: 192858 }
    ]
  },
  {
    id: "inv-cat-848",
    invoiceNumber: "INV-2026-0848",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 260755,
    taxTotal: 26075,
    grandTotal: 286830,
    currency: "USD",
    items: [
      { id: "ii-cat-848-1", description: "ERPForge Enterprise Module Billing #848", quantity: 5, unitPrice: 130377, taxRate: 0.1, amount: 260755 }
    ]
  },
  {
    id: "inv-cat-849",
    invoiceNumber: "INV-2026-0849",
    customerId: "cust-10",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 497040,
    taxTotal: 49704,
    grandTotal: 546744,
    currency: "USD",
    items: [
      { id: "ii-cat-849-1", description: "ERPForge Enterprise Module Billing #849", quantity: 8, unitPrice: 248520, taxRate: 0.1, amount: 497040 }
    ]
  },
  {
    id: "inv-cat-850",
    invoiceNumber: "INV-2026-0850",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 74483,
    taxTotal: 7448,
    grandTotal: 81931,
    currency: "USD",
    items: [
      { id: "ii-cat-850-1", description: "ERPForge Enterprise Module Billing #850", quantity: 3, unitPrice: 37241, taxRate: 0.1, amount: 74483 }
    ]
  },
  {
    id: "inv-cat-851",
    invoiceNumber: "INV-2026-0851",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 114355,
    taxTotal: 11435,
    grandTotal: 125790,
    currency: "USD",
    items: [
      { id: "ii-cat-851-1", description: "ERPForge Enterprise Module Billing #851", quantity: 7, unitPrice: 57177, taxRate: 0.1, amount: 114355 }
    ]
  },
  {
    id: "inv-cat-852",
    invoiceNumber: "INV-2026-0852",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 479203,
    taxTotal: 47920,
    grandTotal: 527123,
    currency: "USD",
    items: [
      { id: "ii-cat-852-1", description: "ERPForge Enterprise Module Billing #852", quantity: 2, unitPrice: 239601, taxRate: 0.1, amount: 479203 }
    ]
  },
  {
    id: "inv-cat-853",
    invoiceNumber: "INV-2026-0853",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 150982,
    taxTotal: 15098,
    grandTotal: 166080,
    currency: "USD",
    items: [
      { id: "ii-cat-853-1", description: "ERPForge Enterprise Module Billing #853", quantity: 4, unitPrice: 75491, taxRate: 0.1, amount: 150982 }
    ]
  },
  {
    id: "inv-cat-854",
    invoiceNumber: "INV-2026-0854",
    customerId: "cust-5",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 347474,
    taxTotal: 34747,
    grandTotal: 382221,
    currency: "USD",
    items: [
      { id: "ii-cat-854-1", description: "ERPForge Enterprise Module Billing #854", quantity: 1, unitPrice: 173737, taxRate: 0.1, amount: 347474 }
    ]
  },
  {
    id: "inv-cat-855",
    invoiceNumber: "INV-2026-0855",
    customerId: "cust-6",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 220255,
    taxTotal: 22025,
    grandTotal: 242280,
    currency: "USD",
    items: [
      { id: "ii-cat-855-1", description: "ERPForge Enterprise Module Billing #855", quantity: 7, unitPrice: 110127, taxRate: 0.1, amount: 220255 }
    ]
  },
  {
    id: "inv-cat-856",
    invoiceNumber: "INV-2026-0856",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 252354,
    taxTotal: 25235,
    grandTotal: 277589,
    currency: "USD",
    items: [
      { id: "ii-cat-856-1", description: "ERPForge Enterprise Module Billing #856", quantity: 8, unitPrice: 126177, taxRate: 0.1, amount: 252354 }
    ]
  },
  {
    id: "inv-cat-857",
    invoiceNumber: "INV-2026-0857",
    customerId: "cust-8",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 432311,
    taxTotal: 43231,
    grandTotal: 475542,
    currency: "USD",
    items: [
      { id: "ii-cat-857-1", description: "ERPForge Enterprise Module Billing #857", quantity: 8, unitPrice: 216155, taxRate: 0.1, amount: 432311 }
    ]
  },
  {
    id: "inv-cat-858",
    invoiceNumber: "INV-2026-0858",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 172715,
    taxTotal: 17271,
    grandTotal: 189986,
    currency: "USD",
    items: [
      { id: "ii-cat-858-1", description: "ERPForge Enterprise Module Billing #858", quantity: 1, unitPrice: 86357, taxRate: 0.1, amount: 172715 }
    ]
  },
  {
    id: "inv-cat-859",
    invoiceNumber: "INV-2026-0859",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 184387,
    taxTotal: 18438,
    grandTotal: 202825,
    currency: "USD",
    items: [
      { id: "ii-cat-859-1", description: "ERPForge Enterprise Module Billing #859", quantity: 6, unitPrice: 92193, taxRate: 0.1, amount: 184387 }
    ]
  },
  {
    id: "inv-cat-860",
    invoiceNumber: "INV-2026-0860",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 167351,
    taxTotal: 16735,
    grandTotal: 184086,
    currency: "USD",
    items: [
      { id: "ii-cat-860-1", description: "ERPForge Enterprise Module Billing #860", quantity: 10, unitPrice: 83675, taxRate: 0.1, amount: 167351 }
    ]
  },
  {
    id: "inv-cat-861",
    invoiceNumber: "INV-2026-0861",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 390347,
    taxTotal: 39034,
    grandTotal: 429381,
    currency: "USD",
    items: [
      { id: "ii-cat-861-1", description: "ERPForge Enterprise Module Billing #861", quantity: 5, unitPrice: 195173, taxRate: 0.1, amount: 390347 }
    ]
  },
  {
    id: "inv-cat-862",
    invoiceNumber: "INV-2026-0862",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 318828,
    taxTotal: 31882,
    grandTotal: 350710,
    currency: "USD",
    items: [
      { id: "ii-cat-862-1", description: "ERPForge Enterprise Module Billing #862", quantity: 4, unitPrice: 159414, taxRate: 0.1, amount: 318828 }
    ]
  },
  {
    id: "inv-cat-863",
    invoiceNumber: "INV-2026-0863",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 493503,
    taxTotal: 49350,
    grandTotal: 542853,
    currency: "USD",
    items: [
      { id: "ii-cat-863-1", description: "ERPForge Enterprise Module Billing #863", quantity: 2, unitPrice: 246751, taxRate: 0.1, amount: 493503 }
    ]
  },
  {
    id: "inv-cat-864",
    invoiceNumber: "INV-2026-0864",
    customerId: "cust-5",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 355356,
    taxTotal: 35535,
    grandTotal: 390891,
    currency: "USD",
    items: [
      { id: "ii-cat-864-1", description: "ERPForge Enterprise Module Billing #864", quantity: 7, unitPrice: 177678, taxRate: 0.1, amount: 355356 }
    ]
  },
  {
    id: "inv-cat-865",
    invoiceNumber: "INV-2026-0865",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 362828,
    taxTotal: 36282,
    grandTotal: 399110,
    currency: "USD",
    items: [
      { id: "ii-cat-865-1", description: "ERPForge Enterprise Module Billing #865", quantity: 2, unitPrice: 181414, taxRate: 0.1, amount: 362828 }
    ]
  },
  {
    id: "inv-cat-866",
    invoiceNumber: "INV-2026-0866",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 338605,
    taxTotal: 33860,
    grandTotal: 372465,
    currency: "USD",
    items: [
      { id: "ii-cat-866-1", description: "ERPForge Enterprise Module Billing #866", quantity: 5, unitPrice: 169302, taxRate: 0.1, amount: 338605 }
    ]
  },
  {
    id: "inv-cat-867",
    invoiceNumber: "INV-2026-0867",
    customerId: "cust-8",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 324608,
    taxTotal: 32460,
    grandTotal: 357068,
    currency: "USD",
    items: [
      { id: "ii-cat-867-1", description: "ERPForge Enterprise Module Billing #867", quantity: 9, unitPrice: 162304, taxRate: 0.1, amount: 324608 }
    ]
  },
  {
    id: "inv-cat-868",
    invoiceNumber: "INV-2026-0868",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 103566,
    taxTotal: 10356,
    grandTotal: 113922,
    currency: "USD",
    items: [
      { id: "ii-cat-868-1", description: "ERPForge Enterprise Module Billing #868", quantity: 7, unitPrice: 51783, taxRate: 0.1, amount: 103566 }
    ]
  },
  {
    id: "inv-cat-869",
    invoiceNumber: "INV-2026-0869",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 204566,
    taxTotal: 20456,
    grandTotal: 225022,
    currency: "USD",
    items: [
      { id: "ii-cat-869-1", description: "ERPForge Enterprise Module Billing #869", quantity: 5, unitPrice: 102283, taxRate: 0.1, amount: 204566 }
    ]
  },
  {
    id: "inv-cat-870",
    invoiceNumber: "INV-2026-0870",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 194205,
    taxTotal: 19420,
    grandTotal: 213625,
    currency: "USD",
    items: [
      { id: "ii-cat-870-1", description: "ERPForge Enterprise Module Billing #870", quantity: 2, unitPrice: 97102, taxRate: 0.1, amount: 194205 }
    ]
  },
  {
    id: "inv-cat-871",
    invoiceNumber: "INV-2026-0871",
    customerId: "cust-2",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 476752,
    taxTotal: 47675,
    grandTotal: 524427,
    currency: "USD",
    items: [
      { id: "ii-cat-871-1", description: "ERPForge Enterprise Module Billing #871", quantity: 9, unitPrice: 238376, taxRate: 0.1, amount: 476752 }
    ]
  },
  {
    id: "inv-cat-872",
    invoiceNumber: "INV-2026-0872",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 297059,
    taxTotal: 29705,
    grandTotal: 326764,
    currency: "USD",
    items: [
      { id: "ii-cat-872-1", description: "ERPForge Enterprise Module Billing #872", quantity: 2, unitPrice: 148529, taxRate: 0.1, amount: 297059 }
    ]
  },
  {
    id: "inv-cat-873",
    invoiceNumber: "INV-2026-0873",
    customerId: "cust-4",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 59454,
    taxTotal: 5945,
    grandTotal: 65399,
    currency: "USD",
    items: [
      { id: "ii-cat-873-1", description: "ERPForge Enterprise Module Billing #873", quantity: 3, unitPrice: 29727, taxRate: 0.1, amount: 59454 }
    ]
  },
  {
    id: "inv-cat-874",
    invoiceNumber: "INV-2026-0874",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 159103,
    taxTotal: 15910,
    grandTotal: 175013,
    currency: "USD",
    items: [
      { id: "ii-cat-874-1", description: "ERPForge Enterprise Module Billing #874", quantity: 3, unitPrice: 79551, taxRate: 0.1, amount: 159103 }
    ]
  },
  {
    id: "inv-cat-875",
    invoiceNumber: "INV-2026-0875",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 82965,
    taxTotal: 8296,
    grandTotal: 91261,
    currency: "USD",
    items: [
      { id: "ii-cat-875-1", description: "ERPForge Enterprise Module Billing #875", quantity: 9, unitPrice: 41482, taxRate: 0.1, amount: 82965 }
    ]
  },
  {
    id: "inv-cat-876",
    invoiceNumber: "INV-2026-0876",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 345556,
    taxTotal: 34555,
    grandTotal: 380111,
    currency: "USD",
    items: [
      { id: "ii-cat-876-1", description: "ERPForge Enterprise Module Billing #876", quantity: 5, unitPrice: 172778, taxRate: 0.1, amount: 345556 }
    ]
  },
  {
    id: "inv-cat-877",
    invoiceNumber: "INV-2026-0877",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 260075,
    taxTotal: 26007,
    grandTotal: 286082,
    currency: "USD",
    items: [
      { id: "ii-cat-877-1", description: "ERPForge Enterprise Module Billing #877", quantity: 8, unitPrice: 130037, taxRate: 0.1, amount: 260075 }
    ]
  },
  {
    id: "inv-cat-878",
    invoiceNumber: "INV-2026-0878",
    customerId: "cust-9",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 38750,
    taxTotal: 3875,
    grandTotal: 42625,
    currency: "USD",
    items: [
      { id: "ii-cat-878-1", description: "ERPForge Enterprise Module Billing #878", quantity: 4, unitPrice: 19375, taxRate: 0.1, amount: 38750 }
    ]
  },
  {
    id: "inv-cat-879",
    invoiceNumber: "INV-2026-0879",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 159470,
    taxTotal: 15947,
    grandTotal: 175417,
    currency: "USD",
    items: [
      { id: "ii-cat-879-1", description: "ERPForge Enterprise Module Billing #879", quantity: 1, unitPrice: 79735, taxRate: 0.1, amount: 159470 }
    ]
  },
  {
    id: "inv-cat-880",
    invoiceNumber: "INV-2026-0880",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 244132,
    taxTotal: 24413,
    grandTotal: 268545,
    currency: "USD",
    items: [
      { id: "ii-cat-880-1", description: "ERPForge Enterprise Module Billing #880", quantity: 5, unitPrice: 122066, taxRate: 0.1, amount: 244132 }
    ]
  },
  {
    id: "inv-cat-881",
    invoiceNumber: "INV-2026-0881",
    customerId: "cust-2",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 387276,
    taxTotal: 38727,
    grandTotal: 426003,
    currency: "USD",
    items: [
      { id: "ii-cat-881-1", description: "ERPForge Enterprise Module Billing #881", quantity: 2, unitPrice: 193638, taxRate: 0.1, amount: 387276 }
    ]
  },
  {
    id: "inv-cat-882",
    invoiceNumber: "INV-2026-0882",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 212497,
    taxTotal: 21249,
    grandTotal: 233746,
    currency: "USD",
    items: [
      { id: "ii-cat-882-1", description: "ERPForge Enterprise Module Billing #882", quantity: 9, unitPrice: 106248, taxRate: 0.1, amount: 212497 }
    ]
  },
  {
    id: "inv-cat-883",
    invoiceNumber: "INV-2026-0883",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 170238,
    taxTotal: 17023,
    grandTotal: 187261,
    currency: "USD",
    items: [
      { id: "ii-cat-883-1", description: "ERPForge Enterprise Module Billing #883", quantity: 2, unitPrice: 85119, taxRate: 0.1, amount: 170238 }
    ]
  },
  {
    id: "inv-cat-884",
    invoiceNumber: "INV-2026-0884",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 87703,
    taxTotal: 8770,
    grandTotal: 96473,
    currency: "USD",
    items: [
      { id: "ii-cat-884-1", description: "ERPForge Enterprise Module Billing #884", quantity: 5, unitPrice: 43851, taxRate: 0.1, amount: 87703 }
    ]
  },
  {
    id: "inv-cat-885",
    invoiceNumber: "INV-2026-0885",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 268666,
    taxTotal: 26866,
    grandTotal: 295532,
    currency: "USD",
    items: [
      { id: "ii-cat-885-1", description: "ERPForge Enterprise Module Billing #885", quantity: 4, unitPrice: 134333, taxRate: 0.1, amount: 268666 }
    ]
  },
  {
    id: "inv-cat-886",
    invoiceNumber: "INV-2026-0886",
    customerId: "cust-7",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 329446,
    taxTotal: 32944,
    grandTotal: 362390,
    currency: "USD",
    items: [
      { id: "ii-cat-886-1", description: "ERPForge Enterprise Module Billing #886", quantity: 10, unitPrice: 164723, taxRate: 0.1, amount: 329446 }
    ]
  },
  {
    id: "inv-cat-887",
    invoiceNumber: "INV-2026-0887",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 139749,
    taxTotal: 13974,
    grandTotal: 153723,
    currency: "USD",
    items: [
      { id: "ii-cat-887-1", description: "ERPForge Enterprise Module Billing #887", quantity: 3, unitPrice: 69874, taxRate: 0.1, amount: 139749 }
    ]
  },
  {
    id: "inv-cat-888",
    invoiceNumber: "INV-2026-0888",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 415908,
    taxTotal: 41590,
    grandTotal: 457498,
    currency: "USD",
    items: [
      { id: "ii-cat-888-1", description: "ERPForge Enterprise Module Billing #888", quantity: 5, unitPrice: 207954, taxRate: 0.1, amount: 415908 }
    ]
  },
  {
    id: "inv-cat-889",
    invoiceNumber: "INV-2026-0889",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 70086,
    taxTotal: 7008,
    grandTotal: 77094,
    currency: "USD",
    items: [
      { id: "ii-cat-889-1", description: "ERPForge Enterprise Module Billing #889", quantity: 1, unitPrice: 35043, taxRate: 0.1, amount: 70086 }
    ]
  },
  {
    id: "inv-cat-890",
    invoiceNumber: "INV-2026-0890",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 98774,
    taxTotal: 9877,
    grandTotal: 108651,
    currency: "USD",
    items: [
      { id: "ii-cat-890-1", description: "ERPForge Enterprise Module Billing #890", quantity: 2, unitPrice: 49387, taxRate: 0.1, amount: 98774 }
    ]
  },
  {
    id: "inv-cat-891",
    invoiceNumber: "INV-2026-0891",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 491025,
    taxTotal: 49102,
    grandTotal: 540127,
    currency: "USD",
    items: [
      { id: "ii-cat-891-1", description: "ERPForge Enterprise Module Billing #891", quantity: 6, unitPrice: 245512, taxRate: 0.1, amount: 491025 }
    ]
  },
  {
    id: "inv-cat-892",
    invoiceNumber: "INV-2026-0892",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 311934,
    taxTotal: 31193,
    grandTotal: 343127,
    currency: "USD",
    items: [
      { id: "ii-cat-892-1", description: "ERPForge Enterprise Module Billing #892", quantity: 2, unitPrice: 155967, taxRate: 0.1, amount: 311934 }
    ]
  },
  {
    id: "inv-cat-893",
    invoiceNumber: "INV-2026-0893",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 327513,
    taxTotal: 32751,
    grandTotal: 360264,
    currency: "USD",
    items: [
      { id: "ii-cat-893-1", description: "ERPForge Enterprise Module Billing #893", quantity: 5, unitPrice: 163756, taxRate: 0.1, amount: 327513 }
    ]
  },
  {
    id: "inv-cat-894",
    invoiceNumber: "INV-2026-0894",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 413984,
    taxTotal: 41398,
    grandTotal: 455382,
    currency: "USD",
    items: [
      { id: "ii-cat-894-1", description: "ERPForge Enterprise Module Billing #894", quantity: 10, unitPrice: 206992, taxRate: 0.1, amount: 413984 }
    ]
  },
  {
    id: "inv-cat-895",
    invoiceNumber: "INV-2026-0895",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 282089,
    taxTotal: 28208,
    grandTotal: 310297,
    currency: "USD",
    items: [
      { id: "ii-cat-895-1", description: "ERPForge Enterprise Module Billing #895", quantity: 10, unitPrice: 141044, taxRate: 0.1, amount: 282089 }
    ]
  },
  {
    id: "inv-cat-896",
    invoiceNumber: "INV-2026-0896",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 80011,
    taxTotal: 8001,
    grandTotal: 88012,
    currency: "USD",
    items: [
      { id: "ii-cat-896-1", description: "ERPForge Enterprise Module Billing #896", quantity: 9, unitPrice: 40005, taxRate: 0.1, amount: 80011 }
    ]
  },
  {
    id: "inv-cat-897",
    invoiceNumber: "INV-2026-0897",
    customerId: "cust-8",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 175554,
    taxTotal: 17555,
    grandTotal: 193109,
    currency: "USD",
    items: [
      { id: "ii-cat-897-1", description: "ERPForge Enterprise Module Billing #897", quantity: 4, unitPrice: 87777, taxRate: 0.1, amount: 175554 }
    ]
  },
  {
    id: "inv-cat-898",
    invoiceNumber: "INV-2026-0898",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 173114,
    taxTotal: 17311,
    grandTotal: 190425,
    currency: "USD",
    items: [
      { id: "ii-cat-898-1", description: "ERPForge Enterprise Module Billing #898", quantity: 2, unitPrice: 86557, taxRate: 0.1, amount: 173114 }
    ]
  },
  {
    id: "inv-cat-899",
    invoiceNumber: "INV-2026-0899",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 398821,
    taxTotal: 39882,
    grandTotal: 438703,
    currency: "USD",
    items: [
      { id: "ii-cat-899-1", description: "ERPForge Enterprise Module Billing #899", quantity: 6, unitPrice: 199410, taxRate: 0.1, amount: 398821 }
    ]
  },
  {
    id: "inv-cat-900",
    invoiceNumber: "INV-2026-0900",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 183172,
    taxTotal: 18317,
    grandTotal: 201489,
    currency: "USD",
    items: [
      { id: "ii-cat-900-1", description: "ERPForge Enterprise Module Billing #900", quantity: 5, unitPrice: 91586, taxRate: 0.1, amount: 183172 }
    ]
  },
  {
    id: "inv-cat-901",
    invoiceNumber: "INV-2026-0901",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 239926,
    taxTotal: 23992,
    grandTotal: 263918,
    currency: "USD",
    items: [
      { id: "ii-cat-901-1", description: "ERPForge Enterprise Module Billing #901", quantity: 4, unitPrice: 119963, taxRate: 0.1, amount: 239926 }
    ]
  },
  {
    id: "inv-cat-902",
    invoiceNumber: "INV-2026-0902",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 437144,
    taxTotal: 43714,
    grandTotal: 480858,
    currency: "USD",
    items: [
      { id: "ii-cat-902-1", description: "ERPForge Enterprise Module Billing #902", quantity: 6, unitPrice: 218572, taxRate: 0.1, amount: 437144 }
    ]
  },
  {
    id: "inv-cat-903",
    invoiceNumber: "INV-2026-0903",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 295737,
    taxTotal: 29573,
    grandTotal: 325310,
    currency: "USD",
    items: [
      { id: "ii-cat-903-1", description: "ERPForge Enterprise Module Billing #903", quantity: 3, unitPrice: 147868, taxRate: 0.1, amount: 295737 }
    ]
  },
  {
    id: "inv-cat-904",
    invoiceNumber: "INV-2026-0904",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 135555,
    taxTotal: 13555,
    grandTotal: 149110,
    currency: "USD",
    items: [
      { id: "ii-cat-904-1", description: "ERPForge Enterprise Module Billing #904", quantity: 6, unitPrice: 67777, taxRate: 0.1, amount: 135555 }
    ]
  },
  {
    id: "inv-cat-905",
    invoiceNumber: "INV-2026-0905",
    customerId: "cust-6",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 37062,
    taxTotal: 3706,
    grandTotal: 40768,
    currency: "USD",
    items: [
      { id: "ii-cat-905-1", description: "ERPForge Enterprise Module Billing #905", quantity: 1, unitPrice: 18531, taxRate: 0.1, amount: 37062 }
    ]
  },
  {
    id: "inv-cat-906",
    invoiceNumber: "INV-2026-0906",
    customerId: "cust-7",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 31443,
    taxTotal: 3144,
    grandTotal: 34587,
    currency: "USD",
    items: [
      { id: "ii-cat-906-1", description: "ERPForge Enterprise Module Billing #906", quantity: 6, unitPrice: 15721, taxRate: 0.1, amount: 31443 }
    ]
  },
  {
    id: "inv-cat-907",
    invoiceNumber: "INV-2026-0907",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 63444,
    taxTotal: 6344,
    grandTotal: 69788,
    currency: "USD",
    items: [
      { id: "ii-cat-907-1", description: "ERPForge Enterprise Module Billing #907", quantity: 7, unitPrice: 31722, taxRate: 0.1, amount: 63444 }
    ]
  },
  {
    id: "inv-cat-908",
    invoiceNumber: "INV-2026-0908",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 349959,
    taxTotal: 34995,
    grandTotal: 384954,
    currency: "USD",
    items: [
      { id: "ii-cat-908-1", description: "ERPForge Enterprise Module Billing #908", quantity: 2, unitPrice: 174979, taxRate: 0.1, amount: 349959 }
    ]
  },
  {
    id: "inv-cat-909",
    invoiceNumber: "INV-2026-0909",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 444924,
    taxTotal: 44492,
    grandTotal: 489416,
    currency: "USD",
    items: [
      { id: "ii-cat-909-1", description: "ERPForge Enterprise Module Billing #909", quantity: 2, unitPrice: 222462, taxRate: 0.1, amount: 444924 }
    ]
  },
  {
    id: "inv-cat-910",
    invoiceNumber: "INV-2026-0910",
    customerId: "cust-1",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 192310,
    taxTotal: 19231,
    grandTotal: 211541,
    currency: "USD",
    items: [
      { id: "ii-cat-910-1", description: "ERPForge Enterprise Module Billing #910", quantity: 4, unitPrice: 96155, taxRate: 0.1, amount: 192310 }
    ]
  },
  {
    id: "inv-cat-911",
    invoiceNumber: "INV-2026-0911",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 71531,
    taxTotal: 7153,
    grandTotal: 78684,
    currency: "USD",
    items: [
      { id: "ii-cat-911-1", description: "ERPForge Enterprise Module Billing #911", quantity: 9, unitPrice: 35765, taxRate: 0.1, amount: 71531 }
    ]
  },
  {
    id: "inv-cat-912",
    invoiceNumber: "INV-2026-0912",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 202775,
    taxTotal: 20277,
    grandTotal: 223052,
    currency: "USD",
    items: [
      { id: "ii-cat-912-1", description: "ERPForge Enterprise Module Billing #912", quantity: 10, unitPrice: 101387, taxRate: 0.1, amount: 202775 }
    ]
  },
  {
    id: "inv-cat-913",
    invoiceNumber: "INV-2026-0913",
    customerId: "cust-4",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 183805,
    taxTotal: 18380,
    grandTotal: 202185,
    currency: "USD",
    items: [
      { id: "ii-cat-913-1", description: "ERPForge Enterprise Module Billing #913", quantity: 7, unitPrice: 91902, taxRate: 0.1, amount: 183805 }
    ]
  },
  {
    id: "inv-cat-914",
    invoiceNumber: "INV-2026-0914",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 55711,
    taxTotal: 5571,
    grandTotal: 61282,
    currency: "USD",
    items: [
      { id: "ii-cat-914-1", description: "ERPForge Enterprise Module Billing #914", quantity: 8, unitPrice: 27855, taxRate: 0.1, amount: 55711 }
    ]
  },
  {
    id: "inv-cat-915",
    invoiceNumber: "INV-2026-0915",
    customerId: "cust-6",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 94449,
    taxTotal: 9444,
    grandTotal: 103893,
    currency: "USD",
    items: [
      { id: "ii-cat-915-1", description: "ERPForge Enterprise Module Billing #915", quantity: 7, unitPrice: 47224, taxRate: 0.1, amount: 94449 }
    ]
  },
  {
    id: "inv-cat-916",
    invoiceNumber: "INV-2026-0916",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 220853,
    taxTotal: 22085,
    grandTotal: 242938,
    currency: "USD",
    items: [
      { id: "ii-cat-916-1", description: "ERPForge Enterprise Module Billing #916", quantity: 9, unitPrice: 110426, taxRate: 0.1, amount: 220853 }
    ]
  },
  {
    id: "inv-cat-917",
    invoiceNumber: "INV-2026-0917",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 435563,
    taxTotal: 43556,
    grandTotal: 479119,
    currency: "USD",
    items: [
      { id: "ii-cat-917-1", description: "ERPForge Enterprise Module Billing #917", quantity: 2, unitPrice: 217781, taxRate: 0.1, amount: 435563 }
    ]
  },
  {
    id: "inv-cat-918",
    invoiceNumber: "INV-2026-0918",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 36510,
    taxTotal: 3651,
    grandTotal: 40161,
    currency: "USD",
    items: [
      { id: "ii-cat-918-1", description: "ERPForge Enterprise Module Billing #918", quantity: 9, unitPrice: 18255, taxRate: 0.1, amount: 36510 }
    ]
  },
  {
    id: "inv-cat-919",
    invoiceNumber: "INV-2026-0919",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 176352,
    taxTotal: 17635,
    grandTotal: 193987,
    currency: "USD",
    items: [
      { id: "ii-cat-919-1", description: "ERPForge Enterprise Module Billing #919", quantity: 10, unitPrice: 88176, taxRate: 0.1, amount: 176352 }
    ]
  },
  {
    id: "inv-cat-920",
    invoiceNumber: "INV-2026-0920",
    customerId: "cust-1",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 184879,
    taxTotal: 18487,
    grandTotal: 203366,
    currency: "USD",
    items: [
      { id: "ii-cat-920-1", description: "ERPForge Enterprise Module Billing #920", quantity: 7, unitPrice: 92439, taxRate: 0.1, amount: 184879 }
    ]
  },
  {
    id: "inv-cat-921",
    invoiceNumber: "INV-2026-0921",
    customerId: "cust-2",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 485843,
    taxTotal: 48584,
    grandTotal: 534427,
    currency: "USD",
    items: [
      { id: "ii-cat-921-1", description: "ERPForge Enterprise Module Billing #921", quantity: 7, unitPrice: 242921, taxRate: 0.1, amount: 485843 }
    ]
  },
  {
    id: "inv-cat-922",
    invoiceNumber: "INV-2026-0922",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 12521,
    taxTotal: 1252,
    grandTotal: 13773,
    currency: "USD",
    items: [
      { id: "ii-cat-922-1", description: "ERPForge Enterprise Module Billing #922", quantity: 8, unitPrice: 6260, taxRate: 0.1, amount: 12521 }
    ]
  },
  {
    id: "inv-cat-923",
    invoiceNumber: "INV-2026-0923",
    customerId: "cust-4",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 95543,
    taxTotal: 9554,
    grandTotal: 105097,
    currency: "USD",
    items: [
      { id: "ii-cat-923-1", description: "ERPForge Enterprise Module Billing #923", quantity: 6, unitPrice: 47771, taxRate: 0.1, amount: 95543 }
    ]
  },
  {
    id: "inv-cat-924",
    invoiceNumber: "INV-2026-0924",
    customerId: "cust-5",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 318411,
    taxTotal: 31841,
    grandTotal: 350252,
    currency: "USD",
    items: [
      { id: "ii-cat-924-1", description: "ERPForge Enterprise Module Billing #924", quantity: 8, unitPrice: 159205, taxRate: 0.1, amount: 318411 }
    ]
  },
  {
    id: "inv-cat-925",
    invoiceNumber: "INV-2026-0925",
    customerId: "cust-6",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 18047,
    taxTotal: 1804,
    grandTotal: 19851,
    currency: "USD",
    items: [
      { id: "ii-cat-925-1", description: "ERPForge Enterprise Module Billing #925", quantity: 1, unitPrice: 9023, taxRate: 0.1, amount: 18047 }
    ]
  },
  {
    id: "inv-cat-926",
    invoiceNumber: "INV-2026-0926",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 297384,
    taxTotal: 29738,
    grandTotal: 327122,
    currency: "USD",
    items: [
      { id: "ii-cat-926-1", description: "ERPForge Enterprise Module Billing #926", quantity: 6, unitPrice: 148692, taxRate: 0.1, amount: 297384 }
    ]
  },
  {
    id: "inv-cat-927",
    invoiceNumber: "INV-2026-0927",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 388255,
    taxTotal: 38825,
    grandTotal: 427080,
    currency: "USD",
    items: [
      { id: "ii-cat-927-1", description: "ERPForge Enterprise Module Billing #927", quantity: 4, unitPrice: 194127, taxRate: 0.1, amount: 388255 }
    ]
  },
  {
    id: "inv-cat-928",
    invoiceNumber: "INV-2026-0928",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 387630,
    taxTotal: 38763,
    grandTotal: 426393,
    currency: "USD",
    items: [
      { id: "ii-cat-928-1", description: "ERPForge Enterprise Module Billing #928", quantity: 1, unitPrice: 193815, taxRate: 0.1, amount: 387630 }
    ]
  },
  {
    id: "inv-cat-929",
    invoiceNumber: "INV-2026-0929",
    customerId: "cust-10",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 459005,
    taxTotal: 45900,
    grandTotal: 504905,
    currency: "USD",
    items: [
      { id: "ii-cat-929-1", description: "ERPForge Enterprise Module Billing #929", quantity: 3, unitPrice: 229502, taxRate: 0.1, amount: 459005 }
    ]
  },
  {
    id: "inv-cat-930",
    invoiceNumber: "INV-2026-0930",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 350940,
    taxTotal: 35094,
    grandTotal: 386034,
    currency: "USD",
    items: [
      { id: "ii-cat-930-1", description: "ERPForge Enterprise Module Billing #930", quantity: 7, unitPrice: 175470, taxRate: 0.1, amount: 350940 }
    ]
  },
  {
    id: "inv-cat-931",
    invoiceNumber: "INV-2026-0931",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 288218,
    taxTotal: 28821,
    grandTotal: 317039,
    currency: "USD",
    items: [
      { id: "ii-cat-931-1", description: "ERPForge Enterprise Module Billing #931", quantity: 1, unitPrice: 144109, taxRate: 0.1, amount: 288218 }
    ]
  },
  {
    id: "inv-cat-932",
    invoiceNumber: "INV-2026-0932",
    customerId: "cust-3",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 113123,
    taxTotal: 11312,
    grandTotal: 124435,
    currency: "USD",
    items: [
      { id: "ii-cat-932-1", description: "ERPForge Enterprise Module Billing #932", quantity: 6, unitPrice: 56561, taxRate: 0.1, amount: 113123 }
    ]
  },
  {
    id: "inv-cat-933",
    invoiceNumber: "INV-2026-0933",
    customerId: "cust-4",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 302529,
    taxTotal: 30252,
    grandTotal: 332781,
    currency: "USD",
    items: [
      { id: "ii-cat-933-1", description: "ERPForge Enterprise Module Billing #933", quantity: 4, unitPrice: 151264, taxRate: 0.1, amount: 302529 }
    ]
  },
  {
    id: "inv-cat-934",
    invoiceNumber: "INV-2026-0934",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 250725,
    taxTotal: 25072,
    grandTotal: 275797,
    currency: "USD",
    items: [
      { id: "ii-cat-934-1", description: "ERPForge Enterprise Module Billing #934", quantity: 5, unitPrice: 125362, taxRate: 0.1, amount: 250725 }
    ]
  },
  {
    id: "inv-cat-935",
    invoiceNumber: "INV-2026-0935",
    customerId: "cust-6",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 80858,
    taxTotal: 8085,
    grandTotal: 88943,
    currency: "USD",
    items: [
      { id: "ii-cat-935-1", description: "ERPForge Enterprise Module Billing #935", quantity: 3, unitPrice: 40429, taxRate: 0.1, amount: 80858 }
    ]
  },
  {
    id: "inv-cat-936",
    invoiceNumber: "INV-2026-0936",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 345449,
    taxTotal: 34544,
    grandTotal: 379993,
    currency: "USD",
    items: [
      { id: "ii-cat-936-1", description: "ERPForge Enterprise Module Billing #936", quantity: 8, unitPrice: 172724, taxRate: 0.1, amount: 345449 }
    ]
  },
  {
    id: "inv-cat-937",
    invoiceNumber: "INV-2026-0937",
    customerId: "cust-8",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 90510,
    taxTotal: 9051,
    grandTotal: 99561,
    currency: "USD",
    items: [
      { id: "ii-cat-937-1", description: "ERPForge Enterprise Module Billing #937", quantity: 5, unitPrice: 45255, taxRate: 0.1, amount: 90510 }
    ]
  },
  {
    id: "inv-cat-938",
    invoiceNumber: "INV-2026-0938",
    customerId: "cust-9",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 479190,
    taxTotal: 47919,
    grandTotal: 527109,
    currency: "USD",
    items: [
      { id: "ii-cat-938-1", description: "ERPForge Enterprise Module Billing #938", quantity: 3, unitPrice: 239595, taxRate: 0.1, amount: 479190 }
    ]
  },
  {
    id: "inv-cat-939",
    invoiceNumber: "INV-2026-0939",
    customerId: "cust-10",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 420038,
    taxTotal: 42003,
    grandTotal: 462041,
    currency: "USD",
    items: [
      { id: "ii-cat-939-1", description: "ERPForge Enterprise Module Billing #939", quantity: 8, unitPrice: 210019, taxRate: 0.1, amount: 420038 }
    ]
  },
  {
    id: "inv-cat-940",
    invoiceNumber: "INV-2026-0940",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 182141,
    taxTotal: 18214,
    grandTotal: 200355,
    currency: "USD",
    items: [
      { id: "ii-cat-940-1", description: "ERPForge Enterprise Module Billing #940", quantity: 5, unitPrice: 91070, taxRate: 0.1, amount: 182141 }
    ]
  },
  {
    id: "inv-cat-941",
    invoiceNumber: "INV-2026-0941",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 383086,
    taxTotal: 38308,
    grandTotal: 421394,
    currency: "USD",
    items: [
      { id: "ii-cat-941-1", description: "ERPForge Enterprise Module Billing #941", quantity: 6, unitPrice: 191543, taxRate: 0.1, amount: 383086 }
    ]
  },
  {
    id: "inv-cat-942",
    invoiceNumber: "INV-2026-0942",
    customerId: "cust-3",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 450359,
    taxTotal: 45035,
    grandTotal: 495394,
    currency: "USD",
    items: [
      { id: "ii-cat-942-1", description: "ERPForge Enterprise Module Billing #942", quantity: 4, unitPrice: 225179, taxRate: 0.1, amount: 450359 }
    ]
  },
  {
    id: "inv-cat-943",
    invoiceNumber: "INV-2026-0943",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 267829,
    taxTotal: 26782,
    grandTotal: 294611,
    currency: "USD",
    items: [
      { id: "ii-cat-943-1", description: "ERPForge Enterprise Module Billing #943", quantity: 2, unitPrice: 133914, taxRate: 0.1, amount: 267829 }
    ]
  },
  {
    id: "inv-cat-944",
    invoiceNumber: "INV-2026-0944",
    customerId: "cust-5",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 452895,
    taxTotal: 45289,
    grandTotal: 498184,
    currency: "USD",
    items: [
      { id: "ii-cat-944-1", description: "ERPForge Enterprise Module Billing #944", quantity: 6, unitPrice: 226447, taxRate: 0.1, amount: 452895 }
    ]
  },
  {
    id: "inv-cat-945",
    invoiceNumber: "INV-2026-0945",
    customerId: "cust-6",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 217314,
    taxTotal: 21731,
    grandTotal: 239045,
    currency: "USD",
    items: [
      { id: "ii-cat-945-1", description: "ERPForge Enterprise Module Billing #945", quantity: 8, unitPrice: 108657, taxRate: 0.1, amount: 217314 }
    ]
  },
  {
    id: "inv-cat-946",
    invoiceNumber: "INV-2026-0946",
    customerId: "cust-7",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 198770,
    taxTotal: 19877,
    grandTotal: 218647,
    currency: "USD",
    items: [
      { id: "ii-cat-946-1", description: "ERPForge Enterprise Module Billing #946", quantity: 9, unitPrice: 99385, taxRate: 0.1, amount: 198770 }
    ]
  },
  {
    id: "inv-cat-947",
    invoiceNumber: "INV-2026-0947",
    customerId: "cust-8",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 125631,
    taxTotal: 12563,
    grandTotal: 138194,
    currency: "USD",
    items: [
      { id: "ii-cat-947-1", description: "ERPForge Enterprise Module Billing #947", quantity: 10, unitPrice: 62815, taxRate: 0.1, amount: 125631 }
    ]
  },
  {
    id: "inv-cat-948",
    invoiceNumber: "INV-2026-0948",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 62902,
    taxTotal: 6290,
    grandTotal: 69192,
    currency: "USD",
    items: [
      { id: "ii-cat-948-1", description: "ERPForge Enterprise Module Billing #948", quantity: 3, unitPrice: 31451, taxRate: 0.1, amount: 62902 }
    ]
  },
  {
    id: "inv-cat-949",
    invoiceNumber: "INV-2026-0949",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 89721,
    taxTotal: 8972,
    grandTotal: 98693,
    currency: "USD",
    items: [
      { id: "ii-cat-949-1", description: "ERPForge Enterprise Module Billing #949", quantity: 4, unitPrice: 44860, taxRate: 0.1, amount: 89721 }
    ]
  },
  {
    id: "inv-cat-950",
    invoiceNumber: "INV-2026-0950",
    customerId: "cust-1",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 181885,
    taxTotal: 18188,
    grandTotal: 200073,
    currency: "USD",
    items: [
      { id: "ii-cat-950-1", description: "ERPForge Enterprise Module Billing #950", quantity: 4, unitPrice: 90942, taxRate: 0.1, amount: 181885 }
    ]
  },
  {
    id: "inv-cat-951",
    invoiceNumber: "INV-2026-0951",
    customerId: "cust-2",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 18668,
    taxTotal: 1866,
    grandTotal: 20534,
    currency: "USD",
    items: [
      { id: "ii-cat-951-1", description: "ERPForge Enterprise Module Billing #951", quantity: 9, unitPrice: 9334, taxRate: 0.1, amount: 18668 }
    ]
  },
  {
    id: "inv-cat-952",
    invoiceNumber: "INV-2026-0952",
    customerId: "cust-3",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 362905,
    taxTotal: 36290,
    grandTotal: 399195,
    currency: "USD",
    items: [
      { id: "ii-cat-952-1", description: "ERPForge Enterprise Module Billing #952", quantity: 10, unitPrice: 181452, taxRate: 0.1, amount: 362905 }
    ]
  },
  {
    id: "inv-cat-953",
    invoiceNumber: "INV-2026-0953",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 499167,
    taxTotal: 49916,
    grandTotal: 549083,
    currency: "USD",
    items: [
      { id: "ii-cat-953-1", description: "ERPForge Enterprise Module Billing #953", quantity: 6, unitPrice: 249583, taxRate: 0.1, amount: 499167 }
    ]
  },
  {
    id: "inv-cat-954",
    invoiceNumber: "INV-2026-0954",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 249415,
    taxTotal: 24941,
    grandTotal: 274356,
    currency: "USD",
    items: [
      { id: "ii-cat-954-1", description: "ERPForge Enterprise Module Billing #954", quantity: 10, unitPrice: 124707, taxRate: 0.1, amount: 249415 }
    ]
  },
  {
    id: "inv-cat-955",
    invoiceNumber: "INV-2026-0955",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 238761,
    taxTotal: 23876,
    grandTotal: 262637,
    currency: "USD",
    items: [
      { id: "ii-cat-955-1", description: "ERPForge Enterprise Module Billing #955", quantity: 3, unitPrice: 119380, taxRate: 0.1, amount: 238761 }
    ]
  },
  {
    id: "inv-cat-956",
    invoiceNumber: "INV-2026-0956",
    customerId: "cust-7",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 115827,
    taxTotal: 11582,
    grandTotal: 127409,
    currency: "USD",
    items: [
      { id: "ii-cat-956-1", description: "ERPForge Enterprise Module Billing #956", quantity: 3, unitPrice: 57913, taxRate: 0.1, amount: 115827 }
    ]
  },
  {
    id: "inv-cat-957",
    invoiceNumber: "INV-2026-0957",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 283010,
    taxTotal: 28301,
    grandTotal: 311311,
    currency: "USD",
    items: [
      { id: "ii-cat-957-1", description: "ERPForge Enterprise Module Billing #957", quantity: 4, unitPrice: 141505, taxRate: 0.1, amount: 283010 }
    ]
  },
  {
    id: "inv-cat-958",
    invoiceNumber: "INV-2026-0958",
    customerId: "cust-9",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 263591,
    taxTotal: 26359,
    grandTotal: 289950,
    currency: "USD",
    items: [
      { id: "ii-cat-958-1", description: "ERPForge Enterprise Module Billing #958", quantity: 6, unitPrice: 131795, taxRate: 0.1, amount: 263591 }
    ]
  },
  {
    id: "inv-cat-959",
    invoiceNumber: "INV-2026-0959",
    customerId: "cust-10",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 206268,
    taxTotal: 20626,
    grandTotal: 226894,
    currency: "USD",
    items: [
      { id: "ii-cat-959-1", description: "ERPForge Enterprise Module Billing #959", quantity: 10, unitPrice: 103134, taxRate: 0.1, amount: 206268 }
    ]
  },
  {
    id: "inv-cat-960",
    invoiceNumber: "INV-2026-0960",
    customerId: "cust-1",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 269448,
    taxTotal: 26944,
    grandTotal: 296392,
    currency: "USD",
    items: [
      { id: "ii-cat-960-1", description: "ERPForge Enterprise Module Billing #960", quantity: 10, unitPrice: 134724, taxRate: 0.1, amount: 269448 }
    ]
  },
  {
    id: "inv-cat-961",
    invoiceNumber: "INV-2026-0961",
    customerId: "cust-2",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 10724,
    taxTotal: 1072,
    grandTotal: 11796,
    currency: "USD",
    items: [
      { id: "ii-cat-961-1", description: "ERPForge Enterprise Module Billing #961", quantity: 9, unitPrice: 5362, taxRate: 0.1, amount: 10724 }
    ]
  },
  {
    id: "inv-cat-962",
    invoiceNumber: "INV-2026-0962",
    customerId: "cust-3",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 228643,
    taxTotal: 22864,
    grandTotal: 251507,
    currency: "USD",
    items: [
      { id: "ii-cat-962-1", description: "ERPForge Enterprise Module Billing #962", quantity: 9, unitPrice: 114321, taxRate: 0.1, amount: 228643 }
    ]
  },
  {
    id: "inv-cat-963",
    invoiceNumber: "INV-2026-0963",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 58262,
    taxTotal: 5826,
    grandTotal: 64088,
    currency: "USD",
    items: [
      { id: "ii-cat-963-1", description: "ERPForge Enterprise Module Billing #963", quantity: 6, unitPrice: 29131, taxRate: 0.1, amount: 58262 }
    ]
  },
  {
    id: "inv-cat-964",
    invoiceNumber: "INV-2026-0964",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 181229,
    taxTotal: 18122,
    grandTotal: 199351,
    currency: "USD",
    items: [
      { id: "ii-cat-964-1", description: "ERPForge Enterprise Module Billing #964", quantity: 7, unitPrice: 90614, taxRate: 0.1, amount: 181229 }
    ]
  },
  {
    id: "inv-cat-965",
    invoiceNumber: "INV-2026-0965",
    customerId: "cust-6",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 88563,
    taxTotal: 8856,
    grandTotal: 97419,
    currency: "USD",
    items: [
      { id: "ii-cat-965-1", description: "ERPForge Enterprise Module Billing #965", quantity: 8, unitPrice: 44281, taxRate: 0.1, amount: 88563 }
    ]
  },
  {
    id: "inv-cat-966",
    invoiceNumber: "INV-2026-0966",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 404506,
    taxTotal: 40450,
    grandTotal: 444956,
    currency: "USD",
    items: [
      { id: "ii-cat-966-1", description: "ERPForge Enterprise Module Billing #966", quantity: 7, unitPrice: 202253, taxRate: 0.1, amount: 404506 }
    ]
  },
  {
    id: "inv-cat-967",
    invoiceNumber: "INV-2026-0967",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 345896,
    taxTotal: 34589,
    grandTotal: 380485,
    currency: "USD",
    items: [
      { id: "ii-cat-967-1", description: "ERPForge Enterprise Module Billing #967", quantity: 10, unitPrice: 172948, taxRate: 0.1, amount: 345896 }
    ]
  },
  {
    id: "inv-cat-968",
    invoiceNumber: "INV-2026-0968",
    customerId: "cust-9",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 180952,
    taxTotal: 18095,
    grandTotal: 199047,
    currency: "USD",
    items: [
      { id: "ii-cat-968-1", description: "ERPForge Enterprise Module Billing #968", quantity: 6, unitPrice: 90476, taxRate: 0.1, amount: 180952 }
    ]
  },
  {
    id: "inv-cat-969",
    invoiceNumber: "INV-2026-0969",
    customerId: "cust-10",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 294287,
    taxTotal: 29428,
    grandTotal: 323715,
    currency: "USD",
    items: [
      { id: "ii-cat-969-1", description: "ERPForge Enterprise Module Billing #969", quantity: 7, unitPrice: 147143, taxRate: 0.1, amount: 294287 }
    ]
  },
  {
    id: "inv-cat-970",
    invoiceNumber: "INV-2026-0970",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 269767,
    taxTotal: 26976,
    grandTotal: 296743,
    currency: "USD",
    items: [
      { id: "ii-cat-970-1", description: "ERPForge Enterprise Module Billing #970", quantity: 8, unitPrice: 134883, taxRate: 0.1, amount: 269767 }
    ]
  },
  {
    id: "inv-cat-971",
    invoiceNumber: "INV-2026-0971",
    customerId: "cust-2",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 441817,
    taxTotal: 44181,
    grandTotal: 485998,
    currency: "USD",
    items: [
      { id: "ii-cat-971-1", description: "ERPForge Enterprise Module Billing #971", quantity: 2, unitPrice: 220908, taxRate: 0.1, amount: 441817 }
    ]
  },
  {
    id: "inv-cat-972",
    invoiceNumber: "INV-2026-0972",
    customerId: "cust-3",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 376743,
    taxTotal: 37674,
    grandTotal: 414417,
    currency: "USD",
    items: [
      { id: "ii-cat-972-1", description: "ERPForge Enterprise Module Billing #972", quantity: 3, unitPrice: 188371, taxRate: 0.1, amount: 376743 }
    ]
  },
  {
    id: "inv-cat-973",
    invoiceNumber: "INV-2026-0973",
    customerId: "cust-4",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 349219,
    taxTotal: 34921,
    grandTotal: 384140,
    currency: "USD",
    items: [
      { id: "ii-cat-973-1", description: "ERPForge Enterprise Module Billing #973", quantity: 1, unitPrice: 174609, taxRate: 0.1, amount: 349219 }
    ]
  },
  {
    id: "inv-cat-974",
    invoiceNumber: "INV-2026-0974",
    customerId: "cust-5",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 217610,
    taxTotal: 21761,
    grandTotal: 239371,
    currency: "USD",
    items: [
      { id: "ii-cat-974-1", description: "ERPForge Enterprise Module Billing #974", quantity: 8, unitPrice: 108805, taxRate: 0.1, amount: 217610 }
    ]
  },
  {
    id: "inv-cat-975",
    invoiceNumber: "INV-2026-0975",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 241684,
    taxTotal: 24168,
    grandTotal: 265852,
    currency: "USD",
    items: [
      { id: "ii-cat-975-1", description: "ERPForge Enterprise Module Billing #975", quantity: 2, unitPrice: 120842, taxRate: 0.1, amount: 241684 }
    ]
  },
  {
    id: "inv-cat-976",
    invoiceNumber: "INV-2026-0976",
    customerId: "cust-7",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 182685,
    taxTotal: 18268,
    grandTotal: 200953,
    currency: "USD",
    items: [
      { id: "ii-cat-976-1", description: "ERPForge Enterprise Module Billing #976", quantity: 1, unitPrice: 91342, taxRate: 0.1, amount: 182685 }
    ]
  },
  {
    id: "inv-cat-977",
    invoiceNumber: "INV-2026-0977",
    customerId: "cust-8",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 233768,
    taxTotal: 23376,
    grandTotal: 257144,
    currency: "USD",
    items: [
      { id: "ii-cat-977-1", description: "ERPForge Enterprise Module Billing #977", quantity: 10, unitPrice: 116884, taxRate: 0.1, amount: 233768 }
    ]
  },
  {
    id: "inv-cat-978",
    invoiceNumber: "INV-2026-0978",
    customerId: "cust-9",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 168872,
    taxTotal: 16887,
    grandTotal: 185759,
    currency: "USD",
    items: [
      { id: "ii-cat-978-1", description: "ERPForge Enterprise Module Billing #978", quantity: 9, unitPrice: 84436, taxRate: 0.1, amount: 168872 }
    ]
  },
  {
    id: "inv-cat-979",
    invoiceNumber: "INV-2026-0979",
    customerId: "cust-10",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 456176,
    taxTotal: 45617,
    grandTotal: 501793,
    currency: "USD",
    items: [
      { id: "ii-cat-979-1", description: "ERPForge Enterprise Module Billing #979", quantity: 7, unitPrice: 228088, taxRate: 0.1, amount: 456176 }
    ]
  },
  {
    id: "inv-cat-980",
    invoiceNumber: "INV-2026-0980",
    customerId: "cust-1",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 345867,
    taxTotal: 34586,
    grandTotal: 380453,
    currency: "USD",
    items: [
      { id: "ii-cat-980-1", description: "ERPForge Enterprise Module Billing #980", quantity: 6, unitPrice: 172933, taxRate: 0.1, amount: 345867 }
    ]
  },
  {
    id: "inv-cat-981",
    invoiceNumber: "INV-2026-0981",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 307521,
    taxTotal: 30752,
    grandTotal: 338273,
    currency: "USD",
    items: [
      { id: "ii-cat-981-1", description: "ERPForge Enterprise Module Billing #981", quantity: 5, unitPrice: 153760, taxRate: 0.1, amount: 307521 }
    ]
  },
  {
    id: "inv-cat-982",
    invoiceNumber: "INV-2026-0982",
    customerId: "cust-3",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 302609,
    taxTotal: 30260,
    grandTotal: 332869,
    currency: "USD",
    items: [
      { id: "ii-cat-982-1", description: "ERPForge Enterprise Module Billing #982", quantity: 4, unitPrice: 151304, taxRate: 0.1, amount: 302609 }
    ]
  },
  {
    id: "inv-cat-983",
    invoiceNumber: "INV-2026-0983",
    customerId: "cust-4",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 107456,
    taxTotal: 10745,
    grandTotal: 118201,
    currency: "USD",
    items: [
      { id: "ii-cat-983-1", description: "ERPForge Enterprise Module Billing #983", quantity: 4, unitPrice: 53728, taxRate: 0.1, amount: 107456 }
    ]
  },
  {
    id: "inv-cat-984",
    invoiceNumber: "INV-2026-0984",
    customerId: "cust-5",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 304765,
    taxTotal: 30476,
    grandTotal: 335241,
    currency: "USD",
    items: [
      { id: "ii-cat-984-1", description: "ERPForge Enterprise Module Billing #984", quantity: 4, unitPrice: 152382, taxRate: 0.1, amount: 304765 }
    ]
  },
  {
    id: "inv-cat-985",
    invoiceNumber: "INV-2026-0985",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 420688,
    taxTotal: 42068,
    grandTotal: 462756,
    currency: "USD",
    items: [
      { id: "ii-cat-985-1", description: "ERPForge Enterprise Module Billing #985", quantity: 6, unitPrice: 210344, taxRate: 0.1, amount: 420688 }
    ]
  },
  {
    id: "inv-cat-986",
    invoiceNumber: "INV-2026-0986",
    customerId: "cust-7",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 416562,
    taxTotal: 41656,
    grandTotal: 458218,
    currency: "USD",
    items: [
      { id: "ii-cat-986-1", description: "ERPForge Enterprise Module Billing #986", quantity: 8, unitPrice: 208281, taxRate: 0.1, amount: 416562 }
    ]
  },
  {
    id: "inv-cat-987",
    invoiceNumber: "INV-2026-0987",
    customerId: "cust-8",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 136114,
    taxTotal: 13611,
    grandTotal: 149725,
    currency: "USD",
    items: [
      { id: "ii-cat-987-1", description: "ERPForge Enterprise Module Billing #987", quantity: 10, unitPrice: 68057, taxRate: 0.1, amount: 136114 }
    ]
  },
  {
    id: "inv-cat-988",
    invoiceNumber: "INV-2026-0988",
    customerId: "cust-9",
    customerName: "Emerald Haven Corp",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 104408,
    taxTotal: 10440,
    grandTotal: 114848,
    currency: "USD",
    items: [
      { id: "ii-cat-988-1", description: "ERPForge Enterprise Module Billing #988", quantity: 3, unitPrice: 52204, taxRate: 0.1, amount: 104408 }
    ]
  },
  {
    id: "inv-cat-989",
    invoiceNumber: "INV-2026-0989",
    customerId: "cust-10",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 208130,
    taxTotal: 20813,
    grandTotal: 228943,
    currency: "USD",
    items: [
      { id: "ii-cat-989-1", description: "ERPForge Enterprise Module Billing #989", quantity: 6, unitPrice: 104065, taxRate: 0.1, amount: 208130 }
    ]
  },
  {
    id: "inv-cat-990",
    invoiceNumber: "INV-2026-0990",
    customerId: "cust-1",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 247750,
    taxTotal: 24775,
    grandTotal: 272525,
    currency: "USD",
    items: [
      { id: "ii-cat-990-1", description: "ERPForge Enterprise Module Billing #990", quantity: 4, unitPrice: 123875, taxRate: 0.1, amount: 247750 }
    ]
  },
  {
    id: "inv-cat-991",
    invoiceNumber: "INV-2026-0991",
    customerId: "cust-2",
    customerName: "Vanguard Heavy Industries",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 499724,
    taxTotal: 49972,
    grandTotal: 549696,
    currency: "USD",
    items: [
      { id: "ii-cat-991-1", description: "ERPForge Enterprise Module Billing #991", quantity: 9, unitPrice: 249862, taxRate: 0.1, amount: 499724 }
    ]
  },
  {
    id: "inv-cat-992",
    invoiceNumber: "INV-2026-0992",
    customerId: "cust-3",
    customerName: "Horizon Dynamics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Overdue",
    subtotal: 14500,
    taxTotal: 1450,
    grandTotal: 15950,
    currency: "USD",
    items: [
      { id: "ii-cat-992-1", description: "ERPForge Enterprise Module Billing #992", quantity: 1, unitPrice: 7250, taxRate: 0.1, amount: 14500 }
    ]
  },
  {
    id: "inv-cat-993",
    invoiceNumber: "INV-2026-0993",
    customerId: "cust-4",
    customerName: "Apex Global",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 429107,
    taxTotal: 42910,
    grandTotal: 472017,
    currency: "USD",
    items: [
      { id: "ii-cat-993-1", description: "ERPForge Enterprise Module Billing #993", quantity: 7, unitPrice: 214553, taxRate: 0.1, amount: 429107 }
    ]
  },
  {
    id: "inv-cat-994",
    invoiceNumber: "INV-2026-0994",
    customerId: "cust-5",
    customerName: "CyberGrid Systems",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 241431,
    taxTotal: 24143,
    grandTotal: 265574,
    currency: "USD",
    items: [
      { id: "ii-cat-994-1", description: "ERPForge Enterprise Module Billing #994", quantity: 7, unitPrice: 120715, taxRate: 0.1, amount: 241431 }
    ]
  },
  {
    id: "inv-cat-995",
    invoiceNumber: "INV-2026-0995",
    customerId: "cust-6",
    customerName: "Titan Motors Ltd",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Cancelled",
    subtotal: 486289,
    taxTotal: 48628,
    grandTotal: 534917,
    currency: "USD",
    items: [
      { id: "ii-cat-995-1", description: "ERPForge Enterprise Module Billing #995", quantity: 2, unitPrice: 243144, taxRate: 0.1, amount: 486289 }
    ]
  },
  {
    id: "inv-cat-996",
    invoiceNumber: "INV-2026-0996",
    customerId: "cust-7",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 12126,
    taxTotal: 1212,
    grandTotal: 13338,
    currency: "USD",
    items: [
      { id: "ii-cat-996-1", description: "ERPForge Enterprise Module Billing #996", quantity: 9, unitPrice: 6063, taxRate: 0.1, amount: 12126 }
    ]
  },
  {
    id: "inv-cat-997",
    invoiceNumber: "INV-2026-0997",
    customerId: "cust-8",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Paid",
    subtotal: 281279,
    taxTotal: 28127,
    grandTotal: 309406,
    currency: "USD",
    items: [
      { id: "ii-cat-997-1", description: "ERPForge Enterprise Module Billing #997", quantity: 9, unitPrice: 140639, taxRate: 0.1, amount: 281279 }
    ]
  },
  {
    id: "inv-cat-998",
    invoiceNumber: "INV-2026-0998",
    customerId: "cust-9",
    customerName: "Aethelgard Logistics",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 352600,
    taxTotal: 35260,
    grandTotal: 387860,
    currency: "USD",
    items: [
      { id: "ii-cat-998-1", description: "ERPForge Enterprise Module Billing #998", quantity: 4, unitPrice: 176300, taxRate: 0.1, amount: 352600 }
    ]
  },
  {
    id: "inv-cat-999",
    invoiceNumber: "INV-2026-0999",
    customerId: "cust-10",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Draft",
    subtotal: 287496,
    taxTotal: 28749,
    grandTotal: 316245,
    currency: "USD",
    items: [
      { id: "ii-cat-999-1", description: "ERPForge Enterprise Module Billing #999", quantity: 9, unitPrice: 143748, taxRate: 0.1, amount: 287496 }
    ]
  },
  {
    id: "inv-cat-1000",
    invoiceNumber: "INV-2026-1000",
    customerId: "cust-1",
    customerName: "OmniTech Solutions",
    issueDate: "2026-08-01",
    dueDate: "2026-09-01",
    status: "Sent",
    subtotal: 124289,
    taxTotal: 12428,
    grandTotal: 136717,
    currency: "USD",
    items: [
      { id: "ii-cat-1000-1", description: "ERPForge Enterprise Module Billing #1000", quantity: 4, unitPrice: 62144, taxRate: 0.1, amount: 124289 }
    ]
  },
];
