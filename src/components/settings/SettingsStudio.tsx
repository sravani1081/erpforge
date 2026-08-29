"use client";

import React, { useState } from "react";
import { Settings, Download, Upload, RefreshCw, ShieldAlert, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { dbService } from "@/lib/storage/indexedDB";
import { useProject } from "@/context/ProjectContext";

export const SettingsStudio: React.FC = () => {
  const { activeOrg, settings } = useProject();
  const [jsonText, setJsonText] = useState("");
  const [message, setMessage] = useState("");

  const handleExportJSON = async () => {
    const jsonStr = await dbService.exportDatabaseJSON();
    setJsonText(jsonStr);

    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ERPForge_Backup_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Database exported successfully!");
  };

  const handleImportJSON = async () => {
    if (!jsonText) return;
    const success = await dbService.importDatabaseJSON(jsonText);
    if (success) {
      setMessage("Database imported and restored successfully!");
    } else {
      setMessage("Failed to parse JSON backup. Verify JSON syntax.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="info">System Administration</Badge>
            <span className="text-xs text-slate-400 font-mono">Local Data Backup & Recovery</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Settings className="h-6 w-6 text-emerald-400" />
            System Settings & JSON Database Backup
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Download className="h-4 w-4 text-emerald-400" />
            Local Database Export (JSON Backup)
          </h3>
          <p className="text-xs text-slate-400">
            Export all IndexedDB stores (General Ledger, Invoices, Warehouses, Stock Items, CRM Deals, HR Payroll, Work Orders, Workflows, Audit Logs) into a single JSON backup.
          </p>
          <Button variant="primary" onClick={handleExportJSON}>
            <Download className="h-4 w-4" />
            Download Complete JSON Backup
          </Button>
        </Card>

        <Card className="p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Upload className="h-4 w-4 text-cyan-400" />
            Restore Database from JSON Backup
          </h3>
          <p className="text-xs text-slate-400">
            Paste JSON backup content below to restore all enterprise stores.
          </p>
          <textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            placeholder="Paste JSON database backup text here..."
            className="w-full h-24 bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-emerald-500"
          />
          <Button variant="outline" onClick={handleImportJSON}>
            <Upload className="h-4 w-4" />
            Restore Database
          </Button>
        </Card>
      </div>

      {message && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-lg text-xs font-mono text-emerald-300 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400" />
          {message}
        </div>
      )}
    </div>
  );
};
