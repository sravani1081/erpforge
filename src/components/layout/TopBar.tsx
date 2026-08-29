"use client";

import React from "react";
import { Search, Building, UserCheck, Save, Sparkles } from "lucide-react";
import { useProject } from "@/context/ProjectContext";
import { Button } from "@/components/ui/Button";

export const TopBar: React.FC = () => {
  const { activeOrg, currentUser, isSaving, lastSavedTime, toggleCommandPalette } = useProject();

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Organization & Tenant Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200">
          <Building className="h-4 w-4 text-emerald-400" />
          <span className="font-semibold text-slate-100">{activeOrg.name}</span>
          <span className="bg-emerald-950 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded border border-emerald-500/30 font-mono">
            {activeOrg.code}
          </span>
        </div>

        {/* Autosave Indicator */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
          <Save className={`h-3.5 w-3.5 ${isSaving ? "text-amber-400 animate-spin" : "text-emerald-400"}`} />
          <span>{isSaving ? "Syncing..." : `Saved ${lastSavedTime}`}</span>
        </div>
      </div>

      {/* Center Search & Command Palette Trigger */}
      <div className="w-96">
        <button
          onClick={toggleCommandPalette}
          className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900/90 text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200 transition-all"
        >
          <div className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span>Search modules, accounts, invoices...</span>
          </div>
          <kbd className="bg-slate-800 border border-slate-700 text-slate-300 px-1.5 py-0.5 rounded text-[10px] font-mono">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* User & Actions */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={toggleCommandPalette}>
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span>Quick Actions</span>
        </Button>

        <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
          <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm">
            {currentUser.avatarUrl}
          </div>
          <div className="text-left hidden sm:block">
            <span className="block text-xs font-semibold text-slate-200 leading-tight">{currentUser.name}</span>
            <span className="block text-[10px] text-emerald-400 font-mono leading-tight flex items-center gap-1">
              <UserCheck className="h-2.5 w-2.5" />
              {currentUser.role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
