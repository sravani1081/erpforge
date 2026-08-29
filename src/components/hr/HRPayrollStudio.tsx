"use client";

import React, { useState } from "react";
import { Users, DollarSign, UserCheck, Calendar, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_EMPLOYEES } from "@/lib/storage/demoData";
import { Employee } from "@/types/domain";

export const HRPayrollStudio: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(DEMO_EMPLOYEES);

  const totalPayroll = employees.reduce((acc, curr) => acc + curr.baseSalary, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="purple">Human Capital Management</Badge>
            <span className="text-xs text-slate-400 font-mono">Payroll & Benefits Automation</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Users className="h-6 w-6 text-purple-400" />
            HR Employee Directory & Payroll
          </h1>
        </div>
        <span className="text-xs font-mono text-slate-400">Annual Base Payroll: <strong className="text-purple-300">${totalPayroll.toLocaleString()}</strong></span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {employees.map((emp) => (
          <Card key={emp.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl">
                {emp.avatarUrl}
              </div>
              <div>
                <span className="font-mono text-[10px] text-purple-400 font-bold">{emp.employeeCode}</span>
                <h3 className="text-sm font-bold text-slate-100 leading-tight">{emp.fullName}</h3>
                <span className="text-xs text-slate-400">{emp.jobTitle}</span>
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-xs text-slate-400 border-t border-slate-800 pt-3">
              <div className="flex justify-between">
                <span>Department:</span>
                <span className="text-slate-200">{emp.department}</span>
              </div>
              <div className="flex justify-between">
                <span>Base Salary:</span>
                <span className="font-bold text-emerald-400">${emp.baseSalary.toLocaleString()} / yr</span>
              </div>
              <div className="flex justify-between">
                <span>Pay Frequency:</span>
                <span>{emp.payFrequency}</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <Badge variant="success">{emp.status}</Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
