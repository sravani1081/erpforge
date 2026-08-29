export interface DocArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  codeSnippet?: string;
}

export const DOC_ARTICLES: DocArticle[] = [
  {
    id: "doc-1",
    title: "ERPForge General Ledger & Double-Entry Accounting",
    category: "Financials",
    summary: "Complete guide to GAAP-compliant double-entry ledger posting, chart of accounts, and balance sheet reconciliation.",
    content: "ERPForge implements strict GAAP double-entry bookkeeping rules. Every journal voucher consists of balanced debit and credit entries. The ledger equilibrium engine continuously validates that total posted debits equal total posted credits.",
    codeSnippet: `// Post Journal Entry Example
import { dbService } from "@/lib/storage/indexedDB";
await dbService.saveItem("journalEntries", {
  id: "je-101",
  entryNumber: "JE-2026-101",
  totalDebit: 50000,
  totalCredit: 50000,
  status: "Posted"
});`
  },
  {
    id: "doc-2",
    title: "Multi-Warehouse Inventory Stock Valuation Models",
    category: "Supply Chain",
    summary: "Overview of FIFO, LIFO, and Weighted Average inventory valuation algorithms across distributed logistics hubs.",
    content: "Inventory items track quantities on hand, reorder thresholds, and unit costs across multiple warehouses. Automatic reorder triggers activate when stock levels fall below specified reorder points.",
    codeSnippet: `// Inventory Reorder Logic
if (stockItem.quantityOnHand <= stockItem.reorderPoint) {
  triggerWorkflow("INVENTORY_LOW_STOCK", stockItem);
}`
  },
  {
    id: "doc-3",
    title: "Local AI Workflow Automation Engine Architecture",
    category: "AI & Automations",
    summary: "Visual event-driven workflow graph connecting triggers, conditions, and enterprise actions.",
    content: "The workflow engine evaluates event triggers in real time. Workflows can auto-generate Purchase Order drafts, dispatch email notifications, or execute budget approvals without cloud latency.",
    codeSnippet: `// Workflow Execution Node
export function executeNode(node: WorkflowNode, context: Record<string, unknown>) {
  if (node.type === "Action") {
    return autoGeneratePO(context);
  }
}`
  }
];
