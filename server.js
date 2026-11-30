const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Seed complaints data
let nextId = 4;
let complaints = [
  {
    id: 'KS-2026-0001',
    workerName: 'Ramesh Kumar (Warehouse Packer)',
    language: 'Hindi',
    issue: 'Unexplained Deduction',
    details: '₹800 cut from October wage slip with no explanation provided.',
    amount: '₹800',
    month: 'October',
    agency: 'Sharma Staffing Services',
    filedDate: '2026-11-05',
    deadlineDate: '2026-12-05',
    daysLeft: 5,
    status: 'Seen by employer',
    employerNote: 'Payroll team checking muster roll and biometric punches for October.',
    isOverdue: false
  },
  {
    id: 'KS-2026-0002',
    workerName: 'Lakshmi Devi (Assembly Worker)',
    language: 'Kannada',
    issue: 'Late Salary',
    details: 'Full monthly salary delayed by 18 days beyond the statutory 7th day.',
    amount: '₹14,500',
    month: 'October',
    agency: 'QuickHire Manpower',
    filedDate: '2026-11-12',
    deadlineDate: '2026-12-12',
    daysLeft: 12,
    status: 'Filed',
    employerNote: '',
    isOverdue: false
  },
  {
    id: 'KS-2026-0003',
    workerName: 'Murugan S (Logistics Loader)',
    language: 'Tamil',
    issue: 'Overtime Payment Missing',
    details: '42 hours of night shift overtime not credited in bank transfer.',
    amount: '₹2,400',
    month: 'September',
    agency: 'Apex Facility Logistics',
    filedDate: '2026-10-15',
    deadlineDate: '2026-11-14',
    daysLeft: 0,
    status: 'Follow-up due',
    employerNote: 'Disputed by contractor. Escalated to principal employer compliance officer.',
    isOverdue: true
  }
];

// Health and Config Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    appName: 'KaamSaathi Voice Grievance Redressal',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    apiKeys: {
      sarvamAi: process.env.SARVAM_AI_API_KEY ? 'configured' : 'key not set (using browser WebSpeech)',
      openAi: process.env.OPENAI_API_KEY ? 'configured' : 'key not set (using browser WebSpeech)',
      whisper: process.env.WHISPER_ENDPOINT ? 'configured' : 'key not set (using browser WebSpeech)'
    },
    speechEngine: 'Autonomous Zero-Key Web Speech API & Conversational Engine'
  });
});

// List complaints
app.get('/api/complaints', (req, res) => {
  res.json({ success: true, count: complaints.length, data: complaints });
});

// Create new complaint
app.post('/api/complaints', (req, res) => {
  const { issue, details, amount, month, agency, language, workerPhone } = req.body;
  
  const idNum = String(nextId++).padStart(4, '0');
  const refId = `KS-2026-${idNum}`;
  
  const today = new Date();
  const deadline = new Date();
  deadline.setDate(today.getDate() + 30);
  
  const newComplaint = {
    id: refId,
    workerName: 'Contract Worker (' + (workerPhone ? '***' + workerPhone.slice(-4) : 'Voice Line') + ')',
    language: language || 'Hindi',
    issue: issue || 'Unexplained Deduction',
    details: details || 'Recorded via KaamSaathi Voice Line',
    amount: amount || 'Not specified',
    month: month || 'Current Cycle',
    agency: agency || 'Contracting Agency',
    filedDate: today.toISOString().split('T')[0],
    deadlineDate: deadline.toISOString().split('T')[0],
    daysLeft: 30,
    status: 'Filed',
    employerNote: '',
    isOverdue: false
  };
  
  complaints.unshift(newComplaint);
  res.status(201).json({ success: true, data: newComplaint });
});

// Update complaint status / employer note
app.patch('/api/complaints/:id', (req, res) => {
  const { id } = req.params;
  const { status, employerNote } = req.body;
  
  const complaint = complaints.find(c => c.id === id);
  if (!complaint) {
    return res.status(404).json({ success: false, error: 'Complaint not found' });
  }
  
  if (status) complaint.status = status;
  if (employerNote !== undefined) complaint.employerNote = employerNote;
  
  res.json({ success: true, data: complaint });
});

// Advance 31 days demo simulation
app.post('/api/complaints/advance-days', (req, res) => {
  complaints.forEach(c => {
    c.daysLeft = Math.max(0, c.daysLeft - 31);
    if (c.daysLeft === 0 && c.status !== 'Responded') {
      c.status = 'Follow-up due';
      c.isOverdue = true;
    }
  });
  res.json({ success: true, message: 'Advanced by 31 days. Overdue rows updated.', data: complaints });
});

// Fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`=======================================================`);
  console.log(` KaamSaathi (कामसाथी) Voice AI Assistant Running`);
  console.log(` Port: ${PORT}`);
  console.log(` Open: http://localhost:${PORT}`);
  console.log(` Zero-Key Mode: Active & Ready`);
  console.log(`=======================================================`);
});
