/**
 * KaamSaathi (कामसाथी) - Voice AI Core Engine
 * Zero-Key Autonomous Voice Redressal for Indian Contract Workers
 */

// Supported Languages Configuration
const LANGUAGES = {
  'hi-IN': {
    code: 'hi-IN',
    name: 'हिंदी / Hinglish',
    native: 'हिन्दी',
    sub: 'Hindi / Hinglish',
    greeting: 'नमस्ते, मैं कामसाथी हूँ। अपनी परेशानी अपनी भाषा में बताइए। आपकी शिकायत आपकी एजेंसी को भेजी जाएगी।',
    listening: 'सुन रहा हूँ... बोलिए',
    clarifyMonth: 'किस महीने का पैसा है? जैसे पिछला महीना या अक्टूबर?',
    clarifyAmount: 'कितने रुपये का मसला है? बोलिए जैसे आठ सौ या पाँच हज़ार।',
    clarifyAgency: 'आपको कौन सी कंपनी या एजेंसी पगार देती है?',
    confirmPrompt: (amt, month, issue, agency) => `आपने कहा कि ${agency} ने ${month} में ${amt} रुपये ${issue} किए और कोई कारण नहीं बताया। क्या यह सही है? 'हाँ' या 'नहीं' बोलिए।`,
    recorded: (id) => `आपकी शिकायत दर्ज हो गई है। आपका संदर्भ नंबर है: ${id}। यह रसीद आपके पास सुरक्षित है।`,
    statusSpoken: (id, status, days) => `शिकायत नंबर ${id} की स्थिति है: ${status}। समाधान के लिए ${days} दिन बचे हैं।`,
    stillHere: 'मैं यहीं हूँ। आराम से सोचकर बोलिए।',
    callLater: 'क्या मैं आपको थोड़ी देर बाद फोन करूँ? हाँ बोलिए या बटन दबाइए।',
    savedDraft: 'मैंने आपकी बातें सुरक्षित रख ली हैं। जब तैयार हों, माइक दबाइए।',
    noiseRetry: 'आवाज़ साफ़ नहीं आई। कृपया फोन के पास आकर दोबारा बोलिए।',
    emergencyRedirect: 'हम आपको तुरंत हमारे सहायता अधिकारी से जोड़ रहे हैं। कृपया रुकिए।'
  },
  'en-IN': {
    code: 'en-IN',
    name: 'English (India)',
    native: 'English',
    sub: 'Indian English',
    greeting: 'Namaste, I am KaamSaathi. Tell me your problem in your own words. Your complaint will be shared with your agency.',
    listening: 'Listening... please speak',
    clarifyMonth: 'Which month was this payment for?',
    clarifyAmount: 'How much money was deducted or delayed? For example, eight hundred or five thousand.',
    clarifyAgency: 'Which staffing agency or company pays your wage?',
    confirmPrompt: (amt, month, issue, agency) => `You said ${amt} was ${issue} in ${month} by ${agency}. Is this correct? Say 'yes' or 'no'.`,
    recorded: (id) => `Your complaint is confirmed. Your reference number is ${id}. This receipt belongs to you.`,
    statusSpoken: (id, status, days) => `Complaint ${id} status is: ${status}. There are ${days} days remaining for employer response.`,
    stillHere: 'I am still here. Take your time.',
    callLater: 'Shall I call you back later? Say yes, or tap the button.',
    savedDraft: 'I have saved your details. Tap the microphone when you are ready.',
    noiseRetry: 'I could not hear clearly. Please speak closer to the phone.',
    emergencyRedirect: 'Connecting you immediately to a human welfare officer. Please hold on.'
  },
  'kn-IN': {
    code: 'kn-IN',
    name: 'ಕನ್ನಡ',
    native: 'ಕನ್ನಡ',
    sub: 'Kannada',
    greeting: 'ನಮಸ್ಕಾರ, ನಾನು ಕಾಮಸಾಥಿ. ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ನಿಮ್ಮದೇ ಮಾತಿನಲ್ಲಿ ಹೇಳಿ. ನಿಮ್ಮ ದೂರನ್ನು ನಿಮ್ಮ ಏಜೆನ್ಸಿಗೆ ಕಳುಹಿಸಲಾಗುವುದು.',
    listening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ... ಮಾತನಾಡಿ',
    clarifyMonth: 'ಇದು ಯಾವ ತಿಂಗಳ ವೇತನದ ಸಮಸ್ಯೆ?',
    clarifyAmount: 'ಎಷ್ಟು ಹಣದ ಸಮಸ್ಯೆ? ಉದಾಹರಣೆಗೆ ಎಂಟುನೂರು ಅಥವಾ ಐದು ಸಾವಿರ.',
    clarifyAgency: 'ನಿಮಗೆ ವೇತನ ನೀಡುವ ಏಜೆನ್ಸಿ ಅಥವಾ ಕಂಪನಿಯ ಹೆಸರೇನು?',
    confirmPrompt: (amt, month, issue, agency) => `ನೀವು ಹೇಳಿದ್ದು: ${agency} ಸಂಸ್ಥೆಯು ${month} ತಿಂಗಳಲ್ಲಿ ${amt} ${issue} ಮಾಡಿದೆ. ಇದು ಸರಿಯೇ? 'ಹೌದು' ಅಥವಾ 'ಇಲ್ಲ' ಎಂದು ಹೇಳಿ.`,
    recorded: (id) => `ನಿಮ್ಮ ದೂರು ದಾಖಲಾಗಿದೆ. ನಿಮ್ಮ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ: ${id}. ಈ ರಸೀದಿ ನಿಮ್ಮದಾಗಿದೆ.`,
    statusSpoken: (id, status, days) => `ದೂರು ${id} ಸ್ಥಿತಿ: ${status}. ಬಾಕಿ ದಿನಗಳು: ${days}.`,
    stillHere: 'ನಾನು ಇಲ್ಲೇ ಇದ್ದೇನೆ. ನಿಧಾನವಾಗಿ ಮಾತನಾಡಿ.',
    callLater: 'ನಾನು ನಿಮಗೆ ನಂತರ ಕರೆ ಮಾಡಬೇಕೇ? ಹೌದು ಎಂದು ಹೇಳಿ.',
    savedDraft: 'ವಿವರಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಸಿದ್ಧವಾದಾಗ ಮೈಕ್ ಒತ್ತಿರಿ.',
    noiseRetry: 'ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋನ್ ಹತ್ತಿರ ಮಾತನಾಡಿ.',
    emergencyRedirect: 'ನಾವು ನಿಮ್ಮನ್ನು ನೇರವಾಗಿ ಅಧಿಕಾರಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇವೆ.'
  },
  'ta-IN': {
    code: 'ta-IN',
    name: 'தமிழ்',
    native: 'தமிழ்',
    sub: 'Tamil',
    greeting: 'வணக்கம், நான் காம்சாதீ. உங்கள் பிரச்சனையை உங்கள் சொந்த மொழியில் கூறுங்கள். உங்கள் புகார் உங்கள் நிறுவனத்திற்கு அனுப்பப்படும்.',
    listening: 'கேட்கிறேன்... பேசுங்கள்',
    clarifyMonth: 'இது எந்த மாதத்திற்கான ஊதியம்?',
    clarifyAmount: 'எவ்வளவு ரூபாய் பிடித்தம் அல்லது பாக்கி? சொல்லுங்கள்.',
    clarifyAgency: 'உங்களுக்கு சம்பளம் வழங்கும் ஏஜென்சி அல்லது நிறுவனம் எது?',
    confirmPrompt: (amt, month, issue, agency) => `நீங்கள் கூறியது: ${agency} நிறுவனம் ${month} மாதத்தில் ${amt} ${issue} செய்துள்ளது. இது சரியா? 'ஆம்' அல்லது 'இல்லை' என்று சொல்லுங்கள்.`,
    recorded: (id) => `உங்கள் புகார் பதிவாகிவிட்டது. உங்கள் குறிப்பு எண்: ${id}. இந்த ரசீது உங்களுக்கானது.`,
    statusSpoken: (id, status, days) => `புகார் ${id} நிலை: ${status}. மீதமுள்ள நாட்கள்: ${days}.`,
    stillHere: 'நான் இங்கேதான் இருக்கிறேன். நிதானமாக பேசுங்கள்.',
    callLater: 'பிறகு அழைக்கவா? ஆம் என்று சொல்லுங்கள்.',
    savedDraft: 'விவரங்கள் சேமிக்கப்பட்டன. தயாரானதும் மைக் அழுத்தவும்.',
    noiseRetry: 'சரியாக கேட்கவில்லை. தயவுசெய்து போனுக்கு அருகில் பேசுங்கள்.',
    emergencyRedirect: 'உங்களை உடனடியாக மனித அதிகாரியுடன் இணைக்கிறோம்.'
  },
  'te-IN': {
    code: 'te-IN',
    name: 'తెలుగు',
    native: 'తెలుగు',
    sub: 'Telugu',
    greeting: 'నమస్కారం, నేను కామ్‌సాథీ. మీ సమస్యను మీ స్వంత మాటల్లో చెప్పండి. మీ ఫిర్యాదు మీ ఏజెన్సీకి చేరుతుంది.',
    listening: 'వింటున్నాను... మాట్లాడండి',
    clarifyMonth: 'ఇది ఏ నెలకు సంబంధించిన జీతం?',
    clarifyAmount: 'ఎంత మొత్తం సమస్య? చెప్పండి.',
    clarifyAgency: 'మీకు జీతం ఇచ్చే కంపెనీ లేదా ఏజెన్సీ పేరు ఏమిటి?',
    confirmPrompt: (amt, month, issue, agency) => `మీరు చెప్పినది: ${agency} వారు ${month} నెలలో ${amt} ${issue} చేశారు. ఇది సరైనదేనా? 'అవును' లేదా 'కాదు' అని చెప్పండి.`,
    recorded: (id) => `మీ ఫిర్యాదు నమోదైంది. మీ రిఫరెన్స్ నంబర్: ${id}. ఈ రసీదు మీదే.`,
    statusSpoken: (id, status, days) => `ఫిర్యాదు ${id} స్థితి: ${status}. మిగిలిన రోజులు: ${days}.`,
    stillHere: 'నేను ఇక్కడే ఉన్నాను. తీరిగ్గా చెప్పండి.',
    callLater: 'నేను కాసేపటి తర్వాత మళ్ళీ కాల్ చేయాలా?',
    savedDraft: 'వివరాలు భద్రపరిచాము. సిద్ధమైనప్పుడు మైక్ నొక్కండి.',
    noiseRetry: 'వాయిస్ స్పష్టంగా వినపడలేదు. దయచేసి ఫోన్ దగ్గరగా మాట్లాడండి.',
    emergencyRedirect: 'మేము మిమ్మల్ని వెంటనే అధికారికి కలుపుతున్నాము.'
  }
};

// Application State
const state = {
  currentLang: 'hi-IN',
  isListening: false,
  isSpeaking: false,
  step: 'INITIAL', // INITIAL -> COLLECTING -> CONFIRMING -> RECORDED -> STATUS
  missingField: null, // 'month' | 'amount' | 'agency'
  lastAssistantLine: '',
  complaintDraft: {
    issue: '',
    amount: '',
    month: '',
    agency: '',
    details: ''
  },
  latestReferenceId: null,
  recognition: null,
  silenceTimer: null,
  stageSilenceTimer1: null,
  stageSilenceTimer2: null,
  consecutiveFailures: 0
};

// DOM Elements
const micBtn = document.getElementById('micBtn');
const micWrapper = document.getElementById('micWrapper');
const statusBadge = document.getElementById('statusIndicator');
const assistantTextEl = document.getElementById('assistantText');
const userTranscriptEl = document.getElementById('userTranscript');
const quickActionsEl = document.getElementById('quickActions');
const receiptSection = document.getElementById('receiptSection');
const extractedCard = document.getElementById('extractedCard');
const emergencyBox = document.getElementById('emergencyBox');

// Initialize Web Speech API
function initSpeech() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showNotice('Speech Recognition not supported natively in this browser. Please use Chrome on Android or Desktop.');
    return;
  }

  state.recognition = new SpeechRecognition();
  state.recognition.continuous = true;
  state.recognition.interimResults = true;
  state.recognition.lang = state.currentLang;

  state.recognition.onstart = () => {
    state.isListening = true;
    micBtn.classList.add('active');
    micWrapper.classList.add('is-listening');
    updateStatus('listening', 'सुन रहा हूँ / Listening...');
    resetSilenceTimers();
  };

  state.recognition.onresult = (event) => {
    // If worker speaks while assistant is talking, immediately cut off speech
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      state.isSpeaking = false;
    }

    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript;
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }

    const currentText = finalTranscript || interimTranscript;
    userTranscriptEl.textContent = `"${currentText}"`;

    // Reset silence timer on every spoken word
    resetSilenceTimers();

    if (finalTranscript.trim().length > 0) {
      handleWorkerUtterance(finalTranscript.trim());
    }
  };

  state.recognition.onerror = (event) => {
    console.warn('Speech recognition event:', event.error);
    if (event.error === 'not-allowed') {
      showNotice('Microphone permission denied. Toll-free helpline: 1800-889-KAAM (5226)');
    }
  };

  state.recognition.onend = () => {
    // Keep continuous if state isListening is still supposed to be true
    if (state.isListening && state.step !== 'RECORDED') {
      try {
        state.recognition.start();
      } catch (e) {
        // already started or blocked
      }
    }
  };
}

// Speak aloud using SpeechSynthesis
function speakAloud(text, callback) {
  if (!('speechSynthesis' in window)) {
    assistantTextEl.textContent = text;
    if (callback) callback();
    return;
  }

  window.speechSynthesis.cancel(); // cancel any pending speech
  state.isSpeaking = true;
  state.lastAssistantLine = text;
  assistantTextEl.textContent = text;
  updateStatus('speaking', 'बोल रहा हूँ / Speaking...');

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.currentLang;
  utterance.rate = 0.95; // slightly deliberate for maximum clarity
  utterance.pitch = 1.0;

  utterance.onend = () => {
    state.isSpeaking = false;
    updateStatus('listening', 'सुन रहा हूँ / Listening...');
    // Reopen silence watch after assistant finishes speaking
    resetSilenceTimers();
    if (callback) callback();
  };

  utterance.onerror = () => {
    state.isSpeaking = false;
    updateStatus('idle', 'तैयार / Ready');
    if (callback) callback();
  };

  window.speechSynthesis.speak(utterance);
}

// Silence & Inactivity Management
function resetSilenceTimers() {
  clearTimeout(state.silenceTimer);
  clearTimeout(state.stageSilenceTimer1);
  clearTimeout(state.stageSilenceTimer2);

  if (!state.isListening || state.step === 'RECORDED') return;

  // 6 seconds silence alert
  state.silenceTimer = setTimeout(() => {
    if (state.isListening && !state.isSpeaking) {
      const cfg = LANGUAGES[state.currentLang];
      speakAloud(cfg.stillHere);
    }
  }, 6000);

  // 15 seconds: Call back later?
  state.stageSilenceTimer1 = setTimeout(() => {
    if (state.isListening && !state.isSpeaking) {
      const cfg = LANGUAGES[state.currentLang];
      speakAloud(cfg.callLater);
    }
  }, 15000);

  // 30 seconds: Pause session and preserve draft
  state.stageSilenceTimer2 = setTimeout(() => {
    if (state.isListening && !state.isSpeaking) {
      const cfg = LANGUAGES[state.currentLang];
      speakAloud(cfg.savedDraft, () => {
        stopListening();
        updateStatus('idle', 'सत्र सुरक्षित है / Session Saved');
      });
    }
  }, 30000);
}

// Process Worker Speech (Core Conversational NLP)
function handleWorkerUtterance(rawText) {
  const text = rawText.toLowerCase();
  console.log('[Worker Spoke]:', text);

  // 1. Sensitive Emergency Word Filter
  const emergencyKeywords = ['harassment', 'threat', 'accident', 'danger', 'maar', 'peet', 'chot', 'hinsa', 'police', 'dhamki'];
  if (emergencyKeywords.some(w => text.includes(w))) {
    triggerEmergencyHandoff();
    return;
  }

  // 2. Repeat Request
  if (text.includes('dobara') || text.includes('repeat') || text.includes('phir se') || text.includes('malli cheppu') || text.includes('marubadiyum')) {
    if (state.lastAssistantLine) {
      speakAloud(state.lastAssistantLine);
      return;
    }
  }

  // 3. Human Handoff Request
  if (text.includes('insaan') || text.includes('person') || text.includes('agent') || text.includes('officer') || text.includes('baat karao')) {
    triggerHumanHandoff();
    return;
  }

  // 4. Status Inquiry ("status batao")
  if (text.includes('status') || text.includes('kya hua') || text.includes('stithi')) {
    checkGrievanceStatus();
    return;
  }

  // 5. Handling Confirmation Step (Haan / Nahi)
  if (state.step === 'CONFIRMING') {
    const isYes = /haan|ha|yes|sahi|theek|sahi hai|ji haan|aam|haudu|avunu/.test(text);
    const isNo = /nahi|no|na|galat|wrong|illa|kaadu/.test(text);

    if (isYes) {
      state.consecutiveFailures = 0;
      finalizeComplaint();
      return;
    } else if (isNo) {
      state.consecutiveFailures = 0;
      handleCorrectionFlow(text);
      return;
    } else {
      state.consecutiveFailures++;
      if (state.consecutiveFailures >= 2) {
        showManualCorrectionPad();
      } else {
        const cfg = LANGUAGES[state.currentLang];
        speakAloud(cfg.confirmPrompt(state.complaintDraft.amount, state.complaintDraft.month, state.complaintDraft.issue, state.complaintDraft.agency));
      }
      return;
    }
  }

  // 6. Entity Extraction Flow
  extractEntitiesFromUtterance(text, rawText);

  // Check what remains missing
  promptForNextMissingField();
}

// Smart Extraction of Issue, Amount, Month, Agency
function extractEntitiesFromUtterance(text, rawText) {
  state.complaintDraft.details = (state.complaintDraft.details ? state.complaintDraft.details + ' ' : '') + rawText;

  // Issue Detection
  if (!state.complaintDraft.issue || state.missingField === 'issue') {
    if (/kat|deduction|deduct|paisa kat|cut|kam aaya/.test(text)) {
      state.complaintDraft.issue = 'Unexplained Deduction';
    } else if (/late|nahi aaya|delay|deri|pending|salary ruki/.test(text)) {
      state.complaintDraft.issue = 'Late Salary';
    } else if (/attendance|punch|biometric|hajri|absent/.test(text)) {
      state.complaintDraft.issue = 'Attendance Dispute';
    } else if (/overtime|extra time|ot|night shift/.test(text)) {
      state.complaintDraft.issue = 'Overtime Payment Missing';
    } else if (/shift|badal|transfer/.test(text)) {
      state.complaintDraft.issue = 'Shift Alteration';
    } else {
      if (!state.complaintDraft.issue) state.complaintDraft.issue = 'Wage & Deduction Dispute';
    }
  }

  // Amount Extraction (Handles digits, Hindi words: aath sau, hazaar, paanch sau, etc.)
  const extractedAmt = parseSpokenAmount(text);
  if (extractedAmt) {
    state.complaintDraft.amount = extractedAmt;
  }

  // Month Extraction
  const extractedMonth = parseSpokenMonth(text);
  if (extractedMonth) {
    state.complaintDraft.month = extractedMonth;
  }

  // Agency / Company Detection
  const extractedAgency = parseAgencyName(text, rawText);
  if (extractedAgency) {
    state.complaintDraft.agency = extractedAgency;
  }

  updateExtractedCardUI();
}

// Convert Hindi/English spoken numbers to formatted currency
function parseSpokenAmount(text) {
  // Direct digits like 800, 1500, 5000, ₹800
  const digitMatch = text.match(/(?:rs\.?|inr|₹|\b)?\s*(\d{2,6})\s*(?:rupaye|rupees|rs)?/i);
  if (digitMatch && digitMatch[1]) {
    return `₹${digitMatch[1]}`;
  }

  // Spoken number word dictionary
  let total = 0;
  let hasNumber = false;

  const numWords = {
    'sau': 100, 'hundred': 100,
    'hazaar': 1000, 'hazar': 1000, 'thousand': 1000,
    'ek': 1, 'one': 1,
    'do': 2, 'two': 2,
    'teen': 3, 'three': 3,
    'chaar': 4, 'four': 4,
    'paanch': 5, 'five': 5,
    'chhe': 6, 'six': 6,
    'saat': 7, 'seven': 7,
    'aath': 8, 'eight': 8,
    'nau': 9, 'nine': 9,
    'das': 10, 'ten': 10,
    'pandrah': 15, 'fifteen': 15,
    'bees': 20, 'twenty': 20
  };

  if (text.includes('aath sau') || text.includes('eight hundred')) return '₹800';
  if (text.includes('paanch sau') || text.includes('five hundred')) return '₹500';
  if (text.includes('hazaar') || text.includes('thousand')) {
    if (text.includes('do') || text.includes('two')) return '₹2,000';
    if (text.includes('teen') || text.includes('three')) return '₹3,000';
    if (text.includes('paanch') || text.includes('five')) return '₹5,000';
    if (text.includes('das') || text.includes('ten')) return '₹10,000';
    if (text.includes('pandrah') || text.includes('fifteen')) return '₹15,000';
    return '₹1,000';
  }

  return null;
}

// Parse Month
function parseSpokenMonth(text) {
  if (text.includes('pichle mahine') || text.includes('pichla mahina') || text.includes('last month') || text.includes('hoda tingalu')) {
    return 'October (Last Month)';
  }
  if (text.includes('is mahine') || text.includes('this month') || text.includes('ee tingalu')) {
    return 'November (Current Cycle)';
  }

  const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  for (let m of months) {
    if (text.includes(m)) {
      return m.charAt(0).toUpperCase() + m.slice(1);
    }
  }
  return null;
}

// Parse Agency Name
function parseAgencyName(text, rawText) {
  const commonAgencies = [
    'sharma staffing', 'sharma', 'quickhire', 'apex facility',
    'flipkart', 'amazon', 'zomato', 'swiggy', 'delhivery', 'contractor', 'agency'
  ];

  for (let a of commonAgencies) {
    if (text.includes(a)) {
      if (a === 'sharma') return 'Sharma Staffing Services';
      if (a === 'quickhire') return 'QuickHire Manpower';
      if (a === 'apex facility') return 'Apex Facility Logistics';
      return a.charAt(0).toUpperCase() + a.slice(1);
    }
  }

  // Look for "agency pays" or "company"
  if (text.includes('agency') || text.includes('company')) {
    return 'Local Staffing Agency';
  }
  return null;
}

// Prompt for next missing item or move to verification readback
function promptForNextMissingField() {
  const cfg = LANGUAGES[state.currentLang];

  if (!state.complaintDraft.month) {
    state.missingField = 'month';
    speakAloud(cfg.clarifyMonth);
    return;
  }

  if (!state.complaintDraft.amount) {
    state.missingField = 'amount';
    speakAloud(cfg.clarifyAmount);
    return;
  }

  if (!state.complaintDraft.agency) {
    state.missingField = 'agency';
    speakAloud(cfg.clarifyAgency);
    return;
  }

  // Everything collected -> Readback for confirmation
  state.step = 'CONFIRMING';
  state.missingField = null;

  const confirmMsg = cfg.confirmPrompt(
    state.complaintDraft.amount,
    state.complaintDraft.month,
    state.complaintDraft.issue,
    state.complaintDraft.agency
  );

  speakAloud(confirmMsg, () => {
    renderConfirmationActions();
  });
}

// Show Haan / Nahi interactive action pills
function renderConfirmationActions() {
  quickActionsEl.innerHTML = `
    <button class="voice-chip-btn confirm-yes" onclick="confirmComplaintByBtn(true)">
      <span>✓ हाँ / Yes</span>
    </button>
    <button class="voice-chip-btn confirm-no" onclick="confirmComplaintByBtn(false)">
      <span>✗ नहीं / No</span>
    </button>
    <button class="voice-chip-btn" onclick="speakAloud(state.lastAssistantLine)">
      <span>🔊 दोबारा बोलो / Repeat</span>
    </button>
  `;
}

// Confirm or Reject via Button
function confirmComplaintByBtn(isConfirmed) {
  if (isConfirmed) {
    finalizeComplaint();
  } else {
    handleCorrectionFlow('nahi');
  }
}

// Handle Correction
function handleCorrectionFlow(text) {
  const cfg = LANGUAGES[state.currentLang];
  speakAloud('कौन सी जानकारी गलत है? रकम, महीना या कंपनी? दोबारा बोलिए।', () => {
    state.step = 'COLLECTING';
    quickActionsEl.innerHTML = `
      <button class="voice-chip-btn" onclick="reaskField('amount')">रकम बदलें (Amount)</button>
      <button class="voice-chip-btn" onclick="reaskField('month')">महीना बदलें (Month)</button>
      <button class="voice-chip-btn" onclick="reaskField('agency')">एजेंसी बदलें (Agency)</button>
    `;
  });
}

function reaskField(fieldName) {
  const cfg = LANGUAGES[state.currentLang];
  state.missingField = fieldName;
  if (fieldName === 'amount') speakAloud(cfg.clarifyAmount);
  if (fieldName === 'month') speakAloud(cfg.clarifyMonth);
  if (fieldName === 'agency') speakAloud(cfg.clarifyAgency);
}

// Finalize Complaint & Save to Backend
async function finalizeComplaint() {
  state.step = 'RECORDED';
  updateStatus('success', 'शिकायत दर्ज / Complaint Registered');

  try {
    const response = await fetch('/api/complaints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        issue: state.complaintDraft.issue,
        amount: state.complaintDraft.amount,
        month: state.complaintDraft.month,
        agency: state.complaintDraft.agency,
        details: state.complaintDraft.details,
        language: LANGUAGES[state.currentLang].name
      })
    });

    const resData = await response.json();
    const complaint = resData.data;
    state.latestReferenceId = complaint.id;

    // Show Receipt Section
    showReceiptUI(complaint);

    // Speak Confirmation with digit by digit readout
    const cfg = LANGUAGES[state.currentLang];
    const digitReadout = complaint.id.split('').join(' ');
    const spokenMessage = `${cfg.recorded(digitReadout)}`;

    speakAloud(spokenMessage);
    loadEmployerComplaints(); // update table
  } catch (err) {
    console.error('Save error:', err);
  }
}

// Show Receipt UI
function showReceiptUI(c) {
  receiptSection.style.display = 'block';
  receiptSection.scrollIntoView({ behavior: 'smooth' });

  document.getElementById('receiptRefId').textContent = c.id;
  document.getElementById('receiptIssue').textContent = c.issue;
  document.getElementById('receiptAmount').textContent = c.amount;
  document.getElementById('receiptAgency').textContent = c.agency;
  document.getElementById('receiptDeadline').textContent = c.deadlineDate;

  quickActionsEl.innerHTML = `
    <button class="voice-chip-btn" onclick="checkGrievanceStatus('${c.id}')">
      <span>📢 स्टेटस बताओ / Check Status</span>
    </button>
    <button class="voice-chip-btn" onclick="resetNewComplaint()">
      <span>➕ नई शिकायत / New Complaint</span>
    </button>
  `;
}

// Check Grievance Status Aloud
async function checkGrievanceStatus(refId) {
  const targetId = refId || state.latestReferenceId || 'KS-2026-0001';
  try {
    const res = await fetch('/api/complaints');
    const json = await res.json();
    const item = json.data.find(c => c.id === targetId);
    if (item) {
      const cfg = LANGUAGES[state.currentLang];
      const statusText = cfg.statusSpoken(item.id, item.status, item.daysLeft);
      speakAloud(statusText);
    }
  } catch (e) {
    console.error(e);
  }
}

// Emergency Handoff
function triggerEmergencyHandoff() {
  stopListening();
  emergencyBox.style.display = 'block';
  emergencyBox.scrollIntoView({ behavior: 'smooth' });
  const cfg = LANGUAGES[state.currentLang];
  speakAloud(cfg.emergencyRedirect);
}

// Human Agent Handoff
function triggerHumanHandoff() {
  const cfg = LANGUAGES[state.currentLang];
  speakAloud('मैं आपको सहायता केंद्र के अधिकारी से जोड़ रहा हूँ। आपकी दर्ज की गई जानकारी अधिकारी को भेज दी गई है।');
  showNotice('Connecting to Senior Welfare Officer. Call initiated to +91 80 4719 2200');
}

// Mic Toggle Click Handler
function toggleMic() {
  if (state.isListening) {
    stopListening();
  } else {
    startListening();
  }
}

function startListening() {
  if (!state.recognition) {
    initSpeech();
  }
  try {
    state.recognition.lang = state.currentLang;
    state.recognition.start();
    state.isListening = true;
    micBtn.classList.add('active');
    micWrapper.classList.add('is-listening');
    updateStatus('listening', 'सुन रहा हूँ / Listening...');
    resetSilenceTimers();
  } catch (err) {
    console.warn(err);
  }
}

function stopListening() {
  state.isListening = false;
  micBtn.classList.remove('active');
  micWrapper.classList.remove('is-listening');
  updateStatus('idle', 'रुका हुआ / Paused');
  clearTimeout(state.silenceTimer);
  clearTimeout(state.stageSilenceTimer1);
  clearTimeout(state.stageSilenceTimer2);
  if (state.recognition) {
    try { state.recognition.stop(); } catch(e) {}
  }
}

// Change Active Language
function selectLanguage(langCode) {
  state.currentLang = langCode;
  document.querySelectorAll('.lang-pill').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.lang === langCode);
  });

  const cfg = LANGUAGES[langCode];
  document.getElementById('currentLangBadge').textContent = cfg.native;

  if (state.recognition) {
    state.recognition.lang = langCode;
  }

  // Speak initial greeting
  speakAloud(cfg.greeting, () => {
    startListening();
  });
}

// Update Extracted UI Card
function updateExtractedCardUI() {
  extractedCard.style.display = 'block';
  document.getElementById('extIssue').textContent = state.complaintDraft.issue || 'Analyzing...';
  document.getElementById('extAmount').textContent = state.complaintDraft.amount || 'Pending';
  document.getElementById('extMonth').textContent = state.complaintDraft.month || 'Pending';
  document.getElementById('extAgency').textContent = state.complaintDraft.agency || 'Pending';
}

// Reset for New Complaint
function resetNewComplaint() {
  state.step = 'INITIAL';
  state.missingField = null;
  state.complaintDraft = { issue: '', amount: '', month: '', agency: '', details: '' };
  receiptSection.style.display = 'none';
  extractedCard.style.display = 'none';
  userTranscriptEl.textContent = 'आपकी आवाज़ यहाँ दिखाई देगी...';
  selectLanguage(state.currentLang);
}

// WhatsApp Share Mock
function shareOnWhatsApp() {
  const ref = document.getElementById('receiptRefId').textContent;
  const issue = document.getElementById('receiptIssue').textContent;
  const amt = document.getElementById('receiptAmount').textContent;
  const text = encodeURIComponent(`कामसाथी शिकायत रसीद (KaamSaathi Receipt):\nरेफरेंस: ${ref}\nसमस्या: ${issue}\nरकम: ${amt}\nयह कॉपी आपके पास सुरक्षित है।`);
  window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
}

// Status Banner Update
function updateStatus(type, label) {
  statusBadge.className = `status-indicator ${type}`;
  statusBadge.innerHTML = `<span class="dot-pulse"></span> <span>${label}</span>`;
}

function showNotice(msg) {
  alert(msg);
}

// Tab Switching
function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === tabId);
  });

  if (tabId === 'employerTab') {
    loadEmployerComplaints();
  }
}

// Fetch and Render Employer Table
async function loadEmployerComplaints() {
  const tableBody = document.getElementById('complaintsTableBody');
  if (!tableBody) return;

  try {
    const res = await fetch('/api/complaints');
    const json = await res.json();
    const list = json.data;

    tableBody.innerHTML = list.map(c => `
      <tr class="${c.isOverdue ? 'overdue' : ''}">
        <td><strong>${c.id}</strong></td>
        <td>${c.workerName}<br><small style="color:#64748b">${c.language}</small></td>
        <td><strong>${c.issue}</strong><br><small>${c.details}</small></td>
        <td style="color:#0f3d75;font-weight:800">${c.amount}</td>
        <td>${c.agency}</td>
        <td><strong>${c.daysLeft} दिन</strong> ${c.isOverdue ? '<span style="color:#dc2626;font-weight:800">(Overdue)</span>' : ''}</td>
        <td>
          <span class="status-tag ${c.isOverdue ? 'overdue' : (c.status.toLowerCase().includes('seen') ? 'seen' : (c.status.toLowerCase().includes('responded') ? 'responded' : 'filed'))}">
            ${c.status}
          </span>
        </td>
        <td>
          <button class="action-sm-btn" onclick="openComplaintRow('${c.id}')">View</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    console.error(err);
  }
}

// Mark Complaint as Seen and Open Detail
async function openComplaintRow(id) {
  try {
    const res = await fetch(`/api/complaints/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Seen by employer' })
    });
    const data = await res.json();
    const note = prompt(`Complaint ${id} marked as SEEN.\nEnter employer resolution or note:`, data.data.employerNote || '');
    if (note !== null) {
      await fetch(`/api/complaints/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Responded', employerNote: note })
      });
    }
    loadEmployerComplaints();
  } catch (e) {
    console.error(e);
  }
}

// Advance 31 Days Demo Simulation
async function advanceDemoDays() {
  try {
    const res = await fetch('/api/complaints/advance-days', { method: 'POST' });
    const json = await res.json();
    loadEmployerComplaints();
    const summary = 'समय 31 दिन आगे बढ़ाया गया। अनुपालन समयसीमा पार हो चुकी है। ओवरड्यू शिकायतों की समीक्षा करें।';
    speakAloud(summary);
    alert('Advanced 31 days. Complaints exceeding 30-day statutory resolution period are highlighted in RED as Follow-up Due.');
  } catch (e) {
    console.error(e);
  }
}

// Check Backend Health & Key Status
async function checkBackendHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    document.getElementById('healthStatusText').textContent = `Zero-Key Mode: ${data.apiKeys.sarvamAi}`;
  } catch (e) {
    console.warn('Backend check:', e);
  }
}

// Window Onload Initialization
window.addEventListener('DOMContentLoaded', () => {
  initSpeech();
  checkBackendHealth();
  loadEmployerComplaints();

  // Initial greeting prompt
  setTimeout(() => {
    const cfg = LANGUAGES[state.currentLang];
    assistantTextEl.textContent = cfg.greeting;
  }, 500);
});
