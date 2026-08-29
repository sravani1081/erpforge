"use client";

import React from "react";
import { BarChart3, TrendingUp, DollarSign, PieChart, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const BIAnalyticsStudio: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">Executive BI Analytics</Badge>
            <span className="text-xs text-slate-400 font-mono">Financial Ratios & P&L Telemetry</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-cyan-400" />
            Executive BI Analytics & Profitability
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-400" />
            Income Statement (P&L Breakdown)
          </h3>
          <div className="space-y-2 font-mono text-xs text-slate-300 border-t border-slate-800 pt-3">
            <div className="flex justify-between">
              <span>Operating Revenue:</span>
              <span className="font-bold text-emerald-400">$3,400,000</span>
            </div>
            <div className="flex justify-between">
              <span>Cost of Goods Sold (COGS):</span>
              <span className="text-amber-400">-$1,650,000</span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-1 font-bold">
              <span>Gross Profit Margin (51.4%):</span>
              <span className="text-slate-100">$1,750,000</span>
            </div>
            <div className="flex justify-between">
              <span>R&D & Engineering OpEx:</span>
              <span className="text-amber-400">-$480,000</span>
            </div>
            <div className="flex justify-between border-t border-slate-700 pt-2 font-black text-sm text-emerald-400">
              <span>Net Income Before Tax:</span>
              <span>$1,270,000</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <PieChart className="h-4 w-4 text-cyan-400" />
            Balance Sheet & Ratio Analysis
          </h3>
          <div className="space-y-2 font-mono text-xs text-slate-300 border-t border-slate-800 pt-3">
            <div className="flex justify-between">
              <span>Current Ratio (Liquidity):</span>
              <span className="font-bold text-emerald-400">3.44x (Strong)</span>
            </div>
            <div className="flex justify-between">
              <span>Quick Ratio (Acid-Test):</span>
              <span className="font-bold text-cyan-400">2.41x (Excellent)</span>
            </div>
            <div className="flex justify-between">
              <span>Inventory Turnover Rate:</span>
              <span className="text-slate-200">4.2x / year</span>
            </div>
            <div className="flex justify-between">
              <span>Return on Capital Employed (ROCE):</span>
              <span className="font-bold text-emerald-400">28.5%</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
