# Noted Ma'am — Turn Messy Meetings Into Verified Work

> **"AI proposes, humans decide."**
> Noted Ma'am turns spoken meetings (including **Hinglish**, English, and multilingual calls) into clear decisions, accountable tasks, and searchable team memory — while keeping humans in control before any commitment becomes official.

![Noted Ma'am Landing Page](docs/screenshots/landing-burgundy.png)

---

## What Problem Does Noted Ma'am Solve?

In almost every team, important decisions happen in calls and voice notes, and then get lost in chat threads or forgotten:
- Someone says *"I'll fix that by Friday"*, and nobody tracks whether it actually happened.
- A launch date changes mid-meeting, and half the team still works off the old date.
- Real teams speak in **Hinglish** (a natural mix of Hindi and English), which standard meeting tools either butcher or fail to turn into action items.

**Noted Ma'am** fixes this in 4 simple steps:
1. **Listen** — Play recorded meetings (`.wav` audio) or capture live mic / tab speech in real time.
2. **Translate** — Automatically convert spoken **Hinglish** (e.g., *"Main kal tak OpenAPI contract endpoints finalize kar dunga"*) into clear English.
3. **Propose with Proof** — Suggest action items and decisions linked directly to the exact spoken quote and audio timestamp.
4. **Verify by a Human** — Nothing becomes an official commitment until a person clicks **Confirm** (no silent AI edits!).

---

## Key Features at a Glance

### 1. Switchable Team Profiles
Try the workspace from different team perspectives in one click — **Tanishka** (Product Manager · Owner), **Rohan** (Backend Lead · Admin), **Sarah** (Security & QA · Manager), or **Aarohi** (QA Engineer · Member).
- Switching profiles updates your personalized briefing on **Home**, filters **My Tasks** in **Work**, and displays team permissions in **Settings -> Members**.

![Executive Command Center & Profile Switcher](docs/screenshots/home-profiles.png)

### 2. Built-in Demo Meetings with Real Playable Audio
Noted Ma'am ships with **3 ready-to-play demo meetings** (real multi-speaker `.wav` recordings included in `frontend/public/demo-audio/`), so anyone can test audio playback, timestamp seeking, and Hinglish translation right away without setting up external APIs first:
1. **Q3 Engineering Architecture & Auth Gateway Sync** (`demo-meeting-1.wav`)
2. **Client Requirements & Hinglish Product Sync** (`meeting-unassigned-1.wav`)
3. **Security & Telemetry Compliance Review** (`meeting-partial-1.wav`)

![Meetings & Ingestion Hub](docs/screenshots/meetings-hub.png)

Click into any meeting to play its audio recording, scrub the seekbar, jump to any timestamped quote, toggle **Hinglish -> English Translation**, and inspect **Why am I seeing this?** provenance proof.

![Meeting Audio Playback & Hinglish Translation](docs/screenshots/meeting-audio-hinglish.png)

### 3. Live Meeting Assistant (Hinglish & Multilingual STT)
Open **Live Meeting** from anywhere in the top navigation bar to transcribe speech live using your microphone, browser tab audio, or the built-in **Demo Stream Mode**:
- Supports **Hinglish (`en-IN`)**, **Hindi (`hi-IN`)**, **English (`en-US`)**, **Spanish (`es-ES`)**, and **French (`fr-FR`)**.
- Real-time **Translate -> EN** powered by `/api/translate` (with instant Hinglish phrase/grammar fallback so Hinglish always reads cleanly in English).
- Extracts live Action Items and Decisions side by side as the conversation happens.

![Live Meeting Assistant with Hinglish Translation](docs/screenshots/live-assistant-hinglish.png)

### 4. Accountable Work & Human Verification Gates
Every AI-suggested task lands in a **Verification Queue** or **My Tasks** per profile, with clear status (`PROPOSED`, `ASSIGNED`) and conflict detection before work is pushed forward.

![Work Center & Profile Tasks](docs/screenshots/work-verification.png)

### 5. Decision History & Organizational Memory
Never wonder *"Why did we change the launch date?"* again. **Knowledge** keeps a versioned timeline (`v1 Superseded -> v2 Confirmed`) with speaker quotes and timestamps, plus a memory search engine that clearly distinguishes **Answerable**, **Conflicting**, and **Unknown** facts instead of guessing.

![Knowledge Decision Lineage](docs/screenshots/knowledge-memory.png)

---

## Project Structure

```text
noted-maam/
├── frontend/                   # Next.js 16 + React + Tailwind CSS web app
│   ├── public/demo-audio/      # Real multi-speaker .wav demo recordings
│   └── src/
│       ├── app/                # Pages (Landing, Home, Meetings, Work, Projects, Knowledge, Settings)
│       ├── app/api/translate/  # Hinglish & multilingual -> English translation API route
│       ├── components/         # Navigation, LiveMeetingModal, ProvenanceDrawer, CommandPalette
│       ├── context/            # ProfileContext, LiveMeetingContext, AppModeContext
│       └── lib/demo-meetings.ts# Shared demo meetings, Hinglish transcripts, and audio timings
├── backend/                    # FastAPI Python backend + SQLAlchemy + pytest suite
│   ├── app/                    # Auth/RBAC, meeting domain, speech, intelligence & RAG services
│   └── tests/                  # Domain, security, and knowledge index tests
└── docs/screenshots/           # Application screenshots for documentation
```

---

## Quick Start (Run Locally)

### 1. Start the Backend (FastAPI)
```bash
cd backend
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# macOS / Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload
```

### 2. Start the Frontend (Next.js)
```bash
cd frontend
npm install
# Point frontend to backend if running on port 8001:
# PowerShell: $env:NEXT_PUBLIC_API_URL="http://localhost:8001/api/v1"
npm run dev -- -p 3001
```

Then open **http://localhost:3001** in your browser!
- Switch profiles from the top navbar (**Tanishka**, **Rohan**, **Sarah**, **Aarohi**).
- Open **Meetings** to play any of the 3 demo `.wav` recordings with synced Hinglish -> English translation.
- Click **Live Meeting** in the header to test live Hinglish speech & translation.

---

## Running Tests

- **Frontend typecheck & production build:**
  ```bash
  cd frontend
  npx tsc --noEmit
  npm run build
  ```
- **Backend test suite:**
  ```bash
  cd backend
  pytest tests/test_knowledge_index.py tests/test_meeting_domain.py tests/test_security.py -v
  ```
