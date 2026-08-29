"use client";

import React, { useState } from "react";
import { TrendingUp, Plus, DollarSign, Building, Mail } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_DEALS } from "@/lib/storage/demoData";
import { Deal, DealStage } from "@/types/domain";

export const CRMPipelineStudio: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>(DEMO_DEALS);

  const stages: DealStage[] = ["Lead", "Qualification", "Proposal", "Negotiation", "ClosedWon", "ClosedLost"];

  const pipelineValue = deals.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">CRM Sales Pipeline</Badge>
            <span className="text-xs text-slate-400 font-mono">Revenue Forecasting Engine</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-cyan-400" />
            CRM Pipeline & Enterprise Deals
          </h1>
        </div>
        <span className="text-xs font-mono text-slate-400">Total Pipeline Value: <strong className="text-emerald-400">${pipelineValue.toLocaleString()}</strong></span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {deals.map((deal) => (
          <Card key={deal.id} className="space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400">{deal.companyName}</span>
                <h3 className="text-sm font-bold text-slate-100 mt-0.5">{deal.title}</h3>
              </div>
              <Badge variant="info">{deal.stage}</Badge>
            </div>

            <div className="space-y-1 font-mono text-xs text-slate-400 border-t border-slate-800 pt-3">
              <div className="flex justify-between">
                <span>Deal Value:</span>
                <span className="font-bold text-slate-100">${deal.value.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Probability:</span>
                <span className="text-emerald-400 font-bold">{deal.probability}%</span>
              </div>
              <div className="flex justify-between">
                <span>Target Close:</span>
                <span>{deal.expectedCloseDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Sales Rep:</span>
                <span className="text-slate-200">{deal.assignedSalesRep}</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 bg-slate-950/60 p-2 rounded border border-slate-800 italic">
              "{deal.notes}"
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};
