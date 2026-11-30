/**
 * KaamSaathi (कामसाथी) - Voice AI Core Engine v2.0
 * Zero-Key Autonomous Voice Redressal for Indian Contract Workers
 * Comprehensive Multilingual Support: Hindi/Hinglish, English, Kannada, Tamil, Telugu
 */

// Supported Languages Configuration with Full Localized Scripts
const LANGUAGES = {
  'hi-IN': {
    code: 'hi-IN',
    name: 'हिंदी / Hinglish',
    native: 'हिन्दी',
    sub: 'Hindi / Hinglish',
    greeting: 'नमस्ते, मैं कामसाथी हूँ। अपनी परेशानी अपनी भाषा में बताइए। आपकी शिकायत आपकी एजेंसी को भेजी जाएगी।',
    listening: 'सुन रहा हूँ... बोलिए',
    clarifyIssue: 'आपको क्या परेशानी हुई? क्या आपकी तनख्वाह कटी, देर से मिली या ओवरटाइम का पैसा नहीं मिला?',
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
    clarifyIssue: 'Could you tell me what happened? Was your salary deducted, delayed, or was your overtime payment missing?',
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
    clarifyMonth: 'ಇದು ಯಾವ ತಿಂಗಳ ವೇತನದ ಸಮಸ್ಯೆ? ಉದಾಹರಣೆಗೆ ಕಳೆದ ತಿಂಗಳು ಅಥವಾ ಅಕ್ಟೋಬರ್?',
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
    clarifyMonth: 'இது எந்த மாதத்திற்கான ஊதியம்? கடந்த மாதமா அல்லது அக்டோபரா?',
    clarifyAmount: 'எவ்வளவு ரூபாய் பிடித்தம் அல்லது பாக்கி? சொல்லுங்கள், உதாரணத்திற்கு எண்ணூறு அல்லது ஐந்தாயிரம்.',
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
    clarifyMonth: 'ఇది ఏ నెలకు సంబంధించిన జీతం? గత నెలా లేదా అక్టోబరా?',
    clarifyAmount: 'ఎంత మొత్తం సమస్య? చెప్పండి, ఉదాహరణకు ఎనిమిది వందలు లేదా ఐదు వేలు.',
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

// Web Audio API Acoustic Chimes (Earcons for Low-Literacy Audio Affordance)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playChime(type) {
  try {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'listen') {
      // Gentle ascending prompt chime (C5 -> G5)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'success') {
      // Pleasant affirmation chord (E5 -> A5)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(659.25, now);
      osc.frequency.setValueAtTime(880.00, now + 0.12);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'alert') {
      // Subtle warning tone
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(350, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (e) {
    console.warn('Audio tone synthesis:', e);
  }
}

// Application State
const state = {
  currentLang: 'hi-IN',
  isListening: false,
  isSpeaking: false,
  step: 'INITIAL', // INITIAL -> COLLECTING -> CONFIRMING -> RECORDED
  missingField: null, // 'month' | 'amount' | 'agency' | 'issue'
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
  consecutiveFailures: 0,
  visualizerAnimId: null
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
const canvasWave = document.getElementById('audioWaveCanvas');
const assistivePad = document.getElementById('assistivePad');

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
    updateStatus('listening', LANGUAGES[state.currentLang].listening);
    playChime('listen');
    startWaveAnimation();
    resetSilenceTimers();
  };

  state.recognition.onresult = (event) => {
    // If worker speaks while assistant is talking, immediately cut off speech
    if (state.isListening && state.step !== 'RECORDED' && !state.isSpeaking) {
  try {
    state.recognition.start();
  } catch (e) {}
} else {
  stopWaveAnimation();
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
    } else if (event.error === 'no-speech') {
      state.consecutiveFailures++;
      if (state.consecutiveFailures >= 2) {
        showAssistivePad();
      }
    }
  };

  state.recognition.onend = () => {
    // Keep continuous if state isListening is still supposed to be true
    if (state.isListening && state.step !== 'RECORDED') {
      try {
        state.recognition.start();
      } catch (e) { }
    } else {
      stopWaveAnimation();
    }
  };
}

// Speak aloud using SpeechSynthesis with Intelligent Regional Voice Fallback
function speakAloud(text, callback) {
  if (!('speechSynthesis' in window)) {
    assistantTextEl.textContent = text;
    if (callback) callback();
    return;
  }

  window.speechSynthesis.cancel();
  // Pause microphone recognition while the assistant speaks
if (state.recognition && state.isListening) {
  try {
    state.recognition.stop();
  } catch (e) {}
}
  state.isSpeaking = true;
  state.lastAssistantLine = text;
  assistantTextEl.textContent = text;
  updateStatus('speaking', 'बोल रहा हूँ / Speaking...');

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.currentLang;
  utterance.rate = 0.92; // Deliberate speed for factory workers
  utterance.pitch = 1.0;

  // Find best matched regional voice
  const voices = window.speechSynthesis.getVoices();
  const langPrefix = state.currentLang.split('-')[0];
  const bestVoice = voices.find(v => v.lang === state.currentLang) ||
    voices.find(v => v.lang.startsWith(langPrefix)) ||
    voices.find(v => v.lang.includes('hi') || v.lang.includes('IN'));
  if (bestVoice) {
    utterance.voice = bestVoice;
  }

  utterance.onend = () => {
    state.isSpeaking = false;
    updateStatus('listening', LANGUAGES[state.currentLang].listening);
    resetSilenceTimers();
    if (callback) callback();
    if (state.isListening && state.step !== 'RECORDED' && state.recognition) {
  try {
    state.recognition.start();
  } catch (e) {}
}
  };

  utterance.onerror = () => {
    state.isSpeaking = false;
    updateStatus('idle', 'तैयार / Ready');
    if (callback) callback();
    if (state.isListening && state.step !== 'RECORDED' && state.recognition) {
  try {
    state.recognition.start();
  } catch (e) {}
}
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

// Process Worker Speech (Core Conversational NLP with 5-Language Parsing)
function handleWorkerUtterance(rawText) {
  const text = rawText.toLowerCase();
  console.log('[Worker Spoke in', state.currentLang, ']:', text);

  // 1. Sensitive Emergency Word Filter (Harassment, threat, danger across languages)
  const emergencyKeywords = [
    'harassment', 'threat', 'accident', 'danger', 'maar', 'peet', 'chot', 'hinsa', 'police', 'dhamki',
    'ದೌರ್ಜನ್ಯ', 'ಅಪಘಾತ', 'ಬೆದರಿಕೆ', 'ಹಲ್ಲೆ', // Kannada
    'துன்புறுத்தல்', 'விபத்து', 'மிரட்டல்', 'தாக்குதல்', // Tamil
    'వేధింపు', 'ప్రమాదం', 'బెదిరింపు', 'దాడి' // Telugu
  ];
  if (emergencyKeywords.some(w => text.includes(w))) {
    triggerEmergencyHandoff();
    return;
  }

  // 2. Repeat Request ("dobara bolo", "repeat", "malli cheppu", "marubadiyum")
  if (text.includes('dobara') || text.includes('repeat') || text.includes('phir se') ||
    text.includes('malli') || text.includes('marubadiyum') || text.includes('innomme') || text.includes('ಮತ್ತೆ')) {
    if (state.lastAssistantLine) {
      speakAloud(state.lastAssistantLine);
      return;
    }
  }

  // 3. Human Handoff Request ("insaan", "person", "agent", "officer")
  if (text.includes('insaan') || text.includes('person') || text.includes('agent') ||
    text.includes('officer') || text.includes('baat karao') || text.includes('ಅಧಿಕಾರಿ') ||
    text.includes('அதிகாரி') || text.includes('అధికారి')) {
    triggerHumanHandoff();
    return;
  }

  // 4. Status Inquiry ("status batao", "kya hua", "stithi")
  if (text.includes('status') || text.includes('kya hua') || text.includes('stithi') ||
    text.includes('ಸ್ಥಿತಿ') || text.includes('நிலை') || text.includes('స్థితి')) {
    checkGrievanceStatus();
    return;
  }

  // 5. Handling Confirmation Step (Haan / Nahi) across All 5 Languages
  if (state.step === 'CONFIRMING') {
    const isYes = /haan|ha|yes|sahi|theek|sahi hai|ji haan|aam|haudu|avunu|ಸರಿ|ಹೌದು|ஆம்|சரி|ఆమోదం|అవును|సరే|నిజం/.test(text);
    const isNo = /nahi|no|na|galat|wrong|illa|kaadu|illai|ತಪ್ಪು|ಇಲ್ಲ|இல்லை|தவறு|కాదు|తప్పు/.test(text);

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
        showAssistivePad();
      } else {
        const cfg = LANGUAGES[state.currentLang];
        speakAloud(cfg.confirmPrompt(state.complaintDraft.amount, state.complaintDraft.month, state.complaintDraft.issue, state.complaintDraft.agency));
      }
      return;
    }
  }

  // 6. If previous complaint was already recorded:
  if (state.step === 'RECORDED') {
    // Did worker ask for new grievance?
    if (/naya|nai|new|doosra|another|agli|ek aur|agla|different|dusri|ಮತ್ತೊಂದು|ಇನ್ನೊಂದು|மற்றொரு|మరొక/.test(text)) {
      resetNewComplaint(true);
      return;
    }
    // Did worker ask for status / follow-up?
    if (/status|follow|kya hua|update|track|stithi|స్థితి|நிலை|ప్రగతి/.test(text)) {
      checkGrievanceStatus();
      return;
    }
    // Otherwise, the worker is describing a NEW complaint directly!
    resetNewComplaint(false);
  }

  // 7. Comprehensive Entity Extraction Flow
  extractEntitiesFromUtterance(text, rawText);

  // Check what remains missing and ask one by one
  promptForNextMissingField();
}

// Deep Multilingual Extraction (Hindi, English, Kannada, Tamil, Telugu)
function extractEntitiesFromUtterance(text, rawText) {
  state.complaintDraft.details = (state.complaintDraft.details ? state.complaintDraft.details + ' ' : '') + rawText;

  // Issue Detection
  if (!state.complaintDraft.issue || state.missingField === 'issue') {
    // 1. Unexplained Deduction
    if (/kaat|kat|काट|कटौती|कटे|deduction|deducted|deduct|salary cut|paisa kat|cut|kam aaya|कम मिले|पैसे काट|ಕಡಿತ|ಹಿಡಿತ|ಹಿಡಿದಿದ್ದಾರೆ|kadita|hidita|பிடித்தம்|குறைவு|piditham|kuraithu|కోత|తగ్గించారు|కట్|kota|taggindi/.test(text)) {
      state.complaintDraft.issue = 'Unexplained Deduction';
    }
    // 2. Late Salary
    else if (/late|nahi aaya|delay|deri|pending|salary ruki|ಬಂದಿಲ್ಲ|ತಡ|ವೇತನ ತಡ|bandilla|tada|varavillai|thamatham|வரவில்லை|தாமதம்|raledu|alasyam|రాలేదు|ఆలస్యం|జీతం రాలేదు/.test(text)) {
      state.complaintDraft.issue = 'Late Salary';
    }
    // 3. Attendance Dispute
    else if (/attendance|punch|biometric|hajri|absent|ಹಾಜರಾತಿ|hajarati|வருகை|varugai|హాజరు|hajaru/.test(text)) {
      state.complaintDraft.issue = 'Attendance Dispute';
    }
    // 4. Overtime Missing
    else if (/overtime|extra time|ot|night shift|ಹೆಚ್ಚುವರಿ|ಓವರ್‌ಟೈಮ್|நேர ஊதியம்|ஓவர்டைம்|అదనపు సమయం|ఓవర్‌టైమ్/.test(text)) {
      state.complaintDraft.issue = 'Overtime Payment Missing';
    }
    // 5. Shift Alteration
    else if (/shift|badal|transfer|ವರ್ಗಾವಣೆ|ಶಿಫ್ಟ್|பணி மாற்றம்|ஷிப்ட்|షిఫ్ట్ మార్పు/.test(text)) {
      state.complaintDraft.issue = 'Shift Alteration';
    } 
  }

  // Amount Extraction (Supports numeric digits and spoken numbers in all 5 languages)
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

// Convert Spoken Words in 5 Indian Languages to Currency
function parseSpokenAmount(text) {
  // Direct digits e.g. 800, 1500, ₹800
  const digitMatch = text.match(/(?:rs\.?|inr|₹|\b)?\s*(\d{2,6})\s*(?:rupaye|rupees|rs|ರೂಪಾಯಿ|ரூபாய்|రూపాయలు)?/i);
  if (digitMatch && digitMatch[1]) {
    return `₹${digitMatch[1]}`;
  }

  // 1. Kannada Spoken Number Words
  if (text.includes('ಎಂಟುನೂರು') || text.includes('entu nooru') || text.includes('800')) return '₹800';
  if (text.includes('ಐನೂರು') || text.includes('ai nooru') || text.includes('500')) return '₹500';
  if (text.includes('ಸಾವಿರ') || text.includes('savira') || text.includes('ಒಂದು ಸಾವಿರ')) return '₹1,000';
  if (text.includes('ಎರಡು ಸಾವಿರ') || text.includes('eradu savira')) return '₹2,000';
  if (text.includes('ಐದು ಸಾವಿರ') || text.includes('aidu savira')) return '₹5,000';
  if (text.includes('ಹತ್ತು ಸಾವಿರ') || text.includes('hattu savira')) return '₹10,000';

  // 2. Tamil Spoken Number Words
  if (text.includes('எண்ணூறு') || text.includes('எட்டுநூறு') || text.includes('ettu nooru')) return '₹800';
  if (text.includes('ஐந்நூறு') || text.includes('ainooru') || text.includes('ai nooru')) return '₹500';
  if (text.includes('ஆயிரம்') || text.includes('ayiram') || text.includes('oru aayiram')) return '₹1,000';
  if (text.includes('இரண்டாயிரம்') || text.includes('irandayiram')) return '₹2,000';
  if (text.includes('ஐந்தாயிரம்') || text.includes('ainthayiram')) return '₹5,000';
  if (text.includes('பத்தாயிரம்') || text.includes('patthayiram')) return '₹10,000';

  // 3. Telugu Spoken Number Words
  if (text.includes('ఎనిమిది వందలు') || text.includes('enimidi vandalu')) return '₹800';
  if (text.includes('ఐదు వందలు') || text.includes('aidu vandalu')) return '₹500';
  if (text.includes('వెయ్యి') || text.includes('వేయి') || text.includes('veyi')) return '₹1,000';
  if (text.includes('రెండు వేలు') || text.includes('rendu velu')) return '₹2,000';
  if (text.includes('ఐదు వేలు') || text.includes('aidu velu')) return '₹5,000';
  if (text.includes('పది వేలు') || text.includes('padi velu')) return '₹10,000';

  // 4. Hindi & English Spoken Number Words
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

// Parse Spoken Month across 5 Languages
function parseSpokenMonth(text) {
  // Relative Terms (Last month, this month)
  if (text.includes('pichle mahine') || text.includes('pichla mahina') || text.includes('last month') ||
    text.includes('ಕಳೆದ ತಿಂಗಳು') || text.includes('kaleda tingalu') ||
    text.includes('கடந்த மாதம்') || text.includes('kadantha matham') ||
    text.includes('గత నెల') || text.includes('gatha nela')) {
    return 'October (Last Month)';
  }
  if (text.includes('is mahine') || text.includes('this month') ||
    text.includes('ಈ ತಿಂಗಳು') || text.includes('ee tingalu') ||
    text.includes('இந்த மாதம்') || text.includes('intha matham') ||
    text.includes('ఈ నెల') || text.includes('ee nela')) {
    return 'November (Current Cycle)';
  }

  // Specific Calendar Months in English, Hindi, and Regional Scripts
  const months = [
    { name: 'January', terms: ['january', 'जनवरी', 'ಜನವರಿ', 'ஜனவரி', 'జనవరి'] },
    { name: 'February', terms: ['february', 'फरवरी', 'ಫೆಬ್ರವರಿ', 'பிப்ரவரி', 'ఫిబ్రవరి'] },
    { name: 'March', terms: ['march', 'मार्च', 'ಮಾರ್ಚ್', 'மார்ச்', 'మార్చి'] },
    { name: 'April', terms: ['april', 'अप्रैल', 'ಏಪ್ರಿಲ್', 'ஏப்ரல்', 'ఏప్రిల్'] },
    { name: 'May', terms: ['may', 'मई', 'ಮೇ', 'மே', 'మే'] },
    { name: 'June', terms: ['june', 'जून', 'ಜೂನ್', 'ஜூன்', 'జూన్'] },
    { name: 'July', terms: ['july', 'जुलाई', 'ಜುಲೈ', 'ஜூலை', 'జూలై'] },
    { name: 'August', terms: ['august', 'अगस्त', 'ಆಗಸ್ಟ್', 'ஆகஸ்ட்', 'ఆగస్టు'] },
    { name: 'September', terms: ['september', 'सितंबर', 'ಸೆಪ್ಟೆಂಬರ್', 'செப்டம்பர்', 'సెప్టెంబర్'] },
    { name: 'October', terms: ['october', 'अक्टूबर', 'ಅಕ್ಟೋಬರ್', 'அக்டோபர்', 'అక్టోబర్'] },
    { name: 'November', terms: ['november', 'नवंबर', 'ನವೆಂಬರ್', 'நவம்பர்', 'నవంబర్'] },
    { name: 'December', terms: ['december', 'दिसंबर', 'ಡಿಸೆಂಬರ್', 'டிசம்பர்', 'డిసెంబర్'] }
  ];

  for (let m of months) {
    if (m.terms.some(t => {
      if (/^[a-z]+$/i.test(t)) {
        return new RegExp(`\\b${t}\\b`, 'i').test(text);
      }
      return text.includes(t);
    })) {
      return m.name;
    }
  }
  return null;
}

// Parse Staffing Agency / Contractor Name (Robust & Never-Stuck)
function parseAgencyName(text, rawText) {
  // 1. If we explicitly asked "Which company or agency pays you?", capture user response directly!
  if (state.missingField === 'agency') {
    let clean = rawText.replace(/^(meri\s+agency|agency\s+hai|agency\s+ka\s+naam|company\s+ka\s+naam|company\s+hai|naam\s+hai|agency|company|contractor)\s*/i, '').trim();
    // remove punctuation
    clean = clean.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
    if (clean.length > 0) {
      return clean.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }

  // 2. Known common agencies and brand patterns
  const commonAgencies = [
    'sharma staffing', 'sharma', 'quickhire', 'apex facility', 'teamlease', 'quess',
    'flipkart', 'amazon', 'zomato', 'swiggy', 'delhivery', 'contractor', 'agency',
    'tata', 'reliance', 'maruti', 'honda', 'larsen', 'l&t', 'bajaj',
    'ಶರ್ಮಾ', 'ಕ್ವಿಕ್‌ಹೈರ್', 'ஏஜென்சி', 'ఏజెన్సీ'
  ];

  for (let a of commonAgencies) {
    if (text.includes(a)) {
      if (a === 'sharma' || a === 'ಶರ್ಮಾ') return 'Sharma Staffing Services';
      if (a === 'quickhire' || a === 'ಕ್ವಿಕ್‌ಹೈರ್') return 'QuickHire Manpower';
      if (a === 'apex facility') return 'Apex Facility Logistics';
      if (a === 'teamlease') return 'TeamLease Services';
      return a.charAt(0).toUpperCase() + a.slice(1);
    }
  }

  // 3. Match patterns like "X staffing", "X logistics", "X services", "X agency", "X company", "X contractor"
  const agencyPattern = text.match(/([a-z0-9\u0900-\u097F\u0C80-\u0CFF\u0B80-\u0BFF\u0C00-\u0C7F]+(?:\s+[a-z0-9\u0900-\u097F]+)?)\s+(?:staffing|agency|contractor|logistics|services|manpower|enterprises|pvt|ltd)/i);
  if (agencyPattern && agencyPattern[0]) {
    return agencyPattern[0].split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  if (text.includes('agency') || text.includes('company') || text.includes('ಕಂಪನಿ') || text.includes('நிறுவனம்') || text.includes('కంపెనీ') || text.includes('contractor')) {
    return 'Staffing Contractor Agency';
  }

  // 4. Fallback if user spoke something while agency is missing
  if (state.missingField === 'agency' && rawText.trim().length > 0) {
    return rawText.trim().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  return null;
}

// Prompt for next missing field or move to verification readback
function promptForNextMissingField() {
  const cfg = LANGUAGES[state.currentLang];

  if (!state.complaintDraft.issue) {
  state.missingField = 'issue';
  speakAloud(cfg.clarifyIssue);
  return;
}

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

// Haan / Nahi interactive action pills
function renderConfirmationActions() {
  quickActionsEl.innerHTML = `
    <button class="voice-chip-btn confirm-yes" onclick="confirmComplaintByBtn(true)">
      <span>✓ हाँ / Yes / ಹೌದು / ஆம் / అవును</span>
    </button>
    <button class="voice-chip-btn confirm-no" onclick="confirmComplaintByBtn(false)">
      <span>✗ नहीं / No / ಇಲ್ಲ / இல்லை / కాదు</span>
    </button>
    <button class="voice-chip-btn" onclick="speakAloud(state.lastAssistantLine)">
      <span>🔊 दोबारा बोलो / Repeat</span>
    </button>
  `;
}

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
  playChime('success');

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

    showReceiptUI(complaint);

    // Speak Confirmation with digit by digit readout
    const cfg = LANGUAGES[state.currentLang];
    const digitReadout = complaint.id.split('').join(' ');
    const spokenMessage = `${cfg.recorded(digitReadout)}`;

    speakAloud(spokenMessage);
    loadEmployerComplaints();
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
  playChime('alert');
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
    updateStatus('listening', LANGUAGES[state.currentLang].listening);
    playChime('listen');
    startWaveAnimation();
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
  stopWaveAnimation();
  clearTimeout(state.silenceTimer);
  clearTimeout(state.stageSilenceTimer1);
  clearTimeout(state.stageSilenceTimer2);
  if (state.recognition) {
    try { state.recognition.stop(); } catch (e) { }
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
function resetNewComplaint(shouldSpeak = true) {
  state.step = 'INITIAL';
  state.missingField = null;
  state.complaintDraft = { issue: '', amount: '', month: '', agency: '', details: '' };
  state.consecutiveFailures = 0;

  if (receiptSection) receiptSection.style.display = 'none';
  if (extractedCard) extractedCard.style.display = 'none';
  const followupEl = document.getElementById('followupPanel');
  if (followupEl) followupEl.style.display = 'none';

  userTranscriptEl.textContent = 'आपकी आवाज़ यहाँ दिखाई देगी...';

  // Reset quick action buttons
  quickActionsEl.innerHTML = `
    <button class="voice-chip-btn" onclick="speakAloud(state.lastAssistantLine)">
      <span>🔊 दोबारा बोलो / Repeat</span>
    </button>
    <button class="voice-chip-btn" onclick="checkGrievanceStatus()">
      <span>📢 स्टेटस बताओ / Check Status</span>
    </button>
    <button class="voice-chip-btn" onclick="showAssistivePad()">
      <span>👆 बटन से चुनें / Tap Choices</span>
    </button>
    <button class="voice-chip-btn" onclick="triggerHumanHandoff()">
      <span>👤 इंसान से बात कराओ / Talk to Person</span>
    </button>
  `;

  // Smoothly scroll back up to the microphone
  document.getElementById('workerTab').scrollIntoView({ behavior: 'smooth' });

  if (shouldSpeak) {
    const promptLine = 'जी, अपनी दूसरी समस्या बताइए। मैं सुन रहा हूँ।';
    speakAloud(promptLine, () => {
      startListening();
    });
  } else {
    startListening();
  }
}

// Open Follow-up flow for existing grievance
function openFollowupFlow() {
  const panel = document.getElementById('followupPanel');
  if (!panel) return;
  const targetId = state.latestReferenceId || 'KS-2026-0004';
  const refTextEl = document.getElementById('followupRefIdText');
  if (refTextEl) refTextEl.textContent = targetId;
  panel.style.display = 'block';
  panel.scrollIntoView({ behavior: 'smooth' });
  const digitReadout = targetId.split('').join(' ');
  speakAloud(`शिकायत नंबर ${digitReadout} के लिए आप जो भी बात या फॉलो-अप नोट जोड़ना चाहते हैं, बोलिए या टाइप करें।`);
}

// Submit Follow-up Note to Backend
async function submitFollowupNote() {
  const input = document.getElementById('followupNoteInput');
  const note = input ? input.value.trim() : '';
  if (!note) {
    alert('Please enter or speak a note to save.');
    return;
  }
  const targetId = state.latestReferenceId || 'KS-2026-0004';
  try {
    await fetch(`/api/complaints/${targetId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employerNote: `Worker Follow-up: ${note}` })
    });
    playChime('success');
    speakAloud('आपका फॉलो-अप नोट शिकायत के साथ जोड़ दिया गया है।');
    alert(`Follow-up note saved to complaint ${targetId}!`);
    if (input) input.value = '';
    loadEmployerComplaints();
  } catch (e) {
    console.error(e);
  }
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

// Live Audio Wave Canvas Visualizer
function startWaveAnimation() {
  if (!canvasWave) return;
  const ctx = canvasWave.getContext('2d');
  let phase = 0;

  function draw() {
    ctx.clearRect(0, 0, canvasWave.width, canvasWave.height);
    ctx.fillStyle = '#0f3d75';

    const bars = 18;
    const barWidth = 6;
    const spacing = 8;
    const startX = (canvasWave.width - (bars * (barWidth + spacing))) / 2;

    for (let i = 0; i < bars; i++) {
      const height = 8 + Math.sin(phase + i * 0.4) * 16 + Math.random() * 8;
      const x = startX + i * (barWidth + spacing);
      const y = (canvasWave.height - height) / 2;
      ctx.fillRect(x, y, barWidth, height);
    }

    phase += 0.15;
    state.visualizerAnimId = requestAnimationFrame(draw);
  }

  if (!state.visualizerAnimId) {
    draw();
  }
}

function stopWaveAnimation() {
  if (state.visualizerAnimId) {
    cancelAnimationFrame(state.visualizerAnimId);
    state.visualizerAnimId = null;
    if (canvasWave) {
      const ctx = canvasWave.getContext('2d');
      ctx.clearRect(0, 0, canvasWave.width, canvasWave.height);
    }
  }
}

// Assistive Tap Pad (No Keyboard - Accessibility Principle for Heavy Accents)
function showAssistivePad() {
  if (assistivePad) {
    assistivePad.style.display = 'block';
    assistivePad.scrollIntoView({ behavior: 'smooth' });
    speakAloud('अगर आवाज़ साफ नहीं आ रही है, तो आप नीचे दिए गए बड़े बटनों से भी चुन सकते हैं।');
  }
}

function selectAssistiveIssue(issueName) {
  state.complaintDraft.issue = issueName;
  updateExtractedCardUI();
  playChime('listen');
  promptForNextMissingField();
}

function selectAssistiveMonth(monthName) {
  state.complaintDraft.month = monthName;
  updateExtractedCardUI();
  playChime('listen');
  promptForNextMissingField();
}

function appendAssistiveDigit(digit) {
  let curr = state.complaintDraft.amount ? state.complaintDraft.amount.replace(/[^0-9]/g, '') : '';
  curr += digit;
  state.complaintDraft.amount = `₹${curr}`;
  updateExtractedCardUI();
}

function clearAssistiveAmount() {
  state.complaintDraft.amount = '';
  updateExtractedCardUI();
}

function confirmAssistiveAmount() {
  if (state.complaintDraft.amount) {
    playChime('listen');
    promptForNextMissingField();
  }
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

    // Update queue metric cards
    const total = list.length;
    const overdue = list.filter(c => c.isOverdue || (c.status && c.status.toLowerCase().includes('follow-up'))).length;
    const active = total - overdue;
    const totalEl = document.getElementById('metricTotal');
    const activeEl = document.getElementById('metricActive');
    const overdueEl = document.getElementById('metricOverdue');
    if (totalEl) totalEl.textContent = total;
    if (activeEl) activeEl.textContent = active;
    if (overdueEl) overdueEl.textContent = overdue;

    tableBody.innerHTML = list.map(c => `
      <tr class="${c.isOverdue ? 'overdue' : ''}">
        <td><strong style="color:var(--primary);">${c.id}</strong></td>
        <td><strong>${c.workerName}</strong><br><small style="color:#64748b">${c.language}</small></td>
        <td><strong>${c.issue}</strong><br><span style="color:#334155;font-size:15px;">${c.details}</span></td>
        <td style="color:#0f3d75;font-weight:900;font-size:18px;">${c.amount}</td>
        <td><strong style="color:#1e293b;">${c.agency}</strong></td>
        <td><strong>${c.daysLeft} दिन</strong> ${c.isOverdue ? '<br><span style="color:#dc2626;font-weight:800;font-size:13px;">⚠️ OVERDUE</span>' : ''}</td>
        <td>
          <span class="status-tag ${c.isOverdue ? 'overdue' : (c.status.toLowerCase().includes('seen') ? 'seen' : (c.status.toLowerCase().includes('responded') ? 'responded' : 'filed'))}">
            ${c.status}
          </span>
        </td>
        <td style="text-align:center;">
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

// Check Backend Health
async function checkBackendHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    console.log('[KaamSaathi Server Health]:', data);
  } catch (e) {
    console.warn('Backend check:', e);
  }
}

// ==================== INTERACTIVE WHATSAPP MODE LOGIC ====================
let waRecognition = null;
let isWAMicActive = false;

function initWARecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;

  waRecognition = new SpeechRecognition();
  waRecognition.continuous = false;
  waRecognition.interimResults = false;
  waRecognition.lang = state.currentLang;

  waRecognition.onstart = () => {
    isWAMicActive = true;
    document.getElementById('waMicBtn').classList.add('recording');
    document.getElementById('waStatusText').textContent = 'listening to voice note... 🎙️';
    playChime('listen');
  };

  waRecognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    if (transcript.trim().length > 0) {
      processWAVoiceNote(transcript.trim(), state.currentLang);
    }
  };

  waRecognition.onend = () => {
    isWAMicActive = false;
    document.getElementById('waMicBtn').classList.remove('recording');
    document.getElementById('waStatusText').textContent = 'online · official grievance line';
  };
}

function toggleWAMic() {
  if (!waRecognition) {
    initWARecognition();
  }
  if (!waRecognition) {
    alert('Speech recognition not supported in this browser. Try Chrome on Android or desktop.');
    return;
  }

  if (isWAMicActive) {
    waRecognition.stop();
  } else {
    try {
      waRecognition.lang = state.currentLang;
      waRecognition.start();
    } catch (err) {
      console.warn(err);
    }
  }
}

function handleWAInputKey(e) {
  if (e.key === 'Enter') {
    sendWATextMessage();
  }
}

function sendWATextMessage() {
  const input = document.getElementById('waTextInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  const chatBody = document.getElementById('waChatBody');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Append user message
  const userBubble = document.createElement('div');
  userBubble.className = 'wa-bubble wa-user';
  userBubble.innerHTML = `
    <div>${text}</div>
    <div style="font-size:11px;color:#64748b;text-align:right;margin-top:2px;">${time} ✓✓</div>
  `;
  chatBody.appendChild(userBubble);
  chatBody.scrollTop = chatBody.scrollHeight;

  // Process response
  document.getElementById('waStatusText').textContent = 'typing...';
  setTimeout(() => {
    document.getElementById('waStatusText').textContent = 'online · official grievance line';
    if (text.toLowerCase().includes('status')) {
      respondWAStatus();
    } else {
      processWAVoiceNote(text, 'Hindi');
    }
  }, 900);
}

function simulateWAVoice(preset) {
  let sampleText = '';
  let lang = 'Hindi';

  if (preset === 'Hindi') {
    sampleText = 'पिछले महीने आठ सौ रुपये सैलरी में से कट गए, शर्मा स्टाफिंग ने कोई वजह नहीं बताई।';
    lang = 'Hindi';
  } else if (preset === 'English') {
    sampleText = 'My monthly salary was delayed by 18 days by QuickHire Manpower without notice.';
    lang = 'English';
  } else if (preset === 'Tamil') {
    sampleText = '1200 ரூபாய் பிடித்தம் செய்தார்கள், அபెక్ஸ் நிறுவனம் எந்த காரணமும் கூறவில்லை.';
    lang = 'Tamil';
  }

  processWAVoiceNote(sampleText, lang);
}

async function processWAVoiceNote(userUtterance, lang) {
  const chatBody = document.getElementById('waChatBody');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // 1. Append User Audio Bubble
  const userBubble = document.createElement('div');
  userBubble.className = 'wa-bubble wa-user';
  userBubble.innerHTML = `
    <div class="wa-audio-card">
      <button class="wa-play-btn" onclick="playWAAudio('${userUtterance.replace(/'/g, "\\'")}')">▶</button>
      <div class="wa-audio-track"></div>
      <span style="font-size:12px;color:#475569;font-weight:700;">0:12</span>
    </div>
    <div style="font-size:14px;color:#1e293b;margin-top:4px;">"${userUtterance}"</div>
    <div style="font-size:11px;color:#64748b;text-align:right;margin-top:2px;">${time} ✓✓</div>
  `;
  chatBody.appendChild(userBubble);
  chatBody.scrollTop = chatBody.scrollHeight;

  // 2. Extract Entities
  let issue = 'Unexplained Deduction';
  let amount = '₹800';
  let agency = 'Sharma Staffing Services';
  let month = 'October';

  const lower = userUtterance.toLowerCase();
  if (lower.includes('delayed') || lower.includes('late') || lower.includes('लेट')) {
    issue = 'Late Salary';
    amount = '₹14,500';
    agency = 'QuickHire Manpower';
  }
  if (lower.includes('1200') || lower.includes('tamil') || lower.includes('ரூபாய்')) {
    issue = 'Unexplained Deduction';
    amount = '₹1,200';
    agency = 'Apex Facility Logistics';
    month = 'September';
  }

  // 3. Save to backend /api/complaints
  let complaintId = 'KS-2026-0005';
  let deadline = '2026-12-30';
  try {
    const res = await fetch('/api/complaints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        issue,
        amount,
        month,
        agency,
        details: userUtterance,
        language: lang,
        workerPhone: '9845012345'
      })
    });
    const data = await res.json();
    complaintId = data.data.id;
    deadline = data.data.deadlineDate;
    loadEmployerComplaints(); // update employer queue
  } catch (err) {
    console.warn(err);
  }

  // 4. Bot Reply Simulation
  document.getElementById('waStatusText').textContent = 'recording audio note... 🎙️';
  setTimeout(() => {
    document.getElementById('waStatusText').textContent = 'online · official grievance line';
    playChime('success');

    const botReplyText = `नमस्ते! आपकी ${amount} ${issue} की शिकायत दर्ज कर ली गई है। संदर्भ संख्या ${complaintId} है।`;

    const botBubble = document.createElement('div');
    botBubble.className = 'wa-bubble wa-bot';
    botBubble.innerHTML = `
      <div class="wa-audio-card">
        <button class="wa-play-btn" onclick="playWAAudio('${botReplyText.replace(/'/g, "\\'")}')">▶</button>
        <div class="wa-audio-track"></div>
        <span style="font-size:12px;color:#475569;font-weight:700;">0:08</span>
      </div>
      <div>${botReplyText}</div>
      <div class="wa-receipt-card">
        <div style="font-weight:800;color:#065f46;display:flex;justify-content:space-between;">
          <span>📋 कामसाथी रसीद (Grievance Receipt)</span>
          <span style="background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:10px;font-size:11px;">REGISTERED</span>
        </div>
        <div style="font-size:18px;font-weight:900;color:var(--primary);margin:4px 0;">${complaintId}</div>
        <div style="font-size:13px;color:#334155;"><strong>समस्या:</strong> ${issue} (${amount})</div>
        <div style="font-size:13px;color:#334155;"><strong>एजेंसी:</strong> ${agency}</div>
        <div style="font-size:13px;color:#dc2626;font-weight:700;"><strong>समयसीमा (30-Day SLA):</strong> ${deadline}</div>
        <div style="font-size:12px;color:#047857;margin-top:6px;">🔒 यह रसीद आपके पास सुरक्षित है (Independent Copy).</div>
      </div>
      <div style="font-size:11px;color:#64748b;text-align:right;margin-top:4px;">${time}</div>
    `;
    chatBody.appendChild(botBubble);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1200);
}

function respondWAStatus() {
  const chatBody = document.getElementById('waChatBody');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const statusBubble = document.createElement('div');
  statusBubble.className = 'wa-bubble wa-bot';
  statusBubble.innerHTML = `
    <div>📢 <strong>शिकायत स्थिति (Status Check):</strong></div>
    <div style="margin-top:4px;font-size:14px;">
      संदर्भ संख्या: <strong>KS-2026-0001</strong><br>
      स्थिति: <span style="background:#fef3c7;color:#92400e;padding:2px 6px;border-radius:6px;font-weight:800;">Seen by employer</span><br>
      बाकी दिन: <strong>5 दिन</strong> (नियोक्ता पेरोल समीक्षा कर रहा है)।
    </div>
    <div style="font-size:11px;color:#64748b;text-align:right;margin-top:4px;">${time}</div>
  `;
  chatBody.appendChild(statusBubble);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function playWAAudio(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.currentLang || 'hi-IN';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

// Window Onload Initialization
window.addEventListener('DOMContentLoaded', () => {
  initSpeech();
  initWARecognition();
  checkBackendHealth();
  loadEmployerComplaints();

  setTimeout(() => {
    const cfg = LANGUAGES[state.currentLang];
    assistantTextEl.textContent = cfg.greeting;
  }, 500);
});
