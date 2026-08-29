"use client";

import React, { useState } from "react";
import { Bug as BugIcon, CheckCircle, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DEMO_BUGS } from "@/lib/storage/demoData";
import { Bug } from "@/types/domain";

export const BugTrackerStudio: React.FC = () => {
  const [bugs] = useState<Bug[]>(DEMO_BUGS);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="warning">System Quality Assurance</Badge>
            <span className="text-xs text-slate-400 font-mono">Bug & Issue Tracking Studio</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <BugIcon className="h-6 w-6 text-amber-400" />
            Quality QA & Issue Tracker
          </h1>
        </div>
      </div>

      <div className="space-y-4">
        {bugs.map((bug) => (
          <Card key={bug.id} className="p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-xs text-amber-400 font-bold">{bug.bugCode}</span>
                <h3 className="text-base font-bold text-slate-100">{bug.title}</h3>
              </div>
              <Badge variant={bug.severity === "High" ? "danger" : "warning"}>{bug.severity} Severity</Badge>
            </div>
            <p className="text-xs text-slate-300 font-mono bg-slate-950/60 p-2.5 rounded border border-slate-800">
              {bug.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};
