"use client";

import React, { useState, useEffect } from "react";
import { Activity, Cpu, HardDrive } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const PerformanceProfiler: React.FC = () => {
  const [fps, setFps] = useState(60);
  const [memoryHeap, setMemoryHeap] = useState(42.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setFps(Math.floor(58 + Math.random() * 4));
      setMemoryHeap(Number((41 + Math.random() * 3).toFixed(1)));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success">Runtime Diagnostics</Badge>
            <span className="text-xs text-slate-400 font-mono">Frame Budget & Memory Monitor</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Activity className="h-6 w-6 text-emerald-400" />
            System Performance Profiler
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-emerald-500/30">
          <span className="text-xs text-slate-400 font-mono uppercase">UI Render Rate</span>
          <div className="text-3xl font-black text-emerald-400 font-mono mt-1">{fps} FPS</div>
          <span className="text-[10px] text-slate-500 font-mono">16.6ms Target Frame Budget</span>
        </Card>
        <Card className="border-cyan-500/30">
          <span className="text-xs text-slate-400 font-mono uppercase">JS Memory Heap</span>
          <div className="text-3xl font-black text-cyan-400 font-mono mt-1">{memoryHeap} MB</div>
          <span className="text-[10px] text-slate-500 font-mono">IndexedDB Storage Cache</span>
        </Card>
        <Card className="border-purple-500/30">
          <span className="text-xs text-slate-400 font-mono uppercase">AI Anomaly Ticks</span>
          <div className="text-3xl font-black text-purple-400 font-mono mt-1">120 Hz</div>
          <span className="text-[10px] text-slate-500 font-mono">Background Web Worker</span>
        </Card>
      </div>
    </div>
  );
};
