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
      iconBg: "bg-white/[0.10] text-[#FBF8F1]",
      title: "Hinglish & Audio Sync",
      desc: "Play real meetings or speak live in Hinglish and English with instant translation.",
    },
    {
      icon: ShieldCheck,
      iconBg: "bg-emerald-400/15 text-emerald-300",
      title: "Human Verification",
      desc: "AI proposes tasks with exact audio quotes; your team confirms before committing.",
    },
    {
      icon: Clock,
      iconBg: "bg-amber-300/15 text-amber-200",
      title: "Team Memory",
      desc: "Switch team profiles anytime and trace how every decision evolved over time.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#4A1724] bg-[radial-gradient(ellipse_at_top,_rgba(122,41,64,0.45)_0%,_rgba(74,23,36,1)_70%)] text-[#FBF8F1] selection:bg-[#FBF8F1] selection:text-[#4A1724] font-sans">
      {/* Minimal Frosted Burgundy iOS Top Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#4A1724]/80 backdrop-blur-2xl border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-[10px] bg-[#FBF8F1] shadow-sm flex items-center justify-center text-[#4A1724] group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-[#FBF8F1]">
              Noted Ma&apos;am
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-6 text-[13px] font-medium text-[#E9DFCE]">
            <Link href="/app/home" className="hover:text-[#FBF8F1] transition-colors">
              Workspace
            </Link>
            <Link href="/app/meetings" className="hover:text-[#FBF8F1] transition-colors">
              Demo Meetings
            </Link>
            <Link href="/app/knowledge" className="hover:text-[#FBF8F1] transition-colors">
              Memory
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => startMeeting()}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.12] text-[12px] font-medium text-[#FBF8F1] transition-all flex items-center gap-1.5"
            >
              <Mic className="w-3.5 h-3.5 text-rose-300" />
              <span>Live Mic</span>
            </button>
            <Link
              href="/app/home"
              className="px-4 py-1.5 rounded-full bg-[#FBF8F1] hover:bg-[#F7F1E5] text-[#4A1724] text-[12px] font-semibold transition-all shadow-xs"
            >
              Open App
            </Link>
          </div>
        </div>
      </header>

      {/* Clean iOS Hero */}
      <main className="max-w-4xl mx-auto px-5 pt-14 sm:pt-20 pb-20">
        <div className="text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.12] text-[12px] font-medium text-[#E9DFCE] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>English &amp; Hinglish · Evidence-Backed Decisions</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] text-[#FBF8F1] leading-[1.06]">
            Meetings end.
            <br />
            <span className="text-[#F3C6D0]">Work begins.</span>
          </h1>

          <p className="text-[16px] sm:text-[18px] text-[#E9DFCE] max-w-xl mx-auto leading-relaxed font-normal">
            Turn spoken calls and Hinglish voice notes into clear decisions and verified team tasks — with exact audio proof.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/app/home"
              className="px-6 py-3 rounded-full bg-[#FBF8F1] hover:bg-[#F7F1E5] text-[#4A1724] text-[14px] font-semibold transition-all flex items-center gap-2 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] hover:scale-[1.01]"
            >
              <span>Open Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/app/meetings/demo-meeting-1"
              className="px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-[#FBF8F1] border border-white/[0.14] backdrop-blur-md text-[14px] font-semibold transition-all flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-[#FBF8F1] text-[#FBF8F1]" />
              <span>Play Demo Audio</span>
            </Link>
          </div>
        </div>

        {/* Minimal iOS Frosted Preview Card */}
        <div className="mt-12 sm:mt-14 rounded-[28px] bg-[#5C1D2D]/85 backdrop-blur-2xl border border-white/[0.10] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] p-5 sm:p-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[12px] font-medium text-[#E9DFCE]">
              <span className="w-2 h-2 rounded-full bg-[#F3C6D0]" />
              <span>Client Hinglish Sync · 00:05</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-200 border border-emerald-400/20 text-[11px] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Human Verified
            </span>
          </div>

          <div className="rounded-2xl bg-[#4A1724]/80 border border-white/[0.06] px-4 py-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#E9DFCE]">
              <span>Rohan Varma · Spoken in Hinglish</span>
              <span className="px-2 py-0.5 rounded-full bg-white/[0.08] text-[#FBF8F1] border border-white/[0.10]">
                HI-EN → EN
              </span>
            </div>
            <p className="text-[14px] sm:text-[15px] font-medium text-[#FBF8F1]">
              &ldquo;Haan bilkul, main payment bug aaj sham tak fix kar dunga.&rdquo;
            </p>
            <p className="text-[13px] text-[#E9DFCE]">
              → Yes definitely, I will fix the payment bug by this evening.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#4A1724]/80 border border-white/[0.06] px-4 py-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#F3C6D0]">
                Action Extracted
              </span>
              <p className="text-[14px] font-semibold text-[#FBF8F1] mt-0.5">
                Fix payment bug before demo
              </p>
              <p className="text-[12px] text-[#E9DFCE] mt-0.5">
                Owner: Rohan Varma · Today 18:00 IST
              </p>
            </div>

            <div className="rounded-2xl bg-[#4A1724]/80 border border-white/[0.06] px-4 py-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                Decision Logged
              </span>
              <p className="text-[14px] font-semibold text-[#FBF8F1] mt-0.5">
                Simplify onboarding flow
              </p>
              <p className="text-[12px] text-[#E9DFCE] mt-0.5">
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
                className="rounded-[24px] bg-[#5C1D2D]/75 backdrop-blur-xl border border-white/[0.08] p-6 space-y-3 hover:bg-[#681F32]/85 transition-all"
              >
                <div className={`w-10 h-10 rounded-2xl ${item.iconBg} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-[15px] font-semibold tracking-tight text-[#FBF8F1]">
                  {item.title}
                </h2>
                <p className="text-[13px] text-[#E9DFCE] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Minimal iOS Footer */}
      <footer className="py-8 border-t border-white/[0.08] text-center text-[12px] text-[#CDBEA9]">
        Noted Ma&apos;am · AI proposes, humans decide.
      </footer>
    </div>
  );
}
