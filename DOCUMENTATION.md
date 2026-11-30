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
- [x] Step 1: Requirements analysis and documentation setup.
- [ ] Step 2: Implement Node.js Express backend and complaint persistence.
- [ ] Step 3: Implement core voice engine (multilingual STT, audio feedback, conversational NLP extractor, TTS readback).
- [ ] Step 4: Build Worker Voice Interface and Employer/Agency Compliance Dashboard.
- [ ] Step 5: Setup Dockerfile, docker-compose.yml, .env.example, and verify zero-key boot.
- [ ] Step 6: Create Pitch Deck PDF and video demonstration guide.
