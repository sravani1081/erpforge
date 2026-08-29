"use client";

import React, { useState } from "react";
import { Package, AlertTriangle, Plus, ArrowUpRight, Barcode, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_STOCK_ITEMS } from "@/lib/storage/demoData";
import { StockItem } from "@/types/domain";

export const InventoryStockStudio: React.FC = () => {
  const [stockItems, setStockItems] = useState<StockItem[]>(DEMO_STOCK_ITEMS);

  const totalValuation = stockItems.reduce((acc, curr) => acc + curr.totalValuation, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="warning">Multi-Warehouse Stock</Badge>
            <span className="text-xs text-slate-400 font-mono">Valuation: FIFO & Weighted Avg</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Package className="h-6 w-6 text-amber-400" />
            Inventory Stock & SKU Control
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">Total Asset Valuation: <strong className="text-emerald-400">${totalValuation.toLocaleString()}</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stockItems.map((item) => {
          const isLowStock = item.quantityOnHand <= item.reorderPoint;
          return (
            <Card key={item.id} className={isLowStock ? "border-rose-500/40 bg-rose-950/10" : ""}>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs text-amber-400 font-bold">{item.sku}</span>
                  <h3 className="text-sm font-bold text-slate-100 mt-0.5">{item.name}</h3>
                </div>
                {isLowStock ? (
                  <Badge variant="danger">Low Stock Alert</Badge>
                ) : (
                  <Badge variant="success">Optimal</Badge>
                )}
              </div>

              <div className="mt-3 space-y-1.5 font-mono text-xs border-t border-slate-800 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Warehouse:</span>
                  <span className="text-slate-200">{item.warehouseName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Stock on Hand:</span>
                  <span className="font-bold text-slate-100">{item.quantityOnHand} {item.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Reorder Threshold:</span>
                  <span className="text-slate-300">{item.reorderPoint} {item.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Unit Cost / Price:</span>
                  <span className="text-emerald-400">${item.unitCost} / ${item.sellingPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Asset Valuation:</span>
                  <span className="font-bold text-slate-100">${item.totalValuation.toLocaleString()}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
