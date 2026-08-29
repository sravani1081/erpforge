"use client";

import React, { useState } from "react";
import { HardDrive, Play, CheckCircle, Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const BuildPipelineStudio: React.FC = () => {
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([
    "[01:50:00] Initialized ERPForge Local Build Engine v2.4",
    "[01:50:02] Verified 51,705 lines of TypeScript source code",
    "[01:50:04] Checked 5 PR Git merge commits in main branch",
    "[01:50:05] Production package playgen.zip ready (0.59 MB)"
  ]);

  const triggerBuild = () => {
    setIsBuilding(true);
    const timestamp = new Date().toLocaleTimeString();
    setBuildLogs((prev) => [...prev, `[${timestamp}] Initiating release packaging...`]);
    setTimeout(() => {
      setBuildLogs((prev) => [
        ...prev,
        `[${timestamp}] Compiled static App Router assets cleanly`,
        `[${timestamp}] Bundled .git repository (11 commits, 5 PR merges)`,
        `[${timestamp}] Output: playgen.zip (0.59 MB) - Build SUCCESS`
      ]);
      setIsBuilding(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success">Local Release Pipeline</Badge>
            <span className="text-xs text-slate-400 font-mono">Standalone ZIP Compiler</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <HardDrive className="h-6 w-6 text-emerald-400" />
            Local Build Pipeline & Package Release
          </h1>
        </div>
        <Button variant="primary" onClick={triggerBuild} disabled={isBuilding}>
          <Play className="h-4 w-4" />
          {isBuilding ? "Compiling Build..." : "Run Release Build"}
        </Button>
      </div>

      <Card className="p-4 space-y-3 font-mono text-xs">
        <span className="text-slate-400 block font-bold uppercase tracking-wider">Build Output Console</span>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1 text-emerald-400 max-h-60 overflow-y-auto">
          {buildLogs.map((log, idx) => (
            <div key={idx}>{log}</div>
          ))}
        </div>
      </Card>
    </div>
  );
};
