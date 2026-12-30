import { ProvenanceData } from "../components/ProvenanceDrawer";

export interface DemoUtterance {
  id: string;
  speaker: string;
  speakerTag: string;
  timestamp: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  text: string;
  translatedText?: string;
  langTag: string;
  confidence: string;
  extractedTask?: {
    id: string;
    title: string;
    owner: string;
    deadline: string;
    priority: string;
    provenance: ProvenanceData;
  };
  extractedDecision?: {
    id: string;
    summary: string;
    rationale: string;
  };
}

export interface DemoMeetingDetail {
  id: string;
  title: string;
  project: string;
  projectId: string | null;
  status: "READY" | "PARTIAL";
  duration: string;
  totalSec: number;
  date: string;
  participants: number;
  actionsCount: number;
  decisionsCount: number;
  audioUrl: string;
  summary: string;
  partialNotice?: string;
  utterances: DemoUtterance[];
}

export const DEMO_MEETINGS: DemoMeetingDetail[] = [
  {
    id: "demo-meeting-1",
    title: "Q3 Engineering Architecture & Auth Gateway Sync",
    project: "Project Alpha",
    projectId: "proj_alpha",
    status: "READY",
    duration: "00:27",
    totalSec: 26.86,
    date: "2026-07-10 14:30 UTC",
    participants: 4,
    actionsCount: 2,
    decisionsCount: 1,
    audioUrl: "/demo-audio/demo-meeting-1.wav",
    summary:
      "Launch target date locked for October 19th pending telemetry compliance testing. Rohan committed to completing OpenAPI auth gateway specifications by Friday afternoon, and Aarohi will run full regression tests on test_iam DB (spoken in Hinglish and auto-translated).",
    utterances: [
      {
        id: "seg_181",
        speaker: "Rohan Varma",
        speakerTag: "SPEAKER_01",
        timestamp: "00:00",
        timeRange: "00:00-00:06",
        startSec: 0,
        endSec: 5.89,
        text: "We need to ensure all auth endpoints adhere to strict OpenAPI schemas before the launch.",
        langTag: "EN",
        confidence: "98%",
      },
      {
        id: "seg_182",
        speaker: "Rohan Varma",
        speakerTag: "SPEAKER_01",
        timestamp: "00:06",
        timeRange: "00:06-00:12",
        startSec: 5.89,
        endSec: 12.21,
        text: "I will get the API contract finalized by Friday afternoon so Aarohi can start testing.",
        langTag: "EN",
        confidence: "99%",
        extractedTask: {
          id: "task_api_contract",
          title: "Finalize OpenAPI contract endpoints by Friday afternoon",
          owner: "Rohan Varma",
          deadline: "Friday 17:00 UTC",
          priority: "High",
          provenance: {
            title: "Finalize OpenAPI contract endpoints by Friday afternoon",
            sourceMeeting: "Q3 Engineering Architecture & Auth Gateway Sync",
            timestamp: "00:06",
            timeRange: "00:06-00:12",
            speaker: "Rohan Varma",
            speakerTag: "SPEAKER_01",
            quote: "I will get the API contract finalized by Friday afternoon so Aarohi can start testing.",
            confidence: "99%",
            extractorVersion: "actions-v3.1",
            reason: "Rohan committed to completing OpenAPI contracts by Friday.",
            trustState: "CONFIRMED",
          },
        },
      },
      {
        id: "seg_183",
        speaker: "Aarohi Sharma",
        speakerTag: "SPEAKER_02",
        timestamp: "00:12",
        timeRange: "00:12-00:19",
        startSec: 12.21,
        endSec: 19.35,
        text: "Theek hai Rohan. Uske baad main test_iam DB pe full regression tests run karungi.",
        translatedText: "Sounds good Rohan. After that I will run full regression tests on test_iam DB.",
        langTag: "HI-EN",
        confidence: "96%",
        extractedTask: {
          id: "task_regression_db",
          title: "Run full regression tests on test_iam DB",
          owner: "Aarohi Sharma",
          deadline: "After OpenAPI signoff",
          priority: "Medium",
          provenance: {
            title: "Run full regression tests on test_iam DB",
            sourceMeeting: "Q3 Engineering Architecture & Auth Gateway Sync",
            timestamp: "00:12",
            timeRange: "00:12-00:19",
            speaker: "Aarohi Sharma",
            speakerTag: "SPEAKER_02",
            quote: "Theek hai Rohan. Uske baad main test_iam DB pe full regression tests run karungi.",
            confidence: "96%",
            extractorVersion: "actions-v3.1 (HI-EN)",
            reason: "Hinglish commitment translated and linked to Aarohi Sharma.",
            trustState: "CONFIRMED",
          },
        },
      },
      {
        id: "seg_184",
        speaker: "Rahul Sharma",
        speakerTag: "SPEAKER_00",
        timestamp: "00:19",
        timeRange: "00:19-00:27",
        startSec: 19.35,
        endSec: 26.86,
        text: "Confirmed. Launch target date is locked for October 19th pending telemetry signoff.",
        langTag: "EN",
        confidence: "97%",
        extractedDecision: {
          id: "dec_launch_date",
          summary: "Launch target date set to October 19th",
          rationale: "Aligns with client onboarding window after telemetry review.",
        },
      },
    ],
  },
  {
    id: "meeting-unassigned-1",
    title: "Client Requirements & Hinglish Product Sync",
    project: "Unassigned Inbox",
    projectId: null,
    status: "READY",
    duration: "00:15",
    totalSec: 15.05,
    date: "2026-07-09 11:00 UTC",
    participants: 3,
    actionsCount: 1,
    decisionsCount: 1,
    audioUrl: "/demo-audio/meeting-unassigned-1.wav",
    summary:
      "Bilingual Hinglish product sync ahead of tomorrow's client demo. Team agreed to simplify onboarding, Rohan committed to fixing the payment bug by evening, and Sarah flagged pending legal compliance sign-off.",
    utterances: [
      {
        id: "seg_201",
        speaker: "Tanishka Mudgal",
        speakerTag: "SPEAKER_01",
        timestamp: "00:00",
        timeRange: "00:00-00:05",
        startSec: 0,
        endSec: 5.4,
        text: "Kal client demo hai, hum onboarding flow simplify kar rahe hain.",
        translatedText: "Tomorrow is the client demo, we are simplifying the onboarding flow.",
        langTag: "HI-EN",
        confidence: "97%",
        extractedDecision: {
          id: "dec_onboarding_simplify",
          summary: "Simplify onboarding flow ahead of tomorrow's client demo",
          rationale: "Reduce friction before live customer walkthrough.",
        },
      },
      {
        id: "seg_202",
        speaker: "Rohan Varma",
        speakerTag: "SPEAKER_02",
        timestamp: "00:05",
        timeRange: "00:05-00:10",
        startSec: 5.4,
        endSec: 10.43,
        text: "Haan bilkul, main payment bug aaj sham tak fix kar dunga.",
        translatedText: "Yes definitely, I will fix the payment bug by this evening.",
        langTag: "HI-EN",
        confidence: "98%",
        extractedTask: {
          id: "task_payment_bug",
          title: "Fix payment bug before client demo",
          owner: "Rohan Varma",
          deadline: "Today 18:00 IST",
          priority: "High",
          provenance: {
            title: "Fix payment bug before client demo",
            sourceMeeting: "Client Requirements & Hinglish Product Sync",
            timestamp: "00:05",
            timeRange: "00:05-00:10",
            speaker: "Rohan Varma",
            speakerTag: "SPEAKER_02",
            quote: "Haan bilkul, main payment bug aaj sham tak fix kar dunga.",
            confidence: "98%",
            extractorVersion: "actions-v3.1 (HI-EN)",
            reason: "Hinglish verbal commitment by Rohan Varma with deadline 'aaj sham tak' (this evening).",
            trustState: "CONFIRMED",
          },
        },
      },
      {
        id: "seg_203",
        speaker: "Sarah Jenkins",
        speakerTag: "SPEAKER_03",
        timestamp: "00:10",
        timeRange: "00:10-00:15",
        startSec: 10.43,
        endSec: 15.05,
        text: "Wait, legal ne compliance sign-off abhi tak nahi diya.",
        translatedText: "Wait, legal has not given compliance sign-off yet.",
        langTag: "HI-EN",
        confidence: "95%",
      },
    ],
  },
  {
    id: "meeting-partial-1",
    title: "Security & Telemetry Compliance Review",
    project: "Project Alpha",
    projectId: "proj_alpha",
    status: "PARTIAL",
    duration: "00:11",
    totalSec: 11.01,
    date: "2026-07-08 09:15 UTC",
    participants: 2,
    actionsCount: 1,
    decisionsCount: 1,
    audioUrl: "/demo-audio/meeting-partial-1.wav",
    partialNotice: "Transcript & audio synced — verify telemetry checklist commitment.",
    summary:
      "Sarah confirmed the security telemetry audit is scheduled for October 15th before production release. Rahul committed to adding telemetry verification to the launch checklist.",
    utterances: [
      {
        id: "seg_301",
        speaker: "Sarah Jenkins",
        speakerTag: "SPEAKER_01",
        timestamp: "00:00",
        timeRange: "00:00-00:06",
        startSec: 0,
        endSec: 5.67,
        text: "Security telemetry audit is scheduled for October 15th before production release.",
        langTag: "EN",
        confidence: "99%",
        extractedDecision: {
          id: "dec_telemetry_audit",
          summary: "Telemetry audit scheduled for October 15th pre-release gate",
          rationale: "Required compliance checkpoint prior to general availability.",
        },
      },
      {
        id: "seg_302",
        speaker: "Rahul Sharma",
        speakerTag: "SPEAKER_02",
        timestamp: "00:06",
        timeRange: "00:06-00:11",
        startSec: 5.67,
        endSec: 11.01,
        text: "Theek hai, hum launch checklist mein telemetry verification add karenge.",
        translatedText: "Sounds good, we will add telemetry verification to the launch checklist.",
        langTag: "HI-EN",
        confidence: "96%",
        extractedTask: {
          id: "task_telemetry_checklist",
          title: "Add telemetry verification step to launch checklist",
          owner: "Sarah Jenkins",
          deadline: "Oct 15 Audit Window",
          priority: "High",
          provenance: {
            title: "Add telemetry verification step to launch checklist",
            sourceMeeting: "Security & Telemetry Compliance Review",
            timestamp: "00:06",
            timeRange: "00:06-00:11",
            speaker: "Rahul Sharma",
            speakerTag: "SPEAKER_02",
            quote: "Theek hai, hum launch checklist mein telemetry verification add karenge.",
            confidence: "96%",
            extractorVersion: "actions-v3.1 (HI-EN)",
            reason: "Hinglish agreement captured for launch checklist telemetry gate.",
            trustState: "CONFIRMED",
          },
        },
      },
    ],
  },
];

export function getDemoMeetingById(id: string): DemoMeetingDetail {
  return DEMO_MEETINGS.find((m) => m.id === id) || DEMO_MEETINGS[0];
}
