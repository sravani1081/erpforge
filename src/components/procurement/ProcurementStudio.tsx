"use client";

import React, { useState } from "react";
import { ShoppingCart, Plus, CheckCircle, Clock, Truck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_PURCHASE_ORDERS } from "@/lib/storage/demoData";
import { PurchaseOrder } from "@/types/domain";

export const ProcurementStudio: React.FC = () => {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(DEMO_PURCHASE_ORDERS);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">Procurement & POs</Badge>
            <span className="text-xs text-slate-400 font-mono">Supplier Portal & SLAs</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-teal-400" />
            Purchase Orders & Vendor Portal
          </h1>
        </div>
      </div>

      <div className="space-y-4">
        {purchaseOrders.map((po) => (
          <Card key={po.id} className="p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-xs text-teal-400 font-bold">{po.poNumber}</span>
                <h3 className="text-base font-bold text-slate-100">{po.vendorName}</h3>
              </div>
              <Badge variant="success">{po.status}</Badge>
            </div>

            <div className="space-y-1 border-t border-slate-800 pt-3">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Ordered Components</span>
              {po.lines.map((line, idx) => (
                <div key={idx} className="flex justify-between text-xs font-mono text-slate-300">
                  <span>{line.itemName} (x{line.quantityOrdered})</span>
                  <span>${line.lineTotal.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-xs font-mono bg-slate-950/60 p-2.5 rounded border border-slate-800">
              <span className="text-slate-400">Expected Delivery: {po.expectedDeliveryDate}</span>
              <span className="text-base font-black text-slate-100">${po.grandTotal.toLocaleString()}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
