"use client";

import React, { useState } from "react";
import { Factory, Play, CheckCircle, Clock, Cpu, Layers } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_WORK_ORDERS, DEMO_BOMS } from "@/lib/storage/demoData";
import { WorkOrder } from "@/types/domain";

export const MRPStudio: React.FC = () => {
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(DEMO_WORK_ORDERS);

  const completeWorkOrder = (id: string) => {
    setWorkOrders(workOrders.map(wo => {
      if (wo.id === id) {
        return { ...wo, status: "Completed", completedQuantity: wo.quantityToProduce };
      }
      return wo;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="rose">Manufacturing MRP</Badge>
            <span className="text-xs text-slate-400 font-mono">BOM & Shop Floor Scheduling</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Factory className="h-6 w-6 text-rose-400" />
            Manufacturing MRP & Work Orders
          </h1>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-300 font-mono uppercase tracking-wider">Bill of Materials (BOM) Specifications</h2>
        {DEMO_BOMS.map((bom) => (
          <Card key={bom.id} className="p-4">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3 mb-3">
              <div>
                <span className="font-mono text-xs text-rose-400 font-bold">{bom.bomNumber} (Rev {bom.revision})</span>
                <h3 className="text-base font-bold text-slate-100">{bom.productName}</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Total BOM Cost: <strong className="text-emerald-400">${bom.totalMaterialCost.toLocaleString()}</strong></span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Required Components</span>
              {bom.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs font-mono text-slate-300">
                  <span>{item.itemName} ({item.sku})</span>
                  <span>Qty: {item.quantityRequired} | ${item.totalCost.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}

        <h2 className="text-sm font-bold text-slate-300 font-mono uppercase tracking-wider pt-2">Active Shop Floor Work Orders</h2>
        {workOrders.map((wo) => (
          <Card key={wo.id} className="p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-xs text-rose-400 font-bold">{wo.orderNumber}</span>
                <h3 className="text-base font-bold text-slate-100">{wo.productName}</h3>
              </div>
              <Badge variant={wo.status === "Completed" ? "success" : "warning"}>{wo.status}</Badge>
            </div>

            <div className="flex justify-between text-xs font-mono text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800">
              <span>Target: {wo.quantityToProduce} Units</span>
              <span>Completed: {wo.completedQuantity} / {wo.quantityToProduce}</span>
              <span>Supervisor: {wo.supervisorName}</span>
            </div>

            {wo.status !== "Completed" && (
              <div className="flex justify-end">
                <Button variant="primary" size="sm" onClick={() => completeWorkOrder(wo.id)}>
                  <CheckCircle className="h-4 w-4" />
                  Mark Production Complete
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
