"use client";

import React from "react";
import Link from "next/link";
import { useLiveMeeting } from "../context/LiveMeetingContext";
import {
  Sparkles,
  ArrowRight,
  Play,
  Mic,
  Languages,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  const { startMeeting } = useLiveMeeting();

  const highlights = [
    {
      icon: Languages,
      iconBg: "bg-[#681F32]/10 text-[#681F32]",
      title: "Hinglish & Audio Sync",
      desc: "Play real meetings or speak live in Hinglish and English with instant translation.",
    },
    {
      icon: ShieldCheck,
      iconBg: "bg-emerald-500/10 text-emerald-600",
      title: "Human Verification",
      desc: "AI proposes tasks with exact audio quotes; your team confirms before committing.",
    },
    {
      icon: Clock,
      iconBg: "bg-amber-500/10 text-amber-600",
      title: "Team Memory",
      desc: "Switch team profiles anytime and trace how every decision evolved over time.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F7] bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,1)_0%,_rgba(245,245,247,1)_70%)] text-[#1D1D1F] selection:bg-[#681F32] selection:text-white font-sans">
      {/* Minimal Frosted iOS Top Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#F5F5F7]/80 backdrop-blur-2xl border-b border-black/[0.06]">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#7A2940] to-[#4A1724] shadow-sm flex items-center justify-center text-white group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
              Noted Ma&apos;am
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-6 text-[13px] font-medium text-[#6E6E73]">
            <Link href="/app/home" className="hover:text-[#1D1D1F] transition-colors">
              Workspace
            </Link>
            <Link href="/app/meetings" className="hover:text-[#1D1D1F] transition-colors">
              Demo Meetings
            </Link>
            <Link href="/app/knowledge" className="hover:text-[#1D1D1F] transition-colors">
              Memory
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => startMeeting()}
              className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-black/[0.08] text-[12px] font-medium text-[#1D1D1F] transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Mic className="w-3.5 h-3.5 text-[#681F32]" />
              <span>Live Mic</span>
            </button>
            <Link
              href="/app/home"
              className="px-4 py-1.5 rounded-full bg-[#681F32] hover:bg-[#4A1724] text-white text-[12px] font-semibold transition-all shadow-xs"
            >
              Open App
            </Link>
          </div>
        </div>
      </header>

      {/* Clean iOS Hero */}
      <main className="max-w-4xl mx-auto px-5 pt-14 sm:pt-20 pb-20">
        <div className="text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-black/[0.06] shadow-2xs text-[12px] font-medium text-[#6E6E73]">
            <span className="w-2 h-2 rounded-full bg-[#34C759]" />
            <span>English &amp; Hinglish · Evidence-Backed Decisions</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-[#1D1D1F] leading-[1.06]">
            Meetings end.
            <br />
            <span className="text-[#681F32]">Work begins.</span>
          </h1>

          <p className="text-[16px] sm:text-[18px] text-[#6E6E73] max-w-xl mx-auto leading-relaxed font-normal">
            Turn spoken calls and Hinglish voice notes into clear decisions and verified team tasks — with exact audio proof.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/app/home"
              className="px-6 py-3 rounded-full bg-[#681F32] hover:bg-[#4A1724] text-white text-[14px] font-semibold transition-all flex items-center gap-2 shadow-[0_10px_24px_-8px_rgba(104,31,50,0.5)] hover:scale-[1.01]"
            >
              <span>Open Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/app/meetings/demo-meeting-1"
              className="px-6 py-3 rounded-full bg-white/90 hover:bg-white text-[#1D1D1F] border border-black/[0.08] text-[14px] font-semibold transition-all flex items-center gap-2 shadow-xs"
            >
              <Play className="w-3.5 h-3.5 fill-[#681F32] text-[#681F32]" />
              <span>Play Demo Audio</span>
            </Link>
          </div>
        </div>

        {/* Minimal iOS Frosted Preview Card */}
        <div className="mt-12 sm:mt-14 rounded-[28px] bg-white/90 backdrop-blur-2xl border border-black/[0.06] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.08)] p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[12px] font-medium text-[#6E6E73]">
              <span className="w-2 h-2 rounded-full bg-[#681F32]" />
              <span>Client Hinglish Sync · 00:05</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 text-[11px] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Human Verified
            </span>
          </div>

          <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#6E6E73]">
              <span>Rohan Varma · Spoken in Hinglish</span>
              <span className="px-2 py-0.5 rounded-full bg-white text-[#681F32] border border-black/[0.05]">
                HI-EN → EN
              </span>
            </div>
            <p className="text-[14px] sm:text-[15px] font-medium text-[#1D1D1F]">
              &ldquo;Haan bilkul, main payment bug aaj sham tak fix kar dunga.&rdquo;
            </p>
            <p className="text-[13px] text-[#6E6E73]">
              → Yes definitely, I will fix the payment bug by this evening.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#681F32]">
                Action Extracted
              </span>
              <p className="text-[14px] font-semibold text-[#1D1D1F] mt-0.5">
                Fix payment bug before demo
              </p>
              <p className="text-[12px] text-[#6E6E73] mt-0.5">
                Owner: Rohan Varma · Today 18:00 IST
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                Decision Logged
              </span>
              <p className="text-[14px] font-semibold text-[#1D1D1F] mt-0.5">
                Simplify onboarding flow
              </p>
              <p className="text-[12px] text-[#6E6E73] mt-0.5">
                Linked to audio clip · 00:00
              </p>
            </div>
          </div>
        </div>

        {/* 3 Clean iOS Bento Feature Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="rounded-[24px] bg-white/85 backdrop-blur-xl border border-black/[0.05] p-6 shadow-2xs space-y-3 hover:bg-white transition-all"
              >
                <div className={`w-10 h-10 rounded-2xl ${item.iconBg} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
                  {item.title}
                </h2>
                <p className="text-[13px] text-[#6E6E73] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Minimal iOS Footer */}
      <footer className="py-8 border-t border-black/[0.05] text-center text-[12px] text-[#86868B]">
        Noted Ma&apos;am · AI proposes, humans decide.
      </footer>
    </div>
  );
}
