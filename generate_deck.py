import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            super().showPage()
        super().save()

    def draw_page_number(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 9)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 750, "KaamSaathi (कामसाथी) — Pitch Deck | Wispr Voice AI Hackathon")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 744, 558, 744)

        # Footer
        footer_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(558, 40, footer_text)
        self.drawString(54, 40, "Confidential — KaamSaathi Hackathon Submission")
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(54, 52, 558, 52)
        self.restoreState()

def build_pdf(filename="KaamSaathi_Pitch_Deck.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()
    
    # Custom Palette
    c_primary = colors.HexColor("#0f3d75")
    c_secondary = colors.HexColor("#0369a1")
    c_dark = colors.HexColor("#0f172a")
    c_muted = colors.HexColor("#475569")
    c_accent = colors.HexColor("#10b981")
    c_bg_light = colors.HexColor("#f8fafc")

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=26,
        leading=32,
        textColor=c_primary,
        spaceAfter=6
    )

    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=13,
        leading=18,
        textColor=c_secondary,
        spaceAfter=15
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=16,
        leading=22,
        textColor=c_primary,
        spaceBefore=14,
        spaceAfter=8,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=c_secondary,
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14.5,
        textColor=c_dark,
        spaceAfter=8
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=body_style,
        leftIndent=15,
        firstLineIndent=-10,
        spaceAfter=4
    )

    callout_style = ParagraphStyle(
        'Callout',
        parent=body_style,
        fontName='Helvetica-Oblique',
        fontSize=10,
        leading=14,
        textColor=c_primary
    )

    story = []

    # Cover Header Banner
    story.append(Paragraph("KaamSaathi (कामसाथी)", title_style))
    story.append(Paragraph("Voice-First Wage Grievance Redressal for India's 6M+ Contract Workforce", subtitle_style))
    story.append(Paragraph("<b>Wispr Voice AI Hackathon — Round 2 Pitch Deck</b> | Theme: <i>Livelihoods and Small Business</i>", body_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=c_primary, spaceBefore=4, spaceAfter=14))

    # Executive Summary
    story.append(Paragraph("1. Executive Summary", h1_style))
    summary_text = (
        "<b>KaamSaathi</b> is an autonomous, multilingual voice assistant built for India's contract and gig workers "
        "who face recurring salary deductions, delayed wages, and unpaid overtime. Because existing HR grievance systems "
        "rely on written forms, dropdown menus, and English text, over 80% of aggrieved contract workers abandon their claims. "
        "KaamSaathi transforms grievance redressal into a simple 2-minute phone or WhatsApp voice call in the worker's native language. "
        "It autonomously parses the issue, verifies the facts digit-by-digit, issues an independent worker receipt, and synchronizes "
        "a dated resolution queue with principal employers and staffing agencies backed by a statutory 30-day SLA."
    )
    story.append(Paragraph(summary_text, body_style))

    # Problem Statement
    story.append(Paragraph("2. The Problem: Unheard and Unpaid", h1_style))
    story.append(Paragraph(
        "In India's registered factories, e-commerce warehouses, and logistics hubs, contract labor accounts for over 40% of the frontline workforce. "
        "Yet, these workers are systemic victims of payroll leakage:", body_style
    ))
    story.append(Paragraph("• <b>High Grievance Friction:</b> Contract workers often possess limited formal schooling and basic phones. Navigating web portals or mobile apps with dropdown menus is effectively impossible.", bullet_style))
    story.append(Paragraph("• <b>Dispersed Accountability:</b> Workers are contracted by third-party staffing agencies but work on-site at principal employer facilities (e.g. Amazon, Flipkart, manufacturing plants). When pay is cut, agencies blame employers, and employers blame agencies.", bullet_style))
    story.append(Paragraph("• <b>Absence of Independent Records:</b> Verbal complaints made to floor supervisors are dismissed with false assurances ('agale mahine aa jayega'). Workers hold zero proof of their dispute.", bullet_style))
    story.append(Paragraph("• <b>Retaliation Anxiety:</b> Workers fear being blacklisted or removed from upcoming shift rosters if they confront agency supervisors in person.", bullet_style))

    # The Solution
    story.append(Paragraph("3. The Solution: Voice as the Entire Product", h1_style))
    story.append(Paragraph(
        "KaamSaathi eliminates visual and literacy barriers by making voice the primary, end-to-end interface:", body_style
    ))
    story.append(Paragraph("• <b>Zero Typing / Zero Sign-up:</b> The worker calls an ordinary phone number or sends a WhatsApp voice note. No app download or account creation needed.", bullet_style))
    story.append(Paragraph("• <b>Linguistic Fluency:</b> Built for spoken Indian languages and vernacular mixtures, including Hindi, Hinglish, Kannada, Tamil, and Telugu, with tolerance for heavy regional dialects (such as Bhojpuri-influenced Hindi).", bullet_style))
    story.append(Paragraph("• <b>Conversational Information Extraction:</b> Instead of asking rigid questionnaire items, KaamSaathi allows the worker to explain in unstructured spoken words, autonomously extracting the issue, deducted amount, month, and agency name.", bullet_style))
    story.append(Paragraph("• <b>Spoken Verification & Receipt:</b> Reads the facts back digit-by-digit. Once confirmed with 'Haan', generates a verifiable reference ID (e.g., KS-2026-0001) and sends a receipt directly to the worker's WhatsApp.", bullet_style))
    story.append(Paragraph("• <b>Audit Trail for Employers:</b> Principal employers and agencies gain a single, centralized dashboard with an automated 30-day statutory resolution SLA.", bullet_style))

    story.append(PageBreak())

    # Addressable Market
    story.append(Paragraph("4. Target Audience & Addressable Market (TAM / SAM / SOM)", h1_style))
    story.append(Paragraph(
        "The market opportunity spans India's expanding organized and semi-organized contract labor ecosystem:", body_style
    ))

    # Market Table
    market_data = [
        [Paragraph("<b>Market Tier</b>", body_style), Paragraph("<b>Target Population</b>", body_style), Paragraph("<b>Estimated Value / Reach</b>", body_style)],
        [
            Paragraph("<b>TAM</b> (Total Addressable Market)", body_style),
            Paragraph("All contract, informal, and platform gig workers in India (warehousing, construction, logistics, security, facility management).", body_style),
            Paragraph("<b>25M+ frontline workers</b><br/>Annual TAM: ~$150M in enterprise compliance subscriptions.", body_style)
        ],
        [
            Paragraph("<b>SAM</b> (Serviceable Addressable Market)", body_style),
            Paragraph("Contract workers employed in registered factories and organized logistics/e-commerce hubs through staffing agencies.", body_style),
            Paragraph("<b>6.0M workers</b><br/>Primary target for immediate statutory compliance mandates.", body_style)
        ],
        [
            Paragraph("<b>SOM</b> (Serviceable Obtainable Market)", body_style),
            Paragraph("Workers managed by top-tier staffing agencies (TeamLease, Quess Corp, CIEL) across Bangalore, NCR, and Pune manufacturing corridors.", body_style),
            Paragraph("<b>120,000 workers</b> across 5 pilot enterprise staffing partners in Year 1.", body_style)
        ]
    ]

    t_market = Table(market_data, colWidths=[140, 220, 140])
    t_market.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#94a3b8")),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_market)
    story.append(Spacer(1, 12))

    # Third Party Dependencies, Costs & Availability Risks
    story.append(Paragraph("5. Technical Architecture, Dependencies & Risk Analysis", h1_style))
    story.append(Paragraph(
        "A critical requirement for real-world deployment in India is architectural resilience and low unit economics.", body_style
    ))

    deps_data = [
        [Paragraph("<b>Component</b>", body_style), Paragraph("<b>Primary Provider & Fallback</b>", body_style), Paragraph("<b>Cost per Interaction</b>", body_style), Paragraph("<b>Availability & Latency Risk Mitigation</b>", body_style)],
        [
            Paragraph("<b>Voice STT</b><br/>(Speech-to-Text)", body_style),
            Paragraph("Sarvam AI / Whisper-v3.<br/><i>Fallback:</i> Web Speech API (zero-cost browser).", body_style),
            Paragraph("₹0.35 per min of audio.", body_style),
            Paragraph("Fine-tuned on Indian vernacular accents; dual-provider failover prevents downtime.", body_style)
        ],
        [
            Paragraph("<b>Entity Extraction & NLP</b>", body_style),
            Paragraph("Lightweight Local Regex + Deterministic NLP.<br/><i>Fallback:</i> Gemini Flash.", body_style),
            Paragraph("₹0.05 per grievance session.", body_style),
            Paragraph("Deterministic local parsing runs offline with 0 latency; LLM used only on complex ambiguities.", body_style)
        ],
        [
            Paragraph("<b>Voice TTS</b><br/>(Text-to-Speech)", body_style),
            Paragraph("Sarvam Bulbul / ElevenLabs multilingual.<br/><i>Fallback:</i> WebSpeech synthesis.", body_style),
            Paragraph("₹0.20 per audio generation.", body_style),
            Paragraph("Pre-recorded prompt caching for standard prompts reduces runtime API load by 70%.", body_style)
        ],
        [
            Paragraph("<b>Telephony / IVR</b>", body_style),
            Paragraph("Exotel / Twilio Voice Webhooks + WhatsApp Cloud API.", body_style),
            Paragraph("₹0.60 per min inbound IVR; WhatsApp voice note ₹0.15.", body_style),
            Paragraph("Supports standard PSTN phone calls without requiring smartphone data plans.", body_style)
        ]
    ]

    t_deps = Table(deps_data, colWidths=[90, 130, 110, 170])
    t_deps.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#94a3b8")),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(t_deps)
    story.append(Spacer(1, 10))

    story.append(Paragraph("<b>Total Cost Per Resolved Grievance:</b> Approximately <b>₹2.80 to ₹3.50 ($0.03 - $0.04)</b> per full 3-minute voice redressal session. This represents a 95% cost reduction compared to human call-center agents (which average ₹60 - ₹90 per call).", callout_style))

    story.append(PageBreak())

    # Business Model
    story.append(Paragraph("6. Business Model & Monetization", h1_style))
    story.append(Paragraph(
        "<b>Worker Pays Nothing:</b> The service is strictly free and toll-free for contract workers.", body_style
    ))
    story.append(Paragraph("<b>B2B Enterprise SaaS Model:</b> Principal employers and staffing agencies pay for KaamSaathi to meet regulatory mandates and protect their supply chains:", body_style))
    story.append(Paragraph("• <b>Statutory Compliance Protection:</b> Indian labor laws (Contract Labour Act, 1970 and proposed Social Security Codes) mandate dispute redressal. Failure to resolve grievances exposes employers to severe fines and contract cancellations.", bullet_style))
    story.append(Paragraph("• <b>Supply Chain Continuity:</b> Wildcat factory strikes and warehouse walkouts in India often stem from recurring ₹500 - ₹1,000 payroll errors that supervisors ignore. KaamSaathi catches patterns early.", bullet_style))
    story.append(Paragraph("• <b>Pricing Tiers:</b> ₹12 per managed contract worker per month, billed annually to staffing agencies and principal employers.", bullet_style))

    # Go-To-Market Plan
    story.append(Paragraph("7. Go-To-Market (GTM) & Launch Strategy", h1_style))
    story.append(Paragraph(
        "Our rollout roadmap is structured in three disciplined phases:", body_style
    ))

    gtm_data = [
        [Paragraph("<b>Phase</b>", body_style), Paragraph("<b>Timeline</b>", body_style), Paragraph("<b>Key Milestones & Deliverables</b>", body_style)],
        [
            Paragraph("<b>Phase 1: Pilot Launch</b>", body_style),
            Paragraph("Month 1 – 3", body_style),
            Paragraph("• Launch pilot with 2 regional staffing agencies in Gurgaon & Bangalore (5,000 warehouse workers).<br/>• Validate voice completion rates and dialect accuracy (target > 85%).<br/>• Establish baseline response speed of employer payroll teams.", body_style)
        ],
        [
            Paragraph("<b>Phase 2: Agency Expansion</b>", body_style),
            Paragraph("Month 4 – 8", body_style),
            Paragraph("• Integrate KaamSaathi directly with Darwinbox, ZingHR, and ERP payroll software.<br/>• Partner with national staffing firms (contractors for Amazon, Flipkart, Tata Electronics).<br/>• Expand from 5 languages to 9 regional Indian languages.", body_style)
        ],
        [
            Paragraph("<b>Phase 3: National Scale</b>", body_style),
            Paragraph("Month 9 – 18", body_style),
            Paragraph("• Partner with state labor welfare boards and trade associations for official grievance line endorsement.<br/>• Target 500,000 active contract workers across logistics, automotive, and manufacturing hubs.", body_style)
        ]
    ]

    t_gtm = Table(gtm_data, colWidths=[110, 80, 310])
    t_gtm.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#e2e8f0")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#94a3b8")),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_gtm)
    story.append(Spacer(1, 14))

    # Hackathon Submission Details
    story.append(Paragraph("8. Wispr Hackathon Evaluation Compliance", h1_style))
    story.append(Paragraph("• <b>Truly Voice-First:</b> End users interact entirely through speaking. No forms, no typing, no dropdowns.", bullet_style))
    story.append(Paragraph("• <b>Zero-Key Autonomous Execution:</b> Application boots out of the box with <code>docker compose up</code> with zero secret keys required.", bullet_style))
    story.append(Paragraph("• <b>Public Codebase:</b> Complete code released under open-source MIT license on GitHub.", bullet_style))
    story.append(Paragraph("• <b>Live Video Demonstration:</b> End-to-end spoken walkthrough showing voice recognition, verification, receipt generation, and employer queue sync.", bullet_style))

    # Build Document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Generated PDF pitch deck: {filename}")

if __name__ == '__main__':
    build_pdf()
