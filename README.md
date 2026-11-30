# KaamSaathi (कामसाथी) 🎙️🇮🇳
### Voice-First Wage Grievance & Redressal Assistant for Contract Workers

[![Theme](https://img.shields.io/badge/Theme-Livelihoods%20%26%20Small%20Business-blue.svg)](https://github.com)
[![Zero-Key Ready](https://img.shields.io/badge/Zero--Key-100%25%20Autonomous-success.svg)](https://github.com)
[![Languages](https://img.shields.io/badge/Languages-Hindi%20%7C%20Hinglish%20%7C%20English%20%7C%20Kannada%20%7C%20Tamil%20%7C%20Telugu-orange.svg)](https://github.com)
[![Docker](https://img.shields.io/badge/Docker-Ready%20out--of--the--box-2496ed.svg)](https://github.com)

> **Built for the Wispr Voice AI Hackathon (Round 2)**  
> *Theme: Livelihoods and small business / Everyday access for all*

---

## 💡 The Problem
In registered factories, warehouses, delivery hubs, and logistics centers across India, over **6 million contract workers** face persistent wage discrepancies:
- Unexplained salary deductions
- Unpaid overtime and delayed monthly disbursements
- Withheld final settlement pay

Contract workers typically have limited schooling, use basic smartphones, and work in noisy environments. When faced with formal HR grievance portals, English dropdown menus, or complex paperwork, **workers give up**. Their grievances remain unrecorded, unenforceable, and unresolved.

---

## 🚀 The Solution: KaamSaathi
**KaamSaathi** is a voice-first grievance assistant operating as a phone line, WhatsApp voice assistant, and web interface:
1. **Speaks and listens in the worker's language**: Supports Hindi (including Hinglish), Indian English, Kannada, Tamil, and Telugu.
2. **Zero Typing Required**: Workers describe what happened in their own natural words (e.g., *"Pichle mahine aath sau rupaye salary me se kat gaye, agency ne koi wajah nahi batayi"*).
3. **Conversational Entity Extraction**: Autonomously parses the issue type, month, deducted amount (handles colloquial phrases like *"aath sau"*, *"paanch hazaar"*), and staffing agency name.
4. **Verbal Readback & Confirmation**: Reads the complaint back digit-by-digit for spoken confirmation (*"haan"* / *"nahi"*).
5. **Independent Immutable Receipt**: Generates a tamper-proof Reference ID (e.g., `KS-2026-0004`), calculates a statutory 30-day resolution deadline, and provides a WhatsApp-shareable receipt belonging to the worker.
6. **Employer & Agency Compliance Queue**: Real-time employer dashboard tracking grievance turnaround and flagging SLA breaches in red after 30 days.
7. **Emergency Guardrails**: Immediate handoff to a human welfare officer if sensitive words (*harassment, accident, threats*) are detected.

---

## ⚡ Quickstart (Zero-Key Guaranteed)

The application is engineered to boot immediately with **`docker compose up`** with **zero API keys, zero secrets, and zero external dependencies**.

### Method 1: Using Docker Compose (Recommended)
```bash
# Clone the repository
git clone https://github.com/your-username/kaamsaathi.git
cd kaamsaathi

# Start with zero configuration
docker compose up
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser (optimized for Chrome).

---

### Method 2: Running Locally with Node.js
```bash
# Install dependencies
npm install

# Start the server
npm start
```
Visit **[http://localhost:3000](http://localhost:3000)**.

---

## 🔑 Environment Variables & Zero-Key Transparency

KaamSaathi is **100% functional out of the box** using its autonomous local speech engine. No paid keys are required.

See `.env.example` for optional third-party integrations:
```bash
PORT=3000
NODE_ENV=production

# Optional Third-party Voice & LLM API Keys
# (If omitted, the app displays "key not set" and uses the built-in browser speech engine)
SARVAM_AI_API_KEY=
OPENAI_API_KEY=
WHISPER_ENDPOINT=
```

---

## 🎙️ Core Voice Flow Walkthrough

```mermaid
flowchart TD
    A[Worker speaks in native language] --> B[Continuous Speech Recognition]
    B --> C{Sensitive Crisis Filter}
    C -- "Harassment / Threat" --> D[Immediate Human Welfare Officer Escalation]
    C -- "Normal Grievance" --> E[NLP Entity Extractor]
    E --> F[Extract: Issue, Month, Amount, Agency]
    F --> G{All fields present?}
    G -- "Missing field" --> H[Ask 1 clarifying question verbally]
    H --> B
    G -- "Complete" --> I[Verbal Readback Digit-by-Digit]
    I --> J{Worker Confirms: 'Haan' / 'Nahi'?}
    J -- "'Nahi' / Correction" --> K[Re-ask specific disputed field]
    K --> B
    J -- "'Haan' / Confirmed" --> L[Generate Reference ID & 30-Day SLA]
    L --> M[Issue Spoken & WhatsApp Receipt]
    M --> N[Sync to Employer Compliance Queue]
```

---

## 🏢 Principal Employer & Agency Dashboard
- **Real-Time Grievance Queue**: Tracks tickets by reference ID, worker, issue, and wage amount.
- **Statutory 30-Day Resolution SLA**: Shows days left before a compliance violation.
- **"Advance 31 Days" Simulation**: Allows judges to test how overdue tickets turn red and trigger compliance escalation.
- **Spoken Status Audits**: Workers can check their status at any time by saying *"status batao"*.

---

## 📱 Submissions & Deliverables

- **GitHub Repository**: Public, zero-key verified.
- **Pitch Deck PDF**: Detailed problem, addressable market, unit economics, tech dependencies & GTM in [`KaamSaathi_Pitch_Deck.pdf`](./KaamSaathi_Pitch_Deck.pdf).
- **YouTube Demo**: [Watch 3-minute Live Demo Video](https://youtube.com) *(Demo link)*
- **Live Interactive Deployment**: [KaamSaathi Live Demo](https://kaamsaathi.vercel.app) *(Optional bonus link)*

---

## 📄 License
MIT License. Built for the Wispr Voice AI Hackathon.
