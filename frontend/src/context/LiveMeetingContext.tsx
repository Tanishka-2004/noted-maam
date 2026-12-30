"use client";

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { useProfile } from "./ProfileContext";

export interface LiveTranscriptItem {
  id: string;
  speaker: string;
  speakerTag: string;
  timestamp: string;
  text: string;
  translatedText?: string;
  detectedLang?: string;
}

export interface LiveExtractedItem {
  id: string;
  type: "ACTION" | "DECISION" | "CONFLICT";
  title: string;
  assignee?: string;
  evidence: string;
  confidence: string;
  trustBadge: "CONFIRMED" | "PARTIAL" | "CONFLICTING";
}

export type InputLanguage = "en-IN" | "hi-IN" | "en-US" | "es-ES" | "fr-FR";

interface LiveMeetingContextType {
  isRecording: boolean;
  isPaused: boolean;
  isModalOpen: boolean;
  elapsedSeconds: number;
  meetingTitle: string;
  selectedProject: string;
  audioSourceMode: "MIC_ONLY" | "SYSTEM_TAB_AUDIO";
  inputLanguage: InputLanguage;
  autoTranslate: boolean;
  micStatus: "idle" | "live" | "simulated" | "denied";
  audioLevel: number;
  interimText: string;
  isDemoStreaming: boolean;
  transcript: LiveTranscriptItem[];
  extractedItems: LiveExtractedItem[];
  startMeeting: (title?: string, project?: string, sourceMode?: "MIC_ONLY" | "SYSTEM_TAB_AUDIO") => void;
  pauseMeeting: () => void;
  resumeMeeting: () => void;
  endMeeting: () => void;
  openModal: () => void;
  closeModal: () => void;
  triggerDemoStream: () => void;
  setAudioSourceMode: (mode: "MIC_ONLY" | "SYSTEM_TAB_AUDIO") => void;
  setInputLanguage: (lang: InputLanguage) => void;
  setAutoTranslate: (val: boolean) => void;
  setSelectedProject: (proj: string) => void;
  setMeetingTitle: (title: string) => void;
}

const LiveMeetingContext = createContext<LiveMeetingContextType | undefined>(undefined);

const DEMO_SPEECH_STREAM: {
  speaker: string;
  speakerTag: string;
  text: string;
  translatedText?: string;
  detectedLang?: string;
  actionExtract?: LiveExtractedItem;
}[] = [
  {
    speaker: "Tanishka",
    speakerTag: "SPEAKER_01",
    text: "Alright team, let's start the Q3 Auth Gateway and Infrastructure sync. We need to align on deliverables.",
    detectedLang: "en",
  },
  {
    speaker: "Rahul Sharma",
    speakerTag: "SPEAKER_02",
    text: "Target launch date for the auth gateway is currently set to October 12th, but QA requires 4 more days.",
    detectedLang: "en",
  },
  {
    speaker: "Rahul Sharma",
    speakerTag: "SPEAKER_02",
    text: "Hum launch date October 12 se October 19 ko lock kar rahe hain.",
    translatedText: "We are locking the launch date from October 12 to October 19.",
    detectedLang: "hi-en",
    actionExtract: {
      id: "live_dec_1",
      type: "DECISION",
      title: "Target launch date superseded from Oct 12 to Oct 19",
      assignee: "Rahul Sharma",
      evidence: "Verbal proposal by Rahul Sharma during live sync (translated from Hinglish)",
      confidence: "99%",
      trustBadge: "CONFIRMED",
    },
  },
  {
    speaker: "Rohan Varma",
    speakerTag: "SPEAKER_03",
    text: "Main kal tak OpenAPI contract endpoints finalize kar dunga.",
    translatedText: "I will finalize the OpenAPI contract endpoints by tomorrow.",
    detectedLang: "hi-en",
    actionExtract: {
      id: "live_act_1",
      type: "ACTION",
      title: "Finalize OpenAPI contract endpoints for v2.1 auth gateway",
      assignee: "Rohan Varma",
      evidence: "Explicit verbal commitment by Rohan Varma (translated from Hinglish)",
      confidence: "98%",
      trustBadge: "CONFIRMED",
    },
  },
  {
    speaker: "Sarah Jenkins",
    speakerTag: "SPEAKER_04",
    text: "Wait, the security compliance telemetry audit is scheduled for Oct 15. Disagreement between launch target and audit window!",
    detectedLang: "en",
    actionExtract: {
      id: "live_cnf_1",
      type: "CONFLICT",
      title: "Position Disagreement: Telemetry Audit Window vs Oct 19 Launch Target",
      assignee: "Sarah Jenkins",
      evidence: "Divergence detected between compliance requirement and target release date",
      confidence: "94%",
      trustBadge: "CONFLICTING",
    },
  },
  {
    speaker: "Aarohi Sharma",
    speakerTag: "SPEAKER_05",
    text: "Theek hai, uske baad main test_iam DB pe regression tests run karungi.",
    translatedText: "Sounds good, after that I will run regression tests on test_iam DB.",
    detectedLang: "hi-en",
    actionExtract: {
      id: "live_act_2",
      type: "ACTION",
      title: "Verify database migration scripts on test_iam DB",
      assignee: "Aarohi Sharma",
      evidence: "Proposed action item during live ingestion (translated from Hinglish)",
      confidence: "96%",
      trustBadge: "CONFIRMED",
    },
  },
];

function extractLiveItem(text: string, speaker: string): LiveExtractedItem | null {
  const low = text.toLowerCase();
  if (/(disagree|conflict|blocker|delay|wait|cannot|issue|risk|nahi diya|abhi tak nahi|pending sign)/i.test(low)) {
    return {
      id: `live_cnf_${Date.now()}`,
      type: "CONFLICT",
      title: text.length > 72 ? text.slice(0, 69) + "..." : text,
      assignee: speaker,
      evidence: `Live speech signal from ${speaker}: "${text}"`,
      confidence: "92%",
      trustBadge: "CONFLICTING",
    };
  }
  if (/(decide|decision|lock|confirm|agreed|approved|finalize date|target date|lock kar rahe|final hai|simplify kar rahe)/i.test(low)) {
    return {
      id: `live_dec_${Date.now()}`,
      type: "DECISION",
      title: text.length > 72 ? text.slice(0, 69) + "..." : text,
      assignee: speaker,
      evidence: `Live decision captured from ${speaker}: "${text}"`,
      confidence: "95%",
      trustBadge: "CONFIRMED",
    };
  }
  if (/(i will|we will|i'll|by tomorrow|by friday|karunga|karungi|kar dunga|karenge|need to|deploy|finish|send|update|test|build|fix|sham tak)/i.test(low)) {
    return {
      id: `live_act_${Date.now()}`,
      type: "ACTION",
      title: text.length > 72 ? text.slice(0, 69) + "..." : text,
      assignee: speaker,
      evidence: `Commitment extracted from ${speaker}: "${text}"`,
      confidence: "94%",
      trustBadge: "CONFIRMED",
    };
  }
  return null;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function LiveMeetingProvider({ children }: { children: React.ReactNode }) {
  const { activeProfile } = useProfile();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [meetingTitle, setMeetingTitle] = useState("Live Sync — Q3 Product & Auth Architecture");
  const [selectedProject, setSelectedProject] = useState("Project Alpha");
  const [audioSourceMode, setAudioSourceMode] = useState<"MIC_ONLY" | "SYSTEM_TAB_AUDIO">("MIC_ONLY");
  const [inputLanguage, setInputLanguage] = useState<InputLanguage>("en-IN");
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [micStatus, setMicStatus] = useState<"idle" | "live" | "simulated" | "denied">("idle");
  const [audioLevel, setAudioLevel] = useState(0);
  const [interimText, setInterimText] = useState("");
  const [isDemoStreaming, setIsDemoStreaming] = useState(false);
  const [transcript, setTranscript] = useState<LiveTranscriptItem[]>([]);
  const [extractedItems, setExtractedItems] = useState<LiveExtractedItem[]>([]);

  const streamIndexRef = useRef(0);
  const elapsedRef = useRef(0);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const shouldKeepListeningRef = useRef(false);
  const autoTranslateRef = useRef(autoTranslate);
  const inputLangRef = useRef(inputLanguage);

  useEffect(() => {
    elapsedRef.current = elapsedSeconds;
  }, [elapsedSeconds]);

  useEffect(() => {
    autoTranslateRef.current = autoTranslate;
  }, [autoTranslate]);

  useEffect(() => {
    inputLangRef.current = inputLanguage;
    if (recognitionRef.current && shouldKeepListeningRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // restart handled in onend
      }
    }
  }, [inputLanguage]);

  const formatTimestamp = (secs: number) => {
    const minutes = Math.floor(secs / 60).toString().padStart(2, "0");
    const seconds = (secs % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  useEffect(() => {
    if (!isRecording || isPaused) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  useEffect(() => {
    if (!isRecording || isPaused || !isDemoStreaming) return;
    const pushNext = () => {
      const nextItem = DEMO_SPEECH_STREAM[streamIndexRef.current % DEMO_SPEECH_STREAM.length];
      streamIndexRef.current += 1;
      const timeStr = formatTimestamp(elapsedRef.current);

      const newTranscriptItem: LiveTranscriptItem = {
        id: `t_${Date.now()}_${streamIndexRef.current}`,
        speaker: nextItem.speaker,
        speakerTag: nextItem.speakerTag,
        timestamp: timeStr,
        text: nextItem.text,
        translatedText: nextItem.translatedText,
        detectedLang: nextItem.detectedLang,
      };

      setTranscript((prev) => [...prev, newTranscriptItem]);

      if (nextItem.actionExtract) {
        setExtractedItems((prev) => {
          if (prev.some((item) => item.id === nextItem.actionExtract?.id)) return prev;
          return [nextItem.actionExtract!, ...prev];
        });
      }
    };

    const firstTimeout = setTimeout(pushNext, 600);
    const speechInterval = setInterval(pushNext, 3500);
    return () => {
      clearTimeout(firstTimeout);
      clearInterval(speechInterval);
    };
  }, [isRecording, isPaused, isDemoStreaming]);

  const translateAndAppend = useCallback(async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const itemId = `live_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const timeStr = formatTimestamp(elapsedRef.current);

    let translatedText: string | undefined;
    let detectedLang = inputLangRef.current.split("-")[0];

    if (autoTranslateRef.current) {
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: trimmed,
            sourceLang: inputLangRef.current,
            targetLang: "en",
          }),
        });
        if (res.ok) {
          const data = await res.json();
          detectedLang = data.detectedSourceLang || detectedLang;
          if (data.translatedText && data.translatedText.toLowerCase() !== trimmed.toLowerCase()) {
            translatedText = data.translatedText;
          }
        }
      } catch {
        // Non-fatal fallback
      }
    }

    setTranscript((prev) => [
      ...prev,
      {
        id: itemId,
        speaker: `${activeProfile.name} (Live Mic)`,
        speakerTag: "SPEAKER_01",
        timestamp: timeStr,
        text: trimmed,
        translatedText,
        detectedLang,
      },
    ]);

    const extracted = extractLiveItem(translatedText || trimmed, activeProfile.name);
    if (extracted) {
      setExtractedItems((prev) => [extracted, ...prev]);
    }
  }, [activeProfile.name]);

  const stopAudioMeter = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevel(0);
  };

  const startAudioMeter = (stream: MediaStream) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx || stream.getAudioTracks().length === 0) return;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      audioCtxRef.current = ctx;

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      // Ignore audio meter errors
    }
  };

  const startSpeechRecognition = useCallback(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) return false;

    const recognition = new SpeechRec();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = inputLangRef.current;

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const spoken = result[0]?.transcript || "";
        if (result.isFinal) {
          setInterimText("");
          void translateAndAppend(spoken);
        } else {
          interim += spoken;
        }
      }
      if (interim) setInterimText(interim.trim());
    };

    recognition.onerror = (event) => {
      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed" ||
        event.error === "audio-capture"
      ) {
        setMicStatus("simulated");
        setIsDemoStreaming(true);
        shouldKeepListeningRef.current = false;
      }
    };

    recognition.onend = () => {
      if (shouldKeepListeningRef.current) {
        try {
          recognition.lang = inputLangRef.current;
          recognition.start();
        } catch {
          // Ignore restart race
        }
      }
    };

    try {
      shouldKeepListeningRef.current = true;
      recognition.start();
      recognitionRef.current = recognition;
      return true;
    } catch {
      return false;
    }
  }, [translateAndAppend]);

  const stopSpeechRecognition = () => {
    shouldKeepListeningRef.current = false;
    setInterimText("");
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
  };

  const startMeeting = async (title?: string, project?: string, sourceMode?: "MIC_ONLY" | "SYSTEM_TAB_AUDIO") => {
    if (title) setMeetingTitle(title);
    if (project) setSelectedProject(project);
    const chosenMode = sourceMode || audioSourceMode;

    setTranscript([]);
    setExtractedItems([]);
    setElapsedSeconds(0);
    streamIndexRef.current = 0;

    let gotStream = false;
    try {
      if (chosenMode === "SYSTEM_TAB_AUDIO" && navigator.mediaDevices?.getDisplayMedia) {
        const displayStream = await navigator.mediaDevices.getDisplayMedia({
          audio: true,
          video: true,
        });
        mediaStreamRef.current = displayStream;
        startAudioMeter(displayStream);
        gotStream = true;
      } else if (navigator.mediaDevices?.getUserMedia) {
        const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = micStream;
        startAudioMeter(micStream);
        gotStream = true;
      }
    } catch {
      gotStream = false;
    }

    if (gotStream) {
      startSpeechRecognition();
      setMicStatus("live");
      setIsDemoStreaming(false);
    } else {
      setMicStatus("simulated");
      setIsDemoStreaming(true);
    }

    setIsRecording(true);
    setIsPaused(false);
    setIsModalOpen(true);
  };

  const pauseMeeting = () => {
    setIsPaused(true);
    stopSpeechRecognition();
  };

  const resumeMeeting = () => {
    setIsPaused(false);
    if (micStatus === "live") {
      startSpeechRecognition();
    }
  };

  const endMeeting = () => {
    stopSpeechRecognition();
    stopAudioMeter();
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsRecording(false);
    setIsPaused(false);
    setIsDemoStreaming(false);
    setMicStatus("idle");
    setIsModalOpen(false);
  };

  const triggerDemoStream = () => {
    setIsDemoStreaming((prev) => !prev);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <LiveMeetingContext.Provider
      value={{
        isRecording,
        isPaused,
        isModalOpen,
        elapsedSeconds,
        meetingTitle,
        selectedProject,
        audioSourceMode,
        inputLanguage,
        autoTranslate,
        micStatus,
        audioLevel,
        interimText,
        isDemoStreaming,
        transcript,
        extractedItems,
        startMeeting,
        pauseMeeting,
        resumeMeeting,
        endMeeting,
        openModal,
        closeModal,
        triggerDemoStream,
        setAudioSourceMode,
        setInputLanguage,
        setAutoTranslate,
        setSelectedProject,
        setMeetingTitle,
      }}
    >
      {children}
    </LiveMeetingContext.Provider>
  );
}

export function useLiveMeeting() {
  const ctx = useContext(LiveMeetingContext);
  if (!ctx) throw new Error("useLiveMeeting must be used within a LiveMeetingProvider");
  return ctx;
}
