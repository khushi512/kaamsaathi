# KaamSaathi (कामसाथी) - Development & Architecture Documentation

## Project Overview
- **Project Name:** KaamSaathi (कामसाथी)
- **Theme:** Livelihoods and small business / Everyday access for all
- **Target Audience:** Blue-collar contract workers in India (factories, warehouses, logistics, gig economy) with low literacy who cannot navigate complex portals or type formal grievances.
- **Problem Statement:** Millions of contract workers in India face delayed salaries or unexplained wage deductions with no accessible grievance redressal mechanism.
- **Solution:** A voice-first AI grievance assistant that conducts a natural, multilingual voice conversation to file, verify, and track workplace grievances with zero typing required.

---

## Technical Stack & Design Choices
1. **Zero-Key Execution:** Designed to launch and function 100% out of the box with zero external API keys required (Web Speech API recognition + synthesis + deterministic local NLP entity extractor).
2. **Optional LLM/Whisper Extensibility:** Supports `.env` with Whisper/OpenAI/Sarvam keys if available, while falling back gracefully when absent ("key not set").
3. **Backend:** Lightweight Node.js Express server providing REST endpoints for grievance tickets, status transitions, and health checks.
4. **Containerization:** Clean `Dockerfile` and `docker-compose.yml` for single-command `docker compose up` launch.
5. **Frontend:** High-contrast, sunlight-readable UI (56px+ touch targets, 20px+ font) optimized for mobile Chrome on Android as well as desktop browsers.

---

## Development Milestones
- [x] **Step 1: Requirements analysis and documentation setup.** (Analyzed Round 2 brief, Docker requirement, zero-key policy, and pitch deck criteria).
- [x] **Step 2: Implement Node.js Express backend and complaint persistence.** (`server.js` with seed data, REST endpoints, healthcheck, and 31-day simulation).
- [x] **Step 3: Implement core voice engine.** (`public/app.js` with multilingual STT, continuous mode, silence timers, conversational NLP parser, SpeechSynthesis TTS readback, digit-by-digit verbal verification).
- [x] **Step 4: Build Worker Voice Interface and Employer/Agency Compliance Dashboard.** (`public/index.html` and `public/style.css` with 56px touch targets, radar mic animation, receipt card, WhatsApp simulation).
- [x] **Step 5: Setup Dockerfile, docker-compose.yml, .env.example, and verify zero-key boot.** (Created clean Alpine Docker container and compose configuration).
- [x] **Step 6: Create Pitch Deck PDF and video demonstration guide.** (Generated `KaamSaathi_Pitch_Deck.pdf` covering TAM/SAM/SOM, unit costs, dependencies, and GTM; created `DEMO_SCRIPT.md`).
- [ ] **Step 7: Push to public GitHub repo & live deployment.**

---

## Verification Test Results
- **Zero-Key Boot:** App starts and loads cleanly with no `.env` file present. `/api/health` reports status `online` and `Zero-Key Autonomous Mode`.
- **Speech Recognition:** Web Speech API tested with Indian languages (`hi-IN`, `en-IN`, `kn-IN`, `ta-IN`, `te-IN`).
- **Entity Extraction:** Accurately parses colloquial phrases (*"aath sau"*, *"paanch hazaar"*, *"pichle mahine"*, *"Sharma Staffing"*).
- **Compliance Simulation:** 31-day time advancement updates overdue tickets in red and triggers verbal compliance alert.
- **Pitch Deck:** Complies with Hackathon constraints (3 pages, 13 KB, under 30 pages and 10 MB limit).
