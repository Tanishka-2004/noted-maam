"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface UserProfile {
  id: string;
  name: string;
  firstName: string;
  initials: string;
  roleTitle: string;
  workspaceRole: "Owner" | "Admin" | "Manager" | "Member";
  email: string;
  focusArea: string;
  accentColor: string;
}

export const DEMO_PROFILES: UserProfile[] = [
  {
    id: "tanishka",
    name: "Tanishka Mudgal",
    firstName: "Tanishka",
    initials: "TM",
    roleTitle: "Product Manager · Host",
    workspaceRole: "Owner",
    email: "tanishka@notedmaam.ai",
    focusArea: "All Projects & Decision Governance",
    accentColor: "bg-[#FBF8F1] text-[#4A1724]",
  },
  {
    id: "rohan",
    name: "Rohan Varma",
    firstName: "Rohan",
    initials: "RV",
    roleTitle: "Tech Lead · Backend",
    workspaceRole: "Admin",
    email: "rohan@notedmaam.ai",
    focusArea: "OpenAPI Contracts & Auth Gateway",
    accentColor: "bg-amber-200 text-[#4A1724]",
  },
  {
    id: "sarah",
    name: "Sarah Jenkins",
    firstName: "Sarah",
    initials: "SJ",
    roleTitle: "Security & Compliance Lead",
    workspaceRole: "Manager",
    email: "sarah@notedmaam.ai",
    focusArea: "Telemetry Audits & Consent Rules",
    accentColor: "bg-rose-200 text-[#4A1724]",
  },
  {
    id: "aarohi",
    name: "Aarohi Sharma",
    firstName: "Aarohi",
    initials: "AS",
    roleTitle: "QA & Release Engineer",
    workspaceRole: "Member",
    email: "aarohi@notedmaam.ai",
    focusArea: "Database Migrations & Regression Tests",
    accentColor: "bg-emerald-200 text-[#4A1724]",
  },
];

interface ProfileContextType {
  activeProfile: UserProfile;
  profiles: UserProfile[];
  setProfileById: (id: string) => void;
}

const ProfileContext = createContext<ProfileContextType>({
  activeProfile: DEMO_PROFILES[0],
  profiles: DEMO_PROFILES,
  setProfileById: () => {},
});

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<string>("tanishka");

  useEffect(() => {
    const saved = localStorage.getItem("noted_maam_profile");
    if (saved && DEMO_PROFILES.some((p) => p.id === saved)) {
      setActiveId(saved);
    }
  }, []);

  const setProfileById = (id: string) => {
    if (DEMO_PROFILES.some((p) => p.id === id)) {
      setActiveId(id);
      localStorage.setItem("noted_maam_profile", id);
    }
  };

  const activeProfile = DEMO_PROFILES.find((p) => p.id === activeId) || DEMO_PROFILES[0];

  return (
    <ProfileContext.Provider value={{ activeProfile, profiles: DEMO_PROFILES, setProfileById }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
