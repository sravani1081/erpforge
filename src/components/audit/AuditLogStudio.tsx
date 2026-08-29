"use client";

import React, { useState } from "react";
import { ShieldCheck, Lock, Activity } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DEMO_AUDIT_LOGS } from "@/lib/storage/demoData";
import { AuditLog } from "@/types/domain";

export const AuditLogStudio: React.FC = () => {
  const [logs] = useState<AuditLog[]>(DEMO_AUDIT_LOGS);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success">Immutable Audit Trail</Badge>
            <span className="text-xs text-slate-400 font-mono">SOC2 / ISO27001 Security Standard</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
            Real-Time System Audit Log
          </h1>
        </div>
      </div>

      <Card className="p-4 space-y-3 font-mono text-xs">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-800 text-slate-500">
              <th className="pb-2">Timestamp</th>
              <th className="pb-2">User</th>
              <th className="pb-2">Action</th>
              <th className="pb-2">Module</th>
              <th className="pb-2">Details</th>
              <th className="pb-2 text-right">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/40">
                <td className="py-2.5 text-slate-400">{log.timestamp}</td>
                <td className="py-2.5 font-bold text-emerald-400">{log.userName}</td>
                <td className="py-2.5 font-bold text-slate-100">{log.action}</td>
                <td className="py-2.5 text-cyan-400">{log.module}</td>
                <td className="py-2.5">{log.details}</td>
                <td className="py-2.5 text-right text-slate-500">{log.ipAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
