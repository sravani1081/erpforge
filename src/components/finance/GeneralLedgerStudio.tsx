"use client";

import React, { useState } from "react";
import { Landmark, Plus, CheckCircle, Clock, ShieldCheck, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { DEMO_JOURNAL_ENTRIES, DEMO_CHART_OF_ACCOUNTS } from "@/lib/storage/demoData";
import { JournalEntry } from "@/types/domain";

export const GeneralLedgerStudio: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>(DEMO_JOURNAL_ENTRIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [description, setDescription] = useState("");
  const [debitAmount, setDebitAmount] = useState(50000);

  const handlePostEntry = () => {
    if (!description) return;
    const newEntry: JournalEntry = {
      id: `je-2026-00${entries.length + 1}`,
      entryNumber: `JE-2026-00${entries.length + 1}`,
      date: new Date().toISOString().split("T")[0],
      description,
      status: "Posted",
      postedBy: "Alex Vance",
      totalDebit: debitAmount,
      totalCredit: debitAmount,
      lines: [
        { accountId: "acc-1010", accountCode: "1010", accountName: "Operating Cash & Bank", debit: debitAmount, credit: 0, memo: description },
        { accountId: "acc-4010", accountCode: "4010", accountName: "Enterprise Product Sales Revenue", debit: 0, credit: debitAmount, memo: "Settlement entry" }
      ]
    };
    setEntries([newEntry, ...entries]);
    setIsModalOpen(false);
    setDescription("");
  };

  const totalDebits = entries.reduce((acc, curr) => acc + curr.totalDebit, 0);
  const totalCredits = entries.reduce((acc, curr) => acc + curr.totalCredit, 0);
  const isBalanced = totalDebits === totalCredits;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success">Double-Entry Ledger</Badge>
            <span className="text-xs text-slate-400 font-mono">GAAP / IFRS Compliant</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Landmark className="h-6 w-6 text-emerald-400" />
            General Ledger & Journal Entries
          </h1>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Post Journal Entry
        </Button>
      </div>

      {/* Ledger Balancing Indicator */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-emerald-500/30">
          <span className="text-xs text-slate-400 font-mono uppercase">Total Posted Debits</span>
          <div className="text-2xl font-black text-emerald-400 font-mono mt-1">${totalDebits.toLocaleString()}</div>
        </Card>
        <Card className="border-cyan-500/30">
          <span className="text-xs text-slate-400 font-mono uppercase">Total Posted Credits</span>
          <div className="text-2xl font-black text-cyan-400 font-mono mt-1">${totalCredits.toLocaleString()}</div>
        </Card>
        <Card className={isBalanced ? "border-emerald-500/40 bg-emerald-950/20" : "border-rose-500/40 bg-rose-950/20"}>
          <span className="text-xs text-slate-400 font-mono uppercase">Ledger Equilibrium</span>
          <div className="flex items-center gap-2 mt-1">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span className="text-lg font-bold text-slate-100">{isBalanced ? "100% Balanced" : "Imbalance Detected"}</span>
          </div>
        </Card>
      </div>

      {/* Journal Entry List */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-300 font-mono uppercase tracking-wider">Posted Journal Voucher Stream</h2>
        {entries.map((entry) => (
          <Card key={entry.id} className="p-4 hover:border-slate-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-3 mb-3 gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">{entry.entryNumber}</span>
                  <Badge variant="success">{entry.status}</Badge>
                  <span className="text-xs text-slate-400 font-mono">{entry.date}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-200 mt-1">{entry.description}</h3>
              </div>
              <div className="text-right">
                <span className="block text-xs font-mono text-slate-400">Voucher Total</span>
                <span className="text-base font-extrabold text-slate-100 font-mono">${entry.totalDebit.toLocaleString()}</span>
              </div>
            </div>

            {/* Line items table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500">
                    <th className="pb-2">Code</th>
                    <th className="pb-2">Account Name</th>
                    <th className="pb-2 text-right">Debit ($)</th>
                    <th className="pb-2 text-right">Credit ($)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {entry.lines.map((line, lIdx) => (
                    <tr key={lIdx} className="hover:bg-slate-800/40">
                      <td className="py-1.5 text-emerald-400">{line.accountCode}</td>
                      <td className="py-1.5">{line.accountName}</td>
                      <td className="py-1.5 text-right font-bold text-slate-100">{line.debit ? `$${line.debit.toLocaleString()}` : "-"}</td>
                      <td className="py-1.5 text-right font-bold text-slate-100">{line.credit ? `$${line.credit.toLocaleString()}` : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ))}
      </div>

      {/* Post Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Post Double-Entry Journal Voucher">
        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Entry Description / Memo</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Q3 Consulting Revenue Settlement"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Settlement Amount ($)</label>
            <input
              type="number"
              value={debitAmount}
              onChange={(e) => setDebitAmount(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handlePostEntry}>Post to Ledger</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
