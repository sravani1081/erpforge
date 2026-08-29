"use client";

import React from "react";
import Link from "next/link";
import {
  Landmark, Package, TrendingUp, Users, Factory, Zap,
  BarChart3, ShieldAlert, ArrowUpRight, ArrowDownRight, Activity, Plus
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useProject } from "@/context/ProjectContext";

export const DashboardOverview: React.FC = () => {
  const { activeOrg } = useProject();

  const metrics = [
    { title: "Cash & Liquidity", value: "$1,450,000", change: "+12.4%", trend: "up", sub: "1010 Operating Bank", icon: <Landmark className="h-5 w-5 text-emerald-400" /> },
    { title: "Accounts Receivable", value: "$680,000", change: "+4.1%", trend: "up", sub: "11 Outstanding Invoices", icon: <TrendingUp className="h-5 w-5 text-cyan-400" /> },
    { title: "Inventory Asset Value", value: "$1,310,000", change: "-1.8%", trend: "down", sub: "3 Multi-Warehouses", icon: <Package className="h-5 w-5 text-amber-400" /> },
    { title: "Active HCM Workforce", value: "103 Employees", change: "+5", trend: "up", sub: "Payroll Disbursed Aug", icon: <Users className="h-5 w-5 text-purple-400" /> },
    { title: "Active Work Orders", value: "8 Assemblies", change: "On Schedule", trend: "up", sub: "Shop Floor Production", icon: <Factory className="h-5 w-5 text-rose-400" /> },
    { title: "AI Workflows Active", value: "142 Triggers", change: "99.8% SLA", trend: "up", sub: "Reorder & PO Automation", icon: <Zap className="h-5 w-5 text-teal-400" /> },
  ];

  const quickModules = [
    { title: "General Ledger", desc: "Post double-entry journal lines & chart of accounts", href: "/finance/ledger", badge: "Financials" },
    { title: "Invoicing & Billing", desc: "Create, dispatch, and track customer invoices", href: "/finance/invoices", badge: "AR/AP" },
    { title: "Stock & Warehouses", desc: "Monitor multi-warehouse inventory & SKU valuation", href: "/inventory/stock", badge: "Supply Chain" },
    { title: "CRM Sales Deals", desc: "Manage deal stages, probability, & revenue forecasts", href: "/crm/pipeline", badge: "Sales" },
    { title: "HR & Payroll HCM", desc: "Employee directory, tax deductions, & payroll runs", href: "/hr/employees", badge: "Workforce" },
    { title: "MRP Production", desc: "Bill of Materials (BOM) & Work Order shop execution", href: "/mrp/orders", badge: "Manufacturing" },
    { title: "AI Workflows", desc: "Visual automation graph linking triggers & actions", href: "/ai/workflows", badge: "AI Automation" },
    { title: "BI Analytics", desc: "Executive balance sheets, P&L, & financial ratios", href: "/analytics/bi", badge: "Governance" },
  ];

  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="success">Local Enterprise Mode</Badge>
              <span className="text-xs text-slate-400 font-mono">Fiscal Year 2026</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">
              {activeOrg.name} Executive Operations
            </h1>
            <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-2xl">
              Real-time enterprise resource telemetry. Manage multi-warehouse inventory, general ledgers, CRM deals, workforce payroll, and AI workflow automations completely locally.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/finance/ledger">
              <Button variant="primary" size="md">
                <Plus className="h-4 w-4" />
                Post Journal Entry
              </Button>
            </Link>
            <Link href="/ai/workflows">
              <Button variant="outline" size="md">
                <Zap className="h-4 w-4 text-emerald-400" />
                Deploy AI Workflow
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((m, idx) => (
          <Card key={idx} className="hover:border-emerald-500/40">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">{m.title}</span>
              <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700">{m.icon}</div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-100 font-mono">{m.value}</span>
              <span
                className={`text-xs font-semibold flex items-center gap-0.5 ${
                  m.trend === "up" ? "text-emerald-400" : "text-amber-400"
                }`}
              >
                {m.trend === "up" ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                {m.change}
              </span>
            </div>
            <span className="block mt-2 text-[11px] text-slate-500 font-mono">{m.sub}</span>
          </Card>
        ))}
      </div>

      {/* Enterprise Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-400" />
            Enterprise Subsystems & Studio Workspaces
          </h2>
          <span className="text-xs text-slate-400 font-mono">8 Subsystems Active</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickModules.map((mod, idx) => (
            <Link key={idx} href={mod.href}>
              <Card className="h-full hover:border-emerald-500/50 hover:bg-slate-900 group cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="info">{mod.badge}</Badge>
                  <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="text-sm font-bold text-slate-200 group-hover:text-emerald-300 transition-colors">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{mod.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
