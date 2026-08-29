"use client";

import React, { useState } from "react";
import { Kanban, Plus, CheckCircle, Clock } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface Task {
  id: string;
  title: string;
  assignee: string;
  status: "Backlog" | "In Progress" | "Completed";
  priority: "High" | "Medium" | "Low";
}

export const TeamKanbanStudio: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "t1", title: "Review Q3 General Ledger Tax Settlement", assignee: "Samantha Reed", status: "In Progress", priority: "High" },
    { id: "t2", title: "Audit Multi-Warehouse Stock Transfer SLA", assignee: "Viktor Vance", status: "Backlog", priority: "Medium" },
    { id: "t3", title: "Verify Automated Reorder Workflow Trigger", assignee: "Dr. Aris Thorne", status: "Completed", priority: "High" }
  ]);

  const columns: Array<"Backlog" | "In Progress" | "Completed"> = ["Backlog", "In Progress", "Completed"];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">Workforce Collaboration</Badge>
            <span className="text-xs text-slate-400 font-mono">Team Task & Project Management</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Kanban className="h-6 w-6 text-cyan-400" />
            Team Kanban Board & Task Dispatch
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => (
          <div key={col} className="space-y-3">
            <div className="flex items-center justify-between bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="font-mono text-xs font-bold text-slate-200 uppercase">{col}</span>
              <Badge variant="neutral">{tasks.filter((t) => t.status === col).length}</Badge>
            </div>

            <div className="space-y-3">
              {tasks.filter((t) => t.status === col).map((task) => (
                <Card key={task.id} className="p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-slate-100">{task.title}</h4>
                    <Badge variant={task.priority === "High" ? "danger" : "info"}>{task.priority}</Badge>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 block">Assignee: {task.assignee}</span>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
