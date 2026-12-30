"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Navigation } from "../../../../components/Navigation";
import { TrustBadge } from "../../../../components/TrustBadge";
import { ProvenanceDrawer, ProvenanceData } from "../../../../components/ProvenanceDrawer";
import { getDemoMeetingById } from "../../../../lib/demo-meetings";
import {
  Play,
  Pause,
  Check,
  Sparkles,
  ShieldCheck,
  Volume2,
  ArrowLeft,
  RotateCcw,
  HelpCircle,
  Languages,
} from "lucide-react";

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const rem = (s % 60).toString().padStart(2, "0");
  return `${m}:${rem}`;
}

export default function AppMeetingDetailPage() {
  const params = useParams();
  const meetingId = typeof params?.id === "string" ? params.id : "demo-meeting-1";
  const meeting = getDemoMeetingById(meetingId);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [durationSec, setDurationSec] = useState(meeting.totalSec);
  const [showTranslations, setShowTranslations] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confirmedTasks, setConfirmedTasks] = useState<Record<string, boolean>>({});
  const [activeProvenance, setActiveProvenance] = useState<ProvenanceData | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    setIsPlaying(false);
    setCurrentSec(0);
    setDurationSec(meeting.totalSec);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [meeting.id, meeting.totalSec]);

  const activeUtterance = meeting.utterances.find(
    (u) => isPlaying && currentSec >= u.startSec && currentSec < u.endSec
  );

  const toggleMainPlayback = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      showToast("Audio playback paused");
    } else {
      try {
        await el.play();
        setIsPlaying(true);
        showToast(`Playing ${meeting.title}`);
      } catch {
        showToast("Click Play again to allow browser audio playback");
      }
    }
  };

  const handlePlayAudioFrom = async (timestamp: string) => {
    const target = meeting.utterances.find((u) => u.timestamp === timestamp);
    const seekSec = target ? target.startSec : 0;
    setCurrentSec(seekSec);
    const el = audioRef.current;
    if (el) {
      el.currentTime = seekSec;
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
    showToast(`Playing audio from ${timestamp}`);
  };

  const toggleConfirm = (taskId: string, title: string) => {
    const nextState = !confirmedTasks[taskId];
    setConfirmedTasks((prev) => ({ ...prev, [taskId]: nextState }));
    if (nextState) {
      showToast(`Task confirmed: "${title.slice(0, 30)}..."`);
    } else {
      showToast(`Reverted to SUGGESTED: "${title.slice(0, 30)}..."`);
    }
  };

  return (
    <div className="min-h-screen bg-[#4A1724] text-[#FBF8F1] pb-16 font-sans">
      <Navigation />
      <ProvenanceDrawer
        data={activeProvenance}
        onClose={() => setActiveProvenance(null)}
        onPlayAudio={handlePlayAudioFrom}
      />

      {/* Hidden real WAV audio element */}
      <audio
        ref={audioRef}
        src={meeting.audioUrl}
        preload="auto"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDurationSec(d);
        }}
        onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentSec(0);
        }}
      />

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#FBF8F1] text-[#4A1724] px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <Sparkles className="w-4 h-4 text-[#4A1724]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Back Link & Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/app/meetings" className="text-xs text-[#E9DFCE] hover:text-[#FBF8F1] flex items-center gap-1 font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Meetings</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTranslations(!showTranslations)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                showTranslations
                  ? "bg-emerald-800/80 border-emerald-400 text-[#FBF8F1]"
                  : "bg-[#5C1D2D] border-[#7A2940] text-[#E9DFCE]"
              }`}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{showTranslations ? "Hinglish → English Translation: ON" : "Show Original Transcript Only"}</span>
            </button>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FBF8F1]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Outcome Verification Mode Active</span>
            </div>
          </div>
        </div>

        {/* Meeting Overview & Audio Deck */}
        <div className="p-6 rounded-2xl bg-[#5C1D2D] border border-[#7A2940] space-y-4 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FBF8F1] text-[#4A1724]">
                Primary Project: {meeting.project}
              </span>
              <h1 className="text-2xl font-extrabold text-[#FBF8F1] mt-1 font-display">{meeting.title}</h1>
              <p className="text-xs text-[#E9DFCE] mt-0.5 font-medium">
                Recorded {meeting.date} • Duration {meeting.duration} • {meeting.participants} Speakers Diarized • Multilingual (EN / HI-EN)
              </p>
            </div>

            {/* Real Audio Player Controls */}
            <div className="flex flex-col gap-2 bg-[#4A1724] p-3.5 rounded-xl border border-[#681F32] min-w-[270px]">
              <div className="flex items-center gap-4">
                <button
                  onClick={toggleMainPlayback}
                  aria-label={isPlaying ? "Pause Audio" : "Play Audio"}
                  className="w-10 h-10 rounded-full bg-[#FBF8F1] hover:bg-[#F7F1E5] text-[#4A1724] flex items-center justify-center shadow-md transition-transform hover:scale-105 shrink-0"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-[#4A1724]" /> : <Play className="w-5 h-5 fill-[#4A1724] ml-0.5" />}
                </button>
                <div className="flex-1">
                  <span className="text-xs font-bold text-[#FBF8F1] block">
                    {formatSec(currentSec)} / {formatSec(durationSec)}
                  </span>
                  <span className="text-[10px] text-[#E9DFCE] font-medium">
                    {isPlaying ? "Playing Real Demo WAV Stream..." : `Audio: ${meeting.audioUrl.split("/").pop()}`}
                  </span>
                </div>
                <Volume2 className={`w-4 h-4 ${isPlaying ? "text-emerald-400 animate-pulse" : "text-[#E9DFCE]"}`} />
              </div>

              <input
                type="range"
                min={0}
                max={durationSec || 1}
                step={0.1}
                value={currentSec}
                aria-label="Audio Seek Bar"
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setCurrentSec(val);
                  if (audioRef.current) audioRef.current.currentTime = val;
                }}
                className="w-full accent-[#FBF8F1] h-1.5 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* OUTCOME-FIRST HIERARCHY */}
        <div className="space-y-6">
          {/* SECTION 1: WHAT HAPPENED */}
          <div className="p-6 rounded-2xl bg-[#5C1D2D] border border-[#7A2940] space-y-2 shadow-md">
            <h2 className="text-xs font-bold text-[#FBF8F1] uppercase tracking-wider font-sans">WHAT HAPPENED</h2>
            <p className="text-sm text-[#FBF8F1] leading-relaxed font-medium">{meeting.summary}</p>
          </div>

          {/* SECTION 2: ACTION ITEMS */}
          <div className="p-6 rounded-2xl bg-[#5C1D2D] border border-[#7A2940] space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-[#7A2940] pb-3">
              <h2 className="text-xs font-bold text-[#FBF8F1] uppercase tracking-wider font-sans">ACTION ITEMS (AI PROPOSALS)</h2>
              <span className="text-[11px] text-[#E9DFCE] font-medium">Click Inspector for Provenance</span>
            </div>

            {meeting.utterances
              .filter((u) => u.extractedTask)
              .map((u) => {
                const task = u.extractedTask!;
                const isConfirmed = confirmedTasks[task.id];
                return (
                  <div key={task.id} className="p-4 rounded-xl bg-[#4A1724] border border-[#681F32] space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <TrustBadge
                            state="CONFIRMED"
                            customLabel={isConfirmed ? "CONFIRMED · Human verified" : "PROPOSED"}
                          />
                          <span className="text-xs text-[#E9DFCE]">
                            Assignee: <strong className="text-[#FBF8F1]">{task.owner}</strong>
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-[#FBF8F1]">{task.title}</h3>
                      </div>

                      <button
                        onClick={() => setActiveProvenance(task.provenance)}
                        className="px-3 py-1.5 rounded-lg border border-[#7A2940] bg-[#681F32] text-[#FBF8F1] text-xs font-semibold hover:bg-[#7A2940] flex items-center gap-1 shrink-0"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-[#FBF8F1]" />
                        <span>Why am I seeing this?</span>
                      </button>
                    </div>

                    <div className="p-3 rounded-lg bg-[#5C1D2D] border border-[#7A2940] text-xs text-[#FBF8F1] space-y-1 font-medium">
                      <div className="flex items-center justify-between gap-2">
                        <span className="italic">&ldquo;{u.text}&rdquo;</span>
                        <button
                          onClick={() => handlePlayAudioFrom(u.timestamp)}
                          className="text-[11px] text-[#E9DFCE] font-bold hover:underline flex items-center gap-1 shrink-0 ml-2"
                        >
                          <Play className="w-3 h-3 fill-[#E9DFCE]" />
                          <span>{u.timestamp}</span>
                        </button>
                      </div>
                      {showTranslations && u.translatedText && (
                        <div className="text-[11px] text-emerald-200 flex items-center gap-1.5">
                          <Languages className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>
                            <strong>EN:</strong> {u.translatedText}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end pt-1">
                      {isConfirmed ? (
                        <button
                          onClick={() => toggleConfirm(task.id, task.title)}
                          className="px-4 py-2 rounded-xl border border-[#7A2940] bg-[#681F32] text-[#FBF8F1] text-xs font-semibold flex items-center gap-1.5"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Undo Confirmation</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => toggleConfirm(task.id, task.title)}
                          className="px-4 py-2 rounded-xl bg-[#FBF8F1] hover:bg-[#F7F1E5] text-[#4A1724] text-xs font-bold shadow-md flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5 text-[#4A1724]" />
                          <span>Confirm &amp; Assign Commitment</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>

          {/* SECTION 3: DECISIONS */}
          <div className="p-6 rounded-2xl bg-[#5C1D2D] border border-[#7A2940] space-y-3 shadow-md">
            <h2 className="text-xs font-bold text-[#FBF8F1] uppercase tracking-wider font-sans">CONFIRMED DECISIONS</h2>

            {meeting.utterances
              .filter((u) => u.extractedDecision)
              .map((u) => {
                const dec = u.extractedDecision!;
                return (
                  <div key={dec.id} className="p-4 rounded-xl bg-[#4A1724] border border-[#681F32] space-y-1.5">
                    <TrustBadge state="CONFIRMED" customLabel="CONFIRMED DECISION" />
                    <h3 className="font-bold text-sm text-[#FBF8F1] mt-1">{dec.summary}</h3>
                    <p className="text-xs text-[#E9DFCE] font-medium">{dec.rationale}</p>
                    <div className="text-[11px] text-[#E9DFCE] pt-1 font-medium">
                      Evidence quote at {u.timestamp}: &ldquo;{u.text}&rdquo;
                    </div>
                  </div>
                );
              })}
          </div>

          {/* SECTION 4: TRANSCRIPT (MULTILINGUAL + AUDIO SYNC) */}
          <details open className="p-6 rounded-2xl bg-[#5C1D2D] border border-[#7A2940] space-y-4 shadow-md">
            <summary className="text-xs font-bold text-[#FBF8F1] uppercase tracking-wider font-sans cursor-pointer hover:underline flex items-center justify-between">
              <span>FULL TRANSCRIPT &amp; DIARIZATION (MULTILINGUAL + AUDIO SYNC)</span>
              <span className="text-[11px] text-[#E9DFCE]">{meeting.utterances.length} utterances (Click timestamp to play)</span>
            </summary>

            <div className="space-y-3 pt-4 border-t border-[#7A2940]">
              {meeting.utterances.map((u) => {
                const isActive = activeUtterance?.id === u.id;
                return (
                  <div
                    key={u.id}
                    className={`p-4 rounded-xl border space-y-1.5 font-medium transition-all ${
                      isActive ? "bg-[#681F32] border-emerald-400 shadow-lg" : "bg-[#4A1724] border-[#681F32]"
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#FBF8F1]">{u.speaker}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#5C1D2D] text-[#E9DFCE] font-mono">
                          {u.langTag}
                        </span>
                      </div>
                      <button
                        onClick={() => handlePlayAudioFrom(u.timestamp)}
                        className="text-[#E9DFCE] hover:text-[#FBF8F1] hover:underline flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{u.timestamp}</span>
                      </button>
                    </div>
                    <p className="text-xs text-[#FBF8F1]">{u.text}</p>
                    {showTranslations && u.translatedText && (
                      <p className="text-xs text-emerald-200 pt-1 border-t border-[#7A2940]/60 flex items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>
                          <strong>Translated (EN):</strong> {u.translatedText}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </details>
        </div>
      </main>
    </div>
  );
}
