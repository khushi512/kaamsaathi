# KaamSaathi (कामसाथी) - YouTube Demo Recording Guide (≤ 3 Minutes)

> **Hackathon Requirement:** Public or unlisted YouTube video, up to 3 minutes, showing your product working with live voice interaction.

---

## ⏱️ Video Breakdown (Total: 2 mins 45 secs)

### 0:00 - 0:30 | Hook & Problem (30s)
- **Visual:** Show KaamSaathi header and language buttons (`http://localhost:3000`).
- **Voiceover:**
  > *"Hi everyone, this is KaamSaathi—a voice-first grievance assistant built for over 6 million contract workers in India. When warehouse, factory, or delivery workers face unexplained salary deductions or late pay, existing HR portals require dropdown menus and typed English. Workers simply give up. KaamSaathi removes the visual barrier entirely: voice is the product itself."*

---

### 0:30 - 1:45 | Live Voice Grievance Redressal (75s)
- **Visual:** Keep camera / screen capture on the **Worker Voice Line** tab.
- **Action 1:** Select **हिन्दी / Hinglish** (or English).
- **Assistant Speaks Aloud:**
  > *"नमस्ते, मैं कामसाथी हूँ। अपनी परेशानी अपनी भाषा में बताइए। आपकी शिकायत आपकी एजेंसी को भेजी जाएगी।"*
- **Action 2:** Tap the big center microphone. Speak clearly into the mic:
  > *"पिछले महीने आठ सौ रुपये सैलरी में से कट गए, शर्मा स्टाफिंग ने कोई वजह नहीं बताई।"*
- **Visual Feedback:**
  - Notice the live pulsing radar ring.
  - Notice the real-time transcription showing on screen: *"पिछले महीने आठ सौ रुपये सैलरी में से कट गए, शर्मा स्टाफिंग ने कोई वजह नहीं बताई"*.
  - Notice the **Extracted Information card** immediately recognizing:
    - **Issue:** Unexplained Deduction
    - **Amount:** ₹800
    - **Month:** October (Last Month)
    - **Agency:** Sharma Staffing Services
- **Assistant Speaks Readback:**
  > *"आपने कहा कि Sharma Staffing Services ने October में ₹800 Unexplained Deduction किए और कोई कारण नहीं बताया। क्या यह सही है? 'हाँ' या 'नहीं' बोलिए।"*
- **Action 3:** Speak:
  > *"हाँ, सही है।"* (or tap the green ✓ हाँ / Yes button).
- **Assistant Confirms & Reads Reference ID Digit-by-Digit:**
  > *"आपकी शिकायत दर्ज हो गई है। आपका संदर्भ नंबर है: K S - 2 0 2 6 - 0 0 0 4। यह रसीद आपके पास सुरक्षित है।"*
- **Action 4:** Highlight the green **Formal Receipt**:
  - Show the 30-Day SLA statutory resolution deadline (`2026-12-30`).
  - Tap **"Send to My WhatsApp"** to show instant worker ownership.

---

### 1:45 - 2:20 | Employer Tab & SLA Compliance (35s)
- **Visual:** Switch to **Agency & Employer Queue** tab.
- **Voiceover:**
  > *"Now let's switch to the Principal Employer & Agency Queue. Contract Labour regulations mandate timely dispute resolution. The complaint we just filed with ID KS-2026-0004 is already synced in real time with 30 days remaining."*
- **Action 5:** Click **"⏩ Advance 31 Days (Demo SLA Breach)"**.
  - Show overdue rows turning **RED** with `(Overdue)` and status changing to `Follow-up due`.
- **Assistant Speaks Aloud:**
  > *"समय 31 दिन आगे बढ़ाया गया। अनुपालन समयसीमा पार हो चुकी है। ओवरड्यू शिकायतों की समीक्षा करें।"*
- **Voiceover:**
  > *"Principal employers can identify repeat contractor payroll leakage before disputes escalate into factory walkouts."*

---

### 2:20 - 2:45 | WhatsApp Bot Mode & Outro (25s)
- **Visual:** Switch to **WhatsApp Mode** tab showing the mobile mockup.
- **Voiceover:**
  > *"Workers can also use KaamSaathi via WhatsApp voice notes without downloading any app. The entire application boots out of the box with `docker compose up` with zero API keys and zero secret setup. Thank you!"*

---

## 💡 Quick Tips for Recording
1. **Screen Recorder:** Use OBS Studio, Loom, or Windows Xbox Game Bar (`Win + G`).
2. **Audio:** Make sure your microphone is enabled and your browser audio is captured so KaamSaathi's speech synthesis response is heard clearly in the video.
3. **Upload to YouTube:** Set video privacy to **Public** or **Unlisted**. Ensure the duration is under 3 minutes (e.g. 2m 40s).
