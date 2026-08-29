"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Landmark, FileSpreadsheet, Package, Building2,
  TrendingUp, Users, UserCheck, Factory, Cpu, ShoppingCart,
  Zap, Bot, BarChart3, ShieldCheck, Bug, Activity, HardDrive,
  Kanban, BookOpen, Settings, ChevronRight
} from "lucide-react";
import { clsx } from "clsx";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  const navSections: NavSection[] = [
    {
      title: "Core Operations",
      items: [
        { label: "Executive Dashboard", href: "/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
      ],
    },
    {
      title: "Financials & Accounting",
      items: [
        { label: "General Ledger", href: "/finance/ledger", icon: <Landmark className="h-4 w-4" /> },
        { label: "Invoices & Billing", href: "/finance/invoices", icon: <FileSpreadsheet className="h-4 w-4" /> },
      ],
    },
    {
      title: "Supply Chain & Stock",
      items: [
        { label: "Inventory Stock", href: "/inventory/stock", icon: <Package className="h-4 w-4" /> },
        { label: "Multi-Warehouses", href: "/inventory/warehouses", icon: <Building2 className="h-4 w-4" /> },
      ],
    },
    {
      title: "CRM & Human Capital",
      items: [
        { label: "Sales CRM Pipeline", href: "/crm/pipeline", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "HR Employees & Payroll", href: "/hr/employees", icon: <Users className="h-4 w-4" /> },
      ],
    },
    {
      title: "Manufacturing & MRP",
      items: [
        { label: "Production & BOM", href: "/mrp/orders", icon: <Factory className="h-4 w-4" /> },
        { label: "Procurement POs", href: "/procurement/orders", icon: <ShoppingCart className="h-4 w-4" /> },
      ],
    },
    {
      title: "AI & Automations",
      items: [
        { label: "Workflow Automations", href: "/ai/workflows", icon: <Zap className="h-4 w-4" /> },
        { label: "ERP AI Assistant", href: "/ai/assistant", icon: <Bot className="h-4 w-4" /> },
      ],
    },
    {
      title: "Analytics & Governance",
      items: [
        { label: "BI Analytics", href: "/analytics/bi", icon: <BarChart3 className="h-4 w-4" /> },
        { label: "Real-Time Audit Log", href: "/audit/logs", icon: <ShieldCheck className="h-4 w-4" /> },
        { label: "QA & Bug Tracker", href: "/testing/bugs", icon: <Bug className="h-4 w-4" /> },
        { label: "Performance Profiler", href: "/testing/performance", icon: <Activity className="h-4 w-4" /> },
        { label: "Build Pipeline", href: "/builds", icon: <HardDrive className="h-4 w-4" /> },
        { label: "Team Kanban Board", href: "/team/tasks", icon: <Kanban className="h-4 w-4" /> },
        { label: "Documentation", href: "/docs", icon: <BookOpen className="h-4 w-4" /> },
        { label: "Settings & Backup", href: "/settings", icon: <Settings className="h-4 w-4" /> },
      ],
    },
  ];

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950/90 flex flex-col h-screen sticky top-0 z-40 select-none">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-900/40">
            ⚙️
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-100 tracking-wider">ERPForge</span>
            <span className="block text-[10px] text-emerald-400 uppercase font-mono font-semibold tracking-widest">
              Enterprise v2.4
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto p-3 space-y-5">
        {navSections.map((section, idx) => (
          <div key={idx}>
            <span className="px-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase font-mono">
              {section.title}
            </span>
            <div className="mt-1 space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={clsx(
                      "flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group",
                      isActive
                        ? "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 shadow-md shadow-emerald-950/30 font-semibold"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/80"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={clsx(isActive ? "text-emerald-400" : "text-slate-400 group-hover:text-slate-200")}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight className="h-3.5 w-3.5 text-emerald-400" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* System Status Footer */}
      <div className="p-3 border-t border-slate-900 bg-slate-950/60 text-xs text-slate-400">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Local Enterprise Mode
          </span>
          <span className="text-[10px] font-mono text-slate-500">100% Offline</span>
        </div>
      </div>
    </aside>
  );
};
