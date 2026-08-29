"use client";

import React, { useState } from "react";
import { Zap, Play, Plus, ArrowRight, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DEMO_WORKFLOWS } from "@/lib/storage/demoData";
import { WorkflowGraph } from "@/types/domain";

export const WorkflowStudio: React.FC = () => {
  const [workflows, setWorkflows] = useState<WorkflowGraph[]>(DEMO_WORKFLOWS);
  const [executionLog, setExecutionLog] = useState<string[]>([]);

  const handleTestWorkflow = (wf: WorkflowGraph) => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = `[${timestamp}] Triggered "${wf.name}": Low Stock Event -> Evaluated SLA Condition (PASS) -> Auto-generated Purchase Order Draft ($45,000)`;
    setExecutionLog([newLog, ...executionLog]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success">Local AI Workflow Automation</Badge>
            <span className="text-xs text-slate-400 font-mono">Event Node Graph Architecture</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Zap className="h-6 w-6 text-emerald-400" />
            AI Workflow Automations & Node Graph
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workflows.map((wf) => (
          <Card key={wf.id} className="p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-bold text-slate-100">{wf.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{wf.description}</p>
              </div>
              <Badge variant="success">Active (Executed {wf.executionCount}x)</Badge>
            </div>

            {/* Visual Node Graph representation */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Visual Automation Pipeline</span>
              <div className="flex flex-wrap items-center gap-2">
                {Object.values(wf.nodes).map((node, nIdx) => (
                  <React.Fragment key={node.id}>
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/40 text-slate-200 shadow-md">
                      <span className="text-[10px] text-emerald-400 block font-bold">{node.type}</span>
                      <span className="font-bold">{node.title}</span>
                    </div>
                    {nIdx < Object.values(wf.nodes).length - 1 && (
                      <ArrowRight className="h-4 w-4 text-emerald-400" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <Button variant="primary" size="sm" onClick={() => handleTestWorkflow(wf)}>
                <Play className="h-3.5 w-3.5" />
                Simulate Execution
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Execution Log */}
      <Card className="p-4 space-y-2">
        <h2 className="text-sm font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Real-Time Workflow Execution Log
        </h2>
        {executionLog.length === 0 ? (
          <p className="text-xs text-slate-500 font-mono">No simulation executions logged yet. Click "Simulate Execution" above.</p>
        ) : (
          <div className="space-y-1 font-mono text-xs bg-slate-950 p-3 rounded border border-slate-800 text-emerald-300">
            {executionLog.map((log, lIdx) => (
              <div key={lIdx}>{log}</div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
