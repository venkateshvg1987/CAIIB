const rawSyllabusData = [
    // ABM
    { subject: 'ABM', subjectName: 'Advanced Bank Management', module: 'Module A', topic: 'Statistics', coverage: ['Collection of data & Frequency Distribution', 'Types of Sampling', 'Concept of Standard Error & Central Limit Theorem', 'Measures of Central Tendency', 'Correlation & Regression', 'Time Series', 'Theory of Probability', 'Estimation', 'Linear Programming', 'Simulation'] },
    { subject: 'ABM', subjectName: 'Advanced Bank Management', module: 'Module B', topic: 'Human Resource Management', coverage: ['Fundamentals of HRM', 'Development of HRM', 'Human Implications of Organizations', 'Employees Feedback and Reward system', 'Performance Management', 'Conflict Management and Negotiation', 'HRM and Information Technology'] },
    { subject: 'ABM', subjectName: 'Advanced Bank Management', module: 'Module C', topic: 'Credit Management', coverage: ['Overview of Credit Management', 'Analysis of Financial Statements', 'Working Capital Finance', 'Term Loans', 'Credit Delivery', 'Credit Control', 'Risk Management & Credit Rating', 'Restructuring/Rehabilitation and Recovery', 'Resolution of Stressed Assets under IBC'] },
    { subject: 'ABM', subjectName: 'Advanced Bank Management', module: 'Module D', topic: 'Compliance in Banks & Corporate Governance', coverage: ['Compliance function', 'Compliance Audit', 'Compliance governance Structure', 'Identification of Compliance Issues', 'Compliance Culture & GRC Framework', 'Compliance Function in NBFCs', 'Fraud and Vigilance in Banks'] },
    
    // BFM
    { subject: 'BFM', subjectName: 'Bank Financial Management', module: 'Module A', topic: 'International Banking', coverage: ['Exchange Rates and Forex Business', 'Liberalised Remittance Scheme (LRS)', 'Correspondent Banking and NRI Accounts', 'Documentary Letters of Credit', 'Facilities for Exporters and Importers', 'External Commercial Borrowings', 'Role of ECGC & EXIM Bank', 'Technology in International Banking'] },
    { subject: 'BFM', subjectName: 'Bank Financial Management', module: 'Module B', topic: 'Risk Management', coverage: ['Risk and Basic Risk Management Framework', 'Risks in Banking Business', 'Risk Regulations in Banking Industry', 'Market Risk', 'Credit Risk', 'Operational Risk and Integrated Risk Management', 'Liquidity Risk Management', 'Basel-III Framework'] },
    { subject: 'BFM', subjectName: 'Bank Financial Management', module: 'Module C', topic: 'Treasury Management', coverage: ['Introduction to Treasury Management', 'Treasury Products', 'International Equity and Debt Products', 'Funding and Regulatory Aspects', 'Treasury Risk Management', 'Derivative Products', 'Treasury and Asset-Liability Management'] },
    { subject: 'BFM', subjectName: 'Bank Financial Management', module: 'Module D', topic: 'Balance Sheet Management', coverage: ['Components of Assets and Liabilities', 'Capital Adequacy-Basel Norms', 'Asset Classification and Provisioning Norms', 'Liquidity Management', 'Interest Rate Risk Management', 'RAROC and Profit Planning'] },
    
    // ABFM
    { subject: 'ABFM', subjectName: 'Advanced Business & Financial Management', module: 'Module A', topic: 'The Management Process', coverage: ['Basics of Management', 'Planning', 'Organizing', 'Staffing', 'Directing', 'Controlling'] },
    { subject: 'ABFM', subjectName: 'Advanced Business & Financial Management', module: 'Module B', topic: 'Advanced Concepts of Financial Management', coverage: ['Sources of Finance and Financial Strategies', 'Financial and Operating Leverages', 'Capital Investment Decisions', 'Capital Budgeting for International Project', 'Adjustment of Risk and Uncertainty', 'Decision Making'] },
    { subject: 'ABFM', subjectName: 'Advanced Business & Financial Management', module: 'Module C', topic: 'Valuations, Mergers, & Acquisitions', coverage: ['Corporate Valuation', 'Discounted Cash Flow Valuation', 'Other Non-DCF Valuation Models', 'Special Cases of Valuation', 'Mergers, Acquisitions and Restructuring', 'Deal Structuring and Financial Strategies'] },
    { subject: 'ABFM', subjectName: 'Advanced Business & Financial Management', module: 'Module D', topic: 'Emerging Business Solutions', coverage: ['Hybrid Finance', 'Start-up Finance', 'Private Equity and Venture Capital', 'Artificial Intelligence', 'Business Analytics as Management Tool', 'Green and Sustainable Financing', 'Special Purpose Acquisition Companies'] },
    
    // BRBL
    { subject: 'BRBL', subjectName: 'Banking Regulations and Business Laws', module: 'Module A', topic: 'Regulations and Compliance', coverage: ['Legal Framework of Regulation of Banks', 'Control over Organization of Banks', 'Regulation of Banking Business', 'Returns, Inspection, Winding Up, Mergers & Acquisitions', 'Different Categories of Banks', 'Regulation of Non-Banking Financial Companies', 'Financial Sector Legislative Reforms'] },
    { subject: 'BRBL', subjectName: 'Banking Regulations and Business Laws', module: 'Module B', topic: 'Important Acts/Laws (Part A)', coverage: ['The Prevention of Money Laundering Act', 'Negotiable Instruments Act', 'Foreign Exchange Management Act', 'Payment & Settlement Systems Act', 'Law Relating to Securities and Modes of Charge'] },
    { subject: 'BRBL', subjectName: 'Banking Regulations and Business Laws', module: 'Module C', topic: 'Important Acts/Laws (Part B)', coverage: ['Reserve Bank –Integrated Ombudsman Scheme', 'MSME Development Act', 'SARFAESI Act', 'Debt Recovery Tribunal/ The Recovery of Debts and Bankruptcy Act', 'Insolvency and Bankruptcy Code', 'The Bankers Books Evidence Act', 'The Legal Services Authorities Act: Lok Adalats', 'The Consumer Protection Act', 'The Law of Limitation', 'Tax Laws'] },
    { subject: 'BRBL', subjectName: 'Banking Regulations and Business Laws', module: 'Module D', topic: 'Commercial & Other Laws', coverage: ['Indian Contract Act', 'Contract of Sale', 'Partnership Firms', 'Companies', 'Limited Liability Partnership Act', 'Transfer of Property Act', 'The Right to Information Act', 'Information Technology Act', 'Prevention of Corruption Act'] }
];

const electivesData = {
    rural: [
        { subject: 'ELECTIVE', subjectName: 'Rural Banking', module: 'Module A', topic: 'Rural India', coverage: ['Demographic Features', 'Characteristics of Rural Society', 'Economic Features', 'Infrastructure', 'Agriculture Economy', 'Rural Development Policies'] },
        { subject: 'ELECTIVE', subjectName: 'Rural Banking', module: 'Module B', topic: 'Financing Rural Development', coverage: ['Regulation of Rural Financial Services', 'Rural Credit Institutions', 'Financing Agriculture and Allied Activities', 'Financing Rural Non-Farm Sector', 'SME Finance'] },
        { subject: 'ELECTIVE', subjectName: 'Rural Banking', module: 'Module C', topic: 'Priority Sector Financing', coverage: ['Priority Sector Lending', 'Poverty Alleviation Programs', 'Rural Housing and Education Loans', 'Initiatives of RBI under Financial Inclusion'] },
        { subject: 'ELECTIVE', subjectName: 'Rural Banking', module: 'Module D', topic: 'Problems & Prospects in Rural Banking', coverage: ['Role of Banking –Emerging Trends', 'Role of Technology in Financial Inclusion', 'Financing Poor as Bankable Opportunities'] }
    ],
    hrm: [
        { subject: 'ELECTIVE', subjectName: 'HRM', module: 'Module A', topic: 'Human Resource Management', coverage: ['Fundamentals of HRM', 'Organisational Behaviour', 'Organisational Change', 'HRM in Indian Banks', 'Knowledge Management'] },
        { subject: 'ELECTIVE', subjectName: 'HRM', module: 'Module B', topic: 'Building an HR Strategy', coverage: ['HR as a Strategic Player', 'CEO and his/her Team', 'Communication', 'HR Functions', 'Performance Management'] },
        { subject: 'ELECTIVE', subjectName: 'HRM', module: 'Module C', topic: 'Motivation, Training, and Skill Development', coverage: ['The Learning Process', 'Employee Motivation', 'Employee Development', 'Training Methodology'] },
        { subject: 'ELECTIVE', subjectName: 'HRM', module: 'Module D', topic: 'Personnel Management and Industrial Relations', coverage: ['Industrial Relations', 'Employee Discipline', 'Workers Participation in Management'] },
        { subject: 'ELECTIVE', subjectName: 'HRM', module: 'Module E', topic: 'Emerging Scenario in HRM', coverage: ['Contemporary Practices in Employee Engagement', 'Organisational Culture & Creativity', 'Corporate Sustainability & Green HRM', 'HR Analytics'] }
    ],
    it: [
        { subject: 'ELECTIVE', subjectName: 'IT & Digital Banking', module: 'Module A', topic: 'Information Technology', coverage: ['Information Technology and its Implications', 'Introduction to Computing', 'Introduction to Software', 'Networking Systems'] },
        { subject: 'ELECTIVE', subjectName: 'IT & Digital Banking', module: 'Module B', topic: 'Systems & Design', coverage: ['Introduction to Information Systems', 'Database Management Systems', 'Data Warehousing and Data Mining'] },
        { subject: 'ELECTIVE', subjectName: 'IT & Digital Banking', module: 'Module C', topic: 'Banking Technology Applications', coverage: ['E-Learning Environment', 'Banking Software', 'Electronic Clearing and Settlement Systems', 'Plastic Money', 'Electronic Commerce and Banking', 'IT Act 2000/2008', 'Emerging Technologies'] },
        { subject: 'ELECTIVE', subjectName: 'IT & Digital Banking', module: 'Module D', topic: 'Information System Security', coverage: ['Computer Security', 'Communication Security', 'Information System Audit', 'Competitive Bid Process – RFP and SLA', 'RBI Guidelines on Cyber Security'] }
    ],
    risk: [
        { subject: 'ELECTIVE', subjectName: 'Risk Management', module: 'Module A', topic: 'Risk & Risk Management Framework', coverage: ['Why Banks are Special', 'Risks and Risk Management in Banks', 'Risk Management Framework', 'ALM and Interest Rate Risk'] },
        { subject: 'ELECTIVE', subjectName: 'Risk Management', module: 'Module B', topic: 'Credit Risk', coverage: ['Credit Risk Management Framework', 'Credit Rating System', 'Portfolio Credit Risk', 'Measurement of Credit Risk', 'Credit Derivatives'] },
        { subject: 'ELECTIVE', subjectName: 'Risk Management', module: 'Module C', topic: 'Market Risk', coverage: ['Market Risk', 'Fixed Income Securities', 'Measurement of Interest Rate Risk', 'Value at Risk'] },
        { subject: 'ELECTIVE', subjectName: 'Risk Management', module: 'Module D', topic: 'Operational Risk', coverage: ['Operational Risk Framework', 'Loss Data', 'RCSA & KRI', 'Technology Risk', 'Corporate Governance'] },
        { subject: 'ELECTIVE', subjectName: 'Risk Management', module: 'Module E', topic: 'Basel & RBI Guidelines', coverage: ['Why Banks Need Regulation', 'Basel III', 'Regulatory Capital', 'Capital Allocation', 'Stress Testing', 'Market Discipline'] },
        { subject: 'ELECTIVE', subjectName: 'Risk Management', module: 'Module F', topic: 'Derivatives & Risk Management', coverage: ['Derivatives', 'Forward Contract', 'Futures', 'Options', 'SWAP'] }
    ],
    central: [
        { subject: 'ELECTIVE', subjectName: 'Central Banking', module: 'Module A', topic: 'Rationale & Functions', coverage: ['Theory and Practice of Central Banking', 'Functions of Central Banks', 'Contemporary Issues'] },
        { subject: 'ELECTIVE', subjectName: 'Central Banking', module: 'Module B', topic: 'Central Banking in India', coverage: ['Reserve Bank of India', 'Financial Inclusion and Development'] },
        { subject: 'ELECTIVE', subjectName: 'Central Banking', module: 'Module C', topic: 'Monetary & Credit Policies', coverage: ['Monetary Policy', 'Credit Policy', 'Fiscal-Monetary Relations', 'Liquidity Management'] },
        { subject: 'ELECTIVE', subjectName: 'Central Banking', module: 'Module D', topic: 'Management of Foreign Exchange', coverage: ['Foreign Exchange Reserves', 'Constituents of Indian Financial Market'] },
        { subject: 'ELECTIVE', subjectName: 'Central Banking', module: 'Module E', topic: 'Regulation, Supervision, and Financial Stability', coverage: ['Evolution of Regulation', 'Scheduled Commercial Banks', 'Co-Operative Banks', 'Financial Stability'] },
    ]
};

if (typeof module !== 'undefined') {
    module.exports = { rawSyllabusData, electivesData };
}
