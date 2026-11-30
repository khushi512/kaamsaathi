import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.pdfgen import canvas

class CleanNumberedCanvas(canvas.Canvas):
    """Clean Canvas that prints only a centered page number at the bottom."""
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
        self.setFillColor(colors.HexColor("#444444"))
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawCentredString(letter[0] / 2.0, 30, page_str)
        self.restoreState()

def build_pdf(filename="KaamSaathi_Pitch_Deck.pdf"):
    # Clean, standard margins and natural continuous flow
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=44,
        rightMargin=44,
        topMargin=44,
        bottomMargin=46
    )

    styles = getSampleStyleSheet()

    # Pure Black & White Palette
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#000000'),
        spaceAfter=3
    )

    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#333333'),
        spaceAfter=10
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#000000'),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#111111'),
        spaceAfter=5
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=body_style,
        leftIndent=14,
        firstLineIndent=-10,
        spaceAfter=3
    )

    table_header_style = ParagraphStyle(
        'TH',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#000000')
    )

    table_cell_style = ParagraphStyle(
        'TC',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#111111')
    )

    story = []

    # Title Banner (Clean, no missing glyphs)
    story.append(Paragraph("KaamSaathi", title_style))
    story.append(Paragraph("Voice-First Wage Grievance Redressal for India's 6M+ Contract Workforce", subtitle_style))
    story.append(Paragraph("<b>Pitch Deck</b> | Theme: <i>Livelihoods and Small Business</i>", body_style))
    story.append(HRFlowable(width="100%", thickness=1.0, color=colors.HexColor("#000000"), spaceBefore=3, spaceAfter=8))

    # 1. Executive Summary
    story.append(Paragraph("1. Executive Summary", h1_style))
    story.append(Paragraph(
        "KaamSaathi is an autonomous, multilingual voice assistant built for India's blue-collar contract workforce "
        "facing recurring salary deductions, delayed payments, and uncredited overtime. Over 80% of aggrieved workers "
        "abandon claims because existing grievance channels require written text, portal logins, and English menus. "
        "KaamSaathi transforms dispute redressal into a natural 2-minute phone or WhatsApp voice call in the worker's native language. "
        "It autonomously parses the dispute, verifies facts verbally, issues an independent tamper-proof receipt to the worker, "
        "and routes an actionable queue to principal employers and staffing agencies backed by a statutory 30-day resolution SLA.",
        body_style
    ))

    # 2. Problem Statement
    story.append(Paragraph("2. The Problem: Friction, Dispersed Blame & Fear of Retaliation", h1_style))
    story.append(Paragraph(
        "In India's registered factories, e-commerce fulfillment centers, and logistics hubs, contract labor accounts for over 40% of frontline manpower. "
        "Workers face systemic payroll leakage without an accessible redressal channel:",
        body_style
    ))
    story.append(Paragraph("- <b>Literacy & Technology Barrier:</b> Frontline workers use basic phones in noisy environments and cannot type formal text or navigate complex app menus.", bullet_style))
    story.append(Paragraph("- <b>Split Accountability:</b> Workers are on staffing agency payrolls but work inside principal employer facilities (e.g., Amazon, manufacturing plants). When pay is cut, agencies blame employers and employers blame agencies.", bullet_style))
    story.append(Paragraph("- <b>Zero Paper Trail:</b> Verbal complaints to floor supervisors receive empty verbal assurances. Workers hold no proof that a dispute was raised.", bullet_style))
    story.append(Paragraph("- <b>Retaliation Fear:</b> Confronting contractors in person carries fear of shift blacklisting or termination.", bullet_style))

    # 3. The Solution
    story.append(Paragraph("3. The Solution: Voice as the Entire Product", h1_style))
    story.append(Paragraph(
        "KaamSaathi eliminates all typing, menus, and visual prerequisites by making spoken voice the primary interface:",
        body_style
    ))
    story.append(Paragraph("- <b>Zero Typing / Zero Sign-up:</b> The worker calls an ordinary phone line or sends a WhatsApp voice note. No app download or account creation required.", bullet_style))
    story.append(Paragraph("- <b>Spoken Indian Languages:</b> Native support for Hindi (including Hinglish), Indian English, Kannada, Tamil, and Telugu, with tolerance for regional accents (such as Bhojpuri-influenced Hindi).", bullet_style))
    story.append(Paragraph("- <b>Conversational Extraction:</b> Workers describe the issue in freeform speech (e.g., <i>'Pichle mahine aath sau rupaye salary me se kat gaye'</i>). The engine parses the issue, deducted amount, month, and agency name.", bullet_style))
    story.append(Paragraph("- <b>Spoken Readback & Worker Receipt:</b> Facts are read back digit-by-digit for verbal confirmation ('Haan'/'Yes'). Upon confirmation, a reference ID (e.g., KS-2026-0001) and independent receipt are issued to the worker's WhatsApp.", bullet_style))
    story.append(Paragraph("- <b>Statutory Compliance Dashboard:</b> Employers and agencies receive a single audited queue with a 30-day countdown to prevent wildcat strikes and regulatory penalties.", bullet_style))

    # 4. Target Market (TAM / SAM / SOM)
    story.append(Paragraph("4. Target Audience & Addressable Market (TAM / SAM / SOM)", h1_style))
    
    market_data = [
        [Paragraph("<b>Market Tier</b>", table_header_style), Paragraph("<b>Target Population</b>", table_header_style), Paragraph("<b>Estimated Value / Reach</b>", table_header_style)],
        [
            Paragraph("<b>TAM</b> (Total Addressable Market)", table_cell_style),
            Paragraph("All contract, informal, and gig workers in India (factories, warehouses, logistics, facility management, security).", table_cell_style),
            Paragraph("<b>25M+ frontline workers</b><br/>Annual TAM: ~$150M in enterprise compliance subscriptions.", table_cell_style)
        ],
        [
            Paragraph("<b>SAM</b> (Serviceable Addressable Market)", table_cell_style),
            Paragraph("Contract workers in registered factories and organized logistics/e-commerce hubs employed through staffing agencies.", table_cell_style),
            Paragraph("<b>6.0M workers</b><br/>Primary target for statutory compliance mandates under Contract Labour laws.", table_cell_style)
        ],
        [
            Paragraph("<b>SOM</b> (Serviceable Obtainable Market)", table_cell_style),
            Paragraph("Workers managed by top-tier staffing agencies (TeamLease, Quess Corp, CIEL) across NCR, Bangalore, and Pune industrial corridors.", table_cell_style),
            Paragraph("<b>120,000 workers</b> across 5 pilot enterprise staffing partners in Year 1.", table_cell_style)
        ]
    ]

    t_market = Table(market_data, colWidths=[130, 230, 164])
    t_market.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#f3f3f3")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#333333")),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_market)
    story.append(Spacer(1, 4))

    # 5. Technical Architecture, Dependencies & Risks
    story.append(Paragraph("5. Third-Party Dependencies, Costs & Availability Risks", h1_style))
    story.append(Paragraph(
        "A critical requirement for real-world deployment in India is architectural resilience, low cost, and tolerance for noisy environments:",
        body_style
    ))
    
    deps_data = [
        [Paragraph("<b>Component</b>", table_header_style), Paragraph("<b>Primary Provider & Fallback</b>", table_header_style), Paragraph("<b>Cost per Call</b>", table_header_style), Paragraph("<b>Availability & Latency Risk Mitigation</b>", table_header_style)],
        [
            Paragraph("<b>Voice STT</b>", table_cell_style),
            Paragraph("Sarvam AI / Whisper-v3.<br/><i>Fallback:</i> Browser Web Speech API.", table_cell_style),
            Paragraph("Rs 0.35 / min", table_cell_style),
            Paragraph("Fine-tuned on Indian vernacular accents; dual-provider failover prevents downtime.", table_cell_style)
        ],
        [
            Paragraph("<b>NLP Extraction</b>", table_cell_style),
            Paragraph("Lightweight Local Regex + NLP.<br/><i>Fallback:</i> Gemini Flash.", table_cell_style),
            Paragraph("Rs 0.05 / session", table_cell_style),
            Paragraph("Deterministic local extraction executes with zero latency; LLM invoked only on complex ambiguities.", table_cell_style)
        ],
        [
            Paragraph("<b>Voice TTS</b>", table_cell_style),
            Paragraph("Sarvam Bulbul / ElevenLabs.<br/><i>Fallback:</i> Browser SpeechSynthesis.", table_cell_style),
            Paragraph("Rs 0.20 / audio", table_cell_style),
            Paragraph("Caching pre-recorded audio prompts for standard prompts reduces runtime API load by 70%.", table_cell_style)
        ],
        [
            Paragraph("<b>Telephony / IVR</b>", table_cell_style),
            Paragraph("Exotel / Twilio PSTN Webhooks + WhatsApp Cloud API.", table_cell_style),
            Paragraph("Rs 0.60 / min IVR<br/>Rs 0.15 / voice note", table_cell_style),
            Paragraph("Enables ordinary PSTN phone calls without requiring smartphone data plans or internet access.", table_cell_style)
        ]
    ]

    t_deps = Table(deps_data, colWidths=[80, 140, 100, 204])
    t_deps.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#f3f3f3")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#333333")),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(t_deps)
    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>Unit Economics:</b> Total cost is approximately <b>Rs 2.80 to Rs 3.50 ($0.03 - $0.04)</b> per completed 3-minute grievance call &mdash; a 95% savings over human call-center agents (Rs 60 - Rs 90 per call).", body_style))

    # 6. Business Model & Monetization
    story.append(Paragraph("6. Business Model: B2B Enterprise Compliance SaaS", h1_style))
    story.append(Paragraph(
        "<b>Worker Pays Rs 0:</b> Frontline workers use the toll-free line and WhatsApp bot at zero cost.",
        body_style
    ))
    story.append(Paragraph(
        "<b>Enterprise B2B Subscription:</b> Principal employers and staffing agencies pay <b>Rs 12 per managed worker per month</b> to comply with statutory grievance mandates under the Contract Labour Act, prevent wildcat walkouts, and catch payroll errors before disputes escalate.",
        body_style
    ))

    # 7. Go-To-Market Plan (Concise & Grounded)
    story.append(Paragraph("7. Go-To-Market (GTM) & Pilot Launch Plan", h1_style))
    story.append(Paragraph("- <b>Initial 6-Week Pilot:</b> Partner with 2 logistics staffing agencies in Gurgaon and Bangalore across 5,000 active contract warehouse workers to benchmark voice completion rates (target >85%).", bullet_style))
    story.append(Paragraph("- <b>Zero-CAC Worker Distribution:</b> Distribute the verified WhatsApp QR code and toll-free IVR number directly on printed monthly wage slips and factory ID card lanyards.", bullet_style))
    story.append(Paragraph("- <b>Agency Channel Partnerships:</b> Staffing agencies provide direct access to hundreds of client enterprise manufacturing sites with zero individual worker marketing costs.", bullet_style))
    story.append(Paragraph("- <b>HR & ERP Integrations:</b> Connect KaamSaathi via standard webhooks into frontline HR platforms (Darwinbox, ZingHR) to automate ticket handoffs directly into agency payroll departments.", bullet_style))

    # Build Document
    doc.build(story, canvasmaker=CleanNumberedCanvas)
    print(f"Generated clean Black & White PDF: {filename}")

if __name__ == '__main__':
    build_pdf()
