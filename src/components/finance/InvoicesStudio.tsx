"use client";

import React, { useState } from "react";
import { FileSpreadsheet, Plus, CheckCircle, Clock, Send, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_INVOICES } from "@/lib/storage/demoData";
import { Invoice } from "@/types/domain";

export const InvoicesStudio: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(DEMO_INVOICES);

  const toggleStatus = (id: string) => {
    setInvoices(invoices.map(inv => {
      if (inv.id === id) {
        const nextStatus = inv.status === "Paid" ? "Sent" : "Paid";
        return { ...inv, status: nextStatus };
      }
      return inv;
    }));
  };

  const totalBilled = invoices.reduce((acc, curr) => acc + curr.grandTotal, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">Accounts Receivable</Badge>
            <span className="text-xs text-slate-400 font-mono">Invoice Billing Portal</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <FileSpreadsheet className="h-6 w-6 text-cyan-400" />
            Customer Invoices & Billing
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">Total Invoiced: <strong className="text-slate-100">${totalBilled.toLocaleString()}</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {invoices.map((inv) => (
          <Card key={inv.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-cyan-400">{inv.invoiceNumber}</span>
                <h3 className="text-base font-bold text-slate-100">{inv.customerName}</h3>
              </div>
              <Badge variant={inv.status === "Paid" ? "success" : "warning"}>
                {inv.status}
              </Badge>
            </div>

            <div className="flex justify-between items-center text-xs font-mono bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-400">Due: {inv.dueDate}</span>
              <span className="text-base font-black text-slate-100">${inv.grandTotal.toLocaleString()} {inv.currency}</span>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Billed Items</span>
              {inv.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs text-slate-300">
                  <span>{item.description} (x{item.quantity})</span>
                  <span className="font-mono">${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                variant={inv.status === "Paid" ? "secondary" : "primary"}
                size="sm"
                onClick={() => toggleStatus(inv.id)}
              >
                {inv.status === "Paid" ? "Mark as Sent" : "Mark as Paid"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
