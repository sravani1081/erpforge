"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, Organization, SystemSettings } from "@/types/domain";
import { DEMO_ORGANIZATION, DEMO_USER, DEMO_SETTINGS } from "@/lib/storage/demoData";
import { dbService } from "@/lib/storage/indexedDB";

interface ProjectContextType {
  activeOrg: Organization;
  currentUser: User;
  settings: SystemSettings;
  isSaving: boolean;
  lastSavedTime: string;
  isCommandPaletteOpen: boolean;
  toggleCommandPalette: () => void;
  triggerAutoSave: () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeOrg, setActiveOrg] = useState<Organization>(DEMO_ORGANIZATION);
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USER);
  const [settings, setSettings] = useState<SystemSettings>(DEMO_SETTINGS);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSavedTime, setLastSavedTime] = useState<string>("Just now");
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  useEffect(() => {
    async function loadState() {
      await dbService.init();
      const org = await dbService.getItem<Organization>("organization", DEMO_ORGANIZATION.id);
      if (org) setActiveOrg(org);

      const usr = await dbService.getItem<User>("user", DEMO_USER.id);
      if (usr) setCurrentUser(usr);
    }
    loadState();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const triggerAutoSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSavedTime(timeStr);
    }, 600);
  };

  const toggleCommandPalette = () => {
    setIsCommandPaletteOpen((prev) => !prev);
  };

  return (
    <ProjectContext.Provider
      value={{
        activeOrg,
        currentUser,
        settings,
        isSaving,
        lastSavedTime,
        isCommandPaletteOpen,
        toggleCommandPalette,
        triggerAutoSave,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
};
