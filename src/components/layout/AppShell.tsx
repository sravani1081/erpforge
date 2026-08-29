"use client";

import React from "react";
import { ProjectProvider } from "@/context/ProjectContext";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { CommandPalette } from "./CommandPalette";

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ProjectProvider>
      <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans antialiased">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />
          <main className="flex-1 p-6 overflow-y-auto">
            {children}
          </main>
        </div>
        <CommandPalette />
      </div>
    </ProjectProvider>
  );
};
