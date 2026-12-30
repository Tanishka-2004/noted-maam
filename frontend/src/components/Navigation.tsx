"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppMode } from "../context/AppModeContext";
import { useProfile } from "../context/ProfileContext";
import { useLiveMeeting } from "../context/LiveMeetingContext";
import {
  Home,
  Video,
  CheckSquare,
  Activity,
  BookOpen,
  Settings,
  Sparkles,
  ArrowRightLeft,
  Mic,
  ChevronDown,
  Check,
} from "lucide-react";

export function Navigation() {
  const pathname = usePathname();
  const { mode, toggleMode } = useAppMode();
  const { activeProfile, profiles, setProfileById } = useProfile();
  const { isRecording, startMeeting, openModal } = useLiveMeeting();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/app/home", icon: Home },
    { label: "Meetings", path: "/app/meetings", icon: Video, badge: mode === "DEMO" ? "3 Demo" : undefined },
    { label: "Work", path: "/app/work", icon: CheckSquare, badge: mode === "DEMO" ? "2 Verify" : undefined },
    { label: "Projects", path: "/app/projects", icon: Activity },
    { label: "Knowledge", path: "/app/knowledge", icon: BookOpen },
    { label: "Settings", path: "/app/settings", icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#681F32] bg-[#4A1724]/95 backdrop-blur-md text-[#FBF8F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div className="flex items-center gap-4 shrink-0">
          <Link href="/app/home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#FBF8F1] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center text-[#4A1724]">
              <Sparkles className="w-5 h-5 text-[#4A1724]" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-[#FBF8F1] flex items-center gap-2 font-sans">
                Noted Ma&apos;am
              </span>
              <span className="text-[11px] text-[#E9DFCE] block -mt-0.5 font-medium">Meetings End. Work Begins.</span>
            </div>
          </Link>
        </div>

        {/* Primary Job Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path || (item.path !== "/" && pathname?.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#FBF8F1] text-[#4A1724] shadow-sm font-bold"
                    : "text-[#E9DFCE] hover:text-[#FBF8F1] hover:bg-[#681F32]/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#4A1724]" : "text-[#CDBEA9]"}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#4A1724] text-[#FBF8F1]"
                        : "bg-[#681F32] text-[#FBF8F1] border border-[#7A2940]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Group: Profile Switcher, Mode Toggle & Live Meeting */}
        <div className="flex items-center gap-2">
          {/* Profile Switcher */}
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              aria-label="Switch Active Profile"
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all border border-[#7A2940] bg-[#5C1D2D] text-[#FBF8F1] hover:bg-[#681F32]"
            >
              <span
                className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${activeProfile.accentColor}`}
              >
                {activeProfile.initials}
              </span>
              <span className="hidden sm:inline">{activeProfile.firstName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#E9DFCE]" />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#5C1D2D] border border-[#7A2940] shadow-2xl p-2 z-50 space-y-1">
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E9DFCE]">
                  Switch Team Profile
                </div>
                {profiles.map((prof) => {
                  const selected = prof.id === activeProfile.id;
                  return (
                    <button
                      key={prof.id}
                      onClick={() => {
                        setProfileById(prof.id);
                        setProfileMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 transition-all ${
                        selected
                          ? "bg-[#FBF8F1] text-[#4A1724]"
                          : "hover:bg-[#681F32] text-[#FBF8F1]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                            selected ? "bg-[#4A1724] text-[#FBF8F1]" : prof.accentColor
                          }`}
                        >
                          {prof.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{prof.name}</div>
                          <div className={`text-[10px] truncate ${selected ? "text-[#681F32]" : "text-[#E9DFCE]"}`}>
                            {prof.roleTitle}
                          </div>
                        </div>
                      </div>
                      {selected && <Check className="w-4 h-4 shrink-0 text-[#4A1724]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mode Switcher */}
          <button
            onClick={toggleMode}
            title={mode === "DEMO" ? "Switch to Real Production Mode" : "Switch to Demo Mode"}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border border-[#7A2940] bg-[#681F32] text-[#FBF8F1] hover:bg-[#7A2940] shadow-xs"
          >
            <span className={`w-2 h-2 rounded-full ${mode === "DEMO" ? "bg-[#FBF8F1]" : "bg-emerald-400 animate-pulse"}`} />
            <span className="hidden sm:inline">{mode === "DEMO" ? "Demo" : "Real"}</span>
            <ArrowRightLeft className="w-3 h-3 text-[#E9DFCE]" />
          </button>

          {/* Live Meeting Launcher Button */}
          {isRecording ? (
            <button
              onClick={openModal}
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-[#FBF8F1] text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm animate-pulse"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>Recording</span>
            </button>
          ) : (
            <button
              onClick={() => startMeeting()}
              className="px-3 py-1.5 rounded-xl bg-[#FBF8F1] hover:bg-[#F7F1E5] text-[#4A1724] text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
            >
              <Mic className="w-3.5 h-3.5 text-rose-700" />
              <span className="hidden sm:inline">Live Meeting</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex overflow-x-auto gap-2 px-4 py-2 border-t border-[#681F32] bg-[#3D131D] no-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.path || (item.path !== "/" && pathname?.startsWith(item.path));
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all ${
                isActive ? "bg-[#FBF8F1] text-[#4A1724]" : "text-[#E9DFCE]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
