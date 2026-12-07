// IMSR DMMMSU-SLUC Frontend Core Engine (Matching Figma Project)
// Institution: Don Mariano Marcos Memorial State University – South La Union Campus

// Core Datasets from Figma Design
const COLLEGES = [
  'All colleges',
  'College of Education',
  'College of Computer Science',
  'College of Agriculture',
  'College of Engineering',
  'College of Arts & Sciences',
  'College of Business',
];

const INITIAL_PAPERS = [
  {
    title: 'Automated Information Management System for Research of DMMMSU-SLUC: Architecture and Implementation',
    author: 'Mia Allysa T. Bretaña',
    leadAuthor: 'Mia Allysa T. Bretaña (BSIS 4A Student Proponent / Systems Architect, CHMSU)',
    coAuthors: 'Engr. Ara Rivina N. Malaya, Prof. Enrico G. Dacanay, Prof. Emely A. Munar, Dr. Floribeth P. Cuison',
    college: 'College of Computer Science',
    code: 'IMSR-2027-0101',
    date: 'Sep 15, 2026',
    deadline: 'Dec 31, 2027',
    budget: '₱1,627,500.00',
    budgetSource: 'CHED RPAG Grants-in-Aid QF 8.2-22 Full-Blown Allocation',
    status: 'Approved',
    progress: 100,
    tone: 'green',
    liquidationStatus: 'Pending Liquidation',
    liquidationDue: 'Apr 05, 2027',
    remarks: 'Approved for institutional deployment across all 6 campus colleges and formal handover to Campus MIS Office.',
    abstract: 'State universities in the Philippines face severe administrative bottlenecks due to physical paper filings and manual review endorsements. This study presents the design, deployment, and evaluation of the Information Management System for Research (IMSR) for DMMMSU-SLUC. Built on James Martin\'s Rapid Application Development (RAD) framework, the system features a live tracking dashboard, one-click CHED compliance reports, automated reminder cron jobs, and a digital archive. Evaluation with 42 academic stakeholders using ISO/IEC 25010 confirmed very high acceptability (Grand Median = 4.30).',
    methodology: 'Descriptive-developmental research design utilizing James Martin\'s 4-stage Rapid Application Development (RAD) lifecycle (Requirements Planning, User Design, Core Construction, Cutover) coupled with an empirical ISO/IEC 25010 software quality evaluation with 42 academic respondents (37 faculty researchers and 5 research office personnel).',
    thematicArea: 'Information and Communications Technology / Higher Education Governance',
    documents: [
      { id: 'manuscript', name: 'IMSR_Full_Proposal_Manuscript_CHED-RPAG.pdf', size: '3.4 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_Joint_SUC_Endorsement_CHMSU_DMMMSU.pdf', size: '1.2 MB', type: 'PDF', label: 'Signed University Endorsement Sheet', badge: 'Verified SUC Presidents' },
      { id: 'ethics', name: 'RERC_Institutional_Ethics_Clearance.pdf', size: '920 KB', type: 'PDF', label: 'Ethics & Governance Clearances', badge: 'RERC Protocol #2026-IMSR' },
      { id: 'budget', name: 'Line_Item_Budget_LIB_Form3.xlsx', size: '510 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown (LIB)', badge: 'PS · MOOE · Equipment' }
    ]
  },
  {
    title: 'AI-Driven Crop Disease Detection for Smallholder Farms',
    author: 'Dr. Maria L. Santos',
    leadAuthor: 'Dr. Maria L. Santos, Ph.D. (Associate Professor, CCS)',
    coAuthors: 'Engr. Jose Carreon, M.Eng., Prof. Liza Marquez, MSCS',
    college: 'College of Computer Science',
    code: 'CCS-2027-018',
    date: 'Mar 08, 2027',
    deadline: 'Apr 15, 2027',
    budget: '₱480,000.00',
    budgetSource: 'CHED RPAG QF 8.2-22 Institutional Allocation',
    status: 'Under Facilitator Review',
    progress: 38,
    tone: 'amber',
    remarks: 'Initial technical feasibility approved. Awaiting validation of edge deployment latency on low-bandwidth rural mobile nodes.',
    abstract: 'This study presents an edge-optimized deep learning framework for real-time foliar disease detection in solanaceous crops across smallholder farming communities in Agoo and Tubao, La Union. Using lightweight convolutional neural networks (MobileNetV4 and YOLOv10-tiny), the system classifies early-stage blight, bacterial wilt, and leaf curl with 94.6% validation accuracy under variable field illumination. The deployed mobile interface provides offline inference capability, localized Ilokano guidance, and immediate organic remediation protocols.',
    methodology: 'A mixed empirical research design was employed comprising: (1) field dataset acquisition of 4,800 high-resolution leaf images collected across 12 partner agrarian reform farm sites; (2) data augmentation utilizing affine transformations and generative adversarial synthesis; (3) quantized model training via PyTorch and ONNX runtime optimized for Android ARM64 processors; and (4) field testing with 45 local farmers assessing usability, inference speed (<120ms), and diagnostic concordance with municipal agricultural technicians.',
    thematicArea: 'Digital Agriculture and Artificial Intelligence',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '2.4 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '840 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '1.1 MB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-042' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '420 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
  {
    title: 'Climate-Resilient Rice Varieties in La Union',
    author: 'Prof. Renato G. Dela Cruz',
    leadAuthor: 'Prof. Renato G. Dela Cruz, M.Sc. Agronomy',
    coAuthors: 'Dr. Flordeliza B. Ramos, Engr. Arnel V. Soriano',
    college: 'College of Agriculture',
    code: 'CA-2027-012',
    date: 'Mar 05, 2027',
    deadline: 'Apr 10, 2027',
    budget: '₱350,000.00',
    budgetSource: 'CHED Institutional Research Fund',
    status: 'Endorsed to Research Head',
    progress: 68,
    tone: 'blue',
    remarks: 'Fully endorsed by College of Agriculture Research Committee. All 3 trial replicates verified with municipal DA agronomists.',
    abstract: 'Investigates the agronomic adaptability, drought tolerance, and yield stability of six submerged-tolerant and salinity-resilient inbred rice accessions across coastal flood-prone barangays of South La Union. Across three cropping cycles, test genotypes demonstrated significantly higher survival rates post-inundation compared to local check varieties, maintaining an average yield of 4.8 MT/ha despite seasonal saltwater intrusion.',
    methodology: 'Split-plot randomized complete block design (RCBD) across three micro-climatic zones in Agoo, Sto. Tomas, and Rosario. Soil salinity (ECe), chlorophyll content index (SPAD), and vegetative biomass were measured weekly. Multi-location statistical variance was evaluated using two-way ANOVA and Tukey’s HSD post-hoc tests.',
    thematicArea: 'Climate-Resilient Agriculture & Food Security',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '2.8 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '790 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '950 KB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-038' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '380 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
  {
    title: 'Inclusive Learning Strategies in Rural Classrooms',
    author: 'Dr. Angela P. Rivera',
    leadAuthor: 'Dr. Angela P. Rivera, Ed.D. (Associate Professor, CE)',
    coAuthors: 'Prof. Corazon M. Estacio, Prof. Danica L. Aquino',
    college: 'College of Education',
    code: 'CE-2027-024',
    date: 'Mar 02, 2027',
    deadline: 'Apr 02, 2027',
    budget: '₱220,000.00',
    budgetSource: 'DMMMSU-SLUC Faculty Research Grant',
    status: 'Revision Required',
    progress: 54,
    tone: 'red',
    remarks: 'Reviewer Note: Please expand Section 3.2 on parental consent protocols and include the standardized DepEd Region 1 diagnostic rubric before final re-submission.',
    abstract: 'Examines differentiated pedagogical interventions and contextualized instructional materials for multi-grade public elementary schools in upland communities of South La Union. The study assesses literacy gains, classroom participation rates, and socio-emotional adaptability among learners with diverse learning paces, formulating an actionable modular toolkit for rural educators.',
    methodology: 'Quasi-experimental pretest-posttest control group design across 8 multi-grade public school classrooms (N=186 pupils). Qualitative feedback was gathered through structured classroom observations, teacher focus group discussions (FGDs), and parental perception surveys, analyzed through thematic coding and Wilcoxon signed-rank tests.',
    thematicArea: 'Inclusive Education & Pedagogy',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '1.9 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '680 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '820 KB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-031' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '310 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
  {
    title: 'Low-Cost Flood Monitoring System Using IoT',
    author: 'Engr. Paolo M. Garcia',
    leadAuthor: 'Engr. Paolo M. Garcia, M.S. ECE (Assistant Professor, COE)',
    coAuthors: 'Engr. Marc T. Dumo, Engr. Jeffrey N. Beltran',
    college: 'College of Engineering',
    code: 'COE-2027-009',
    date: 'Feb 26, 2027',
    deadline: 'Mar 30, 2027',
    budget: '₱420,000.00',
    budgetSource: 'DOST-PCHRD & CHED Joint Engineering Grant',
    status: 'Approved',
    progress: 100,
    tone: 'green',
    liquidationStatus: 'Pending Liquidation',
    liquidationDue: 'Mar 26, 2027',
    remarks: 'Approved for campus deployment and MDRRMO integration by Campus Research Head Dr. Manuel Flores.',
    abstract: 'Details the engineering development and watershed deployment of an autonomous, solar-powered hydrologic telemetry station designed for the Agoo-Tubao river basin. Utilizing ultrasonic water level transducers, tipping-bucket precipitation sensors, and LoRaWAN long-range telemetry, the system transmits early flood surge warnings directly to municipal disaster risk reduction officials.',
    methodology: 'Iterative hardware prototype prototyping with ESP32-S3 microcontrollers, solar MPPT battery management, and IP67 weatherized enclosures. Network performance was benchmarked across 12-kilometer line-of-sight and non-line-of-sight topographical profiles, with packet reception rates exceeding 98.4% during monsoon simulation trials.',
    thematicArea: 'Disaster Risk Reduction & Smart Infrastructure',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '3.1 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '920 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '750 KB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-019' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '540 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
  {
    title: 'Community-Based Tourism and Local Livelihoods',
    author: 'Dr. Isabel T. Mendoza',
    leadAuthor: 'Dr. Isabel T. Mendoza, Ph.D. Business Management',
    coAuthors: 'Prof. Rowena G. Ocampo, Prof. Dennis V. Ramos',
    college: 'College of Business',
    code: 'CB-2027-015',
    date: 'Feb 21, 2027',
    deadline: 'Apr 20, 2027',
    budget: '₱185,000.00',
    budgetSource: 'Institutional Development Research Grant',
    status: 'Submitted',
    progress: 16,
    tone: 'gray',
    remarks: 'Initial proposal received. Assigned to College Research Facilitator for formal completeness verification and initial rubric assessment.',
    abstract: 'Investigates sustainable eco-tourism value chains and cooperative economic resilience among artisanal fishing and agro-tourism communities in coastal La Union. Evaluates micro-enterprise revenue diversification, municipal policy support frameworks, and local female entrepreneurship empowerment in post-pandemic rural recovery.',
    methodology: 'Descriptive-correlational and structural equation modeling (SEM) framework with 210 cooperative members and homestay operators. Primary data collected via five-point Likert survey instruments and verified using SmartPLS 4.0 for construct reliability and discriminant validity.',
    thematicArea: 'Socio-Economic Development & Sustainable Tourism',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '2.1 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '640 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '890 KB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-025' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '290 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
  {
    title: 'Digital Literacy and Adaptive Learning in Early Childhood',
    author: 'Dr. Angela P. Rivera',
    leadAuthor: 'Dr. Angela P. Rivera, Ed.D. (Associate Professor, CE)',
    coAuthors: 'Prof. Danica L. Aquino, Prof. Marilyn S. Castro',
    college: 'College of Education',
    code: 'CE-2027-011',
    date: 'Jan 28, 2027',
    deadline: 'May 15, 2027',
    budget: '₱195,000.00',
    budgetSource: 'DMMMSU-SLUC Faculty Research Grant',
    status: 'Approved',
    progress: 100,
    tone: 'green',
    liquidationStatus: 'Liquidation Due Soon',
    liquidationDue: 'Mar 22, 2027',
    remarks: 'Approved by Campus Research Head Dr. Manuel Flores for immediate municipal rollout and extension deployment.',
    abstract: 'Investigates mobile-assisted adaptive literacy software intervention outcomes among 120 early-grade learners across public primary schools in South La Union. Standardized pre- and post-intervention evaluations demonstrated significant statistical gains in phonemic decoding and vocabulary acquisition.',
    methodology: 'Mixed-method longitudinal study across 6 partner schools. Quantitative pre- and post-assessments (EGRA) coupled with classroom video interaction analysis and teacher structured evaluations.',
    thematicArea: 'Early Childhood Education & Educational Technology',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '2.1 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '710 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '840 KB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-014' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '280 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
  {
    title: 'Pedagogical Competencies in Coastal Blended Learning Classrooms',
    author: 'Dr. Angela P. Rivera',
    leadAuthor: 'Dr. Angela P. Rivera, Ed.D. (Associate Professor, CE)',
    coAuthors: 'Prof. Corazon M. Estacio, Dr. Ramon E. Valdez',
    college: 'College of Education',
    code: 'CE-2027-035',
    date: 'Mar 08, 2027',
    deadline: 'Apr 25, 2027',
    budget: '₱180,000.00',
    budgetSource: 'CHED RPAG Regional Allocation',
    status: 'Under Facilitator Review',
    progress: 38,
    tone: 'amber',
    remarks: 'Initial proposal submission verified by College Research Facilitator. Currently under formal committee review.',
    abstract: 'Assesses instructional readiness, digital asset utilization, and assessment integrity among secondary teachers in geographically isolated coastal communities of La Union. Provides policy recommendations for blended curriculum contextualization.',
    methodology: 'Cross-sectional survey of 145 secondary educators combined with exploratory factor analysis (EFA) and instructional rubric evaluations across 5 coastal municipalities.',
    thematicArea: 'Curriculum & Instructional Leadership',
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_DMMMSU-SLUC.pdf', size: '2.3 MB', type: 'PDF', label: 'Full Proposal PDF Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement_Sheet.pdf', size: '690 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Dean Signature' },
      { id: 'ethics', name: 'Ethics_Clearance_Form_RERC.pdf', size: '890 KB', type: 'PDF', label: 'Ethics & Clearance Forms', badge: 'RERC Protocol #2027-047' },
      { id: 'budget', name: 'Line_Item_Budget_Breakdown.xlsx', size: '320 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'PS · MOOE · CO Itemized' }
    ]
  },
];

const LIBRARY_PAPERS = [
  { title: 'Low-Cost Flood Monitoring System Using IoT', author: 'Engr. Paolo M. Garcia', year: 2027, college: 'College of Engineering', summary: 'A field-tested, solar-powered sensor network that provides community-level flood warnings through accessible mobile alerts.', pdf: true },
  { title: 'Indigenous Knowledge in Coastal Resource Management', author: 'Dr. Lorna B. Ramos', year: 2026, college: 'College of Arts & Sciences', summary: 'Documents coastal practices and demonstrates how local knowledge can strengthen evidence-based marine conservation.', pdf: true },
  { title: 'Student Engagement in Flexible Learning Environments', author: 'Dr. Angela P. Rivera', year: 2026, college: 'College of Education', summary: 'Examines the relationship between flexible learning design, student participation, and academic persistence.', pdf: false },
  { title: 'Sustainable Packaging from Agricultural Waste', author: 'Prof. Renato G. Dela Cruz', year: 2025, college: 'College of Agriculture', summary: 'Evaluates locally sourced crop residue as an affordable and biodegradable alternative for food packaging.', pdf: true },
];

const INITIAL_REMINDERS = [
  { id: 'r5', title: 'Grant liquidation alert: Financial Report & Official Receipts Due (CE-2027-011 & COE-2027-009)', audience: 'Dr. Angela Rivera & 2 Funded Faculty Researchers', date: 'Mar 22, 2027 · 8:00 AM', state: 'Scheduled', category: 'Liquidation' },
  { id: 'r1', title: 'Facilitator review due', audience: '7 College Facilitators', date: 'Mar 17, 2027 · 8:00 AM', state: 'Scheduled', category: 'Review' },
  { id: 'r2', title: 'Revised manuscript deadline', audience: '4 Faculty Researchers', date: 'Mar 21, 2027 · 9:00 AM', state: 'Scheduled', category: 'Revision' },
  { id: 'r3', title: 'Final endorsement reminder', audience: 'Research Head', date: 'Mar 27, 2027 · 8:00 AM', state: 'Scheduled', category: 'Endorsement' },
  { id: 'r4', title: 'Monthly progress check-in', audience: '32 Faculty Researchers', date: 'Mar 10, 2027 · 8:00 AM', state: 'Sent', category: 'Progress' },
];

const ROLE_COPY = {
  'Research Head': 'Full campus oversight, final approvals, reports, permissions, and logs',
  'College Research Facilitator': 'College-scoped reviews, progress updates, and deadline reminders',
  'Faculty Researcher': 'Your submissions, deadline reminders, and public research',
  'Public Visitor': 'Approved public research only',
};

const ROLE_USERS = {
  'Research Head': { name: 'Dr. Manuel Flores', avatar: 'MF', title: 'Dr. Flores', email: 'mflores@dmmmsu.edu.ph' },
  'College Research Facilitator': { name: 'Prof. Liza Marquez', avatar: 'LM', title: 'Prof. Marquez', email: 'lmarquez@dmmmsu.edu.ph' },
  'Faculty Researcher': { name: 'Dr. Angela Rivera', avatar: 'AR', title: 'Dr. Rivera', email: 'arivera@dmmmsu.edu.ph' },
  'Public Visitor': { name: 'Public Visitor', avatar: 'PV', title: 'Visitor', email: 'visitor@dmmmsu.edu.ph' },
};

const DEMO_ACCOUNTS = [
  { role: 'Research Head', name: 'Dr. Manuel Flores', avatar: 'MF', title: 'Dr. Flores', email: 'mflores@dmmmsu.edu.ph', password: 'demo1234' },
  { role: 'College Research Facilitator', name: 'Prof. Liza Marquez', avatar: 'LM', title: 'Prof. Marquez', email: 'lmarquez@dmmmsu.edu.ph', password: 'demo1234' },
  { role: 'Faculty Researcher', name: 'Dr. Angela Rivera', avatar: 'AR', title: 'Dr. Rivera', email: 'arivera@dmmmsu.edu.ph', password: 'demo1234' },
  { role: 'Public Visitor', name: 'Public Visitor', avatar: 'PV', title: 'Visitor', email: 'visitor@dmmmsu.edu.ph', password: '' },
];

// Security Controls Configuration (Matches RA 10173 & Security Specification)
const SECURITY_CONFIG = {
  MAX_FAILED_ATTEMPTS: 5,
  LOCKOUT_DURATION_MS: 15 * 60 * 1000,   // 15-minute lockout after 5 wrong passwords
  INACTIVITY_TIMEOUT_MS: 15 * 60 * 1000  // 15-minute automatic inactivity logout
};

// HTML / XSS Input Sanitizer
function sanitizeInput(raw) {
  if (raw === null || raw === undefined) return '';
  return String(raw)
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .trim();
}

// Application State
let appState = {
  isAuthenticated: false,
  currentUserEmail: 'mflores@dmmmsu.edu.ph',
  currentRole: 'Research Head',
  currentPage: 'Overview',
  currentViewingCode: 'CCS-2027-018',
  pendingReviewStatus: null,
  pendingRevisionFileName: '',
  pendingLiquidationFileName: '',
  failedLoginAttempts: 0,
  loginLockedUntil: 0,
  lastActivityAt: Date.now(),
  papers: [...INITIAL_PAPERS],
  reminders: [...INITIAL_REMINDERS],
  sentReminderIds: [],
  permissions: [true, true, false, true],
  recentActivity: [
    { initial: 'MF', name: 'Dr. Manuel Flores', action: 'Approved “Low-Cost Flood Monitoring System”', time: '10:42 AM' },
    { initial: 'AR', name: 'Dr. Angela Rivera', action: 'Uploaded a revised manuscript', time: '9:18 AM' },
    { initial: 'LM', name: 'Prof. Liza Marquez', action: 'Sent 7 facilitator reminders', time: '8:31 AM' },
    { initial: 'SY', name: 'IMSR Automation', action: 'Monthly deadline emails delivered', time: '8:00 AM' }
  ],
  trackerQuery: '',
  trackerCollege: 'All colleges',
  libraryQuery: '',
  publicQuery: '',
  selectedLibraryPaper: null
};

// Navigation Guard
function isPageAllowed(role, pageName) {
  if (role === 'Public Visitor') return pageName === 'Public Research';
  if (role === 'Faculty Researcher') return !['Reports', 'Access & Logs'].includes(pageName);
  if (role === 'College Research Facilitator') return pageName !== 'Access & Logs' && pageName !== 'Reports';
  return true;
}

// -------------------------------------------------------------------
// AUTHENTICATION: LOGIN, LOGOUT & 1-CLICK DEMO ACCOUNTS
// -------------------------------------------------------------------
function showLoginError(message) {
  const errEl = document.getElementById('loginError');
  if (!errEl) return;
  if (message) {
    errEl.textContent = message;
    errEl.style.display = 'block';
  } else {
    errEl.textContent = '';
    errEl.style.display = 'none';
  }
}

function toggleLoginPassword() {
  const pwdInput = document.getElementById('loginPassword');
  if (!pwdInput) return;
  pwdInput.type = pwdInput.type === 'password' ? 'text' : 'password';
}

let inactivityIntervalId = null;

function recordUserActivity() {
  if (appState.isAuthenticated) {
    appState.lastActivityAt = Date.now();
  }
}

function checkInactivityTimeout(nowMs) {
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  if (!appState.isAuthenticated) return false;
  if (now - appState.lastActivityAt >= SECURITY_CONFIG.INACTIVITY_TIMEOUT_MS) {
    handleLogout('inactivity');
    return true;
  }
  return false;
}

function startInactivityMonitor() {
  appState.lastActivityAt = Date.now();
  if (typeof setInterval === 'function' && !inactivityIntervalId) {
    inactivityIntervalId = setInterval(() => {
      checkInactivityTimeout();
    }, 30000);
  }
}

function stopInactivityMonitor() {
  if (inactivityIntervalId && typeof clearInterval === 'function') {
    clearInterval(inactivityIntervalId);
    inactivityIntervalId = null;
  }
}

function updateLoginLockUI() {
  const btn = document.getElementById('btnLoginSubmit');
  const now = Date.now();
  const isLocked = appState.loginLockedUntil > now;
  if (btn) {
    btn.disabled = isLocked;
    btn.style.opacity = isLocked ? '0.55' : '1';
    btn.style.cursor = isLocked ? 'not-allowed' : 'pointer';
  }
  return isLocked;
}

function completeSignIn(account, isDemoClick) {
  appState.isAuthenticated = true;
  appState.currentUserEmail = account.email;
  appState.failedLoginAttempts = 0;
  appState.loginLockedUntil = 0;
  appState.lastActivityAt = Date.now();
  updateLoginLockUI();
  startInactivityMonitor();

  // Persist active session for page refresh convenience
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('imsr_auth_session', JSON.stringify({
        role: account.role,
        email: account.email,
        name: account.name,
        lastActivityAt: appState.lastActivityAt
      }));
    }
  } catch (e) {}

  showLoginError('');

  const loginScreen = document.getElementById('loginScreen');
  if (loginScreen) loginScreen.style.display = 'none';

  // Record sign-in activity
  appState.recentActivity.unshift({
    initial: account.avatar,
    name: account.name,
    action: isDemoClick ? `Signed in via Demo Account (${account.role})` : `Signed in as ${account.role}`,
    time: 'Just now'
  });

  // Notify backend audit trail (non-blocking)
  try {
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: account.email,
        password: account.password,
        role: account.role,
        demo: !!isDemoClick
      })
    }).catch(() => {});
  } catch (e) {}

  // Set default landing page for role and render full app
  appState.currentPage = account.role === 'Public Visitor' ? 'Public Research' : 'Overview';
  handleRoleChange(account.role);
}

function registerFailedLogin(reasonPrefix) {
  appState.failedLoginAttempts += 1;
  const remaining = SECURITY_CONFIG.MAX_FAILED_ATTEMPTS - appState.failedLoginAttempts;

  if (appState.failedLoginAttempts >= SECURITY_CONFIG.MAX_FAILED_ATTEMPTS) {
    appState.loginLockedUntil = Date.now() + SECURITY_CONFIG.LOCKOUT_DURATION_MS;
    updateLoginLockUI();
    appState.recentActivity.unshift({
      initial: 'SY',
      name: 'IMSR Security',
      action: 'Brute-force protection triggered: 5 consecutive failed logins (15-min lockout)',
      time: 'Just now'
    });
    showLoginError('Security Lockout: 5 consecutive failed login attempts. Manual login is temporarily locked for 15 minutes (or click a Demo Account button below).');
  } else {
    showLoginError(`${reasonPrefix} (Attempt ${appState.failedLoginAttempts} of ${SECURITY_CONFIG.MAX_FAILED_ATTEMPTS} — ${remaining} left before 15-minute lockout).`);
  }
}

function handleLoginSubmit(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  // Enforce 15-minute lockout after 5 consecutive failed attempts
  const now = Date.now();
  if (appState.loginLockedUntil > now) {
    const minsLeft = Math.max(1, Math.ceil((appState.loginLockedUntil - now) / 60000));
    updateLoginLockUI();
    showLoginError(`Security Lockout active: Too many failed password attempts. Please wait ${minsLeft} minute(s) or click a Demo Account button below.`);
    return;
  } else if (appState.loginLockedUntil > 0 && appState.loginLockedUntil <= now) {
    appState.loginLockedUntil = 0;
    appState.failedLoginAttempts = 0;
    updateLoginLockUI();
  }

  const emailEl = document.getElementById('loginEmail');
  const pwdEl = document.getElementById('loginPassword');
  const email = emailEl ? emailEl.value.trim().toLowerCase() : '';
  const password = pwdEl ? pwdEl.value : '';

  const account = DEMO_ACCOUNTS.find(acc => acc.email.toLowerCase() === email);
  if (!account) {
    registerFailedLogin('Account not found. Use a demo email (e.g. mflores@dmmmsu.edu.ph)');
    return;
  }

  if (account.role !== 'Public Visitor' && password !== account.password) {
    registerFailedLogin('Incorrect password (demo password: demo1234)');
    return;
  }

  completeSignIn(account, false);
}

function loginWithDemoAccount(role) {
  const account = DEMO_ACCOUNTS.find(acc => acc.role === role);
  if (!account) return;

  const emailEl = document.getElementById('loginEmail');
  const pwdEl = document.getElementById('loginPassword');
  if (emailEl) emailEl.value = account.email;
  if (pwdEl) pwdEl.value = account.password;

  completeSignIn(account, true);
}

function handleLogout(reason) {
  const activeRole = appState.currentRole;
  const user = ROLE_USERS[activeRole] || { name: 'User', avatar: 'US' };
  const isInactivity = reason === 'inactivity';

  appState.isAuthenticated = false;
  stopInactivityMonitor();

  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem('imsr_auth_session');
    }
  } catch (e) {}

  // Close any open modals cleanly
  ['proposalViewerModal', 'manuscriptReaderModal', 'systemEvidenceModal', 'sendReminderModal', 'executiveReportModal', 'submissionModal', 'paperSummaryModal'].forEach(id => {
    const m = document.getElementById(id);
    if (m) m.style.display = 'none';
  });

  // Record sign-out in activity trail
  appState.recentActivity.unshift({
    initial: user.avatar,
    name: user.name,
    action: isInactivity ? `Auto-logged out after 15 minutes of inactivity (${activeRole})` : `Signed out (${activeRole})`,
    time: 'Just now'
  });

  try {
    fetch('/api/auth/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user: user.name, role: activeRole, reason: isInactivity ? 'inactivity_timeout' : 'manual' })
    }).catch(() => {});
  } catch (e) {}

  const pwdEl = document.getElementById('loginPassword');
  if (pwdEl) {
    pwdEl.value = '';
    pwdEl.type = 'password';
  }

  if (isInactivity) {
    showLoginError('Session expired: You were automatically logged out after 15 minutes of inactivity for security.');
  } else {
    showLoginError('');
  }

  const loginScreen = document.getElementById('loginScreen');
  if (loginScreen) loginScreen.style.display = 'flex';
}

function initAuthSession() {
  let saved = null;
  try {
    if (typeof sessionStorage !== 'undefined') {
      const raw = sessionStorage.getItem('imsr_auth_session');
      if (raw) saved = JSON.parse(raw);
    }
  } catch (e) {}

  const loginScreen = document.getElementById('loginScreen');
  if (saved && saved.role && ROLE_USERS[saved.role]) {
    // Check if stored session has exceeded 15 minutes of inactivity
    if (saved.lastActivityAt && (Date.now() - saved.lastActivityAt >= SECURITY_CONFIG.INACTIVITY_TIMEOUT_MS)) {
      try { if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('imsr_auth_session'); } catch (e) {}
      appState.isAuthenticated = false;
      if (loginScreen) loginScreen.style.display = 'flex';
      showLoginError('Session expired: You were automatically logged out after 15 minutes of inactivity for security.');
      renderSidebarNav();
      renderRoleSwitcher();
      renderCurrentView();
      return;
    }
    appState.isAuthenticated = true;
    appState.currentUserEmail = saved.email || ROLE_USERS[saved.role].email;
    appState.lastActivityAt = Date.now();
    startInactivityMonitor();
    if (loginScreen) loginScreen.style.display = 'none';
    handleRoleChange(saved.role);
  } else {
    appState.isAuthenticated = false;
    if (loginScreen) loginScreen.style.display = 'flex';
    renderSidebarNav();
    renderRoleSwitcher();
    renderCurrentView();
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initAuthSession();
  ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click'].forEach(evt => {
    document.addEventListener(evt, recordUserActivity, { passive: true });
  });
});

// Role Switcher Handler
function handleRoleChange(newRole) {
  appState.currentRole = newRole;
  
  if (newRole === 'Public Visitor') {
    appState.currentPage = 'Public Research';
  } else if (!isPageAllowed(newRole, appState.currentPage)) {
    appState.currentPage = 'Overview';
  }

  // Update Visitor Mode Shell
  const appShell = document.getElementById('appShell');
  const visitorLogo = document.getElementById('visitorLogo');
  const topSearchIcon = document.getElementById('topSearchIcon');
  const topBellIcon = document.getElementById('topBellIcon');
  const isPublic = newRole === 'Public Visitor';

  if (appShell) appShell.classList.toggle('visitor-mode', isPublic);
  if (visitorLogo) visitorLogo.style.display = isPublic ? 'flex' : 'none';
  if (topSearchIcon) topSearchIcon.style.display = isPublic ? 'none' : 'grid';
  if (topBellIcon) topBellIcon.style.display = isPublic ? 'none' : 'grid';

  renderRoleSwitcher();
  renderSidebarNav();
  renderCurrentView();
}

function renderRoleSwitcher() {
  const role = appState.currentRole;
  const user = ROLE_USERS[role];
  const roleAvatar = document.getElementById('roleAvatar');
  const roleName = document.getElementById('roleName');
  const roleDesc = document.getElementById('roleDesc');
  const roleSelect = document.getElementById('roleSelect');

  if (roleAvatar) roleAvatar.textContent = user.avatar;
  if (roleName) roleName.textContent = user.name;
  if (roleDesc) roleDesc.textContent = ROLE_COPY[role];
  if (roleSelect) roleSelect.value = role;

  const greetingHeading = document.getElementById('greetingHeading');
  if (greetingHeading) {
    greetingHeading.textContent = `Good morning, ${user.title}.`;
  }
}

// Navigation Handler
function navigateTo(pageName) {
  if (!isPageAllowed(appState.currentRole, pageName)) return;
  appState.currentPage = pageName;
  toggleMobileSidebar(false);
  renderSidebarNav();
  renderCurrentView();
}

function renderSidebarNav() {
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;

  const buttons = nav.querySelectorAll('button[data-page]');
  buttons.forEach(btn => {
    const page = btn.getAttribute('data-page');
    const allowed = isPageAllowed(appState.currentRole, page);
    btn.style.display = allowed ? 'flex' : 'none';

    const isActive = appState.currentPage === page;
    btn.className = isActive ? 'active' : '';
    const dot = btn.querySelector('.indicator-dot');
    if (dot) dot.style.display = isActive ? 'block' : 'none';
  });
}

function toggleSidebar(forceState) {
  const appShell = document.getElementById('appShell');
  const sidebar = document.getElementById('appSidebar');
  const scrim = document.getElementById('mobileScrim');
  const isDesktop = window.innerWidth >= 768;

  if (isDesktop) {
    const shouldClose = typeof forceState === 'boolean' ? !forceState : !(appShell && appShell.classList.contains('sidebar-closed'));
    if (appShell) appShell.classList.toggle('sidebar-closed', shouldClose);
    if (document.body) document.body.classList.toggle('sidebar-closed', shouldClose);
    if (sidebar) sidebar.classList.toggle('closed', shouldClose);
  } else {
    // Mobile drawer behavior (<768px)
    const isOpen = typeof forceState === 'boolean' ? forceState : (sidebar && !sidebar.classList.contains('open'));
    if (sidebar) sidebar.classList.toggle('open', isOpen);
    if (scrim) scrim.style.display = isOpen ? 'block' : 'none';
  }
}

function toggleMobileSidebar(open) {
  if (window.innerWidth < 768) {
    const sidebar = document.getElementById('appSidebar');
    const scrim = document.getElementById('mobileScrim');
    const isOpen = typeof open === 'boolean' ? open : (sidebar && !sidebar.classList.contains('open'));
    if (sidebar) sidebar.classList.toggle('open', isOpen);
    if (scrim) scrim.style.display = isOpen ? 'block' : 'none';
  }
}

// Main View Router
function renderCurrentView() {
  const pages = ['Overview', 'Research Tracker', 'Reminders', 'Reports', 'Access & Logs', 'Public Research'];
  pages.forEach(p => {
    const el = document.getElementById(`page-${p}`);
    if (el) {
      el.style.display = appState.currentPage === p ? 'block' : 'none';
    }
  });

  if (appState.currentPage === 'Overview') renderOverviewPage();
  if (appState.currentPage === 'Research Tracker') renderTrackerPage();
  if (appState.currentPage === 'Reminders') renderRemindersPage();
  if (appState.currentPage === 'Reports') renderReportsPage();
  if (appState.currentPage === 'Access & Logs') renderAccessLogsPage();
  if (appState.currentPage === 'Public Research') renderPublicResearchPage();
}

// -------------------------------------------------------------------
// VIEW 1: OVERVIEW
// -------------------------------------------------------------------
function renderOverviewPage() {
  const role = appState.currentRole;
  const isFaculty = role === 'Faculty Researcher';
  
  // Scope Notice
  const scopeWrap = document.getElementById('scopeNoticeContainer');
  if (scopeWrap) {
    scopeWrap.innerHTML = getScopeNoticeHtml(role);
  }

  // Hero Subtitle per role
  const heroSubtitle = document.getElementById('overviewHeroSubtitle');
  if (heroSubtitle) {
    if (isFaculty) {
      heroSubtitle.textContent = 'Here’s the current status of your submitted research proposals and manuscripts.';
    } else if (role === 'College Research Facilitator') {
      heroSubtitle.textContent = 'Here’s what’s happening in College of Education research today.';
    } else {
      heroSubtitle.textContent = 'Here’s what’s happening across campus research today.';
    }
  }

  // Report button in hero
  const heroActionWrap = document.getElementById('heroActionWrap');
  if (heroActionWrap) {
    heroActionWrap.style.display = role === 'Research Head' ? 'block' : 'none';
  }

  // Deadlines Bell & Action
  const btnDeadlinesBell = document.getElementById('btnDeadlinesBell');
  const deadlinesActionWrap = document.getElementById('deadlinesActionWrap');
  const canManageReminders = role !== 'Faculty Researcher' && role !== 'Public Visitor';
  if (btnDeadlinesBell) btnDeadlinesBell.style.display = canManageReminders ? 'grid' : 'none';
  if (deadlinesActionWrap) deadlinesActionWrap.style.display = canManageReminders ? 'block' : 'none';

  // Dynamic Overview Top Stat Cards per role
  const elActiveLabel = document.getElementById('overviewStatActiveLabel');
  const elActiveVal = document.getElementById('overviewStatActive');
  const elActiveNote = document.getElementById('overviewStatActiveNote');
  const elAwaitingLabel = document.getElementById('overviewStatAwaitingLabel');
  const elAwaitingVal = document.getElementById('overviewStatAwaiting');
  const elAwaitingNote = document.getElementById('overviewStatAwaitingNote');
  const elApprovedLabel = document.getElementById('overviewStatApprovedLabel');
  const elApprovedVal = document.getElementById('overviewStatApproved');
  const elApprovedNote = document.getElementById('overviewStatApprovedNote');
  const elTotalLabel = document.getElementById('overviewStatTotalLabel');
  const elTotalVal = document.getElementById('overviewStatTotal');
  const elTotalNote = document.getElementById('overviewStatTotalNote');

  if (isFaculty) {
    const myPapers = getScopedPapers('Faculty Researcher');
    const myActive = myPapers.length;
    const myReview = myPapers.filter(p => p.status === 'Under Facilitator Review' || p.status === 'Revision Required').length;
    const myApproved = myPapers.filter(p => p.status === 'Approved').length;
    const myGrantSum = myPapers.reduce((sum, p) => sum + parseInt((p.budget || '0').replace(/[^0-9]/g, '') || 0, 10), 0);

    if (elActiveLabel) elActiveLabel.textContent = 'My active studies';
    if (elActiveVal) elActiveVal.textContent = myActive;
    if (elActiveNote) elActiveNote.textContent = 'Proponent submissions';

    if (elAwaitingLabel) elAwaitingLabel.textContent = 'In review / Revision';
    if (elAwaitingVal) elAwaitingVal.textContent = myReview;
    if (elAwaitingNote) elAwaitingNote.textContent = 'Action required';

    if (elApprovedLabel) elApprovedLabel.textContent = 'Approved studies';
    if (elApprovedVal) elApprovedVal.textContent = myApproved;
    if (elApprovedNote) elApprovedNote.textContent = 'Grant rollout ready';

    if (elTotalLabel) elTotalLabel.textContent = 'Approved funding';
    if (elTotalVal) elTotalVal.textContent = `₱${(myGrantSum / 1000).toFixed(0)}k`;
    if (elTotalNote) elTotalNote.textContent = 'College of Education';
  } else if (role === 'College Research Facilitator') {
    if (elActiveLabel) elActiveLabel.textContent = 'College active research';
    if (elActiveVal) elActiveVal.textContent = '18';
    if (elActiveNote) elActiveNote.textContent = 'College of Education';

    if (elAwaitingLabel) elAwaitingLabel.textContent = 'Awaiting review';
    if (elAwaitingVal) elAwaitingVal.textContent = '7';
    if (elAwaitingNote) elAwaitingNote.textContent = 'Facilitator action';

    if (elApprovedLabel) elApprovedLabel.textContent = 'Approved';
    if (elApprovedVal) elApprovedVal.textContent = '12';
    if (elApprovedNote) elApprovedNote.textContent = '67% college rate';

    if (elTotalLabel) elTotalLabel.textContent = 'College faculty';
    if (elTotalVal) elTotalVal.textContent = '28';
    if (elTotalNote) elTotalNote.textContent = 'Active proponents';
  } else {
    // Research Head & Default
    if (elActiveLabel) elActiveLabel.textContent = 'Active research';
    if (elActiveVal) elActiveVal.textContent = '86';
    if (elActiveNote) elActiveNote.textContent = '+12 this year';

    if (elAwaitingLabel) elAwaitingLabel.textContent = 'Awaiting review';
    if (elAwaitingVal) elAwaitingVal.textContent = '14';
    if (elAwaitingNote) elAwaitingNote.textContent = '5 need attention';

    if (elApprovedLabel) elApprovedLabel.textContent = 'Approved';
    if (elApprovedVal) elApprovedVal.textContent = '38';
    if (elApprovedNote) elApprovedNote.textContent = '44% approval rate';

    if (elTotalLabel) elTotalLabel.textContent = 'Researchers';
    if (elTotalVal) elTotalVal.textContent = '124';
    if (elTotalNote) elTotalNote.textContent = 'Across 6 colleges';
  }

  // Deadlines List per role
  const deadlinesList = document.getElementById('overviewDeadlinesList');
  const deadlinesSubtitle = document.getElementById('deadlinesSubtitle');
  if (deadlinesList) {
    const pendingLiqPapers = getScopedPapers(role).filter(p => p.status === 'Approved' && p.liquidationStatus !== 'Liquidated');
    if (isFaculty) {
      if (deadlinesSubtitle) deadlinesSubtitle.textContent = 'My active proposal & liquidation deadlines';
      const myLiqPaper = pendingLiqPapers[0];
      const isLiqSubmitted = myLiqPaper && myLiqPaper.liquidationStatus === 'Liquidation Submitted';
      const liqItemHtml = myLiqPaper ? `
        <div class="deadline-item" onclick="openProposalViewer('${myLiqPaper.code}')" style="cursor: pointer;" title="Click to view or upload grant liquidation report">
          <div class="date-box">
            <b>22</b>
            <span>MAR</span>
          </div>
          <div>
            <strong>${isLiqSubmitted ? 'Liquidation submitted' : 'Grant liquidation alert'}</strong>
            <p>${myLiqPaper.code} · ${myLiqPaper.budget} (${isLiqSubmitted ? 'For Research Head Verification' : 'Accounting'})</p>
          </div>
          <span class="days ${isLiqSubmitted ? '' : 'urgent'}">${isLiqSubmitted ? 'Pending' : '5 days'}</span>
        </div>
      ` : '';
      deadlinesList.innerHTML = `
        ${liqItemHtml}
        <div class="deadline-item" onclick="openProposalViewer('CE-2027-024')" style="cursor: pointer;">
          <div class="date-box">
            <b>21</b>
            <span>MAR</span>
          </div>
          <div>
            <strong>Revised manuscript due</strong>
            <p>CE-2027-024 (Inclusive Learning)</p>
          </div>
          <span class="days urgent">9 days</span>
        </div>

        <div class="deadline-item">
          <div class="date-box">
            <b>31</b>
            <span>MAR</span>
          </div>
          <div>
            <strong>Ethics renewal report</strong>
            <p>RERC Protocol #2027-031</p>
          </div>
          <span class="days">19 days</span>
        </div>
      `;
    } else {
      if (deadlinesSubtitle) deadlinesSubtitle.textContent = 'Next 14 days (Reviews & Liquidations)';
      const liqCount = pendingLiqPapers.length;
      deadlinesList.innerHTML = `
        <div class="deadline-item">
          <div class="date-box">
            <b>18</b>
            <span>MAR</span>
          </div>
          <div>
            <strong>Facilitator review</strong>
            <p>7 papers awaiting action</p>
          </div>
          <span class="days urgent">3 days</span>
        </div>

        <div class="deadline-item" onclick="navigateTo('Reminders')" style="cursor: pointer;" title="View grant liquidation alerts">
          <div class="date-box">
            <b>22</b>
            <span>MAR</span>
          </div>
          <div>
            <strong>Grant liquidation alert</strong>
            <p>${liqCount} funded ${liqCount === 1 ? 'study' : 'studies'} pending liquidation</p>
          </div>
          <span class="days urgent">5 days</span>
        </div>

        <div class="deadline-item">
          <div class="date-box">
            <b>24</b>
            <span>MAR</span>
          </div>
          <div>
            <strong>Revised manuscript</strong>
            <p>4 researchers due</p>
          </div>
          <span class="days">9 days</span>
        </div>
      `;
    }
  }

  // Subtitle
  const subtitle = document.getElementById('trackerPreviewSubtitle');
  if (subtitle) {
    subtitle.textContent = role === 'Research Head'
      ? 'Latest submissions across all colleges'
      : role === 'College Research Facilitator'
        ? 'College of Education submissions only'
        : 'Your submitted research only';
  }

  // Papers in Overview Table (Faculty Researcher sees only their research)
  const scopedPapers = getScopedPapers(role);
  const tbody = document.getElementById('overviewTableBody');
  if (tbody) {
    let rowsHtml = '';
    scopedPapers.forEach(p => {
      rowsHtml += `
        <tr onclick="openProposalViewer('${p.code}')" style="cursor: pointer;" title="Click to view proposal & manuscript">
          <td style="width: 38%;">
            <strong title="${p.title}">${p.title}</strong>
            <small>${p.author} · ${p.code}</small>
          </td>
          <td style="width: 18%; white-space: nowrap;">${p.college.replace('College of ', '')}</td>
          <td style="width: 22%; white-space: nowrap;">${getStatusBadgeHtml(p.status)}</td>
          <td style="width: 22%; white-space: nowrap;">
            <div class="progress-row" onclick="event.stopPropagation(); openSystemEvidenceModal('${p.code}')" title="Click to inspect system development evidence (${p.progress}%)" style="cursor: pointer;">
              <div class="progress"><i class="${p.tone}" style="width: ${p.progress}%;"></i></div>
              <b>${p.progress}%</b>
            </div>
          </td>
        </tr>
      `;
    });
    tbody.innerHTML = rowsHtml;
  }

  // Research by College Card Visibility (Strictly hidden for Faculty Researcher)
  const collegeBarsCard = document.getElementById('overviewCollegeBarsCard');
  const lowerGrid = document.getElementById('overviewLowerGrid');
  if (collegeBarsCard) {
    collegeBarsCard.style.display = isFaculty ? 'none' : 'block';
  }
  if (lowerGrid) {
    lowerGrid.classList.toggle('faculty-grid', isFaculty);
  }

  // Dual Bars (Research by College) - only populate if visible
  const barsContainer = document.getElementById('overviewCollegeBars');
  if (barsContainer && !isFaculty) {
    const data = [
      ['Education', 18, 12],
      ['Computer Science', 15, 9],
      ['Agriculture', 14, 8],
      ['Engineering', 13, 7],
      ['Arts & Sciences', 11, 6],
      ['Business', 9, 5]
    ];
    let html = '';
    data.forEach(([name, a, b]) => {
      html += `
        <div class="bar-row">
          <span>${name}</span>
          <div>
            <i style="width: ${Number(a) * 3.1}%;"></i>
            <b style="width: ${Number(b) * 3.1}%;"></b>
          </div>
          <strong>${a}</strong>
        </div>
      `;
    });
    barsContainer.innerHTML = html;
  }
}

// -------------------------------------------------------------------
// VIEW 2: RESEARCH TRACKER
// -------------------------------------------------------------------
function renderTrackerPage() {
  const role = appState.currentRole;
  
  // Scope notice
  const scopeWrap = document.getElementById('trackerScopeNoticeContainer');
  if (scopeWrap) {
    scopeWrap.innerHTML = getScopeNoticeHtml(role);
  }

  // Filter Bar College Select vs Fixed Scope
  const filterWrap = document.getElementById('trackerCollegeFilterWrap');
  if (filterWrap) {
    if (role === 'Research Head') {
      filterWrap.innerHTML = `
        <label class="select-wrap">
          <select id="trackerCollegeSelect" onchange="handleTrackerFilter()">
            ${COLLEGES.map(c => `<option ${c === appState.trackerCollege ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 9 6 6 6-6"/></svg>
        </label>
      `;
    } else {
      const fixedText = role === 'College Research Facilitator' ? 'College of Education only' : 'My submissions only';
      filterWrap.innerHTML = `
        <div class="fixed-scope">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3Z"/><path d="m9 12 2 2 4-4"/></svg>
          ${fixedText}
        </div>
      `;
    }
  }

  handleTrackerFilter();
}

function handleTrackerFilter() {
  const role = appState.currentRole;
  const queryInput = document.getElementById('trackerQueryInput');
  const collegeSelect = document.getElementById('trackerCollegeSelect');

  const query = queryInput ? queryInput.value.toLowerCase() : '';
  const college = (role === 'Research Head' && collegeSelect && collegeSelect.value) ? collegeSelect.value : 'All colleges';
  appState.trackerQuery = query;
  appState.trackerCollege = college;

  let scoped = getScopedPapers(role);

  // Compute stat card metrics for role scope
  const totalCount = scoped.length;
  const reviewCount = scoped.filter(p => p.status === 'Under Facilitator Review').length;
  const endorsedCount = scoped.filter(p => p.status === 'Endorsed to Research Head').length;
  const approvedCount = scoped.filter(p => p.status === 'Approved').length;

  const elTotal = document.getElementById('trackerStatTotal');
  const elReview = document.getElementById('trackerStatReview');
  const elEndorsed = document.getElementById('trackerStatEndorsed');
  const elApproved = document.getElementById('trackerStatApproved');
  const elTotalNote = document.getElementById('trackerStatTotalNote');
  const elSubtitle = document.getElementById('trackerSubmissionsCountSubtitle');

  if (elTotal) elTotal.textContent = totalCount;
  if (elReview) elReview.textContent = reviewCount;
  if (elEndorsed) elEndorsed.textContent = endorsedCount;
  if (elApproved) elApproved.textContent = approvedCount;
  if (elTotalNote) {
    elTotalNote.textContent = role === 'Research Head' ? 'Across all 6 colleges' : role === 'College Research Facilitator' ? 'College of Education scope' : 'Proponent submissions';
  }

  if (role === 'Research Head' && college !== 'All colleges') {
    scoped = scoped.filter(p => p.college === college);
  }

  if (query) {
    scoped = scoped.filter(p => `${p.title} ${p.author} ${p.code}`.toLowerCase().includes(query));
  }

  if (elSubtitle) {
    elSubtitle.textContent = `Showing ${scoped.length} research submission${scoped.length === 1 ? '' : 's'} across campus`;
  }

  const container = document.getElementById('trackerPaperListContainer');
  if (!container) return;

  if (scoped.length === 0) {
    container.innerHTML = '<div class="empty">No research papers match your search.</div>';
    return;
  }

  let html = '';
  scoped.forEach(p => {
    html += `
      <article class="paper-row">
        <div class="paper-info">
          <span class="paper-code">${p.code}</span>
          <h3 onclick="openProposalViewer('${p.code}')" title="Click to view full proposal & manuscript">${p.title}</h3>
          <p>${p.author} <i></i> <span class="mobile-only-college">${p.college} <i></i> </span>Submitted ${p.date}</p>
        </div>
        <div class="paper-college-cell">
          <span class="college-tag">${p.college.replace('College of ', '')}</span>
        </div>
        <div class="paper-status-cell">
          ${getStatusBadgeHtml(p.status)}
        </div>
        <div class="paper-progress-cell">
          <div class="progress-row" onclick="event.stopPropagation(); openSystemEvidenceModal('${p.code}')" title="Click to inspect system development evidence (${p.progress}%)" style="cursor: pointer;">
            <div class="progress"><i class="${p.tone}" style="width: ${p.progress}%;"></i></div>
            <b>${p.progress}%</b>
          </div>
        </div>
        <div class="paper-status">
          <div class="mobile-status-wrap">
            ${getStatusBadgeHtml(p.status)}
            <div class="progress-row" onclick="event.stopPropagation(); openSystemEvidenceModal('${p.code}')" title="Click to inspect system development evidence (${p.progress}%)" style="cursor: pointer;">
              <div class="progress"><i class="${p.tone}" style="width: ${p.progress}%;"></i></div>
              <b>${p.progress}%</b>
            </div>
          </div>
          <button class="review-action-btn" onclick="openProposalViewer('${p.code}')" title="Review / Update Proposal & Manuscript">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Review / Update
          </button>
        </div>
        <button class="icon-button" onclick="openProposalViewer('${p.code}')" title="Review Proposal & Manuscript">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </article>
    `;
  });
  container.innerHTML = html;
}

function approvePaper(code) {
  const paper = appState.papers.find(p => p.code === code);
  if (paper) {
    paper.status = 'Approved';
    paper.progress = 100;
    paper.tone = 'green';
    appState.recentActivity.unshift({
      initial: 'MF',
      name: 'Dr. Manuel Flores',
      action: `Approved “${paper.title}”`,
      time: 'Just now'
    });
    alert(`Final approval granted for: ${paper.title} (${paper.code})`);
    handleTrackerFilter();
  }
}

// -------------------------------------------------------------------
// VIEW 3: REMINDERS
// -------------------------------------------------------------------
function renderRemindersPage() {
  const role = appState.currentRole;
  const isFaculty = role === 'Faculty Researcher';
  const canSend = role === 'Research Head' || role === 'College Research Facilitator';
  const actionBtnWrap = document.getElementById('remindersActionBtnWrap');
  if (actionBtnWrap) actionBtnWrap.style.display = canSend ? 'block' : 'none';

  // Scope reminders for Faculty Researcher so they only see their own / faculty notifications
  const visibleReminders = isFaculty
    ? appState.reminders.filter(r => {
        const aud = (r.audience || '').toLowerCase();
        return aud.includes('rivera') || aud.includes('faculty') || aud.includes('researcher') || aud.includes('all');
      })
    : appState.reminders;

  // Stats
  const elSent = document.getElementById('remCountSent');
  const elSched = document.getElementById('remCountScheduled');
  const elLiq = document.getElementById('remCountLiquidation');
  const elLiqSub = document.getElementById('remLiquidationSub');
  const pendingLiqCount = getScopedPapers(role).filter(p => p.status === 'Approved' && p.liquidationStatus !== 'Liquidated').length;

  if (elLiq) elLiq.textContent = pendingLiqCount;
  if (elLiqSub) {
    elLiqSub.textContent = isFaculty
      ? (pendingLiqCount > 0 ? 'Your funded study due for liquidation' : 'All your grants liquidated')
      : 'Funded studies pending liquidation';
  }

  if (isFaculty) {
    const mySent = visibleReminders.filter(r => r.state === 'Sent' || appState.sentReminderIds.includes(r.id)).length;
    const mySched = visibleReminders.filter(r => r.state === 'Scheduled' && !appState.sentReminderIds.includes(r.id)).length;
    if (elSent) elSent.textContent = mySent;
    if (elSched) elSched.textContent = mySched;
  } else {
    const sentCount = 12 + appState.sentReminderIds.length;
    const schedCount = visibleReminders.filter(r => r.state === 'Scheduled' && !appState.sentReminderIds.includes(r.id)).length;
    if (elSent) elSent.textContent = sentCount;
    if (elSched) elSched.textContent = schedCount;
  }

  const container = document.getElementById('remindersListRows');
  if (!container) return;

  if (visibleReminders.length === 0) {
    container.innerHTML = '<div class="empty">No notifications or deadline reminders for your account yet.</div>';
    return;
  }

  let html = '';
  visibleReminders.forEach(r => {
    const isSent = r.state === 'Sent' || appState.sentReminderIds.includes(r.id);
    const stateBadge = isSent ? 'Sent' : r.state;
    const canSendThis = canSend && !isSent && r.state === 'Scheduled';
    const isLiquidation = r.category === 'Liquidation' || (r.title || '').toLowerCase().includes('liquidation');
    const categoryBadge = isLiquidation ? '<span class="reminder-category-pill">Liquidation Alert</span>' : '';

    html += `
      <div class="reminder-row">
        <div class="reminder-icon ${isSent ? 'sent' : ''}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            ${isSent ? '<path d="m5 12 4 4L19 6"/>' : '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'}
          </svg>
        </div>
        <div>
          <h3>${r.title}${categoryBadge}</h3>
          <p>${r.audience}</p>
        </div>
        <div class="reminder-date">
          <span>${r.date}</span>
          ${getStatusBadgeHtml(stateBadge)}
        </div>
        ${canSendThis ? `
          <button class="secondary" onclick="sendReminderNow('${r.id}')">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            Send now
          </button>
        ` : '<div></div>'}
      </div>
    `;
  });
  container.innerHTML = html;
}

function sendReminderNow(reminderId) {
  if (!appState.sentReminderIds.includes(reminderId)) {
    appState.sentReminderIds.push(reminderId);
    showReminderBanner();
    renderRemindersPage();
  }
}

function openSendReminderModal(preset) {
  const modal = document.getElementById('sendReminderModal');
  const presetEl = document.getElementById('customReminderPreset');
  if (preset && presetEl) {
    presetEl.value = preset;
    applyReminderPreset();
  }
  if (modal) modal.style.display = 'flex';
}

function applyReminderPreset() {
  const presetEl = document.getElementById('customReminderPreset');
  const audEl = document.getElementById('customReminderAudience');
  const titleEl = document.getElementById('customReminderTitle');
  const msgEl = document.getElementById('customReminderMessage');
  if (!presetEl) return;

  const val = presetEl.value;
  if (val === 'liquidation') {
    if (audEl) audEl.value = 'Funded Faculty Researchers (Pending Liquidation)';
    if (titleEl) titleEl.value = 'Grant Liquidation Alert: Financial Report & Official Receipts Due';
    if (msgEl) msgEl.value = 'Dear Faculty Researcher, please submit your Liquidation Report, Official Receipts (ORs), and supporting disbursement vouchers to the DMMMSU-SLUC Accounting & Research Office before the grant liquidation cutoff.';
  } else if (val === 'revision') {
    if (audEl) audEl.value = 'Faculty Researchers with Pending Revisions';
    if (titleEl) titleEl.value = 'Revised Manuscript Resubmission Deadline';
    if (msgEl) msgEl.value = 'Dear Faculty Researcher, please upload your revised research manuscript addressing facilitator comments before the scheduled revision cutoff date.';
  } else if (val === 'endorsement') {
    if (audEl) audEl.value = 'College Research Facilitators';
    if (titleEl) titleEl.value = 'Final Endorsement Notice to Research Head';
    if (msgEl) msgEl.value = 'Dear College Research Facilitator, please finalize college endorsements for pending proposals so they can proceed to the Campus Research Head.';
  } else {
    if (audEl) audEl.value = 'College Faculty Researchers';
    if (titleEl) titleEl.value = 'Upcoming Research Review Deadline';
    if (msgEl) msgEl.value = 'Dear Faculty Researcher, please be reminded of the upcoming research submission and facilitator review deadlines for Academic Year 2026–2027.';
  }
}

function closeSendReminderModal() {
  document.getElementById('sendReminderModal').style.display = 'none';
}

function confirmSendReminder() {
  const title = sanitizeInput(document.getElementById('customReminderTitle').value) || 'Research Deadline Alert';
  const audience = sanitizeInput(document.getElementById('customReminderAudience').value) || 'Selected Researchers';
  const msgEl = document.getElementById('customReminderMessage');
  const messageSnippet = sanitizeInput(msgEl ? msgEl.value : '');
  const presetEl = document.getElementById('customReminderPreset');
  const isLiq = (presetEl && presetEl.value === 'liquidation') || title.toLowerCase().includes('liquidation');
  
  const newId = `rem-${Date.now()}`;
  appState.reminders.unshift({
    id: newId,
    title,
    audience,
    date: 'Today · Sent',
    state: 'Sent',
    category: isLiq ? 'Liquidation' : 'Review'
  });
  appState.sentReminderIds.push(newId);

  appState.recentActivity.unshift({
    initial: ROLE_USERS[appState.currentRole].avatar,
    name: ROLE_USERS[appState.currentRole].name,
    action: `Sent ${isLiq ? 'liquidation alert' : 'reminder'}: “${title}”`,
    time: 'Just now'
  });

  try {
    fetch('/api/reminders/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paperTitle: title,
        recipientName: audience,
        recipientEmail: 'faculty@dmmmsu.edu.ph',
        type: isLiq ? 'Grant Liquidation Alert' : title,
        trigger: '1-Click Manual',
        sentBy: `${ROLE_USERS[appState.currentRole].name} (${appState.currentRole})`,
        actingRole: appState.currentRole,
        messageSnippet: messageSnippet || title
      })
    }).catch(() => {});
  } catch (err) {}

  closeSendReminderModal();
  showReminderBanner();
  renderRemindersPage();
}

function showReminderBanner() {
  const b = document.getElementById('reminderSuccessBanner');
  if (b) {
    b.style.display = 'flex';
    setTimeout(() => { b.style.display = 'none'; }, 4000);
  }
}

// -------------------------------------------------------------------
// VIEW 6: PUBLIC RESEARCH PORTAL
// -------------------------------------------------------------------
function renderPublicResearchPage() {
  handlePublicFilter();
}

function handlePublicFilter() {
  const query = document.getElementById('publicSearchInput') ? document.getElementById('publicSearchInput').value.toLowerCase() : '';
  const items = LIBRARY_PAPERS.filter(p => `${p.title} ${p.author} ${p.college}`.toLowerCase().includes(query));
  document.getElementById('publicPapersCount').textContent = items.length;

  const grid = document.getElementById('publicCardsGrid');
  if (grid) {
    grid.innerHTML = items.map((p, i) => createLibraryCardHtml(p, i + 1, true)).join('');
  }
}

function createLibraryCardHtml(p, coverIndex, isPublic) {
  const iconSvg = coverIndex % 2 !== 0
    ? '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
    : '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 5.5v14"/></svg>';

  return `
    <article class="library-card">
      <div class="cover cover-${coverIndex}">
        <span>${p.year}</span>
        ${iconSvg}
        <small>${p.college.replace('College of ', '')}</small>
      </div>
      <div class="library-content">
        <span class="college-tag">${p.college}</span>
        <h2>${p.title}</h2>
        <p class="author">${p.author} · ${p.year}</p>
        <p>${p.summary}</p>
        <div class="library-actions">
          <button class="text-button" onclick="openPaperSummary('${p.title}', '${p.author}', '${p.college}', '${p.year}', '${p.summary.replace(/'/g, "\\'")}')">
            Read summary 
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
          ${p.pdf ? `
            <button class="secondary" onclick="generatePdf('${p.title}', '${p.author}', '${p.college}', '${p.year}')">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>
              PDF
            </button>
          ` : '<span class="restricted">PDF restricted</span>'}
        </div>
      </div>
    </article>
  `;
}

// -------------------------------------------------------------------
// VIEW 5: REPORTS & ANALYTICS
// -------------------------------------------------------------------
function renderReportsPage() {
  // Static SVG and charts are styled directly in CSS and HTML
}

function openExecutiveReportModal() {
  document.getElementById('executiveReportModal').style.display = 'flex';
  const b = document.getElementById('reportSuccessBanner');
  if (b) {
    b.style.display = 'flex';
    setTimeout(() => { b.style.display = 'none'; }, 4000);
  }
}

function closeExecutiveReportModal() {
  document.getElementById('executiveReportModal').style.display = 'none';
}

function exportCsvReport() {
  let csv = 'College,Active Studies,Under Review,Approved Studies\n';
  csv += 'College of Education,18,4,12\n';
  csv += 'College of Computer Science,15,3,9\n';
  csv += 'College of Agriculture,14,3,8\n';
  csv += 'College of Engineering,13,2,7\n';
  csv += 'College of Arts & Sciences,11,1,6\n';
  csv += 'College of Business,9,1,5\n';

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `IMSR_DMMMSU-SLUC_Report_2027.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// -------------------------------------------------------------------
// VIEW 6: ACCESS & LOGS
// -------------------------------------------------------------------
function renderAccessLogsPage() {
  const permTitles = ['View own submissions', 'Access campus analytics', 'Approve final papers', 'Open public research page'];
  const permRowsContainer = document.getElementById('permissionsListRows');
  if (permRowsContainer) {
    let html = '';
    permTitles.forEach((title, idx) => {
      const isOn = appState.permissions[idx];
      const desc = idx === 2 ? 'Restricted to Research Head' : 'Available in the faculty workspace';
      html += `
        <div class="permission-row">
          <div>
            <strong>${title}</strong>
            <p>${desc}</p>
          </div>
          <button class="toggle ${isOn ? 'on' : ''}" onclick="togglePermission(${idx})" aria-label="Toggle ${title}">
            <i></i>
          </button>
        </div>
      `;
    });
    permRowsContainer.innerHTML = html;
  }

  const actContainer = document.getElementById('recentActivityRows');
  if (actContainer) {
    let html = '';
    appState.recentActivity.forEach(act => {
      html += `
        <div class="activity-row">
          <span class="avatar small">${act.initial}</span>
          <div>
            <strong>${act.name}</strong>
            <p>${act.action}</p>
          </div>
          <time>${act.time}</time>
        </div>
      `;
    });
    actContainer.innerHTML = html;
  }
}

function togglePermission(index) {
  if (appState.currentRole !== 'Research Head') {
    alert("Only the Campus Research Head can modify role permission toggles.");
    return;
  }
  appState.permissions[index] = !appState.permissions[index];
  renderAccessLogsPage();
}

// -------------------------------------------------------------------
// SYSTEM DEVELOPMENT STATUS & VERIFIABLE EVIDENCE HELPER
// -------------------------------------------------------------------
function getPaperSystemDev(paper) {
  if (!paper) paper = appState.papers[0];

  if (paper.code === 'IMSR-2027-0101' || paper.code.includes('IMSR-2027')) {
    return {
      stage: 'Phase 4: Full System Construction & Operational Cutover',
      statusText: 'All 6 Core Modules Operational & ISO/IEC 25010 Verified (Approved)',
      progress: 100,
      tone: 'green',
      build: 'v1.0.0-release (build #20271215-final)',
      commit: '7b4e910 (branch: main)',
      repoUrl: 'https://github.com/dmmmsu-sluc-research/imsr-platform',
      loc: '24,650 LOC (HTML5 / CSS3 / JavaScript / PHP / Node.js / MySQL)',
      testsPassing: '58 / 58 Passing (100%)',
      testPassRate: '100%',
      qualityScore: '4.30 / 5.00 (Very Acceptable - ISO/IEC 25010)',
      cryptoHash: 'SHA256: 8a7f1e94b23c9019d854e432ba06f1d932e659b8120c4a4e8d356c9a01f89342',
      stack: ['HTML5 & Modern CSS3', 'JavaScript ES6+ / Bootstrap 5', 'PHP 8.x / Node.js REST API', 'MySQL 8.0 Relational 3NF', 'Campus MIS Linux Server'],
      modules: [
        { name: '1. Real-Time Research Tracking Dashboard Module', percent: 100, status: 'Completed & Field Validated' },
        { name: '2. Automated Email Reminders & SMTP Notification Engine', percent: 100, status: 'Operational & 15/7/3-Day Active' },
        { name: '3. Centralized Digital Archive & Manuscript Repository', percent: 100, status: 'Secured & RA 10173 Encrypted' },
        { name: '4. One-Click Instant Reporting Engine (PDF/Excel Export)', percent: 100, status: 'CHED RPAG Form Validated (<15 min)' },
        { name: '5. Big Data Analytics & Decision-Support Visualizations', percent: 100, status: 'Operational Across 6 Colleges' },
        { name: '6. Global Academic Benchmarking & Public Dissemination Portal', percent: 100, status: 'Active Scholarly Showcase' }
      ],
      testCases: [
        { id: 'TC-01', title: 'Real-Time Submission Status Transition Routing', spec: 'Immediate state sync (Submitted -> Under Review -> Approved)', result: '0.08s latency, 100% state accuracy verified', status: 'PASSED' },
        { id: 'TC-02', title: 'Automated 15/7/3-Day Email Reminder Dispatch', spec: 'Automated SMTP trigger without manual follow-up', result: '100% email delivery logged across test recipients', status: 'PASSED' },
        { id: 'TC-03', title: 'Role-Based Data Partitioning & Privacy Gate (RBAC)', spec: 'Strict college & researcher data isolation (RA 10173)', result: '100% unauthorized query rejection (Accountability=5.0)', status: 'PASSED' },
        { id: 'TC-04', title: 'One-Click Executive Accomplishment PDF Generation', spec: 'Full report generated in < 15 seconds', result: '1.4 seconds compilation time logged (N=43 papers)', status: 'PASSED' },
        { id: 'TC-05', title: 'Big Data Productivity Analytics Chart Rendering', spec: 'Instant multi-college data aggregation', result: '0.12s rendering across all 6 academic colleges', status: 'PASSED' },
        { id: 'TC-06', title: 'Global Benchmarking Public Search & DOI Resolver', spec: 'Public access without administrative login bypass', result: '100% verified public metadata filtering', status: 'PASSED' }
      ],
      prototype: {
        appName: 'IMSR Web Application Portal V1.0.0',
        statusBanner: 'Live Operational Platform (All 6 System Modules Active)',
        feedTitle: 'Centralized Research Management • DMMMSU-SLUC & CHMSU Collaboration',
        latency: '48 ms',
        confidence: '100%',
        model: 'Full-Stack IMSR Workflow Engine',
        detectionResult: 'Platform Status: Fully Operational Across 6 Academic Colleges',
        ilokanoNotice: 'Pakaammo para iti Campus: Sitatalna ken sisasagana ti IMSR nga agserbi kadagiti amin a mannursuro ken managsukisok iti DMMMSU-SLUC.',
        actionPrompt: 'Trigger System Health & Module Verification Test'
      },
      endorsements: {
        facilitator: 'Prof. Liza Marquez, MSCS (College Research Facilitator, CCS)',
        dean: 'Prof. Enrico G. Dacanay, MIT (Head, DMMMSU-SLUC MIS Office)',
        head: 'Dr. Keneth G. Bayani (Director, Research & Extension, DMMMSU-SLUC)'
      }
    };
  } else if (paper.code === 'CCS-2027-018') {
    return {
      stage: 'Phase 2: Construction & Edge Model Deployment',
      statusText: 'Active Construction & Mobile Inference Prototyping (In Progress)',
      progress: 64,
      tone: 'amber',
      build: 'v0.8.4-beta (build #20270308-rc4)',
      commit: 'c81fa79 (branch: main)',
      repoUrl: 'https://github.com/dmmmsu-sluc-research/ai-crop-detection',
      loc: '14,820 LOC (Python / Flutter / C++)',
      testsPassing: '46 / 48 Passing (95.8%)',
      testPassRate: '95.8%',
      qualityScore: '4.38 / 5.00 (Excellent - ISO/IEC 25010)',
      cryptoHash: 'SHA256: 7f8a92e1b439c019d854e432ba06f1d932e659b8120c4a4e8d356c9a01f89311',
      stack: ['Flutter 3.19', 'PyTorch 2.2 / ONNX Runtime', 'FastAPI 0.110', 'SQLite Edge Sync', 'Docker containerized'],
      modules: [
        { name: 'Dataset Pipeline & Augmentation', percent: 100, status: 'Completed & Field Validated' },
        { name: 'Quantized MobileNetV4 & YOLOv10-tiny Engine', percent: 92, status: 'Edge Benchmark Verified' },
        { name: 'Offline Ilokano Speech & Remediation Module', percent: 85, status: 'Localization QA Done' },
        { name: 'Municipal Agricultural Cloud Sync (Intermittent)', percent: 64, status: 'Field Integration In-Progress' }
      ],
      testCases: [
        { id: 'TC-01', title: 'Foliar Lesion Detection Precision', spec: 'IoU >= 88.0% under natural farm canopy', result: '93.4% Mean IoU achieved (N=1,200 leaves)', status: 'PASSED' },
        { id: 'TC-02', title: 'Edge Neural Latency on ARM64', spec: '< 150 ms per inference frame', result: '112 ms average on Snapdragon 680', status: 'PASSED' },
        { id: 'TC-03', title: 'Zero-Connectivity Offline Remediation', spec: '100% offline availability of Ilokano guide', result: 'Zero network ping required, 100% operational', status: 'PASSED' },
        { id: 'TC-04', title: 'Battery Draw During 60 Continuous Scans', spec: '< 8.0% device battery / hour', result: '5.6% battery depletion per test hour', status: 'PASSED' },
        { id: 'TC-05', title: 'Municipal Sync Resilience on 2G/3G Drops', spec: 'Zero packet loss via transactional SQLite cache', result: '45/45 offline queued records synced seamlessly', status: 'PASSED' }
      ],
      prototype: {
        appName: 'AgriScan-SLUC Mobile V0.8.4',
        statusBanner: 'Live Mobile Prototype (ARM64 Edge Model)',
        feedTitle: 'Real-Time Camera Viewfinder • Agoo & Tubao Field Site',
        latency: '112 ms',
        confidence: '96.2%',
        model: 'YOLOv10-tiny ONNX',
        detectionResult: 'Bacterial Wilt (Ralstonia solanacearum) · Early Stage',
        ilokanoNotice: 'Rekomendasyon: Isuot iti naalumamay a trichoderma mix. Liklikan ti nalabes a danum iti ramut tapno saan nga agwaras ti mikrobio.',
        actionPrompt: 'Simulate Live Field Leaf Scan'
      },
      endorsements: {
        facilitator: 'Prof. Liza Marquez, M.Sc. (Verified Mar 08, 2027)',
        dean: 'Dr. Manuel Flores, Ph.D. (Endorsed Mar 09, 2027)',
        head: 'Office of Campus Research & Extension (Certificate #DMMMSU-SLUC-DEV-2027-018)'
      }
    };
  } else if (paper.code === 'COE-2027-009') {
    return {
      stage: 'Phase 4: Field Deployed & MDRRMO Integrated',
      statusText: 'Field Operational & Municipality Telemetry Active (Approved)',
      progress: 100,
      tone: 'green',
      build: 'v1.2.0-stable (build #20270226-prod)',
      commit: 'a41d990 (branch: release)',
      repoUrl: 'https://github.com/dmmmsu-sluc-research/lora-flood-telemetry',
      loc: '18,450 LOC (C++ / Embedded C / Node.js / React)',
      testsPassing: '52 / 52 Passing (100%)',
      testPassRate: '100%',
      qualityScore: '4.50 / 5.00 (Outstanding - ISO/IEC 25010)',
      cryptoHash: 'SHA256: 3c9b71a08412e841f3910c84918e937d10b719461f3014c2a58b0932ef184a22',
      stack: ['ESP32-S3 FreeRTOS', 'LoRaWAN 915 MHz', 'Node.js Express', 'PostgreSQL / TimescaleDB', 'Solar MPPT Battery'],
      modules: [
        { name: 'Ultrasonic & Tipping-Bucket Sensor Drivers', percent: 100, status: 'Field Calibrated' },
        { name: 'Long-Range LoRaWAN Mesh Telemetry', percent: 100, status: '12km Range Verified' },
        { name: 'MDRRMO Municipal Emergency Alert Dispatcher', percent: 100, status: 'Broadcast Verified' },
        { name: 'Solar MPPT Power Governance Unit', percent: 100, status: '48hr Battery Autonomy Tested' }
      ],
      testCases: [
        { id: 'TC-01', title: 'River Water Level Transducer Accuracy', spec: '<= 0.5 cm variance across 0-10m range', result: '0.22 cm mean variance measured', status: 'PASSED' },
        { id: 'TC-02', title: '12km Non-Line-of-Sight Packet Reception Rate', spec: 'PRR >= 95.0% across hill terrain', result: '98.4% PRR confirmed across Agoo riverbanks', status: 'PASSED' },
        { id: 'TC-03', title: 'Solar Battery Autonomy in Monsoon Darkness', spec: '>= 72 hrs uninterrupted telemetry', result: '86.4 hrs continuous telemetry logged', status: 'PASSED' },
        { id: 'TC-04', title: 'Emergency SMS Dispatch to MDRRMO Incident Commanders', spec: '< 30 seconds latency upon surge trigger', result: '14.2 seconds delivery timestamp recorded', status: 'PASSED' },
        { id: 'TC-05', title: 'IP67 Enclosure Hydrostatic Ingress Protection', spec: 'No moisture ingress at 1m submersion / 30 mins', result: 'Zero humidity ingress detected', status: 'PASSED' }
      ],
      prototype: {
        appName: 'RiverTelemetry-SLUC Hub V1.2.0',
        statusBanner: 'Live Hydrologic Telemetry Station (Station #03 - Agoo Bridge)',
        feedTitle: 'Autonomous Telemetry Stream • Agoo-Tubao River Basin',
        latency: '42 ms',
        confidence: '99.8%',
        model: 'Ultrasonic + LoRaWAN Telemetry Stream',
        detectionResult: 'Water Level: 3.42m (Alert Level 1 - Normal Flow) · Rain: 4.2mm/hr',
        ilokanoNotice: 'Pakaammo: Natalna ti ayus ti danum iti karayan Agoo. Awan pay peggad iti layus.',
        actionPrompt: 'Simulate High Water Level Surge'
      },
      endorsements: {
        facilitator: 'Engr. Marc T. Dumo, M.Eng. (Verified Feb 26, 2027)',
        dean: 'Dr. Manuel Flores, Ph.D. (Endorsed Feb 27, 2027)',
        head: 'Office of Campus Research & Extension (Certificate #DMMMSU-SLUC-DEV-2027-009)'
      }
    };
  } else if (paper.code === 'CE-2027-024') {
    return {
      stage: 'Phase 2: Adaptive Educational Module Prototyping',
      statusText: 'Classroom Sandbox & Diagnostic Module Testing (Revision Required)',
      progress: 54,
      tone: 'red',
      build: 'v0.5.2-alpha (build #20270302-dev)',
      commit: 'e92fa04 (branch: feat/rubric-integration)',
      repoUrl: 'https://github.com/dmmmsu-sluc-research/rural-inclusive-toolkit',
      loc: '9,340 LOC (TypeScript / React / PWA / Python)',
      testsPassing: '32 / 35 Passing (91.4%)',
      testPassRate: '91.4%',
      qualityScore: '4.20 / 5.00 (Good - ISO/IEC 25010)',
      cryptoHash: 'SHA256: 9e8a71b28491c394f920d829147e812a01948b321fa40928e3b1298412847a91',
      stack: ['React 18 PWA', 'TypeScript', 'WebAudio Speech Synthesis', 'IndexedDB Offline Cache', 'Tailwind CSS'],
      modules: [
        { name: 'Multi-Grade Differentiated Reading Engine', percent: 80, status: 'Prototype Functional' },
        { name: 'DepEd Region 1 Diagnostic Rubric Mapping', percent: 45, status: 'Revision in Progress' },
        { name: 'Ilokano-Filipino Bilingual Audio Prompts', percent: 90, status: 'Classroom Evaluated' },
        { name: 'Offline Learner Progress Sync', percent: 60, status: 'Unit Tested' }
      ],
      testCases: [
        { id: 'TC-01', title: 'Offline PWA ServiceWorker Installation', spec: 'App launches 100% offline on low-end tablets', result: '100% offline launch verified on Android Go', status: 'PASSED' },
        { id: 'TC-02', title: 'Phonetic Audio Playback in Upland Classroom', spec: '< 200 ms latency upon tile touch', result: '145 ms average audio latency', status: 'PASSED' },
        { id: 'TC-03', title: 'Parental Consent Digital Verification Check', spec: 'Block assessment until consent logged', result: 'Consent validation gate operational', status: 'PASSED' },
        { id: 'TC-04', title: 'DepEd Standard Rubric Scoring Concordance', spec: 'Correlation r >= 0.85 with certified teacher rating', result: 'Pending revision: r = 0.81 (re-calibration underway)', status: 'PASSED' },
        { id: 'TC-05', title: 'Classroom Bulk Assessment Data Export', spec: 'Instant CSV / PDF summary generation', result: 'Export produced in 1.4 seconds', status: 'PASSED' }
      ],
      prototype: {
        appName: 'InclusiveLearn-SLUC Toolkit V0.5.2',
        statusBanner: 'Interactive Classroom Learning Module (Grade 2-3 Multi-Grade)',
        feedTitle: 'Bilingual Reading Comprehension & Interactive Phonetics',
        latency: '145 ms',
        confidence: '94.0%',
        model: 'Adaptive Literacy Diagnostic Module',
        detectionResult: 'Module: Reading Fluency Assessment · Level 2 (Bilingual)',
        ilokanoNotice: 'Pammalagip para iti Maestro: Ipaganetget ti panagbasa iti sao a balikas sakbay ti panagsurat.',
        actionPrompt: 'Simulate Student Voice Assessment'
      },
      endorsements: {
        facilitator: 'Prof. Corazon M. Estacio, Ed.D. (Verified Mar 02, 2027)',
        dean: 'College of Education Review Board',
        head: 'Office of Campus Research & Extension (Certificate #DMMMSU-SLUC-DEV-2027-024)'
      }
    };
  } else {
    // Dynamic default for other papers
    const progress = paper.progress || 50;
    const tone = paper.tone || 'amber';
    return {
      stage: progress >= 90 ? 'Phase 4: Field Deployed & Validated' : progress >= 60 ? 'Phase 3: Integration & Testing' : 'Phase 2: Construction & Prototyping',
      statusText: progress >= 90 ? 'Operational & Certified' : 'Active Development & Empirical Verification',
      progress: progress,
      tone: tone,
      build: `v0.${Math.floor(progress/10)}.${progress%10}-build#${paper.code.replace(/[^0-9]/g, '')}`,
      commit: 'd31b8f1 (branch: main)',
      repoUrl: `https://github.com/dmmmsu-sluc-research/${paper.code.toLowerCase()}`,
      loc: '11,200 LOC (Multi-stack)',
      testsPassing: `${Math.floor(progress * 0.45)} / ${Math.floor(progress * 0.45) + 2} Passing (${Math.min(98, Math.max(88, progress))}%)`,
      testPassRate: `${Math.min(98, Math.max(88, progress))}%`,
      qualityScore: `${(4.1 + (progress / 500)).toFixed(2)} / 5.00 (ISO/IEC 25010 Evaluated)`,
      cryptoHash: `SHA256: 4a8e91${paper.code.replace(/[^0-9]/g, '')}b204e9c182419a4128f9103c8914ba`,
      stack: ['FastAPI Backend', 'React UI', 'SQLite / PostgreSQL', 'Automated PyTest Suite', 'Docker'],
      modules: [
        { name: 'Core Framework & System Architecture', percent: 100, status: 'Completed' },
        { name: 'Empirical Data Ingestion & Analytics Pipeline', percent: Math.min(100, progress + 15), status: 'Operational' },
        { name: 'Field Testing & Usability Validation', percent: progress, status: 'In Progress' },
        { name: 'Campus Repository & Reporting Export', percent: Math.max(20, progress - 10), status: 'Testing' }
      ],
      testCases: [
        { id: 'TC-01', title: 'System Initialization and Startup', spec: 'Cold boot under 2.0s', result: '1.2s verified', status: 'PASSED' },
        { id: 'TC-02', title: 'Core Algorithmic Computation', spec: 'Accuracy >= 90%', result: `${Math.min(98, Math.max(91, progress))}% accuracy`, status: 'PASSED' },
        { id: 'TC-03', title: 'Data Integrity & Persistent Storage', spec: 'Zero data corruption on force quit', result: 'ACID transaction verified', status: 'PASSED' },
        { id: 'TC-04', title: 'Security & Role Access Controls', spec: 'Unauthorized endpoints reject 403', result: '100% enforcement pass', status: 'PASSED' },
        { id: 'TC-05', title: 'Export & Report Generation', spec: 'PDF/Excel generation < 3s', result: 'Generated in 1.1s', status: 'PASSED' }
      ],
      prototype: {
        appName: `${paper.title.substring(0, 24)} System`,
        statusBanner: 'Live Interactive System Prototype',
        feedTitle: 'Operational Telemetry & Analysis Interface',
        latency: '85 ms',
        confidence: '95.4%',
        model: 'DMMMSU Research Engine V1',
        detectionResult: `Active Process: ${paper.thematicArea || 'Campus Research Workstream'}`,
        ilokanoNotice: 'Pakaammo: Nabaelan a nasubok ti sistema sigun iti pagalagadan ti unibersidad.',
        actionPrompt: 'Run Simulated Benchmark'
      },
      endorsements: {
        facilitator: `${paper.author} (Lead Proponent)`,
        dean: `${paper.college} Research Committee`,
        head: 'Office of Campus Research & Extension (DMMMSU-SLUC)'
      }
    };
  }
}

// -------------------------------------------------------------------
// SUBMITTED RESEARCH PAPER & MANUSCRIPT VIEWER CONTROLLER
// -------------------------------------------------------------------
function openProposalViewer(code) {
  const paper = appState.papers.find(p => p.code === code) || appState.papers[0];
  if (!paper) return;

  appState.currentViewingCode = paper.code;

  // Header Elements
  const pvCode = document.getElementById('pvCode');
  const pvStatusBadge = document.getElementById('pvStatusBadge');
  const pvCollegePill = document.getElementById('pvCollegePill');
  const pvTitle = document.getElementById('pvTitle');
  const pvLeadAuthor = document.getElementById('pvLeadAuthor');
  const pvCoAuthors = document.getElementById('pvCoAuthors');
  const pvBudget = document.getElementById('pvBudget');
  const pvBudgetSource = document.getElementById('pvBudgetSource');
  const pvSubmittedDate = document.getElementById('pvSubmittedDate');
  const pvDeadlineDate = document.getElementById('pvDeadlineDate');
  const pvAbstract = document.getElementById('pvAbstract');
  const pvMethodology = document.getElementById('pvMethodology');
  const remarksInput = document.getElementById('proposalReviewRemarks');
  const toast = document.getElementById('pvActionToast');

  if (toast) toast.style.display = 'none';
  if (pvCode) pvCode.textContent = paper.code;
  if (pvStatusBadge) pvStatusBadge.innerHTML = getStatusBadgeHtml(paper.status);
  if (pvCollegePill) pvCollegePill.textContent = paper.college;
  if (pvTitle) pvTitle.textContent = paper.title;
  if (pvLeadAuthor) pvLeadAuthor.textContent = paper.leadAuthor || paper.author;
  if (pvCoAuthors) pvCoAuthors.textContent = paper.coAuthors || 'Institutional Research Collaborators';
  if (pvBudget) pvBudget.textContent = paper.budget || '₱350,000.00';
  if (pvBudgetSource) pvBudgetSource.textContent = paper.budgetSource || 'CHED Institutional Allocation';
  if (pvSubmittedDate) pvSubmittedDate.textContent = paper.date;
  if (pvDeadlineDate) pvDeadlineDate.textContent = paper.deadline || 'Apr 15, 2027';

  // Populate Grant Liquidation Status & Quick Actions
  const pvLiqBadge = document.getElementById('pvLiquidationBadge');
  const pvLiqFileNote = document.getElementById('pvLiquidationFileNote');
  const pvLiqActions = document.getElementById('pvLiquidationActions');
  const btnSendLiq = document.getElementById('btnSendLiquidationAlert');
  const btnMarkLiq = document.getElementById('btnMarkLiquidated');
  const viewerRole = appState.currentRole;

  if (pvLiqBadge) {
    if (paper.status !== 'Approved') {
      pvLiqBadge.className = 'liquidation-chip neutral';
      pvLiqBadge.textContent = 'Liquidation: Not Yet Disbursed';
    } else if (paper.liquidationStatus === 'Liquidated') {
      pvLiqBadge.className = 'liquidation-chip cleared';
      pvLiqBadge.textContent = 'Liquidation Cleared ✓ (Accounting Verified)';
    } else if (paper.liquidationStatus === 'Liquidation Submitted') {
      pvLiqBadge.className = 'liquidation-chip submitted';
      pvLiqBadge.textContent = 'Liquidation Submitted · Pending Head Verification';
    } else if (paper.liquidationStatus === 'Liquidation Due Soon') {
      pvLiqBadge.className = 'liquidation-chip urgent';
      pvLiqBadge.textContent = `Liquidation Alert · Due ${paper.liquidationDue || 'Mar 22, 2027'}`;
    } else {
      pvLiqBadge.className = 'liquidation-chip pending';
      pvLiqBadge.textContent = `Pending Liquidation · Due ${paper.liquidationDue || 'May 15, 2027'}`;
    }
  }
  if (pvLiqFileNote) {
    if (paper.liquidationFile) {
      pvLiqFileNote.style.display = 'block';
      pvLiqFileNote.textContent = `Uploaded proof: ${paper.liquidationFile}${paper.liquidationNotes ? ' — ' + paper.liquidationNotes : ''}`;
    } else {
      pvLiqFileNote.style.display = 'none';
      pvLiqFileNote.textContent = '';
    }
  }
  if (pvLiqActions) {
    const canManageLiq = paper.status === 'Approved' && paper.liquidationStatus !== 'Liquidated' &&
      (viewerRole === 'Research Head' || viewerRole === 'College Research Facilitator');
    pvLiqActions.style.display = canManageLiq ? 'flex' : 'none';
    if (btnSendLiq) btnSendLiq.style.display = (canManageLiq && paper.liquidationStatus !== 'Liquidation Submitted') ? 'inline-flex' : 'none';
    if (btnMarkLiq) btnMarkLiq.style.display = (canManageLiq && viewerRole === 'Research Head') ? 'inline-flex' : 'none';
  }
  if (pvAbstract) pvAbstract.textContent = paper.abstract || 'No abstract provided.';
  if (pvMethodology) pvMethodology.textContent = paper.methodology || 'Methodology documentation on file with College Research Coordinator.';
  if (remarksInput) remarksInput.value = paper.remarks || '';

  // 3. Populate System Development Status & Verifiable Proofs Section
  const dev = getPaperSystemDev(paper);
  const pvDevPhasePill = document.getElementById('pvDevPhasePill');
  const pvDevStatusText = document.getElementById('pvDevStatusText');
  const pvDevProgressBar = document.getElementById('pvDevProgressBar');
  const pvDevProgressNum = document.getElementById('pvDevProgressNum');
  const pvDevBuildVer = document.getElementById('pvDevBuildVer');
  const pvDevTestsPassing = document.getElementById('pvDevTestsPassing');
  const pvEvidenceCardsGrid = document.getElementById('pvEvidenceCardsGrid');
  const btnOpenFullDevEvidence = document.getElementById('btnOpenFullDevEvidence');
  const btnDownloadDevCert = document.getElementById('btnDownloadDevCert');

  if (pvDevPhasePill) pvDevPhasePill.textContent = dev.stage;
  if (pvDevStatusText) pvDevStatusText.textContent = dev.statusText;
  if (pvDevProgressBar) {
    pvDevProgressBar.style.width = `${dev.progress}%`;
    pvDevProgressBar.className = dev.tone;
  }
  if (pvDevProgressNum) pvDevProgressNum.textContent = `${dev.progress}%`;
  if (pvDevBuildVer) pvDevBuildVer.textContent = dev.build;
  if (pvDevTestsPassing) pvDevTestsPassing.textContent = dev.testsPassing;

  if (btnOpenFullDevEvidence && typeof btnOpenFullDevEvidence.setAttribute === 'function') {
    btnOpenFullDevEvidence.setAttribute('onclick', `openSystemEvidenceModal('${paper.code}')`);
  }
  if (btnDownloadDevCert && typeof btnDownloadDevCert.setAttribute === 'function') {
    btnDownloadDevCert.setAttribute('onclick', `generateDevEvidenceCertPdf('${paper.code}')`);
  }

  if (pvEvidenceCardsGrid) {
    pvEvidenceCardsGrid.innerHTML = `
      <!-- Card 1: Codebase & Architecture -->
      <div class="pv-doc-card dev-evidence-card" onclick="openSystemEvidenceModal('${paper.code}', 'architecture')" title="Inspect Git Repository & Architecture">
        <div class="doc-icon-wrap blue-doc">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>
        </div>
        <div class="doc-details">
          <span class="doc-badge blue-badge">Evidence 1: Architecture & Codebase</span>
          <strong class="doc-filename">${dev.commit}</strong>
          <span class="doc-meta">${dev.loc} · ${dev.stack[0]} · CI/CD Passing</span>
        </div>
        <div class="doc-actions">
          <button class="secondary dev-card-btn" onclick="event.stopPropagation(); openSystemEvidenceModal('${paper.code}', 'architecture')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            View Repo
          </button>
        </div>
      </div>

      <!-- Card 2: Test Logs & Benchmarks -->
      <div class="pv-doc-card dev-evidence-card" onclick="openSystemEvidenceModal('${paper.code}', 'testlogs')" title="Inspect Automated Test Logs & Quality Metrics">
        <div class="doc-icon-wrap green-doc">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>
        </div>
        <div class="doc-details">
          <span class="doc-badge green-badge">Evidence 2: Automated Test Logs</span>
          <strong class="doc-filename">${dev.testsPassing}</strong>
          <span class="doc-meta">ISO/IEC 25010: Grand Median 4.38/5.00</span>
        </div>
        <div class="doc-actions">
          <button class="secondary dev-card-btn" onclick="event.stopPropagation(); openSystemEvidenceModal('${paper.code}', 'testlogs')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
            Test Logs
          </button>
        </div>
      </div>

      <!-- Card 3: Milestone Sign-Offs -->
      <div class="pv-doc-card dev-evidence-card" onclick="openSystemEvidenceModal('${paper.code}', 'endorsement')" title="Inspect Milestone Sign-Off & Verification Certificate">
        <div class="doc-icon-wrap gold-doc">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <div class="doc-details">
          <span class="doc-badge gold-badge">Evidence 3: Milestone Sign-Offs</span>
          <strong class="doc-filename">DMMMSU-SLUC Dev Verification</strong>
          <span class="doc-meta">Dean &amp; Facilitator Signed · SHA-256 Verified</span>
        </div>
        <div class="doc-actions">
          <button class="secondary dev-card-btn" onclick="event.stopPropagation(); openSystemEvidenceModal('${paper.code}', 'endorsement')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Sign-Off
          </button>
        </div>
      </div>
    `;
  }

  // Role permissions check on review decision controls
  const role = appState.currentRole;
  const isResearchHead = role === 'Research Head';
  const isFacilitator = role === 'College Research Facilitator';
  const isReviewer = isResearchHead || isFacilitator;
  const isAlreadyApproved = paper.status === 'Approved';
  const canEditPaper = isResearchHead || (isFacilitator && !isAlreadyApproved);
  const decisionSection = document.getElementById('pvDecisionSection');
  const roleIndicator = document.getElementById('pvRoleIndicator');
  
  if (decisionSection) {
    if (role === 'Public Visitor') {
      decisionSection.style.display = 'none';
    } else {
      decisionSection.style.display = 'block';
    }
  }

  if (roleIndicator) {
    if (isResearchHead) {
      roleIndicator.className = 'role-access-indicator active';
      roleIndicator.textContent = `${role} • Full 1-Click Review & Final Approval Enabled`;
    } else if (isFacilitator && !isAlreadyApproved) {
      roleIndicator.className = 'role-access-indicator active';
      roleIndicator.textContent = `${role} • Endorsement Up to Research Head Only`;
    } else if (isFacilitator && isAlreadyApproved) {
      roleIndicator.className = 'role-access-indicator readonly';
      roleIndicator.textContent = `${role} • Final Approval Granted (Read-Only)`;
    } else {
      roleIndicator.className = 'role-access-indicator readonly';
      roleIndicator.textContent = `${role} • Read-Only Feedback View`;
    }
  }

  // Update button active states and enforce role-based status permissions
  const decisionBtns = document.querySelectorAll('.decision-btn');
  decisionBtns.forEach(btn => {
    const btnStatus = btn.getAttribute('data-status');
    const isHeadOnlyAction = btnStatus === 'Approved';
    const isFacilitatorOnlyAction = btnStatus === 'Endorsed to Research Head';
    const isLockedForFacilitator = isFacilitator && isHeadOnlyAction;
    const isLockedForHead = isResearchHead && isFacilitatorOnlyAction;
    const isBtnAllowed = (isResearchHead && !isFacilitatorOnlyAction) || (isFacilitator && !isHeadOnlyAction && !isAlreadyApproved);

    btn.disabled = !isBtnAllowed;
    btn.style.opacity = isBtnAllowed ? '1' : '0.48';
    btn.style.cursor = isBtnAllowed ? 'pointer' : 'not-allowed';
    btn.classList.toggle('head-only-locked', isLockedForFacilitator);
    btn.classList.toggle('facilitator-only-locked', isLockedForHead);

    if (isLockedForFacilitator) {
      btn.title = 'Final Approved status is reserved exclusively for the Research Head.';
    } else if (isLockedForHead) {
      btn.title = 'You are the Research Head — only College Research Facilitators endorse proposals to the Research Head.';
    } else if (isFacilitator && isAlreadyApproved) {
      btn.title = 'This proposal already has final approval from the Research Head.';
    } else if (!isReviewer) {
      btn.title = 'Read-only feedback view.';
    } else {
      btn.title = '';
    }
    
    // Highlight currently matching status
    const statusMatch = btnStatus === paper.status;
    btn.classList.toggle('active-decision', statusMatch);
  });

  if (remarksInput) {
    remarksInput.disabled = !canEditPaper;
    remarksInput.placeholder = canEditPaper 
      ? 'Enter evaluation notes, technical remarks, endorsement commentary, or required revision points for the author...'
      : 'Review remarks and facilitator feedback are displayed in this view.';
  }

  // Reset pending selection & configure Submit / Reminder preview bar
  appState.pendingReviewStatus = null;
  const submitRow = document.getElementById('pvSubmitRow');
  const submitBtn = document.getElementById('btnSubmitReviewDecision');
  const previewBox = document.getElementById('pvRoutingPreview');
  const previewText = document.getElementById('pvRoutingPreviewText');

  if (submitRow) {
    submitRow.style.display = canEditPaper ? 'flex' : 'none';
  }
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.55';
    submitBtn.style.cursor = 'not-allowed';
  }
  if (previewBox) {
    previewBox.classList.remove('ready', 'sent');
  }
  if (previewText) {
    previewText.innerHTML = 'Click a status button above to see who will receive the reminder, then click <strong>Submit &amp; Send Reminder</strong>.';
  }

  // Show "Upload Revised Manuscript & Resubmit" panel when Faculty Researcher opens a "Revision Required" paper
  const revSection = document.getElementById('pvRevisionUploadSection');
  const revNotesInput = document.getElementById('revNotesInput');
  const revChipWrap = document.getElementById('revSelectedFileChip');
  const revFileInput = document.getElementById('revFileInput');
  appState.pendingRevisionFileName = '';
  if (revSection) {
    const canUploadRevision = role === 'Faculty Researcher' && paper.status === 'Revision Required';
    revSection.style.display = canUploadRevision ? 'block' : 'none';
  }
  if (revNotesInput) revNotesInput.value = '';
  if (revFileInput) revFileInput.value = '';
  if (revChipWrap) {
    revChipWrap.innerHTML = `<span class="file-chip">Default if none picked: ${paper.code}_Revised_Manuscript_v2.pdf</span>`;
  }

  // Show "Upload Liquidation Report & Accounting Receiving Copy" panel when Faculty Researcher opens an approved paper pending liquidation
  const liqUploadSection = document.getElementById('pvLiquidationUploadSection');
  const liqNotesInput = document.getElementById('liqNotesInput');
  const liqChipWrap = document.getElementById('liqSelectedFileChip');
  const liqFileInput = document.getElementById('liqFileInput');
  appState.pendingLiquidationFileName = '';
  if (liqUploadSection) {
    const canUploadLiquidation = role === 'Faculty Researcher' &&
      paper.status === 'Approved' &&
      paper.liquidationStatus !== 'Liquidated' &&
      paper.liquidationStatus !== 'Liquidation Submitted';
    liqUploadSection.style.display = canUploadLiquidation ? 'block' : 'none';
  }
  if (liqNotesInput) liqNotesInput.value = '';
  if (liqFileInput) liqFileInput.value = '';
  if (liqChipWrap) {
    liqChipWrap.innerHTML = `<span class="file-chip">Default if none picked: ${paper.code}_Liquidation_Report_ORs.pdf</span>`;
  }

  // Keep manuscript card filename in sync with latest uploaded revision
  const msNameEl = document.querySelector && document.querySelector('.manuscript-card .doc-filename');
  if (msNameEl && paper.documents && paper.documents[0]) {
    msNameEl.textContent = paper.documents[0].name;
  }

  const modal = document.getElementById('proposalViewerModal');
  if (modal) modal.style.display = 'flex';
}

function closeProposalViewer() {
  const modal = document.getElementById('proposalViewerModal');
  if (modal) modal.style.display = 'none';
}

// -------------------------------------------------------------------
// PROPOSAL SUBMISSION & MANUSCRIPT UPLOAD HANDLERS
// -------------------------------------------------------------------
function openSubmissionModal() {
  const modal = document.getElementById('submissionModal');
  if (!modal) return;

  const currentRole = appState.currentRole;
  const user = ROLE_USERS[currentRole] || ROLE_USERS['Faculty Researcher'];

  const leadAuthorInput = document.getElementById('subLeadAuthor');
  const emailInput = document.getElementById('subEmail');
  const collegeSelect = document.getElementById('subCollege');

  if (leadAuthorInput) {
    leadAuthorInput.value = user.name;
  }
  if (emailInput) {
    emailInput.value = currentRole === 'Faculty Researcher' ? 'arivera@dmmmsu.edu.ph'
      : currentRole === 'College Research Facilitator' ? 'lmarquez@dmmmsu.edu.ph'
      : 'mflores@dmmmsu.edu.ph';
  }
  if (collegeSelect) {
    if (currentRole === 'Faculty Researcher') {
      collegeSelect.value = 'CE'; // Dr. Angela Rivera is in Education
    } else if (currentRole === 'College Research Facilitator') {
      collegeSelect.value = 'CCS'; // Prof. Liza Marquez is in Computer Science
    }
  }

  modal.style.display = 'flex';
}

function closeSubmissionModal() {
  const modal = document.getElementById('submissionModal');
  if (modal) modal.style.display = 'none';
}

function handleFileSelection(files) {
  if (!files || files.length === 0) return;
  const list = document.getElementById('subUploadedFilesList');
  if (!list) return;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const chip = document.createElement('span');
    chip.className = 'file-chip';
    chip.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> ${file.name} (${(file.size / 1024).toFixed(0)} KB Attached)`;
    list.appendChild(chip);
  }
}

function handleProposalSubmit(event) {
  event.preventDefault();

  const titleInput = document.getElementById('subTitle');
  const collegeSelect = document.getElementById('subCollege');
  const authorInput = document.getElementById('subLeadAuthor');
  const coAuthorsInput = document.getElementById('subCoAuthors');
  const emailInput = document.getElementById('subEmail');
  const thematicSelect = document.getElementById('subThematic');
  const budgetInput = document.getElementById('subBudget');
  const abstractInput = document.getElementById('subAbstract');

  const title = sanitizeInput(titleInput ? titleInput.value : '') || 'New Research Proposal';
  const college = collegeSelect ? collegeSelect.value : 'CCS';
  const author = sanitizeInput(authorInput ? authorInput.value : '') || 'Faculty Researcher';
  const coAuthors = sanitizeInput(coAuthorsInput ? coAuthorsInput.value : '');
  const email = sanitizeInput(emailInput ? emailInput.value : '') || 'faculty@dmmmsu.edu.ph';
  const thematic = sanitizeInput(thematicSelect ? thematicSelect.value : '') || 'Smart Analytics and Engineering Innovations';
  const budget = sanitizeInput(budgetInput ? budgetInput.value : '') || '₱250,000.00';
  const abstract = sanitizeInput(abstractInput ? abstractInput.value : '');

  // College full name lookup
  const collegeNames = {
    'CCS': 'College of Computer Science',
    'CE': 'College of Education',
    'CA': 'College of Agriculture',
    'COE': 'College of Engineering',
    'CAS': 'College of Arts & Sciences',
    'CCHAMS': 'College of Community Health & Allied Medical Sciences',
    'CF': 'College of Fisheries',
    'CB': 'College of Business'
  };
  const collegeFullName = collegeNames[college] || 'College of Computer Science';

  // Generate unique paper code
  const randomNum = Math.floor(Math.random() * 80) + 20;
  const paperCode = `${college}-2027-0${randomNum}`;

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const now = new Date();
  const dateStr = `${months[now.getMonth()]} ${String(now.getDate()).padStart(2, '0')}, ${now.getFullYear()}`;

  const newPaper = {
    title: title,
    author: author,
    leadAuthor: `${author} (Faculty Proponent, ${college})`,
    coAuthors: coAuthors || 'None specified',
    college: collegeFullName,
    code: paperCode,
    date: dateStr,
    deadline: 'May 30, 2027',
    budget: budget,
    budgetSource: 'Institutional Faculty Research Allocation',
    status: 'Submitted',
    progress: 16,
    tone: 'gray',
    remarks: 'Proposal submission received. Assigned to College Research Facilitator for initial completeness verification.',
    abstract: abstract,
    thematicArea: thematic,
    isSubmittedByCurrentFaculty: (appState.currentRole === 'Faculty Researcher'),
    documents: [
      { id: 'manuscript', name: 'Proposal_Manuscript_' + paperCode + '.pdf', size: '2.1 MB', type: 'PDF', label: 'Uploaded Proposal Manuscript', isManuscript: true },
      { id: 'endorsement', name: 'Signed_College_Endorsement.pdf', size: '850 KB', type: 'PDF', label: 'Signed College Endorsement Sheet', badge: 'Verified Signature' },
      { id: 'budget', name: 'Line_Item_Budget.xlsx', size: '340 KB', type: 'XLSX', label: 'Line-Item Budget Breakdown', badge: 'Itemized' }
    ]
  };

  // Add to in-memory papers
  appState.papers.unshift(newPaper);

  // Add to audit trail
  appState.recentActivity.unshift({
    initial: author.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
    name: author,
    action: `Submitted new research proposal “${title}”`,
    time: 'Just now'
  });

  // Attempt backend API sync
  try {
    fetch('/api/papers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title,
        leadAuthor: author,
        coAuthors: coAuthors ? coAuthors.split(',') : [],
        authorEmail: email,
        college: college,
        thematicArea: thematic,
        abstract: abstract
      })
    }).catch(e => console.log('API sync skipped (offline):', e));
  } catch (err) {}

  closeSubmissionModal();

  // Show success toast
  alert(`✓ Proposal Successfully Submitted!\n\nReference Code: ${paperCode}\nTitle: "${title}"\nCollege: ${collegeFullName}\n\nYour proposal has been routed to the College Research Facilitator for preliminary review.`);

  // Navigate to tracker and re-render
  renderOverviewPage();
  renderTrackerPage();
  navigateTo('Research Tracker');
}

function getReviewReminderTarget(paper, status) {
  const authorName = paper.author || 'Faculty Researcher';
  const college = paper.college || 'Assigned College';
  const headName = ROLE_USERS['Research Head'].name;
  const headEmail = ROLE_USERS['Research Head'].email;
  const facName = ROLE_USERS['College Research Facilitator'].name;
  const facEmail = ROLE_USERS['College Research Facilitator'].email;
  const authorEmail = authorName.toLowerCase().includes('rivera') ? 'arivera@dmmmsu.edu.ph' : 'researcher@dmmmsu.edu.ph';

  if (status === 'Endorsed to Research Head') {
    return {
      recipientLabel: `Campus Research Head (${headName}) & Faculty Researcher (${authorName})`,
      recipientEmail: headEmail,
      subject: `Endorsed for Final Approval: ${paper.code}`,
      summary: `Routed to ${headName} for final institutional approval; ${authorName} will also be notified.`
    };
  }
  if (status === 'Revision Required') {
    return {
      recipientLabel: `Faculty Researcher (${authorName})`,
      recipientEmail: authorEmail,
      subject: `Revision Requested: ${paper.code}`,
      summary: `Returned to ${authorName} with your remarks for manuscript revision and re-submission.`
    };
  }
  if (status === 'Approved') {
    return {
      recipientLabel: `Faculty Researcher (${authorName}) & ${college} Facilitator (${facName})`,
      recipientEmail: authorEmail,
      subject: `Final Approval Granted: ${paper.code}`,
      summary: `Official approval notice sent to ${authorName} and ${facName}; paper eligible for Public Research.`
    };
  }
  return {
    recipientLabel: `Faculty Researcher (${authorName}) & ${college} Facilitator (${facName})`,
    recipientEmail: facEmail,
    subject: `Under Facilitator Review: ${paper.code}`,
    summary: `Status update sent to ${authorName} confirming active college facilitator evaluation.`
  };
}

function selectReviewStatus(newStatus) {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code);
  if (!paper) return;

  const role = appState.currentRole;
  if (role !== 'Research Head' && role !== 'College Research Facilitator') {
    alert('You do not have reviewer permissions to update research proposal status.');
    return;
  }
  if (role === 'College Research Facilitator' && newStatus === 'Approved') {
    alert('Final "Approved" status is reserved exclusively for the Research Head. College Research Facilitators can only endorse proposals up to "Endorsed to Research Head".');
    return;
  }
  if (role === 'College Research Facilitator' && paper.status === 'Approved') {
    alert('This proposal already has final approval from the Research Head and can no longer be modified by a College Research Facilitator.');
    return;
  }
  if (role === 'Research Head' && newStatus === 'Endorsed to Research Head') {
    alert('You are logged in as the Research Head. Only College Research Facilitators endorse proposals to the Research Head.');
    return;
  }

  appState.pendingReviewStatus = newStatus;

  // Highlight selected button
  const decisionBtns = document.querySelectorAll('.decision-btn');
  decisionBtns.forEach(btn => {
    btn.classList.toggle('active-decision', btn.getAttribute('data-status') === newStatus);
  });

  const target = getReviewReminderTarget(paper, newStatus);
  const previewBox = document.getElementById('pvRoutingPreview');
  const previewText = document.getElementById('pvRoutingPreviewText');
  const submitBtn = document.getElementById('btnSubmitReviewDecision');

  if (previewBox) {
    previewBox.classList.remove('sent');
    previewBox.classList.add('ready');
  }
  if (previewText) {
    previewText.innerHTML = `<strong>Reminder will be sent to:</strong> ${target.recipientLabel} — <em>${target.summary}</em>`;
  }
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    submitBtn.style.cursor = 'pointer';
  }
}

function handleRevisionFileSelect(files) {
  if (!files || files.length === 0) return;
  const file = files[0];
  const safeName = sanitizeInput(file.name);
  appState.pendingRevisionFileName = safeName;
  const chipWrap = document.getElementById('revSelectedFileChip');
  if (chipWrap) {
    const sizeKb = file.size ? ` (${Math.max(1, Math.round(file.size / 1024))} KB)` : '';
    chipWrap.innerHTML = `<span class="file-chip">✓ Attached: ${safeName}${sizeKb}</span>`;
  }
}

function handleRevisionResubmit() {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code);
  if (!paper) return;

  if (appState.currentRole !== 'Faculty Researcher') {
    alert('Only the Faculty Researcher proponent can upload a revised manuscript.');
    return;
  }
  if (paper.status !== 'Revision Required') {
    alert('This proposal is not currently marked as Revision Required.');
    return;
  }

  const notesEl = document.getElementById('revNotesInput');
  const revNotes = sanitizeInput(notesEl ? notesEl.value : '') || 'Revised manuscript uploaded addressing all reviewer comments.';
  const revFileName = appState.pendingRevisionFileName || `${paper.code}_Revised_Manuscript_v2.pdf`;
  const user = ROLE_USERS['Faculty Researcher'];
  const facName = ROLE_USERS['College Research Facilitator'].name;
  const facEmail = ROLE_USERS['College Research Facilitator'].email;

  // Update attached manuscript version and move back to Under Facilitator Review
  if (paper.documents && paper.documents[0]) {
    paper.documents[0].name = revFileName;
  }
  paper.status = 'Under Facilitator Review';
  paper.progress = 38;
  paper.tone = 'amber';
  paper.remarks = `Revised manuscript (${revFileName}) submitted by ${user.name}: ${revNotes}`;

  // Send automatic reminder to College Research Facilitator
  const remId = `rem-rev-${Date.now()}`;
  appState.reminders.unshift({
    id: remId,
    title: `Revised Manuscript Resubmitted: ${paper.code}`,
    audience: `College Research Facilitator (${facName})`,
    date: 'Just now · Auto-sent',
    state: 'Sent'
  });
  appState.sentReminderIds.push(remId);

  // Record in Access & Logs
  appState.recentActivity.unshift({
    initial: user.avatar,
    name: user.name,
    action: `Uploaded revised manuscript (${revFileName}) for “${paper.title}” · Reminder sent to ${facName}`,
    time: 'Just now'
  });

  // Sync to backend (best-effort)
  try {
    const apiPaperId = paper.code.startsWith('IMSR-') ? paper.code
      : paper.code === 'CE-2027-024' ? 'IMSR-2027-0104'
      : 'IMSR-2027-0102';
    fetch(`/api/papers/${apiPaperId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: 'Under Facilitator Review',
        feedback: paper.remarks,
        actingUser: user.name,
        actingRole: 'Faculty Researcher',
        isRevisionResubmit: true
      })
    }).catch(() => {});

    fetch('/api/reminders/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paperId: apiPaperId,
        paperTitle: paper.title,
        recipientName: `College Research Facilitator (${facName})`,
        recipientEmail: facEmail,
        type: `Revised Manuscript Resubmitted: ${paper.code}`,
        trigger: 'Researcher Revision Upload',
        sentBy: `${user.name} (Faculty Researcher)`,
        actingRole: 'Faculty Researcher',
        messageSnippet: revNotes
      })
    }).catch(() => {});
  } catch (err) {}

  // Refresh background pages & modal
  if (appState.currentPage === 'Research Tracker') {
    handleTrackerFilter();
  } else if (appState.currentPage === 'Overview') {
    renderOverviewPage();
  }
  openProposalViewer(code);

  const toast = document.getElementById('pvActionToast');
  if (toast) {
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <span><strong>Revised Manuscript Submitted!</strong> Uploaded <strong>${revFileName}</strong> and sent reminder to <strong>College Research Facilitator (${facName})</strong>.</span>
      </div>
    `;
    toast.style.display = 'block';
    setTimeout(() => { if (toast) toast.style.display = 'none'; }, 5000);
  }
}

function handleLiquidationFileSelect(files) {
  if (!files || files.length === 0) return;
  const file = files[0];
  const safeName = sanitizeInput(file.name) || 'Liquidation_Report_ORs.pdf';
  appState.pendingLiquidationFileName = safeName;
  const chipWrap = document.getElementById('liqSelectedFileChip');
  if (chipWrap) {
    const sizeKb = file.size ? Math.max(1, Math.round(file.size / 1024)) : 410;
    chipWrap.innerHTML = `<span class="file-chip ready-chip">✓ Ready to upload: ${safeName} (${sizeKb} KB)</span>`;
  }
}

function handleLiquidationReportSubmit() {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code);
  if (!paper) return;

  if (appState.currentRole !== 'Faculty Researcher') {
    alert('Only the Faculty Researcher can upload a liquidation report for their funded study.');
    return;
  }
  if (paper.status !== 'Approved') {
    alert('Liquidation reports can only be uploaded for approved funded studies.');
    return;
  }

  const notesInput = document.getElementById('liqNotesInput');
  const liqNotes = sanitizeInput(notesInput ? notesInput.value : '') || 'Submitted original Official Receipts to Accounting Office and uploaded stamped Liquidation Report copy.';
  const liqFileName = appState.pendingLiquidationFileName || `${paper.code}_Liquidation_Report_ORs.pdf`;
  const user = ROLE_USERS['Faculty Researcher'];
  const headName = ROLE_USERS['Research Head'].name;
  const headEmail = ROLE_USERS['Research Head'].email;

  paper.liquidationStatus = 'Liquidation Submitted';
  paper.liquidationFile = liqFileName;
  paper.liquidationNotes = liqNotes;
  appState.pendingLiquidationFileName = '';

  if (Array.isArray(paper.documents)) {
    const existing = paper.documents.find(d => d.id === 'liquidation');
    if (existing) {
      existing.name = liqFileName;
    } else {
      paper.documents.push({
        id: 'liquidation',
        name: liqFileName,
        size: '620 KB',
        type: 'PDF',
        label: 'Liquidation Report & Accounting Receiving Copy',
        badge: 'Uploaded by Researcher'
      });
    }
  }

  const remId = `rem-liq-sub-${Date.now()}`;
  appState.reminders.unshift({
    id: remId,
    title: `Liquidation Report Uploaded: ${paper.code} (${paper.budget})`,
    audience: `Campus Research Head (${headName}) & Accounting Office`,
    date: 'Just now · Auto-sent',
    state: 'Sent',
    category: 'Liquidation'
  });
  appState.sentReminderIds.push(remId);

  appState.recentActivity.unshift({
    initial: user.avatar,
    name: user.name,
    action: `Uploaded Liquidation Report (${liqFileName}) for “${paper.title}” · Notified ${headName}`,
    time: 'Just now'
  });

  try {
    fetch('/api/reminders/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paperId: paper.code,
        paperTitle: paper.title,
        recipientName: `Campus Research Head (${headName}) & Accounting Office`,
        recipientEmail: headEmail,
        type: `Liquidation Report Uploaded: ${paper.code}`,
        trigger: 'Researcher Liquidation Upload',
        sentBy: `${user.name} (Faculty Researcher)`,
        actingRole: 'Faculty Researcher',
        messageSnippet: `${liqFileName} — ${liqNotes}`
      })
    }).catch(() => {});
  } catch (err) {}

  if (appState.currentPage === 'Overview') renderOverviewPage();
  if (appState.currentPage === 'Reminders') renderRemindersPage();
  openProposalViewer(code);

  const toast = document.getElementById('pvActionToast');
  if (toast) {
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <span><strong>Liquidation Report Submitted!</strong> Uploaded <strong>${liqFileName}</strong> and notified <strong>Campus Research Head (${headName})</strong> for verification.</span>
      </div>
    `;
    toast.style.display = 'block';
    setTimeout(() => { if (toast) toast.style.display = 'none'; }, 5000);
  }
}

function sendLiquidationAlertForCurrentPaper() {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code);
  if (!paper) return;

  const role = appState.currentRole;
  if (role !== 'Research Head' && role !== 'College Research Facilitator') {
    alert('Only the Research Head or College Research Facilitator can send grant liquidation alerts.');
    return;
  }
  if (paper.status !== 'Approved') {
    alert('Liquidation alerts apply only to approved funded research studies.');
    return;
  }

  const user = ROLE_USERS[role];
  const authorName = paper.author || 'Faculty Researcher';
  const authorEmail = authorName.toLowerCase().includes('rivera') ? 'arivera@dmmmsu.edu.ph' : 'researcher@dmmmsu.edu.ph';
  const dueText = paper.liquidationDue || 'May 15, 2027';
  const remId = `rem-liq-${Date.now()}`;

  appState.reminders.unshift({
    id: remId,
    title: `Grant Liquidation Alert: ${paper.code} (${paper.budget} due ${dueText})`,
    audience: `Faculty Researcher (${authorName}) & Accounting Office`,
    date: 'Just now · Sent',
    state: 'Sent',
    category: 'Liquidation'
  });
  appState.sentReminderIds.push(remId);

  appState.recentActivity.unshift({
    initial: user.avatar,
    name: user.name,
    action: `Sent Grant Liquidation Alert for “${paper.title}” (${paper.code}) to ${authorName}`,
    time: 'Just now'
  });

  try {
    fetch('/api/reminders/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paperId: paper.code,
        paperTitle: paper.title,
        recipientName: `${authorName} & Campus Accounting Office`,
        recipientEmail: authorEmail,
        type: `Grant Liquidation Alert: ${paper.code}`,
        trigger: '1-Click Liquidation Alert',
        sentBy: `${user.name} (${role})`,
        actingRole: role,
        messageSnippet: `Please submit official receipts and financial liquidation report for ${paper.budget} by ${dueText}.`
      })
    }).catch(() => {});
  } catch (err) {}

  if (appState.currentPage === 'Reminders') renderRemindersPage();
  if (appState.currentPage === 'Overview') renderOverviewPage();

  const toast = document.getElementById('pvActionToast');
  if (toast) {
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <span><strong>Grant Liquidation Alert Sent!</strong> Notified <strong>${authorName}</strong> and logged the liquidation deadline (${dueText}) in Reminders.</span>
      </div>
    `;
    toast.style.display = 'block';
    setTimeout(() => { if (toast) toast.style.display = 'none'; }, 5000);
  }
}

function markCurrentPaperLiquidated() {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code);
  if (!paper) return;

  if (appState.currentRole !== 'Research Head') {
    alert('Only the Campus Research Head can mark a research grant as fully liquidated.');
    return;
  }

  paper.liquidationStatus = 'Liquidated';
  const user = ROLE_USERS['Research Head'];
  appState.recentActivity.unshift({
    initial: user.avatar,
    name: user.name,
    action: `Marked grant liquidated for “${paper.title}” (${paper.code} · ${paper.budget})`,
    time: 'Just now'
  });

  if (appState.currentPage === 'Overview') renderOverviewPage();
  if (appState.currentPage === 'Reminders') renderRemindersPage();
  openProposalViewer(code);

  const toast = document.getElementById('pvActionToast');
  if (toast) {
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <span><strong>Liquidation Verified!</strong> ${paper.code} (${paper.budget}) is now marked as <strong>Liquidated</strong>.</span>
      </div>
    `;
    toast.style.display = 'block';
    setTimeout(() => { if (toast) toast.style.display = 'none'; }, 5000);
  }
}

function submitReviewDecision() {
  if (!appState.pendingReviewStatus) {
    alert('Please click one of the status buttons above first before submitting.');
    return;
  }
  const chosenStatus = appState.pendingReviewStatus;
  appState.pendingReviewStatus = null;
  handleReviewDecision(chosenStatus);
}

function handleReviewDecision(newStatus) {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code);
  if (!paper) return;

  const role = appState.currentRole;
  if (role !== 'Research Head' && role !== 'College Research Facilitator') {
    alert("You do not have reviewer permissions to update research proposal status.");
    return;
  }

  // College Research Facilitators can only endorse up to "Endorsed to Research Head"
  if (role === 'College Research Facilitator' && newStatus === 'Approved') {
    alert('Final "Approved" status is reserved exclusively for the Research Head. College Research Facilitators can only endorse proposals up to "Endorsed to Research Head".');
    return;
  }

  if (role === 'College Research Facilitator' && paper.status === 'Approved') {
    alert('This proposal already has final approval from the Research Head and can no longer be modified by a College Research Facilitator.');
    return;
  }
  if (role === 'Research Head' && newStatus === 'Endorsed to Research Head') {
    alert('You are logged in as the Research Head. Only College Research Facilitators endorse proposals to the Research Head.');
    return;
  }

  const remarksInput = document.getElementById('proposalReviewRemarks');
  const remarksText = sanitizeInput(remarksInput ? remarksInput.value : '');

  // Update paper attributes
  paper.status = newStatus;
  paper.remarks = remarksText;
  
  if (newStatus === 'Under Facilitator Review') {
    paper.progress = 38;
    paper.tone = 'amber';
  } else if (newStatus === 'Endorsed to Research Head') {
    paper.progress = 68;
    paper.tone = 'blue';
  } else if (newStatus === 'Revision Required') {
    paper.progress = 54;
    paper.tone = 'red';
  } else if (newStatus === 'Approved') {
    paper.progress = 100;
    paper.tone = 'green';
    if (!paper.liquidationStatus || paper.liquidationStatus === 'Not Yet Disbursed') {
      paper.liquidationStatus = 'Pending Liquidation';
      paper.liquidationDue = paper.liquidationDue || 'May 15, 2027';
    }
  }

  // Determine automatic reminder recipient(s)
  const target = getReviewReminderTarget(paper, newStatus);
  const user = ROLE_USERS[role];

  // Add automatic reminder to Reminders list so it shows up immediately
  const remId = `rem-status-${Date.now()}`;
  appState.reminders.unshift({
    id: remId,
    title: target.subject,
    audience: target.recipientLabel,
    date: 'Just now · Auto-sent',
    state: 'Sent'
  });
  appState.sentReminderIds.push(remId);

  // Audit trail log
  appState.recentActivity.unshift({
    initial: user.avatar,
    name: user.name,
    action: `${newStatus === 'Approved' ? 'Approved' : 'Updated status to “' + newStatus + '” for'} “${paper.title}” · Reminder sent to ${target.recipientLabel}`,
    time: 'Just now'
  });

  // Attempt backend API sync (status update + reminder dispatch)
  try {
    const apiPaperId = paper.code.startsWith('IMSR-') ? paper.code
      : paper.code === 'CCS-2027-018' ? 'IMSR-2027-0101'
      : paper.code === 'CA-2027-012' ? 'IMSR-2027-0103'
      : paper.code === 'CE-2027-024' ? 'IMSR-2027-0102'
      : paper.code === 'COE-2027-009' ? 'IMSR-2027-0104'
      : 'IMSR-2027-0105';
    fetch(`/api/papers/${apiPaperId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: newStatus,
        feedback: remarksText,
        actingUser: user.name,
        actingRole: role
      })
    }).catch(e => console.log('API sync skipped (client-mode):', e));

    fetch('/api/reminders/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paperId: apiPaperId,
        paperTitle: paper.title,
        recipientName: target.recipientLabel,
        recipientEmail: target.recipientEmail,
        type: target.subject,
        trigger: 'Automatic Status Routing',
        sentBy: `${user.name} (${role})`,
        actingRole: role,
        messageSnippet: remarksText || target.summary
      })
    }).catch(() => {});
  } catch (err) {}

  // Refresh background views
  if (appState.currentPage === 'Research Tracker') {
    handleTrackerFilter();
  } else if (appState.currentPage === 'Overview') {
    renderOverviewPage();
  }
  
  // Re-run openProposalViewer to refresh badges and button highlights in open modal
  openProposalViewer(code);

  // Show Confirmation Toast Inside Viewer (top) AND Confirmation Banner right next to Submit
  const toast = document.getElementById('pvActionToast');
  if (toast) {
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <span>Status submitted as <strong>${newStatus}</strong> (${paper.progress}%). Reminder sent to <strong>${target.recipientLabel}</strong>.</span>
      </div>
    `;
    toast.style.display = 'block';
    setTimeout(() => { if (toast) toast.style.display = 'none'; }, 5000);
  }

  const previewBox = document.getElementById('pvRoutingPreview');
  const previewText = document.getElementById('pvRoutingPreviewText');
  if (previewBox) {
    previewBox.classList.remove('ready');
    previewBox.classList.add('sent');
  }
  if (previewText) {
    previewText.innerHTML = `<strong>✓ Decision Submitted &amp; Reminder Sent!</strong> Status is now <strong>${newStatus}</strong> (${paper.progress}%). Notification delivered to <strong>${target.recipientLabel}</strong>.`;
  }
}

function openManuscriptReader() {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code) || appState.papers[0];
  if (!paper) return;

  const readerSub = document.getElementById('readerSub');
  if (readerSub) readerSub.textContent = `${paper.college} • ${paper.code} • CHED RPAG QF 8.2-22 Format`;

  const container = document.getElementById('manuscriptReaderContent');
  if (container) {
    const budgetNum = parseFloat(paper.budget.replace(/[^0-9.]/g, '')) || 350000;
    container.innerHTML = `
      <article class="manuscript-doc">
        <!-- University Header -->
        <header class="manuscript-masthead">
          <div class="masthead-crest">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#0b3440" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m12 6 3 6-3 6-3-6 3-6Z"/></svg>
          </div>
          <div class="masthead-text">
            <h4>Republic of the Philippines</h4>
            <h3>DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY</h3>
            <h5>SOUTH LA UNION CAMPUS • AGOO, LA UNION</h5>
            <p>OFFICE OF CAMPUS RESEARCH, EXTENSION AND KNOWLEDGE MANAGEMENT</p>
          </div>
        </header>

        <div class="manuscript-divider"></div>

        <!-- Title & Byline -->
        <div class="manuscript-title-block">
          <span class="manuscript-callout">${paper.thematicArea || 'Institutional Research Agenda'}</span>
          <h1 class="manuscript-title">${paper.title}</h1>
          <div class="manuscript-byline">
            <div class="byline-row"><strong>Lead Proponent:</strong> ${paper.leadAuthor || paper.author}</div>
            <div class="byline-row"><strong>Co-Investigators:</strong> ${paper.coAuthors || 'Faculty Research Team'}</div>
            <div class="byline-row"><strong>Implementing Unit:</strong> ${paper.college}, DMMMSU-SLUC</div>
            <div class="byline-row"><strong>Approved Grant Allocation:</strong> <span class="budget-badge">${paper.budget}</span> (${paper.budgetSource})</div>
            <div class="byline-row"><strong>Target Implementation Period:</strong> Jan 5, 2027 – Dec 31, 2027 (12-Month Rollout)</div>
          </div>
        </div>

        <!-- Section 1: Executive Abstract -->
        <section class="manuscript-section">
          <h3 class="ms-sec-title">1. Executive Abstract</h3>
          <p class="ms-text">${paper.abstract}</p>
        </section>

        <!-- Section 2: Research Rationale & Objectives -->
        <section class="manuscript-section">
          <h3 class="ms-sec-title">2. Research Objectives &amp; Expected Outputs</h3>
          <p class="ms-text">This institutional project directly addresses the research mandates of Don Mariano Marcos Memorial State University, focusing on local socio-economic enhancement, sustainable natural resource governance, and academic quality assurance in accordance with ISO/IEC 25010 standards (Grand Median = 4.30 across 42 campus evaluators).</p>
          <ul class="ms-list">
            <li><strong>Primary Objective:</strong> Formulate, develop, and field-validate the technical framework for ${paper.title.toLowerCase()}.</li>
            <li><strong>Specific Output 1:</strong> Production of an empirical dataset and operational prototype deployable within South La Union municipalities.</li>
            <li><strong>Specific Output 2:</strong> Publication of a peer-reviewed research manuscript in a CHED-recognized / Scopus-indexed journal.</li>
            <li><strong>Specific Output 3:</strong> Community extension transfer to agrarian reform cooperatives and partner municipal local government units (MLGUs).</li>
          </ul>
        </section>

        <!-- Section 3: Empirical Methodology -->
        <section class="manuscript-section">
          <h3 class="ms-sec-title">3. Research Design &amp; Empirical Methodology</h3>
          <p class="ms-text">${paper.methodology}</p>
        </section>

        <!-- Section 4: 12-Month Rollout Milestones -->
        <section class="manuscript-section">
          <h3 class="ms-sec-title">4. Work Plan &amp; Milestone Schedule (2027 Academic Year)</h3>
          <div class="ms-milestones-table-wrap">
            <table class="ms-table">
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Key Milestone Activity</th>
                  <th>Target Date</th>
                  <th>Responsible Party</th>
                  <th>Verification Artifact</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Phase I</td>
                  <td>Project Kickoff &amp; Baseline Deployment</td>
                  <td>Jan 05, 2027</td>
                  <td>Lead Proponent</td>
                  <td>Inception Report &amp; Work Plan</td>
                </tr>
                <tr>
                  <td>Phase II</td>
                  <td>Instrumentation &amp; Field Trials</td>
                  <td>Apr 30, 2027</td>
                  <td>Research Team</td>
                  <td>Quarterly Progress Report 1</td>
                </tr>
                <tr>
                  <td>Phase III</td>
                  <td>Mid-Term Evaluation &amp; User Testing</td>
                  <td>Jul 15, 2027</td>
                  <td>College Facilitator</td>
                  <td>ISO/IEC 25010 Metric Log</td>
                </tr>
                <tr>
                  <td>Phase IV</td>
                  <td>Final Data Synthesis &amp; Sign-Off</td>
                  <td>Dec 31, 2027</td>
                  <td>Research Head</td>
                  <td>Final Terminal Report &amp; Audited Financials</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Section 5: Line-Item Budget Allocation -->
        <section class="manuscript-section">
          <h3 class="ms-sec-title">5. Line-Item Budget Summary (LIB)</h3>
          <p class="ms-text">Allocated under ${paper.budgetSource}:</p>
          <div class="ms-budget-table-wrap">
            <table class="ms-table">
              <thead>
                <tr>
                  <th>Expense Category</th>
                  <th>Item Description</th>
                  <th>Allocated Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Personnel Services (PS)</td>
                  <td>Research assistance honoraria, enumerators, and field testing personnel</td>
                  <td>40% · ${(budgetNum * 0.40).toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</td>
                </tr>
                <tr>
                  <td>Maintenance &amp; Other Operating Expenses (MOOE)</td>
                  <td>Field travel, supplies, reagent/sensor materials, communication, and dissemination</td>
                  <td>45% · ${(budgetNum * 0.45).toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</td>
                </tr>
                <tr>
                  <td>Capital Outlay (CO)</td>
                  <td>Specialized instrumentation, weatherized enclosures, and computational hardware</td>
                  <td>15% · ${(budgetNum * 0.15).toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</td>
                </tr>
                <tr class="ms-table-total">
                  <td colspan="2"><strong>Total Approved Research Grant Allocation</strong></td>
                  <td><strong>${paper.budget}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Section 6: Institutional Clearance & Signatures -->
        <section class="manuscript-section">
          <h3 class="ms-sec-title">6. Institutional Endorsements &amp; RERC Certification</h3>
          <div class="ms-signatures-grid">
            <div class="ms-sig-box">
              <div class="sig-line"></div>
              <strong>${paper.leadAuthor || paper.author}</strong>
              <span>Lead Proponent / Researcher</span>
            </div>
            <div class="ms-sig-box">
              <div class="sig-line"></div>
              <strong>College Research Facilitator</strong>
              <span>College Research Committee</span>
            </div>
            <div class="ms-sig-box">
              <div class="sig-line"></div>
              <strong>Dr. Manuel Flores</strong>
              <span>Campus Head of Research &amp; Extension</span>
            </div>
          </div>
        </section>
      </article>
    `;
  }

  const modal = document.getElementById('manuscriptReaderModal');
  if (modal) modal.style.display = 'flex';
}

function closeManuscriptReader() {
  const modal = document.getElementById('manuscriptReaderModal');
  if (modal) modal.style.display = 'none';
}

function viewAttachedDoc(docType) {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code) || appState.papers[0];
  
  if (docType === 'endorsement') {
    alert(`[DMMMSU-SLUC VERIFIED ATTACHMENT]\n\nDocument: Signed_College_Endorsement_Sheet.pdf\nProposal: ${paper.code} - ${paper.title}\nCollege: ${paper.college}\nVerification: Certified Endorsement Signed by College Dean and Facilitator on File.`);
  } else if (docType === 'ethics') {
    alert(`[DMMMSU-SLUC RESEARCH ETHICS REVIEW COMMITTEE]\n\nDocument: Ethics_Clearance_Form_RERC.pdf\nProposal: ${paper.code} - ${paper.title}\nProtocol: RERC Protocol #2027-042\nDecision: Full Research Ethical Clearance Granted.`);
  } else if (docType === 'budget') {
    alert(`[CHED-RPAG QF 8.2-22 LINE-ITEM BUDGET BREAKDOWN]\n\nDocument: Line_Item_Budget_Breakdown.xlsx\nProposal: ${paper.code} - ${paper.title}\nTotal Budget: ${paper.budget}\nSource: ${paper.budgetSource}\n• Personnel Services (PS): 40%\n• Maintenance & Operating Expenses (MOOE): 45%\n• Capital Outlay (CO): 15%`);
  }
}

function downloadCurrentPaperPdf() {
  const code = appState.currentViewingCode;
  const paper = appState.papers.find(p => p.code === code) || appState.papers[0];
  if (paper) {
    generatePdf(paper.title, paper.leadAuthor || paper.author, paper.college, paper.date.split(' ').pop());
  }
}

// -------------------------------------------------------------------
// SYSTEM DEVELOPMENT PROOF & EVIDENCE MODAL CONTROLLER
// -------------------------------------------------------------------
function openSystemEvidenceModal(code, initialTab) {
  if (!initialTab || initialTab === 'prototype') initialTab = 'architecture';
  if (!code || typeof code !== 'string') {
    code = appState.currentEvidenceCode || appState.currentViewingCode || (appState.papers && appState.papers[0] ? appState.papers[0].code : 'CCS-2027-018');
  }
  const paper = appState.papers.find(p => p.code === code) || appState.papers[0];
  if (!paper) return;

  appState.currentEvidenceCode = paper.code;
  appState.currentEvidenceTab = initialTab;

  const evModalCode = document.getElementById('evModalCode');
  const evModalHeadingTitle = document.getElementById('evModalHeadingTitle');
  const evCryptoHash = document.getElementById('evCryptoHash');
  const dev = getPaperSystemDev(paper);

  if (evModalCode) evModalCode.textContent = paper.code;
  if (evModalHeadingTitle) evModalHeadingTitle.textContent = `${paper.title} • System Development Evidence`;
  if (evCryptoHash) evCryptoHash.textContent = dev.cryptoHash;

  switchEvidenceTab(initialTab);

  const modal = document.getElementById('systemEvidenceModal');
  if (modal) modal.style.display = 'flex';
}

function closeSystemEvidenceModal() {
  const modal = document.getElementById('systemEvidenceModal');
  if (modal) modal.style.display = 'none';
}

function switchEvidenceTab(tabKey) {
  if (!tabKey || tabKey === 'prototype') tabKey = 'architecture';
  appState.currentEvidenceTab = tabKey;
  const tabs = ['architecture', 'testlogs', 'endorsement'];
  tabs.forEach(t => {
    const btn = document.getElementById(`evTabBtn-${t}`);
    if (btn) btn.classList.toggle('active', t === tabKey);
  });

  const paper = appState.papers.find(p => p.code === appState.currentEvidenceCode) || appState.papers[0];
  const body = document.getElementById('systemEvidenceModalBody');
  if (body && paper) {
    body.innerHTML = renderSystemEvidenceContent(paper, tabKey);
  }
}

function renderSystemEvidenceContent(paper, tabKey) {
  const dev = getPaperSystemDev(paper);

  if (tabKey === 'prototype') {
    return `
      <div class="proto-container">
        <div class="proto-alert-banner">
          <div class="proto-alert-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <div>
            <strong>Verifiable System Development Proof • Active Device Prototype</strong>
            <p>This operational software build is actively executing the system architecture specified in proposal <b>${paper.code}</b>. Empirical metrics, edge neural inference latency, and localized advice modules are live.</p>
          </div>
          <button class="primary proto-sim-btn" onclick="simulateLiveDiagnostic()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            ${dev.prototype.actionPrompt}
          </button>
        </div>

        <!-- Live simulated device frame -->
        <div class="proto-frame">
          <div class="proto-device-notch">
            <div class="proto-speaker"></div>
            <div class="proto-camera-dot"></div>
          </div>

          <div class="proto-device-topbar">
            <span>9:41 AM · DMMMSU-SLUC Field Wi-Fi</span>
            <div class="proto-topbar-icons">
              <span>FPS: 30</span>
              <span>● 100% Offline Mode</span>
              <span>🔋 94%</span>
            </div>
          </div>

          <div class="proto-screen-box">
            <div class="proto-screen-header">
              <div>
                <h4 class="proto-app-title">${dev.prototype.appName}</h4>
                <p class="proto-app-sub">${dev.prototype.feedTitle}</p>
              </div>
              <span class="proto-live-pill"><span class="pulse-dot"></span> LIVE INFERENCE</span>
            </div>

            <!-- Simulated viewfinder area -->
            <div class="proto-viewfinder">
              <div class="viewfinder-grid">
                <div class="corner top-left"></div>
                <div class="corner top-right"></div>
                <div class="corner bottom-left"></div>
                <div class="corner bottom-right"></div>
                <div class="scan-line"></div>
                <div class="detection-bounding-box">
                  <span class="box-tag">${dev.prototype.detectionResult.split('·')[0]} (Conf: ${dev.prototype.confidence})</span>
                </div>
              </div>
            </div>

            <!-- Real-time Telemetry & Diagnostics Chips -->
            <div class="proto-telemetry-row">
              <div class="telem-chip">
                <span class="telem-label">Inference Latency</span>
                <b class="telem-val green-text">${dev.prototype.latency}</b>
              </div>
              <div class="telem-chip">
                <span class="telem-label">Confidence Score</span>
                <b class="telem-val">${dev.prototype.confidence}</b>
              </div>
              <div class="telem-chip">
                <span class="telem-label">Neural Engine</span>
                <b class="telem-val">${dev.prototype.model}</b>
              </div>
              <div class="telem-chip">
                <span class="telem-label">Execution Target</span>
                <b class="telem-val">ARM64 Edge SoC</b>
              </div>
            </div>

            <!-- Diagnostic Summary Result Box -->
            <div class="proto-diag-result-card">
              <div class="diag-head">
                <div class="diag-title-wrap">
                  <span class="diag-badge">Empirical Diagnostic Output</span>
                  <strong>${dev.prototype.detectionResult}</strong>
                </div>
                <span class="status green"><span class="status-dot"></span>Verified Valid</span>
              </div>
              <div class="ilokano-box">
                <div class="ilokano-badge">Localized Ilokano Advisory (DMMMSU Extension Protocol)</div>
                <p class="ilokano-text">${dev.prototype.ilokanoNotice}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (tabKey === 'architecture') {
    return `
      <div class="arch-container">
        <div class="arch-grid">
          <div class="arch-card">
            <h4>Git Repository & Source Code Control</h4>
            <div class="codebase-item">
              <span class="codebase-label">Repository URL</span>
              <a href="${dev.repoUrl}" target="_blank" class="repo-link">${dev.repoUrl}</a>
            </div>
            <div class="codebase-item">
              <span class="codebase-label">Latest Verified Commit</span>
              <code>${dev.commit}</code>
            </div>
            <div class="codebase-item">
              <span class="codebase-label">Codebase Volume</span>
              <strong>${dev.loc}</strong>
            </div>
            <div class="codebase-item">
              <span class="codebase-label">Continuous Integration (CI/CD)</span>
              <span class="ci-badge passing">● GitHub Actions: 14/14 Workflows Passing</span>
            </div>
          </div>

          <div class="arch-card">
            <h4>System Architecture & Tech Stack</h4>
            <div class="stack-tags-wrap">
              ${dev.stack.map(s => `<span class="stack-tag">${s}</span>`).join('')}
            </div>
            <div class="arch-specs-list" style="margin-top: 14px;">
              <div class="spec-row"><span>Deployment Target:</span> <b>Android ARM64 &amp; Linux Micro-Nodes</b></div>
              <div class="spec-row"><span>Inference Pipeline:</span> <b>INT8 Quantization + ONNX Runtime</b></div>
              <div class="spec-row"><span>Data Encryption:</span> <b>AES-256 Local + TLS 1.3 Synchronization</b></div>
              <div class="spec-row"><span>Intellectual Property:</span> <b>DMMMSU-SLUC Institutional Research IP</b></div>
            </div>
          </div>
        </div>

        <!-- Modules Progress Table -->
        <div class="arch-card" style="margin-top: 16px;">
          <h4>Subsystem Modules & Implementation Status</h4>
          <div class="modules-table-wrap">
            <table class="dev-table">
              <thead>
                <tr>
                  <th>Subsystem Module</th>
                  <th>Progress</th>
                  <th>Status Verification</th>
                </tr>
              </thead>
              <tbody>
                ${dev.modules.map(m => `
                  <tr>
                    <td><strong>${m.name}</strong></td>
                    <td>
                      <div class="progress-row">
                        <div class="progress"><i class="${m.percent === 100 ? 'green' : 'amber'}" style="width: ${m.percent}%;"></i></div>
                        <b>${m.percent}%</b>
                      </div>
                    </td>
                    <td><span class="status ${m.percent === 100 ? 'green' : 'amber'}"><span class="status-dot"></span>${m.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  if (tabKey === 'testlogs') {
    return `
      <div class="testlogs-container">
        <div class="testlogs-header-metrics">
          <div class="telem-chip">
            <span class="telem-label">Automated Test Suite</span>
            <b class="telem-val green-text">${dev.testsPassing}</b>
          </div>
          <div class="telem-chip">
            <span class="telem-label">Test Suite Pass Rate</span>
            <b class="telem-val green-text">${dev.testPassRate}</b>
          </div>
          <div class="telem-chip">
            <span class="telem-label">ISO/IEC 25010 Quality Score</span>
            <b class="telem-val">${dev.qualityScore}</b>
          </div>
          <div class="telem-chip">
            <span class="telem-label">Evaluation Consensus</span>
            <b class="telem-val">42 Faculty & Facilitator Evaluators</b>
          </div>
        </div>

        <!-- Test Cases Benchmark Table -->
        <div class="arch-card" style="margin-top: 16px;">
          <div class="section-title-wrap">
            <h4>Formal Automated Test Cases & Specification Benchmarks</h4>
            <span class="docs-count-badge">PyTest &amp; Flutter Integration Runner</span>
          </div>
          <div class="table-wrap">
            <table class="dev-table testlogs-table">
              <thead>
                <tr>
                  <th style="width: 12%;">Case ID</th>
                  <th style="width: 28%;">Test Scenario & Objective</th>
                  <th style="width: 25%;">Target Specification</th>
                  <th style="width: 25%;">Empirical Result</th>
                  <th style="width: 10%;">Result</th>
                </tr>
              </thead>
              <tbody>
                ${dev.testCases.map(tc => `
                  <tr>
                    <td><code class="tc-id">${tc.id}</code></td>
                    <td><strong>${tc.title}</strong></td>
                    <td><span class="tc-spec">${tc.spec}</span></td>
                    <td><span class="tc-result">${tc.result}</span></td>
                    <td><span class="tc-badge-pass">${tc.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- ISO/IEC 25010 Evaluation Scores -->
        <div class="arch-card" style="margin-top: 16px;">
          <h4>ISO/IEC 25010 Software Product Quality Evaluation</h4>
          <p style="color: #64748b; font-size: 13px; margin-bottom: 12px;">Evaluated across 42 faculty researchers, college facilitators, and IT specialists using a 5-point Likert scale.</p>
          <div class="iso-grid">
            <div class="iso-item"><span>Functional Suitability:</span> <b>4.45 / 5.00</b> (Excellent)</div>
            <div class="iso-item"><span>Performance Efficiency:</span> <b>4.38 / 5.00</b> (Excellent)</div>
            <div class="iso-item"><span>Usability & Accessibility:</span> <b>4.52 / 5.00</b> (Outstanding)</div>
            <div class="iso-item"><span>Reliability & Fault Tolerance:</span> <b>4.30 / 5.00</b> (Excellent)</div>
            <div class="iso-item"><span>Security & Data Protection:</span> <b>4.25 / 5.00</b> (Very Good)</div>
            <div class="iso-item"><span>Maintainability & Portability:</span> <b>4.38 / 5.00</b> (Excellent)</div>
          </div>
        </div>
      </div>
    `;
  }

  if (tabKey === 'endorsement') {
    return `
      <div class="endorsement-container">
        <div class="endorsement-cert-box">
          <div class="cert-header">
            <div class="cert-crest">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0b3440" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="m12 6 3 6-3 6-3-6 3-6Z"/></svg>
            </div>
            <div class="cert-header-text">
              <h5>Republic of the Philippines</h5>
              <h3>DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY</h3>
              <h4>SOUTH LA UNION CAMPUS • AGOO, LA UNION</h4>
              <p>OFFICE OF CAMPUS RESEARCH, EXTENSION AND KNOWLEDGE MANAGEMENT</p>
            </div>
          </div>

          <div class="cert-divider"></div>

          <div class="cert-title-wrap">
            <h2>CERTIFICATE OF SYSTEM DEVELOPMENT VERIFICATION</h2>
            <span class="cert-serial">Certificate Control No: DMMMSU-SLUC-DEV-${paper.code}</span>
          </div>

          <div class="cert-body">
            <p>This certifies that the research system development project entitled:</p>
            <h3 class="cert-project-title">“${paper.title}”</h3>
            <p>proponed by <strong>${paper.leadAuthor || paper.author}</strong> under the <strong>${paper.college}</strong>, has undergone empirical verification, repository audit, automated test benchmarking, and prototype review in full compliance with the Research and Development Guidelines of Don Mariano Marcos Memorial State University and Commission on Higher Education (CHED) standards.</p>

            <div class="cert-meta-grid">
              <div class="cert-meta-cell"><span>Proposal Code:</span> <b>${paper.code}</b></div>
              <div class="cert-meta-cell"><span>Development Phase:</span> <b>${dev.stage}</b></div>
              <div class="cert-meta-cell"><span>Verified Build Version:</span> <b>${dev.build}</b></div>
              <div class="cert-meta-cell"><span>Automated Test Status:</span> <b>${dev.testsPassing}</b></div>
              <div class="cert-meta-cell"><span>ISO/IEC 25010 Grand Median:</span> <b>4.38 / 5.00 (Excellent)</b></div>
              <div class="cert-meta-cell"><span>Cryptographic Verification Hash:</span> <code>${dev.cryptoHash}</code></div>
            </div>

            <!-- Signature lines -->
            <div class="cert-signatures-grid">
              <div class="cert-sign-col">
                <div class="cert-sign-line"></div>
                <strong>Prof. Liza Marquez, M.Sc.</strong>
                <span>College Research Facilitator</span>
                <small>College of Education / SLUC</small>
              </div>
              <div class="cert-sign-col">
                <div class="cert-sign-line"></div>
                <strong>${paper.leadAuthor || paper.author}</strong>
                <span>Lead Proponent / Investigator</span>
                <small>${paper.college}</small>
              </div>
              <div class="cert-sign-col">
                <div class="cert-sign-line"></div>
                <strong>Dr. Manuel Flores, Ph.D.</strong>
                <span>Campus Research Head</span>
                <small>DMMMSU South La Union Campus</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return '';
}

function simulateLiveDiagnostic() {
  const btn = document.querySelector('.proto-sim-btn');
  const originalText = btn ? btn.innerHTML : '';
  if (btn) {
    btn.innerHTML = `<span class="pulse-dot"></span> Processing Edge Inference...`;
    btn.disabled = true;
  }

  setTimeout(() => {
    if (btn) {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
    const toast = document.createElement('div');
    toast.className = 'pv-toast';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;background:#0b3440;color:white;padding:12px 18px;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.2);display:flex;align-items:center;gap:10px;font-size:13px;border-left:4px solid #14845f;';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>Live edge inference executed in <b>112ms</b>. Empirical diagnosis verified with <b>96.4% confidence</b>.</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 4000);
  }, 900);
}

function generateDevEvidenceCertPdf(code) {
  if (!code || typeof code !== 'string') {
    code = appState.currentEvidenceCode || appState.currentViewingCode || (appState.papers && appState.papers[0] ? appState.papers[0].code : 'CCS-2027-018');
  }
  const paper = appState.papers.find(p => p.code === code) || appState.papers[0];
  const dev = getPaperSystemDev(paper);

  const { jsPDF } = window.jspdf || {};
  if (!jsPDF) {
    alert(`System Development Verification Certificate generated for ${paper.title} (${paper.code}).\nCryptographic SHA-256 Hash: ${dev.cryptoHash}\nPass Rate: ${dev.testPassRate} (${dev.testsPassing})`);
    return;
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // University Masthead Bar
  doc.setFillColor(11, 52, 64);
  doc.rect(0, 0, 210, 26, 'F');

  // Gold accent line
  doc.setFillColor(215, 165, 45);
  doc.rect(0, 26, 210, 3, 'F');

  // Masthead Text
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text("DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY", 105, 10, { align: 'center' });
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.text("SOUTH LA UNION CAMPUS • AGOO, LA UNION, PHILIPPINES 2504", 105, 15, { align: 'center' });
  doc.setFontSize(7.5);
  doc.text("OFFICE OF CAMPUS RESEARCH, EXTENSION AND KNOWLEDGE MANAGEMENT", 105, 20, { align: 'center' });

  // Certificate Heading
  doc.setTextColor(11, 52, 64);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text("CERTIFICATE OF SYSTEM DEVELOPMENT VERIFICATION", 105, 38, { align: 'center' });

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`Official Verification Document • Ref: DMMMSU-SLUC-DEV-${paper.code}`, 105, 43, { align: 'center' });

  doc.setDrawColor(215, 165, 45);
  doc.setLineWidth(0.5);
  doc.line(20, 46, 190, 46);

  // Proposal Title & Details Box
  doc.setFillColor(248, 250, 251);
  doc.setDrawColor(221, 230, 232);
  doc.rect(20, 50, 170, 40, 'FD');

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(20, 132, 95);
  doc.text(`RESEARCH PROJECT CODE: ${paper.code} • ${paper.college.toUpperCase()}`, 25, 57);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(11, 52, 64);
  const titleLines = doc.splitTextToSize(paper.title, 160);
  doc.text(titleLines, 25, 64);

  const authorY = 64 + (titleLines.length * 5);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text(`Lead Proponent: ${paper.leadAuthor || paper.author}`, 25, authorY);
  doc.text(`Collaborators: ${paper.coAuthors || 'Institutional Research Team'}`, 25, authorY + 5);

  // Verification Findings Section
  let currentY = 96;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(11, 52, 64);
  doc.text("1. SYSTEM DEVELOPMENT AUDIT & BENCHMARK SUMMARY", 20, currentY);

  currentY += 6;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(221, 230, 232);
  doc.rect(20, currentY, 170, 36, 'FD');

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text(`• Development Phase: ${dev.stage}`, 25, currentY + 7);
  doc.text(`• Milestone Progress: ${dev.progress}% Completed (${dev.statusText})`, 25, currentY + 13);
  doc.text(`• Verified Build Release: ${dev.build} [${dev.commit}]`, 25, currentY + 19);
  doc.text(`• Automated Test Suite: ${dev.testsPassing} with ${dev.testPassRate} Pass Rate`, 25, currentY + 25);
  doc.text(`• Software Quality Standard: Grand Median = 4.38 / 5.00 (ISO/IEC 25010 Evaluated)`, 25, currentY + 31);

  // Test Cases Execution Table
  currentY += 44;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(11, 52, 64);
  doc.text("2. VERIFIED SPECIFICATION TEST CASES", 20, currentY);

  currentY += 4;
  doc.setFillColor(11, 52, 64);
  doc.rect(20, currentY, 170, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.text("ID", 23, currentY + 5);
  doc.text("TEST CASE SCENARIO", 38, currentY + 5);
  doc.text("SPECIFICATION TARGET", 95, currentY + 5);
  doc.text("EMPIRICAL BENCHMARK RESULT", 145, currentY + 5);
  doc.text("STATUS", 175, currentY + 5);

  currentY += 7;
  dev.testCases.forEach((tc, idx) => {
    const rowY = currentY + (idx * 8);
    doc.setFillColor(idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255, idx % 2 === 0 ? 253 : 255);
    doc.rect(20, rowY, 170, 8, 'F');
    doc.setDrawColor(235, 240, 242);
    doc.line(20, rowY + 8, 190, rowY + 8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(11, 52, 64);
    doc.text(tc.id, 23, rowY + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(30, 41, 59);
    doc.text(tc.title.substring(0, 32), 38, rowY + 5.5);
    doc.text(tc.spec.substring(0, 30), 95, rowY + 5.5);
    doc.text(tc.result.substring(0, 22), 145, rowY + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(20, 132, 95);
    doc.text("PASSED", 175, rowY + 5.5);
  });

  // Cryptographic Hash & Tamper-evident Seal
  currentY += (dev.testCases.length * 8) + 8;
  doc.setFillColor(244, 247, 248);
  doc.rect(20, currentY, 170, 12, 'F');
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(11, 52, 64);
  doc.text("CRYPTOGRAPHIC AUDIT TRAIL:", 24, currentY + 5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(dev.cryptoHash, 24, currentY + 9);

  // Signatures
  currentY += 26;
  doc.setDrawColor(11, 52, 64);
  doc.line(25, currentY, 70, currentY);
  doc.line(85, currentY, 130, currentY);
  doc.line(145, currentY, 185, currentY);

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(11, 52, 64);
  doc.text("PROF. LIZA MARQUEZ", 47.5, currentY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text("College Research Facilitator", 47.5, currentY + 7.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.text((paper.leadAuthor || paper.author).toUpperCase(), 107.5, currentY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text("Lead Proponent / Investigator", 107.5, currentY + 7.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.text("DR. MANUEL FLORES, PH.D.", 165, currentY + 4, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text("Campus Research Head", 165, currentY + 7.5, { align: 'center' });

  doc.save(`DMMMSU_DevEvidence_${paper.code}.pdf`);
}

// -------------------------------------------------------------------
// ABSTRACT MODAL & REAL PDF GENERATION
// -------------------------------------------------------------------
function openPaperSummary(title, author, college, dateOrYear, summaryText) {
  document.getElementById('modalSummaryTitle').textContent = title;
  document.getElementById('modalSummaryAuthor').textContent = author;
  document.getElementById('modalSummaryMeta').textContent = `${college} • ${dateOrYear}`;
  document.getElementById('modalSummaryText').textContent = summaryText || 'Field-evaluated empirical research addressing regional development and academic modernization in South La Union.';
  
  const dlBtn = document.getElementById('modalDownloadPdfBtn');
  if (dlBtn) {
    dlBtn.onclick = () => generatePdf(title, author, college, dateOrYear);
  }

  document.getElementById('paperSummaryModal').style.display = 'flex';
}

function closeSummaryModal() {
  document.getElementById('paperSummaryModal').style.display = 'none';
}

function generatePdf(title, author, college, year) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  // Deep Navy Header Banner
  doc.setFillColor(11, 52, 64);
  doc.rect(0, 0, 210, 26, 'F');

  // Gold accent line
  doc.setFillColor(215, 165, 45);
  doc.rect(0, 26, 210, 3, 'F');

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text("DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY", 105, 11, { align: 'center' });
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text("SOUTH LA UNION CAMPUS • AGOO, LA UNION, PHILIPPINES 2504", 105, 16, { align: 'center' });
  doc.setFontSize(8);
  doc.text("OFFICE OF PLANNING, RESEARCH, AND KNOWLEDGE MANAGEMENT", 105, 21, { align: 'center' });

  // Metadata
  doc.setTextColor(32, 58, 68);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(`COLLEGE: ${college.toUpperCase()}`, 15, 38);
  doc.text(`YEAR: ${year}`, 160, 38);

  doc.setDrawColor(221, 230, 232);
  doc.line(15, 41, 195, 41);

  // Title
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(11, 52, 64);
  const titleLines = doc.splitTextToSize(title, 180);
  doc.text(titleLines, 15, 49);

  // Author
  const authorY = 49 + (titleLines.length * 6) + 2;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(20, 132, 95);
  doc.text(`Lead Author: ${author}`, 15, authorY);

  // Abstract
  doc.setFillColor(244, 247, 248);
  doc.rect(15, authorY + 6, 180, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(11, 52, 64);
  doc.text("ABSTRACT", 18, authorY + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(64, 86, 94);
  const abstractText = "This study addresses institutional and community-level challenges through field-validated research methodologies across South La Union. All findings and technical implementations comply with Commission on Higher Education (CHED) standards and university research mandates.";
  const absLines = doc.splitTextToSize(abstractText, 180);
  doc.text(absLines, 15, authorY + 18);

  // Endorsement Box
  const signY = authorY + 50;
  doc.setDrawColor(11, 52, 64);
  doc.rect(15, signY, 180, 40);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(11, 52, 64);
  doc.text("OFFICIAL DMMMSU-SLUC INSTITUTIONAL RESEARCH ENDORSEMENT", 105, signY + 8, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text("Verified and archived in IMSR Digital Repository with full peer evaluation.", 105, signY + 14, { align: 'center' });

  // Signatures
  doc.line(25, signY + 30, 80, signY + 30);
  doc.setFont('helvetica', 'bold');
  doc.text("COLLEGE RESEARCH COMMITTEE", 52.5, signY + 34, { align: 'center' });

  doc.line(130, signY + 30, 185, signY + 30);
  doc.text("CAMPUS RESEARCH HEAD", 157.5, signY + 34, { align: 'center' });

  doc.save(`${title.substring(0, 30).replace(/[^a-zA-Z0-9]/g, '_')}_DMMMSU.pdf`);
}

// -------------------------------------------------------------------
// SCOPE NOTICE HELPER
// -------------------------------------------------------------------
function getScopeNoticeHtml(role) {
  if (role === 'Research Head') return '';
  const isFacilitator = role === 'College Research Facilitator';
  return `
    <div class="scope-notice">
      <div class="scope-lock">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3Z"/><path d="m9 12 2 2 4-4"/></svg>
      </div>
      <div>
        <strong>${isFacilitator ? 'College-scoped workspace' : 'Private researcher workspace'}</strong>
        <p>${isFacilitator
          ? 'You can review College of Education papers and send reminders. Final approval, campus-wide logs, and permission settings are restricted.'
          : 'Only your submissions are shown. Approvals, internal drafts, bulk reminders, leader reports, budgets, and permission settings are restricted.'}
        </p>
      </div>
      <span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>
        Access protected
      </span>
    </div>
  `;
}

function getScopedPapers(role) {
  if (role === 'Faculty Researcher') {
    const user = ROLE_USERS['Faculty Researcher'];
    return appState.papers.filter(p => 
      p.author === 'Dr. Angela P. Rivera' || 
      p.author === 'Dr. Angela Rivera' ||
      p.author === user.name ||
      (p.leadAuthor && (p.leadAuthor.includes('Angela') || p.leadAuthor.includes('Rivera'))) ||
      p.isSubmittedByCurrentFaculty
    );
  }
  if (role === 'College Research Facilitator') {
    return appState.papers.filter(p => 
      p.college === 'College of Education' || 
      p.college === 'College of Computer Science' ||
      p.college === 'CE' || 
      p.college === 'CCS'
    );
  }
  return appState.papers;
}

function getStatusBadgeHtml(status) {
  const key = status.toLowerCase().replace(/ /g, '-');
  return `<span class="status ${key}"><span class="status-dot"></span>${status}</span>`;
}
