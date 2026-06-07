import streamlit as st
import sqlite3
import datetime
import pandas as pd
import urllib.parse

# ----------------- DATABASE SCHEMA & SYSTEM SETUP -----------------
DB_FILE = "caiib_study_vault.db"

def init_db():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS progress
                 (topic_id TEXT PRIMARY KEY, completed INTEGER)''')
    c.execute('''CREATE TABLE IF NOT EXISTS interview_history
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                  subject TEXT, 
                  score INTEGER, 
                  total INTEGER, 
                  timestamp TEXT)''')
    conn.commit()
    conn.close()

def get_completed_topics():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT topic_id FROM progress WHERE completed = 1")
    rows = c.fetchall()
    conn.close()
    return {r[0]: True for r in rows}

def set_topic_completion(topic_id, completed):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    if completed:
        c.execute("INSERT OR REPLACE INTO progress (topic_id, completed) VALUES (?, 1)", (topic_id,))
    else:
        c.execute("DELETE FROM progress WHERE topic_id = ?", (topic_id,))
    conn.commit()
    conn.close()

def get_interview_history():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT subject, score, total, timestamp FROM interview_history ORDER BY id DESC")
    rows = c.fetchall()
    conn.close()
    return [{"subject": r[0], "score": r[1], "total": r[2], "timestamp": r[3]} for r in rows]

def log_interview_attempt(subject, score, total):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    c.execute("INSERT INTO interview_history (subject, score, total, timestamp) VALUES (?, ?, ?, ?)",
              (subject, score, total, ts))
    conn.commit()
    conn.close()

# Initialize DB on load
init_db()

# Page Setup
st.set_page_config(
    page_title="CAIIB Study Matrix & Interview Portal",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded"
)

# ----------------- SESSION GATEWAY AUTHENTICATION -----------------
if "logged_in" not in st.session_state:
    st.session_state.logged_in = False

if not st.session_state.logged_in:
    st.markdown("<h2 style='text-align: center; font-family: Outfit;'>🔐 CAIIB Study Vault Access</h2>", unsafe_allow_html=True)
    
    col_l, col_c, col_r = st.columns([1, 1.5, 1])
    with col_c:
        with st.form("login_form"):
            st.write("Enter credential gateway passwords to access matrix tracker and mock interviews.")
            user = st.text_input("Username", value="", placeholder="caiib_prep")
            password = st.text_input("Password", type="password", placeholder="••••••••")
            submitted = st.form_submit_button("Verify Credentials")
            
            if submitted:
                if user == "caiib_prep" and password == "Pass_June2026!":
                    st.session_state.logged_in = True
                    st.rerun()
                else:
                    st.error("❌ Incorrect login credentials.")
    st.stop()

# Logout Handler in sidebar
if st.sidebar.button("Lock Portal"):
    st.session_state.logged_in = False
    st.rerun()

# ----------------- DATA DEFINITIONS -----------------
raw_syllabus_data = [
    # ABM
    {"subject": "ABM", "module": "Module A", "topic": "Economic Analysis", "hours": 10, "coverage": [
        "Micro and Macroeconomics fundamental differences & banking dependencies",
        "Business Cycles: Phases, characteristics & monetary implications",
        "Indian Economic Structure & growth metrics",
        "Monetary & Fiscal policies, credit cycles & RBI guidelines",
        "Global market challenges, trade policies & inflation tracking"
    ]},
    {"subject": "ABM", "module": "Module B", "topic": "Business Mathematics", "hours": 15, "coverage": [
        "Time Value of Money (TVM), interest tables & compounding formulas",
        "Sampling & hypothesis testing, central limit theorem",
        "Regression & correlation analysis, scatter diagrams & standard error",
        "Bond Valuation, YTM calculations & statistics in credit assessment"
    ]},
    {"subject": "ABM", "module": "Module C", "topic": "HRM in Banks", "hours": 8, "coverage": [
        "Performance Management Systems (PMS) in public vs private sector banks",
        "Employee Behavior, group dynamics, leadership & change management",
        "Training and development methodology (SAT), talent management",
        "Strategic Human Resource Development & employee reward structures"
    ]},
    {"subject": "ABM", "module": "Module D", "topic": "Credit Management", "hours": 12, "coverage": [
        "Loan Appraisal process, financial analysis & credit underwriting",
        "Working Capital assessment methods (turnover, MPBF)",
        "Priority Sector Lending (PSL) rules, targets & direct lending guidelines",
        "NPA Management, SARFAESI asset classification, provisioning & recovery"
    ]},
    # BFM
    {"subject": "BFM", "module": "Module A", "topic": "International Banking", "hours": 12, "coverage": [
        "Foreign Exchange business, arithmetic, spot & forward rates",
        "NRI Accounts: NRE, FCNR(B), NRO account operations & FEMA rules",
        "Letters of Credit (LC), UCP 600 articles & bank trade finance",
        "External Commercial Borrowings (ECBs) and foreign investments in India"
    ]},
    {"subject": "BFM", "module": "Module B", "topic": "Risk Management", "hours": 15, "coverage": [
        "Credit, Market, Operational, and Liquidity risk frameworks",
        "Basel III Capital Adequacy Norms: Pillar 1, 2 & 3 guidelines",
        "Risk appetite, assessment matrices & mitigation strategies",
        "Liquidity Coverage Ratio (LCR) & Net Stable Funding Ratio (NSFR)"
    ]},
    {"subject": "BFM", "module": "Module C", "topic": "Treasury Management", "hours": 10, "coverage": [
        "Money and Capital markets: Instruments, operations & products",
        "Derivative Products: Forwards, options, futures & interest rate swaps",
        "Investment Banking: Portfolio management & regulatory limits",
        "Treasury integration with core business lines & RBI compliance"
    ]},
    {"subject": "BFM", "module": "Module D", "topic": "Balance Sheet Management", "hours": 10, "coverage": [
        "Asset-Liability Management (ALM) framework, interest rate sensitive gaps",
        "Capital Adequacy calculations, leverage ratio & buffers",
        "Profit planning, transfer pricing & balance sheet restructuring"
    ]},
    # ABFM
    {"subject": "ABFM", "module": "Module A", "topic": "The Management Process", "hours": 8, "coverage": [
        "Basics of Management: Concepts, functions & evolution theories",
        "Organizational Structure, structural frameworks & workflows",
        "Planning and Strategic choice, MBO & contingency processes",
        "Controlling, feedback systems & management control systems"
    ]},
    {"subject": "ABFM", "module": "Module B", "topic": "Advanced Financial Management", "hours": 12, "coverage": [
        "Capital Budgeting methods (NPV, IRR, PI) under risk & uncertainty",
        "Dividend Policy, capital structures, costs of capital",
        "Leasing and Factoring: Concepts, operations & structural finance"
    ]},
    {"subject": "ABFM", "module": "Module C", "topic": "Valuation, Mergers & Acquisitions", "hours": 12, "coverage": [
        "Corporate Valuation techniques: DCF, multiples & book value",
        "Valuation of shares, intangibles & special situations",
        "Regulatory aspects of M&A, cross-border deals & restructuring"
    ]},
    {"subject": "ABFM", "module": "Module D", "topic": "Emerging Business Solutions", "hours": 10, "coverage": [
        "IT in business, digital integrations & platform models",
        "FinTech: Payment gateways, peer-to-peer lending & digital assets",
        "Business Process Re-engineering (BPR), agile structures",
        "Green Banking and sustainable financing frameworks & standards"
    ]},
    # BRBL
    {"subject": "BRBL", "module": "Module A", "topic": "Regulations", "hours": 10, "coverage": [
        "Reserve Bank of India Act, 1934 & Banking Regulation Act, 1949",
        "Role of the regulator, licensing, inspections & winding up rules",
        "Non-Banking Financial Companies (NBFCs) scale-based regulations"
    ]},
    {"subject": "BRBL", "module": "Module B", "topic": "Business Laws", "hours": 12, "coverage": [
        "Indian Contract Act, 1872: Indemnity, guarantee, bailment & pledge",
        "Partnership Act, Companies Act 2013 & Transfer of Property Act",
        "Sale of Goods Act, conditions & warranties, rights of unpaid seller"
    ]},
    {"subject": "BRBL", "module": "Module C", "topic": "Securities & Recovery Laws", "hours": 12, "coverage": [
        "SARFAESI Act 2002: Enforcement of security interest & central registry",
        "Recovery of Debts and Bankruptcy Act 1993 (DRT), appeals",
        "Insolvency and Bankruptcy Code (IBC) 2016, CIRP & liquidation"
    ]},
    {"subject": "BRBL", "module": "Module D", "topic": "Banking Operations Legal Aspects", "hours": 10, "coverage": [
        "Negotiable Instruments Act, 1881: Protection to bankers & material alteration",
        "KYC norms, Prevention of Money Laundering Act (PMLA) 2002",
        "Consumer Protection Act 2019, Law of Limitation, RTI & IT Acts"
    ]}
]

electives_data = {
    "Rural Banking": [
        {"subject": "ELECTIVE", "module": "Module A", "topic": "Rural India", "hours": 8, "coverage": [
            "Demographic and economic features of rural society",
            "Infrastructure development & policies for growth"
        ]},
        {"subject": "ELECTIVE", "module": "Module B", "topic": "Financing Rural Development", "hours": 10, "coverage": [
            "Financing agricultural & allied activities, MSME & projects",
            "Rural financial institutions & regulation frameworks"
        ]},
        {"subject": "ELECTIVE", "module": "Module C", "topic": "Priority Sector Financing", "hours": 8, "coverage": [
            "Priority Sector Lending target compliance for Rural Banks",
            "Government schemes, microfinance & financial inclusion initiatives"
        ]},
        {"subject": "ELECTIVE", "module": "Module D", "topic": "Problems & Prospects", "hours": 8, "coverage": [
            "Emerging trends in rural banking & challenges",
            "Technology implementation in microfinance and SHG link networks"
        ]}
    ],
    "Human Resources Management": [
        {"subject": "ELECTIVE", "module": "Module A", "topic": "Human Resource Management", "hours": 8, "coverage": [
            "Fundamentals of HRM & Organizational Behaviour in banking",
            "Organisational change models & Knowledge Management"
        ]},
        {"subject": "ELECTIVE", "module": "Module B", "topic": "Building an HR Strategy", "hours": 8, "coverage": [
            "HR as a strategic player & CEO-team alignments",
            "HR planning (HRP), performance management systems"
        ]},
        {"subject": "ELECTIVE", "module": "Module C", "topic": "Motivation & Training", "hours": 8, "coverage": [
            "Employee motivation theories & learning process",
            "Employee development & structured training methodologies"
        ]},
        {"subject": "ELECTIVE", "module": "Module D", "topic": "Personnel & IR", "hours": 10, "coverage": [
            "Industrial relations legislation & trade unions in banking",
            "Grievance redressal, discipline management & POSH Act"
        ]},
        {"subject": "ELECTIVE", "module": "Module E", "topic": "Emerging Scenario in HRM", "hours": 8, "coverage": [
            "Contemporary employee engagement, hybrid WFH, AI/analytics",
            "Corporate governance, ethics & green HRM in banking sector"
        ]}
    ],
    "IT & Digital Banking": [
        {"subject": "ELECTIVE", "module": "Module A", "topic": "Information Technology", "hours": 8, "coverage": [
            "Information technology, computing, hardware & networking"
        ]},
        {"subject": "ELECTIVE", "module": "Module B", "topic": "Systems & Design", "hours": 8, "coverage": [
            "Information systems architectures, DBMS & data mining"
        ]},
        {"subject": "ELECTIVE", "module": "Module C", "topic": "Banking Tech Applications", "hours": 10, "coverage": [
            "E-banking, digital payments, NPCI platforms & e-commerce"
        ]},
        {"subject": "ELECTIVE", "module": "Module D", "topic": "System Security & Controls", "hours": 10, "coverage": [
            "Cyber security frameworks, audits & RBI security guidelines"
        ]}
    ],
    "Risk Management": [
        {"subject": "ELECTIVE", "module": "Module A", "topic": "Risk Framework", "hours": 8, "coverage": [
            "Risk management framework & asset liability management"
        ]},
        {"subject": "ELECTIVE", "module": "Module B", "topic": "Credit Risk", "hours": 10, "coverage": [
            "Credit rating models, obligor risk & credit derivatives"
        ]},
        {"subject": "ELECTIVE", "module": "Module C", "topic": "Market Risk", "hours": 8, "coverage": [
            "Market risk measurement, fixed income securities & VaR"
        ]},
        {"subject": "ELECTIVE", "module": "Module D", "topic": "Operational Risk", "hours": 8, "coverage": [
            "Operational risk frameworks, KRIs, technology & climate risk"
        ]},
        {"subject": "ELECTIVE", "module": "Module E", "topic": "Basel & RBI Guidelines", "hours": 10, "coverage": [
            "Basel III capital adequacy, ICAAP & risk-based supervision"
        ]},
        {"subject": "ELECTIVE", "module": "Module F", "topic": "Derivatives Risk", "hours": 8, "coverage": [
            "Derivatives, swaps, options, forwards risk mitigation"
        ]}
    ],
    "Central Banking": [
        {"subject": "ELECTIVE", "module": "Module A", "topic": "Rationale & Functions", "hours": 8, "coverage": [
            "Central Bank functions & contemporary issues globally"
        ]},
        {"subject": "ELECTIVE", "module": "Module B", "topic": "Central Banking in India", "hours": 8, "coverage": [
            "Reserve Bank of India structure & financial development role"
        ]},
        {"subject": "ELECTIVE", "module": "Module C", "topic": "Monetary Policies", "hours": 10, "coverage": [
            "Monetary & credit policies, liquidity frameworks"
        ]},
        {"subject": "ELECTIVE", "module": "Module D", "topic": "FX Reserves Management", "hours": 8, "coverage": [
            "Foreign exchange reserves & Indian financial market constituents"
        ]},
        {"subject": "ELECTIVE", "module": "Module E", "topic": "Regulation & Supervision", "hours": 10, "coverage": [
            "Regulation, supervision mechanisms & financial stability"
        ]},
        {"subject": "ELECTIVE", "module": "Module F", "topic": "NBFCs & Primary Dealers", "hours": 8, "coverage": [
            "NBFC supervision & primary dealers operations in government bonds"
        ]}
    ]
}

# Mock Interview Questions Database
mock_questions_data = {
    "ABM": [
        {
            "question": "Under Advanced Bank Management (ABM) credit analysis, how do you assess working capital finance requirements for corporate borrowers, and what is the role of MPBF?",
            "options": [
                {"text": "Excellent: Calculate the working capital cycle duration, project sales growth, assess the current ratio, and apply the Tandon Committee's Maximum Permissible Bank Finance (MPBF) formulas to determine gap funding.", "score": 10, "feedback": "Excellent answer. Outlines the exact Macmillan banking guidelines."},
                {"text": "Good: Analyze the profit and loss account, look at the bank loan request, and check if the security offered covers the borrowing amount.", "score": 6, "feedback": "Good, but focuses too heavily on security rather than cash flow analysis."},
                {"text": "Fair: Review the balance sheet and approve a loan amount equivalent to 20% of projected annual sales without calculating gap funding metrics.", "score": 3, "feedback": "Inadequate detail. Fails to account for the MPBF or credit gap frameworks."},
                {"text": "Poor: Grant a fixed overdraft limit based purely on the promoter's credit rating and bank deposit accounts.", "score": 0, "feedback": "Incorrect. Violates credit assessment guidelines."}
            ]
        },
        {
            "question": "Explain the difference between microeconomics and macroeconomics, and how they impact a commercial bank's asset portfolio.",
            "options": [
                {"text": "Excellent: Microeconomics focuses on individual borrower decisions and price models. Macroeconomics deals with aggregates like national inflation, GDP, and RBI monetary policy interest rates which directly affect interest spreads.", "score": 10, "feedback": "Perfect conceptual distinction with clear banking application."},
                {"text": "Good: Microeconomics looks at small branch performance, and macroeconomics deals with the bank's head office and global branch targets.", "score": 5, "feedback": "Fails to grasp the academic economic definitions."},
                {"text": "Fair: Microeconomics covers retail banking clients, while macroeconomics deals only with corporate borrowers and export credits.", "score": 3, "feedback": "Incorrect scope division."},
                {"text": "Poor: Microeconomics is simple accounting math, and macroeconomics is international currency exchange arithmetic.", "score": 0, "feedback": "Incorrect."}
            ]
        }
    ],
    "BFM": [
        {
            "question": "Under BFM Module A (International Banking), how do you differentiate Nostro, Vostro, and Loro accounts, and what are their accounting treatment guidelines?",
            "options": [
                {"text": "Excellent: Nostro ('Our account with you') is a bank's foreign currency account maintained with a foreign correspondent bank. Vostro ('Your account with us') is a foreign bank's rupee account with us. Loro ('Their account') is a third-party foreign currency account.", "score": 10, "feedback": "Excellent explanation. Correctly states IIBF terminology."},
                {"text": "Good: Nostro is for foreign currency transactions, and Vostro is for local currency deposits only.", "score": 5, "feedback": "Gives a basic description but lacks clear correspondent bank relations context."},
                {"text": "Fair: Nostro is the bank's investment portfolio, and Vostro is the customer's savings accounts.", "score": 2, "feedback": "Incorrect definition."},
                {"text": "Poor: These are internal names for credit cards and debit cards used by expatriates.", "score": 0, "feedback": "Incorrect."}
            ]
        },
        {
            "question": "What is the purpose of the Capital Conservation Buffer (CCB) under Basel III norms, and what happens if a bank falls below the limit?",
            "options": [
                {"text": "Excellent: The CCB (2.5%) is designed to ensure banks build up capital outside periods of stress. If a bank falls below this buffer, it faces mandatory restrictions on dividend payouts, share buybacks, and discretionary bonuses.", "score": 10, "feedback": "Correct. Highlights the capital preservation constraints."},
                {"text": "Good: The CCB is a reserve fund kept with the RBI to handle emergency bank run withdrawals.", "score": 4, "feedback": "Incorrect. Confuses the capital buffer with CRR or liquidity reserves."},
                {"text": "Fair: It is a buffer to cover loans that are written off in rural areas.", "score": 2, "feedback": "Incorrect."},
                {"text": "Poor: The buffer has no penalty and is purely advisory.", "score": 0, "feedback": "Incorrect."}
            ]
        }
    ],
    "ABFM": [
        {
            "question": "In corporate valuations under ABFM Module C, what is the core methodology of the Discounted Cash Flow (DCF) model and how do you calculate the terminal value?",
            "options": [
                {"text": "Excellent: Project Free Cash Flows (FCF) for a forecast period, discount them using the Weighted Average Cost of Capital (WACC), and add the discounted Terminal Value calculated via the Gordon Growth Model or multiple exit methods.", "score": 10, "feedback": "Excellent answer. Captures the mathematical and financial details."},
                {"text": "Good: Add the net profits of the next 5 years and divide by the discount rate to get the net present value.", "score": 5, "feedback": "Flawed methodology. Neglects capital expenditures, working capital shifts, and terminal growth."},
                {"text": "Fair: DCF is checking the book value of assets on the balance sheet and adjusting for depreciation.", "score": 2, "feedback": "Incorrect. Confuses DCF with asset-based valuation."},
                {"text": "Poor: DCF is matching the company's stock price to its book value on the stock exchange.", "score": 0, "feedback": "Incorrect."}
            ]
        }
    ],
    "BRBL": [
        {
            "question": "Under the SARFAESI Act, 2002, what conditions must a bank satisfy to initiate enforcement of security interest against a defaulting borrower?",
            "options": [
                {"text": "Excellent: The debt must be secured, classified as an NPA, exceed Rs 1 Lakh, represent more than 20% of the principal and interest, and the bank must issue a 60-day demand notice under Section 13(2) allowing the borrower to raise objections.", "score": 10, "feedback": "Perfect legal accuracy. Details the key thresholds and sections."},
                {"text": "Good: The borrower must stop paying, and the bank must get an eviction warrant from the local civil court first.", "score": 4, "feedback": "Incorrect. SARFAESI allows enforcement without civil court intervention."},
                {"text": "Fair: The bank can take any asset of the borrower as long as the default is older than 30 days.", "score": 2, "feedback": "Incorrect."},
                {"text": "Poor: SARFAESI applies only to unsecured gold loans and microfinance credits.", "score": 0, "feedback": "Incorrect."}
            ]
        }
    ],
    "ELECTIVE": [
        {
            "question": "In banking human resources, what is the role of a 360-degree performance appraisal and how does it benefit strategic alignment?",
            "options": [
                {"text": "Excellent: It gathers performance feedback from supervisors, peers, subordinates, and self-assessments to eliminate bias, identify core competency gaps, and build tailored learning plans that support organizational strategies.", "score": 10, "feedback": "Perfect overview of 360-degree appraisal benefits."},
                {"text": "Good: It is an interview where the employee sits with all managers in a circle to discuss their salary increments.", "score": 4, "feedback": "Incorrect interpretation of 360-degree feedback."},
                {"text": "Fair: It means checking employee logs 365 days a year to track attendance.", "score": 1, "feedback": "Incorrect."},
                {"text": "Poor: It is a performance metric used solely to select employees for termination.", "score": 0, "feedback": "Incorrect."}
            ]
        }
    ]
}

# ----------------- SIDEBAR OPTIONS -----------------
st.sidebar.markdown("<h2 style='text-align: center; color: #1E3A8A; font-family: Outfit;'>🎓 CAIIB study Hub</h2>", unsafe_allow_html=True)
st.sidebar.markdown("---")

# Active elective selection
elective_name = st.sidebar.selectbox(
    "Choose Your Elective Paper",
    list(electives_data.keys()),
    index=1 # Default to HRM
)

# Load database states
completed_topics = get_completed_topics()
combined_syllabus = raw_syllabus_data + electives_data[elective_name]

# Calculations for metrics
total_count = len(combined_syllabus)
completed_count = 0
remaining_hours = 0

for item in combined_syllabus:
    topic_id = f"{item['subject']}_{item['module']}_{item['topic'].replace(' ', '')}"
    if topic_id in completed_topics:
        completed_count += 1
    else:
        remaining_hours += item["hours"]

progress_pct = (completed_count / total_count) * 100 if total_count > 0 else 0.0

# Sidebar Metrics
st.sidebar.markdown("### 📊 Learning Status")
st.sidebar.progress(progress_pct / 100.0)
st.sidebar.metric("Syllabus Coverage", f"{progress_pct:.1f}%", f"{completed_count} of {total_count} modules")
st.sidebar.metric("Remaining Study Load", f"{remaining_hours} hrs")

# Unlocked status checks
unlocked_any = False
for sub in ["ABM", "BFM", "ABFM", "BRBL", "ELECTIVE"]:
    sub_topics = [i for i in combined_syllabus if i["subject"] == sub]
    sub_completed = True
    for item in sub_topics:
        t_id = f"{item['subject']}_{item['module']}_{item['topic'].replace(' ', '')}"
        if t_id not in completed_topics:
            sub_completed = False
            break
    if sub_completed and len(sub_topics) > 0:
        unlocked_any = True

st.sidebar.markdown("### 🎙️ Interview Arena")
if unlocked_any:
    st.sidebar.success("🟢 Examiner Unlocked! Go to the Interview tab to clear the viva.")
else:
    st.sidebar.warning("🔴 Locked. Complete all modules of any paper to unlock examiner.")

# ----------------- MAIN LAYOUT PORTAL -----------------
st.title("CAIIB Study Matrix & Mock Interview Portal")
st.markdown("EduTap & Adda247 Strategy Guidelines with persistent SQLite DB storage.")

tab_matrix, tab_interview = st.tabs(["📚 Learning & Study Matrix", "🎙️ Dynamic Mock Interview Arena"])

# --- TAB 1: STUDY MATRIX ---
with tab_matrix:
    st.subheader("Interactive Syllabus Matrix")
    st.write("View the full detailed syllabus, access reading materials and video references with a single click, and mark topics completed.")

    # Table controls and search
    col_filter, col_search = st.columns([2, 1])
    with col_filter:
        subject_filter = st.radio(
            "Filter Subject Paper",
            ["All Subjects", "ABM", "BFM", "ABFM", "BRBL", "Chosen Elective"],
            horizontal=True
        )
    with col_search:
        search_query = st.text_input("Search topics & keywords", "").strip().lower()

    # Filter compilation
    filtered_list = []
    for item in combined_syllabus:
        subj = item["subject"]
        if subject_filter == "ABM" and subj != "ABM": continue
        if subject_filter == "BFM" and subj != "BFM": continue
        if subject_filter == "ABFM" and subj != "ABFM": continue
        if subject_filter == "BRBL" and subj != "BRBL": continue
        if subject_filter == "Chosen Elective" and subj != "ELECTIVE": continue

        if search_query:
            text = f"{item['subject']} {item['module']} {item['topic']} {' '.join(item['coverage'])}".lower()
            if search_query not in text:
                continue
        filtered_list.append(item)

    # Rendering Table Grid in Streamlit using column layouts
    st.markdown("---")
    
    # Header row
    th_sub, th_mod, th_cov, th_read, th_vid, th_status = st.columns([1, 1.5, 3.5, 1, 1, 1])
    with th_sub: st.markdown("<b>Subject</b>", unsafe_allow_html=True)
    with th_mod: st.markdown("<b>Module / Topic</b>", unsafe_allow_html=True)
    with th_cov: st.markdown("<b>Detailed Syllabus Coverage</b>", unsafe_allow_html=True)
    with th_read: st.markdown("<div style='text-align: center;'><b>Read</b></div>", unsafe_allow_html=True)
    with th_vid: st.markdown("<div style='text-align: center;'><b>Video</b></div>", unsafe_allow_html=True)
    with th_status: st.markdown("<div style='text-align: center;'><b>Status</b></div>", unsafe_allow_html=True)
    st.markdown("<hr style='margin: 0.5rem 0;' />", unsafe_allow_html=True)

    for item in filtered_list:
        topic_id = f"{item['subject']}_{item['module']}_{item['topic'].replace(' ', '')}"
        is_completed = topic_id in completed_topics

        col_sub, col_mod, col_cov, col_read, col_vid, col_status = st.columns([1, 1.5, 3.5, 1, 1, 1])
        
        # Color coding subject badges
        subject_badge = item["subject"]
        if item["subject"] == "ELECTIVE":
            subject_badge = elective_name

        with col_sub:
            st.markdown(f"<span style='background-color:#E0F2FE; color:#0369A1; padding:3px 8px; border-radius:4px; font-size:12px; font-weight:700;'>{subject_badge}</span>", unsafe_allow_html=True)
            
        with col_mod:
            st.markdown(f"<b>{item['topic']}</b><br><span style='font-size:12px; color:#6B7280;'>{item['module']}</span>", unsafe_allow_html=True)
            
        with col_cov:
            cov_bullets = "".join([f"<li>{c}</li>" for c in item["coverage"]])
            st.markdown(f"<ul style='margin:0; padding-left:15px; font-size:13px; color:#4B5563;'>{cov_bullets}</ul>", unsafe_allow_html=True)
            
        with col_read:
            subj_name = elective_name.upper() if item['subject'] == 'ELECTIVE' else item['subject']
            coverage_words = " ".join([" ".join(c.replace(":", " ").replace("&", " ").replace(",", " ").replace("-", " ").replace("(", " ").replace(")", " ").split()[:4]) for c in item["coverage"]])
            query_str = f"caiib {subj_name} {item['module']} {item['topic']} {coverage_words}".strip()
            clean_t = urllib.parse.quote(query_str)
            read_url = f"https://www.google.com/search?q=site:edutap.in+{clean_t}"
            st.markdown(f"<div style='text-align: center;'><a href='{read_url}' target='_blank' style='text-decoration:none;'>📖 Read</a></div>", unsafe_allow_html=True)
            
        with col_vid:
            vid_url = f"https://www.youtube.com/results?search_query={clean_t}"
            st.markdown(f"<div style='text-align: center;'><a href='{vid_url}' target='_blank' style='text-decoration:none; color:#DC2626;'>▶️ Playlists</a></div>", unsafe_allow_html=True)
            
        with col_status:
            # Checkbox change triggers update
            checkbox_key = f"chk_{topic_id}"
            new_checked = st.checkbox("Done", value=is_completed, key=checkbox_key)
            if new_checked != is_completed:
                set_topic_completion(topic_id, new_checked)
                st.rerun()
                
        st.markdown("<hr style='margin: 0.5rem 0; opacity: 0.2;' />", unsafe_allow_html=True)

# --- TAB 2: MOCK INTERVIEW ARENA ---
with tab_interview:
    st.subheader("Examiner Mock Viva Sessions")

    col_arena, col_history = st.columns([2, 1])

    with col_arena:
        # Initialize session state for interview session
        if "interview_active" not in st.session_state:
            st.session_state.interview_active = False
            st.session_state.interview_q_idx = 0
            st.session_state.interview_score = 0
            st.session_state.selected_option = None
            st.session_state.feedback_text = ""
            st.session_state.answered = False

        if not st.session_state.interview_active:
            st.write("Initiate a professional mock interview simulation below to test your syllabus concepts.")
            
            interview_subj = st.selectbox(
                "Select Exam Subject",
                ["ABM", "BFM", "ABFM", "BRBL", "ELECTIVE"]
            )
            
            if st.button("Start Mock Interview"):
                st.session_state.interview_active = True
                st.session_state.interview_subj = interview_subj
                st.session_state.interview_q_idx = 0
                st.session_state.interview_score = 0
                st.session_state.selected_option = None
                st.session_state.feedback_text = ""
                st.session_state.answered = False
                st.rerun()
        else:
            subj = st.session_state.interview_subj
            questions = mock_questions_data.get(subj, mock_questions_data["ELECTIVE"])
            
            if st.session_state.interview_q_idx < len(questions):
                q = questions[st.session_state.interview_q_idx]
                
                # Examiner header
                st.markdown(f"""
                <div style='background-color:#F3F4F6; border-left: 5px solid #1D4ED8; padding: 12px; border-radius: 6px; margin-bottom: 20px;'>
                    <b>Chief Examiner:</b> Macmillan Banking Specialist<br>
                    <span style='font-size:12px; color:#10B981;'>● Active Examination Session ({subj})</span>
                </div>
                """, unsafe_allow_html=True)
                
                # Question Progress
                st.write(f"Question {st.session_state.interview_q_idx + 1} of {len(questions)}")
                st.markdown(f"<div style='font-size: 18px; font-weight:600; margin-bottom: 20px;'>{q['question']}</div>", unsafe_allow_html=True)
                
                # Options
                options_text = [o["text"] for o in q["options"]]
                
                # Show radio buttons for answers
                selected = st.radio("Choose your professional response:", options_text, index=None, key=f"q_{st.session_state.interview_q_idx}")
                
                if selected and not st.session_state.answered:
                    # Find selected option details
                    selected_idx = options_text.index(selected)
                    opt = q["options"][selected_idx]
                    st.session_state.interview_score += opt["score"]
                    st.session_state.feedback_text = opt["feedback"]
                    st.session_state.answered = True
                    st.session_state.selected_option = selected
                    st.rerun()

                if st.session_state.answered:
                    st.info(st.session_state.feedback_text)
                    
                    if st.button("Next Question"):
                        st.session_state.interview_q_idx += 1
                        st.session_state.answered = False
                        st.session_state.selected_option = None
                        st.session_state.feedback_text = ""
                        st.rerun()
            else:
                # End of session
                max_score = len(questions) * 10
                st.balloons()
                st.success("🏆 Mock Interview Completed!")
                
                st.metric("Your Final Score", f"{st.session_state.interview_score} / {max_score}")
                
                # Log score in DB
                log_interview_attempt(
                    subj if subj != "ELECTIVE" else elective_name,
                    st.session_state.interview_score,
                    max_score
                )
                
                if st.button("Finish Session"):
                    st.session_state.interview_active = False
                    st.rerun()

    with col_history:
        st.markdown("### 📊 Attempt History")
        history = get_interview_history()
        
        if not history:
            st.info("No attempts logged yet. Start a session to log scores in the local database.")
        else:
            df_hist = pd.DataFrame(history)
            st.dataframe(df_hist, hide_index=True)
            
            if st.button("Clear DB History"):
                conn = sqlite3.connect(DB_FILE)
                c = conn.cursor()
                c.execute("DELETE FROM interview_history")
                conn.commit()
                conn.close()
                st.success("History wiped!")
                st.rerun()
