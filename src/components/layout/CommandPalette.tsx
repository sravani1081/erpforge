"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Command, ArrowRight } from "lucide-react";
import { useProject } from "@/context/ProjectContext";

interface ActionItem {
  id: string;
  label: string;
  category: string;
  href: string;
  keywords: string;
}

export const CommandPalette: React.FC = () => {
  const { isCommandPaletteOpen, toggleCommandPalette } = useProject();
  const [query, setQuery] = useState("");
  const router = useRouter();

  if (!isCommandPaletteOpen) return null;

  const actions: ActionItem[] = [
    { id: "1", label: "Open Executive Dashboard", category: "Navigation", href: "/dashboard", keywords: "dashboard home analytics overview" },
    { id: "2", label: "General Ledger & Accounting", category: "Financials", href: "/finance/ledger", keywords: "journal entry debits credits accounting ledger" },
    { id: "3", label: "Invoices & Accounts Receivable", category: "Financials", href: "/finance/invoices", keywords: "invoices billing customers ar paid overdue" },
    { id: "4", label: "Inventory Stock Levels", category: "Supply Chain", href: "/inventory/stock", keywords: "stock inventory warehouse reorder fifo lifo sku" },
    { id: "5", label: "Multi-Warehouse Management", category: "Supply Chain", href: "/inventory/warehouses", icon: "🏢", href: "/inventory/warehouses", keywords: "warehouses logistics storage transfer" },
    { id: "6", label: "CRM Sales Pipeline", category: "Sales", href: "/crm/pipeline", keywords: "crm sales deals leads pipeline negotiation" },
    { id: "7", label: "HR Employee Directory & Payroll", category: "HR", href: "/hr/employees", keywords: "hr payroll employees salary benefits" },
    { id: "8", label: "Manufacturing & Work Orders", category: "MRP", href: "/mrp/orders", keywords: "mrp work orders production bom shop floor" },
    { id: "9", label: "Procurement & Purchase Orders", category: "Purchasing", href: "/procurement/orders", keywords: "purchase orders po vendors supplier rfq" },
    { id: "10", label: "AI Workflow Automations", category: "AI", href: "/ai/workflows", keywords: "ai workflow graph trigger automation node" },
    { id: "11", label: "ERP AI Assistant Chat", category: "AI", href: "/ai/assistant", keywords: "assistant ai chat query forecasting anomaly" },
    { id: "12", label: "Business Intelligence BI Analytics", category: "Analytics", href: "/analytics/bi", keywords: "bi analytics metrics balance sheet profit loss" },
    { id: "13", label: "Real-Time System Audit Log", category: "Governance", href: "/audit/logs", keywords: "audit log security compliance user actions" },
    { id: "14", label: "System Performance Profiler", category: "Operations", href: "/testing/performance", keywords: "performance profiler fps memory frame budget" },
    { id: "15", label: "Local Build Pipeline Studio", category: "Operations", href: "/builds", keywords: "build pipeline compile package zip release" },
    { id: "16", label: "Documentation Center", category: "Help", href: "/docs", keywords: "docs documentation manual api reference guide" },
    { id: "17", label: "System Settings & Backup", category: "Settings", href: "/settings", keywords: "settings backup restore export json database" },
  ];

  const filteredActions = actions.filter(
    (action) =>
      action.label.toLowerCase().includes(query.toLowerCase()) ||
      action.category.toLowerCase().includes(query.toLowerCase()) ||
      action.keywords.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    toggleCommandPalette();
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-slate-800 bg-slate-950">
          <Search className="h-4 w-4 text-emerald-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or module to search..."
            className="w-full bg-transparent py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            autoFocus
          />
          <kbd className="bg-slate-800 border border-slate-700 text-slate-400 text-[10px] px-1.5 py-0.5 rounded font-mono">
            ESC
          </kbd>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 font-mono">
              No enterprise modules match "{query}".
            </div>
          ) : (
            filteredActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleSelect(action.href)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs hover:bg-slate-800 text-slate-300 hover:text-slate-100 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Command className="h-3.5 w-3.5 text-emerald-400" />
                  <div className="text-left">
                    <span className="block font-medium">{action.label}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{action.category}</span>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Use ↑↓ to navigate</span>
          <span className="text-emerald-400">ERPForge Command Palette</span>
        </div>
      </div>
    </div>
  );
};
