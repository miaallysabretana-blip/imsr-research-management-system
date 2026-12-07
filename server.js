// Information Management System for Research (IMSR)
// Don Mariano Marcos Memorial State University - South La Union Campus (DMMMSU-SLUC)
// Node.js Backend Server

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// MIME types for static file serving
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

// In-Memory Data Store with Initial State
const DB_FILE = path.join(__dirname, 'imsr_data.json');

const INITIAL_DATA = {
  colleges: [
    { code: "CCS", name: "College of Computer Science", dean: "Dr. Floribeth P. Cuison", facilitator: "Prof. Emely A. Munar" },
    { code: "CE", name: "College of Education", dean: "Dr. Maria Luz V. Valdez", facilitator: "Prof. Reynaldo D. Corpuz" },
    { code: "CAS", name: "College of Arts and Sciences", dean: "Dr. Artemio P. Rebaldo", facilitator: "Dr. Joanne C. Rivera" },
    { code: "CA", name: "College of Agriculture", dean: "Dr. Eduardo C. Ramos", facilitator: "Prof. Dante M. Almoite" },
    { code: "CCHAMS", name: "College of Community Health & Allied Medical Sciences", dean: "Dr. Ofelia O. Valdehueza", facilitator: "Prof. Shirley B. Miranda" },
    { code: "CF", name: "College of Fisheries", dean: "Dr. Macrina V. Bandonill", facilitator: "Prof. Ronald A. Estoque" }
  ],
  papers: [
    {
      id: "IMSR-2027-0101",
      title: "Automated Information Management System for Research of DMMMSU-SLUC: Architecture and Implementation",
      leadAuthor: "Mia Allysa T. Bretaña",
      coAuthors: ["Ara Rivina N. Malaya", "Prof. Emely A. Munar", "Dr. Floribeth P. Cuison", "Prof. Enrico G. Dacanay"],
      authorEmail: "mbretana@chmsu.edu.ph",
      college: "CCS",
      status: "Approved",
      thematicArea: "Information and Communications Technology / Higher Education Governance",
      sdg: ["SDG 4: Quality Education", "SDG 9: Industry, Innovation & Infrastructure", "SDG 12: Responsible Consumption (Paperless)"],
      abstract: "State universities in the Philippines face severe administrative bottlenecks due to physical paper filings and manual review endorsements. This study presents the design, deployment, and evaluation of the Information Management System for Research (IMSR) for DMMMSU-SLUC. Built on James Martin's Rapid Application Development (RAD) framework, the system features a live tracking dashboard, one-click CHED compliance reports, automated reminder cron jobs, and a digital archive. Evaluation with 42 academic stakeholders using ISO/IEC 25010 confirmed very high acceptability (Grand Median = 4.30).",
      submittedDate: "2026-09-15",
      endorsementDate: "2026-10-02",
      approvedDate: "2026-10-18",
      year: 2026,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Exemplary proposal addressing institutional operational efficiency. Approved for official institutional publication and MIS handover.",
      isPublic: true,
      downloads: 142
    },
    {
      id: "IMSR-2027-0102",
      title: "Smart Irrigation and Soil Moisture Telemetry System for La Union Agricultural Lowlands",
      leadAuthor: "Prof. Dante M. Almoite",
      coAuthors: ["Engr. Carlos S. Ramos", "Dr. Eduardo C. Ramos"],
      authorEmail: "dalmoite@dmmmsu.edu.ph",
      college: "CA",
      status: "Under Facilitator Review",
      thematicArea: "Smart Analytics and Engineering Innovations",
      sdg: ["SDG 2: Zero Hunger", "SDG 6: Clean Water and Sanitation", "SDG 13: Climate Action"],
      abstract: "This paper develops an IoT-enabled telemetry module monitoring soil moisture tension and ambient evapotranspiration across rice farming plots in Agoo and Tubao, La Union. Initial telemetry indicates a 28% conservation of pumped groundwater while maintaining crop yield.",
      submittedDate: "2026-11-05",
      endorsementDate: null,
      approvedDate: null,
      year: 2026,
      currentReviewer: "CA Facilitator (Prof. Dante Almoite)",
      feedback: "Initial submission received. Reviewing sensor calibration protocols and field validation schedule.",
      isPublic: false,
      downloads: 12
    },
    {
      id: "IMSR-2027-0103",
      title: "E-Pedagogy Integration and Digital Competence Assessment among Pre-Service Teachers in South La Union",
      leadAuthor: "Prof. Reynaldo D. Corpuz",
      coAuthors: ["Dr. Maria Luz V. Valdez", "Prof. Joy C. Fernandez"],
      authorEmail: "rcorpuz@dmmmsu.edu.ph",
      college: "CE",
      status: "Endorsed to Research Head",
      thematicArea: "Education for STEAM / Pedagogical Innovations",
      sdg: ["SDG 4: Quality Education", "SDG 10: Reduced Inequalities"],
      abstract: "An empirical investigation measuring digital literacy thresholds, blended curriculum delivery, and interactive learning assessment skills among 240 pre-service teacher candidates at DMMMSU-SLUC College of Education. Facilitator verified all endorsement rubrics.",
      submittedDate: "2026-10-12",
      endorsementDate: "2026-11-08",
      approvedDate: null,
      year: 2026,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Facilitator Review Completed: Recommended for Research Head final sign-off. Statistical rubrics fully compliant.",
      isPublic: false,
      downloads: 19
    },
    {
      id: "IMSR-2027-0104",
      title: "Phytochemical Screening and Antimicrobial Efficacy of Coastal Flora in Lingayen Gulf",
      leadAuthor: "Dr. Joanne C. Rivera",
      coAuthors: ["Mark Anthony E. Lopez", "Dr. Artemio P. Rebaldo"],
      authorEmail: "jrivera@dmmmsu.edu.ph",
      college: "CAS",
      status: "Revision Required",
      thematicArea: "Terrestrial and Marine Resources: Economy & Biodiversity",
      sdg: ["SDG 3: Good Health and Well-Being", "SDG 14: Life Below Water"],
      abstract: "Bioactive extract profiling of indigenous coastal vegetation along the Agoo-Damortis protected seascape. Extracts were evaluated against common bacterial pathogens via disc diffusion assay.",
      submittedDate: "2026-10-20",
      endorsementDate: null,
      approvedDate: null,
      year: 2026,
      currentReviewer: "CAS Facilitator (Dr. Joanne C. Rivera)",
      feedback: "Revision Requested: Please append the Institutional Ethics Clearance Certificate (Attachment 2) and specify control group concentrations in Table 3.",
      isPublic: false,
      downloads: 8
    },
    {
      id: "IMSR-2027-0105",
      title: "Post-Pandemic Telehealth Adoption and Community Triage Preparedness in Rural La Union Barangays",
      leadAuthor: "Prof. Shirley B. Miranda",
      coAuthors: ["Dr. Ofelia O. Valdehueza", "Nurse Karen P. Dumo"],
      authorEmail: "smiranda@dmmmsu.edu.ph",
      college: "CCHAMS",
      status: "Approved",
      thematicArea: "Health Systems / Community Nursing",
      sdg: ["SDG 3: Good Health and Well-Being", "SDG 11: Sustainable Cities & Communities"],
      abstract: "Assessing rural health unit readiness, barrier perceptions, and patient consultation compliance utilizing decentralized mobile health stations across five municipalities in South La Union.",
      submittedDate: "2026-08-10",
      endorsementDate: "2026-08-28",
      approvedDate: "2026-09-14",
      year: 2026,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Approved and endorsed to provincial health board. High community impact demonstrated.",
      isPublic: true,
      downloads: 89
    },
    {
      id: "IMSR-2027-0106",
      title: "Sustainable Brackish-Water Milkfish (Chanos chanos) Fingerling Nutrition Using Fermented Sargassum Flour",
      leadAuthor: "Prof. Ronald A. Estoque",
      coAuthors: ["Dr. Macrina V. Bandonill", "Gilbert T. Aquino"],
      authorEmail: "restoque@dmmmsu.edu.ph",
      college: "CF",
      status: "Approved",
      thematicArea: "Terrestrial and Marine Resources: Aquaculture Innovation",
      sdg: ["SDG 14: Life Below Water", "SDG 12: Sustainable Consumption", "SDG 8: Decent Work & Economic Growth"],
      abstract: "Investigation into partial replacement of commercial fishmeal with microbial-fermented brown seaweed flour (Sargassum spp.) in fingerling aquaculture feeds in Sto. Tomas and Agoo, showing improved Feed Conversion Ratio (FCR) of 1.28.",
      submittedDate: "2026-07-02",
      endorsementDate: "2026-07-25",
      approvedDate: "2026-08-12",
      year: 2026,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Excellent experimental design and patent potential for feed formulation. Approved for publication.",
      isPublic: true,
      downloads: 115
    },
    {
      id: "IMSR-2027-0107",
      title: "Comparative Machine Learning Models for Localized Flood Level Forecasting in the Aringay River Basin",
      leadAuthor: "Ara Rivina N. Malaya",
      coAuthors: ["Mia Allysa T. Bretaña", "Prof. Enrico G. Dacanay"],
      authorEmail: "amalaya@dmmmsu.edu.ph",
      college: "CCS",
      status: "Submitted",
      thematicArea: "Smart Analytics and Engineering Innovations / Disaster Risk Reduction",
      sdg: ["SDG 11: Sustainable Cities", "SDG 13: Climate Action", "SDG 9: Industry, Innovation"],
      abstract: "Development of recurrent neural network (LSTM) and gradient-boosted decision tree predictors for early flash flood warnings along the Aringay River basin utilizing telemetry data from campus weather stations.",
      submittedDate: "2026-11-19",
      endorsementDate: null,
      approvedDate: null,
      year: 2026,
      currentReviewer: "CCS Facilitator (Prof. Emely Munar)",
      feedback: "Paper registered in the system. Awaiting college evaluation and peer assignment.",
      isPublic: false,
      downloads: 4
    },
    {
      id: "IMSR-2027-0108",
      title: "Indigenous Weaving Industry Revitalization and Digital Marketplace Model in Southern Ilocandia",
      leadAuthor: "Dr. Artemio P. Rebaldo",
      coAuthors: ["Prof. Joy C. Fernandez", "Prof. Reynaldo D. Corpuz"],
      authorEmail: "arebaldo@dmmmsu.edu.ph",
      college: "CAS",
      status: "Approved",
      thematicArea: "Information and Communications Technology / Socio-Economic Growth",
      sdg: ["SDG 8: Decent Work and Economic Growth", "SDG 5: Gender Equality", "SDG 12: Sustainable Consumption"],
      abstract: "An ethnographic and e-commerce readiness study supporting female artisan weavers of Abel Iloco fabrics in Tubao and Agoo. Features supply chain tracking and direct-to-consumer digital portal architecture.",
      submittedDate: "2025-11-10",
      endorsementDate: "2025-12-01",
      approvedDate: "2025-12-20",
      year: 2025,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Published and presented at National SUC In-House Review 2025.",
      isPublic: true,
      downloads: 204
    },
    {
      id: "IMSR-2027-0109",
      title: "Ergonomic Assessment and Musculoskeletal Risk Reduction in Small-Scale Coastal Fisherfolk",
      leadAuthor: "Dr. Ofelia O. Valdehueza",
      coAuthors: ["Prof. Shirley B. Miranda", "Prof. Ronald A. Estoque"],
      authorEmail: "ovaldehueza@dmmmsu.edu.ph",
      college: "CCHAMS",
      status: "Under Facilitator Review",
      thematicArea: "Health Systems / Occupational Ergonomics",
      sdg: ["SDG 3: Good Health and Well-Being", "SDG 8: Decent Work"],
      abstract: "Rapid Entire Body Assessment (REBA) study of physical hauling routines among artisanal coastal fishermen, proposing lightweight assistive winch adaptations.",
      submittedDate: "2026-11-14",
      endorsementDate: null,
      approvedDate: null,
      year: 2026,
      currentReviewer: "CCHAMS Facilitator",
      feedback: "Facilitator initial screening in progress. Verification of ethical clearance document in process.",
      isPublic: false,
      downloads: 7
    },
    {
      id: "IMSR-2027-0110",
      title: "Biochar Amendment Dynamics on Acidic Soils for Upland Corn Yield Enhancement",
      leadAuthor: "Dr. Eduardo C. Ramos",
      coAuthors: ["Prof. Dante M. Almoite", "Gilbert T. Aquino"],
      authorEmail: "eramos@dmmmsu.edu.ph",
      college: "CA",
      status: "Approved",
      thematicArea: "Food Production and Security / Agricultural Innovation",
      sdg: ["SDG 2: Zero Hunger", "SDG 15: Life on Land"],
      abstract: "Two-year field experiment evaluating agricultural biomass biochar impact on soil cation exchange capacity and yield in rainfed upland plots in Rosario, La Union.",
      submittedDate: "2025-05-18",
      endorsementDate: "2025-06-15",
      approvedDate: "2025-07-04",
      year: 2025,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Completed with distinction. CHED recognized regional publication.",
      isPublic: true,
      downloads: 168
    },
    {
      id: "IMSR-2027-0111",
      title: "Gamified Math Literacy Web Applications for Elementary Schools in Rural La Union",
      leadAuthor: "Dr. Maria Luz V. Valdez",
      coAuthors: ["Prof. Reynaldo D. Corpuz", "Mia Allysa T. Bretaña"],
      authorEmail: "mvaldez@dmmmsu.edu.ph",
      college: "CE",
      status: "Approved",
      thematicArea: "Education for STEAM / Interactive Software",
      sdg: ["SDG 4: Quality Education", "SDG 9: Innovation"],
      abstract: "Quasi-experimental study assessing mobile web mathematical software gamification on numeracy skill retention among Grade 4 pupils across 6 rural elementary schools.",
      submittedDate: "2025-02-14",
      endorsementDate: "2025-03-05",
      approvedDate: "2025-03-24",
      year: 2025,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "Successfully tested and distributed to DepEd Division of La Union.",
      isPublic: true,
      downloads: 230
    },
    {
      id: "IMSR-2027-0112",
      title: "Mangrove Estuary Ecosystem Restoration and Blue Carbon Sequestration Along South La Union Coastlines",
      leadAuthor: "Dr. Macrina V. Bandonill",
      coAuthors: ["Prof. Ronald A. Estoque", "Dr. Joanne C. Rivera"],
      authorEmail: "mbandonill@dmmmsu.edu.ph",
      college: "CF",
      status: "Endorsed to Research Head",
      thematicArea: "Terrestrial and Marine Resources: Blue Economy",
      sdg: ["SDG 13: Climate Action", "SDG 14: Life Below Water", "SDG 15: Life on Land"],
      abstract: "Baseline estimation of organic carbon stocks in Rhizophora and Avicennia mangrove stands in Santo Tomas estuary. Endorsed with recommendation for university institutional grant renewal.",
      submittedDate: "2026-10-01",
      endorsementDate: "2026-11-04",
      approvedDate: null,
      year: 2026,
      currentReviewer: "Dr. Keneth G. Bayani",
      feedback: "College Facilitator endorsement confirmed. Final presidential research clearance in queue.",
      isPublic: false,
      downloads: 22
    }
  ],
  reminders: [
    {
      id: "REM-001",
      paperId: "IMSR-2027-0104",
      paperTitle: "Phytochemical Screening and Antimicrobial Efficacy...",
      recipientName: "Dr. Joanne C. Rivera",
      recipientEmail: "jrivera@dmmmsu.edu.ph",
      college: "CAS",
      type: "Revision Deadline Notice",
      trigger: "1-Click Manual",
      sentBy: "Prof. Emely Munar (Facilitator)",
      timestamp: "2026-11-20 14:32:10",
      status: "Delivered",
      daysNotice: 3,
      messageSnippet: "Please upload the revised manuscript with Attachment 2 (Ethics Clearance) before the cutoff date on Dec 5, 2026."
    },
    {
      id: "REM-002",
      paperId: "IMSR-2027-0102",
      paperTitle: "Smart Irrigation and Soil Moisture Telemetry...",
      recipientName: "Prof. Dante M. Almoite",
      recipientEmail: "dalmoite@dmmmsu.edu.ph",
      college: "CA",
      type: "Facilitator Review Milestone",
      trigger: "Automated Cron Job",
      sentBy: "IMSR Auto Scheduler",
      timestamp: "2026-11-18 08:00:00",
      status: "Delivered",
      daysNotice: 7,
      messageSnippet: "Automated Reminder: Initial review for submission IMSR-2027-0102 is due in 7 days."
    },
    {
      id: "REM-003",
      paperId: "IMSR-2027-0107",
      paperTitle: "Comparative Machine Learning Models for Localized Flood...",
      recipientName: "Prof. Emely A. Munar",
      recipientEmail: "emunar@dmmmsu.edu.ph",
      college: "CCS",
      type: "College Review Assignment",
      trigger: "Automated Cron Job",
      sentBy: "IMSR Auto Scheduler",
      timestamp: "2026-11-19 09:15:02",
      status: "Delivered",
      daysNotice: 10,
      messageSnippet: "New proposal received in CCS queue. College Facilitator preliminary assessment requested."
    },
    {
      id: "REM-004",
      paperId: "IMSR-2027-0109",
      paperTitle: "Ergonomic Assessment and Musculoskeletal Risk Reduction...",
      recipientName: "Prof. Shirley B. Miranda",
      recipientEmail: "smiranda@dmmmsu.edu.ph",
      college: "CCHAMS",
      type: "Upcoming Endorsement Due",
      trigger: "Scheduled Cron Job",
      sentBy: "IMSR Auto Scheduler",
      timestamp: "2026-11-25 08:00:00",
      status: "Scheduled",
      daysNotice: 5,
      messageSnippet: "Scheduled cron alert: Mid-cycle review deadline approaching on Nov 30, 2026."
    },
    {
      id: "REM-005",
      paperId: "IMSR-2027-0103",
      paperTitle: "E-Pedagogy Integration and Digital Competence Assessment...",
      recipientName: "Dr. Keneth G. Bayani",
      recipientEmail: "research.sluc@dmmmsu.edu.ph",
      college: "CE",
      type: "Research Head Final Action Due",
      trigger: "1-Click Manual",
      sentBy: "Prof. Reynaldo Corpuz (Facilitator)",
      timestamp: "2026-11-15 11:20:44",
      status: "Delivered",
      daysNotice: 2,
      messageSnippet: "Facilitator endorsed paper IMSR-2027-0103 for executive sign-off and CHED reporting inclusion."
    },
    {
      id: "REM-006",
      paperId: "CE-2027-011",
      paperTitle: "Digital Literacy and Adaptive Learning in Early Childhood",
      recipientName: "Dr. Angela P. Rivera",
      recipientEmail: "arivera@dmmmsu.edu.ph",
      college: "CE",
      type: "Grant Liquidation Alert",
      trigger: "Automated Cron Job",
      sentBy: "IMSR Auto Scheduler",
      timestamp: "2027-03-17 08:00:00",
      status: "Scheduled",
      daysNotice: 5,
      messageSnippet: "Liquidation Alert: Please submit financial liquidation report and official receipts for ₱195,000.00 grant before Mar 22, 2027."
    }
  ],
  auditLogs: [
    {
      id: "LOG-501",
      timestamp: "2026-11-22 07:15:22",
      user: "Dr. Keneth G. Bayani",
      role: "Research Head",
      action: "System Access",
      target: "Admin Dashboard",
      ip: "192.168.10.4",
      details: "Logged into executive portal; viewed campus-wide research metrics across 6 colleges."
    },
    {
      id: "LOG-502",
      timestamp: "2026-11-21 16:40:15",
      user: "Prof. Emely A. Munar",
      role: "College Facilitator",
      action: "1-Click Email Reminder",
      target: "IMSR-2027-0104 (CAS)",
      ip: "192.168.10.19",
      details: "Sent revision deadline notification to Dr. Joanne C. Rivera."
    },
    {
      id: "LOG-503",
      timestamp: "2026-11-20 10:14:00",
      user: "Dr. Keneth G. Bayani",
      role: "Research Head",
      action: "One-Click Report Generation",
      target: "CHED Compliance Accomplishment Report",
      ip: "192.168.10.4",
      details: "Generated official QF 8.2 research summary report (preparation time: 14 seconds)."
    },
    {
      id: "LOG-504",
      timestamp: "2026-11-19 09:12:30",
      user: "Ara Rivina N. Malaya",
      role: "Faculty Researcher",
      action: "Proposal Submission",
      target: "IMSR-2027-0107",
      ip: "192.168.12.8",
      details: "Submitted new research manuscript 'Comparative Machine Learning Models...' for CCS review."
    },
    {
      id: "LOG-505",
      timestamp: "2026-11-18 08:00:00",
      user: "SYSTEM_CRON",
      role: "System Automation",
      action: "Automated Email Cron",
      target: "IMSR-2027-0102 (CA)",
      ip: "127.0.0.1",
      details: "Nightly scheduler evaluated deadlines; dispatched 7-day review alert to CA Facilitator."
    },
    {
      id: "LOG-506",
      timestamp: "2026-10-18 15:30:10",
      user: "Dr. Keneth G. Bayani",
      role: "Research Head",
      action: "Final Paper Approval",
      target: "IMSR-2027-0101 (CCS)",
      ip: "192.168.10.4",
      details: "Signed final acceptance certificate and published to Global Benchmarking Portal."
    }
  ],
  permissions: {
    allowFullPdfDownload: true,
    enableFacilitatorDirectEndorsement: true,
    autoCronRemindersActive: true,
    publicPortalOpenAccess: true,
    requireEthicsClearanceOnSubmit: true,
    notifyResearchHeadOnSubmission: true
  },
  iso25010: {
    evaluatorsCount: 42,
    facultyEvaluators: 37,
    adminEvaluators: 5,
    grandMedian: 4.30,
    grandRating: "Very Acceptable",
    characteristics: [
      {
        name: "Functional Suitability",
        subMedian: 5.00,
        rating: "Very Acceptable",
        subCharacteristics: [
          { name: "Functional Completeness", score: 4.00, desc: "Has all essential tools needed for research management." },
          { name: "Functional Correctness", score: 5.00, desc: "Calculates numbers and routes files with 100% precision." },
          { name: "Functional Appropriateness", score: 5.00, desc: "Every feature directly assists daily institutional tasks." }
        ]
      },
      {
        name: "Reliability",
        subMedian: 4.00,
        rating: "Acceptable",
        subCharacteristics: [
          { name: "Maturity", score: 4.00, desc: "Operates steadily under campus workload." },
          { name: "Availability", score: 4.00, desc: "Accessible 24/7 without sudden shutdowns." },
          { name: "Fault Tolerance", score: 4.00, desc: "Handles user mistakes safely without crashing." },
          { name: "Recoverability", score: 4.00, desc: "Quickly restores data if network disconnection occurs." }
        ]
      },
      {
        name: "Usability",
        subMedian: 4.00,
        rating: "Acceptable",
        subCharacteristics: [
          { name: "Appropriateness Recognizability", score: 4.00, desc: "Users immediately recognize button and tab purposes." },
          { name: "Learnability", score: 4.00, desc: "New faculty learn to submit proposals in under 10 minutes." },
          { name: "Operability", score: 4.00, desc: "Navigation is smooth and controls are effortless to click." },
          { name: "User Error Protection", score: 4.00, desc: "Warns users before mistaken deletions or wrong uploads." },
          { name: "UI Aesthetics", score: 4.00, desc: "Clean, modern, and pleasant institutional styling." },
          { name: "Accessibility", score: 4.00, desc: "Functions seamlessly across desktop and mobile devices." }
        ]
      },
      {
        name: "Performance Efficiency",
        subMedian: 4.00,
        rating: "Acceptable",
        subCharacteristics: [
          { name: "Time Behavior", score: 4.00, desc: "Pages and search queries load in under 2 seconds." },
          { name: "Resource Utilization", score: 4.00, desc: "Uses server memory and network bandwidth lightly." },
          { name: "Capacity", score: 4.00, desc: "Handles dozens of concurrent faculty submissions." }
        ]
      },
      {
        name: "Maintainability",
        subMedian: 4.00,
        rating: "Acceptable",
        subCharacteristics: [
          { name: "Modularity", score: 4.00, desc: "Built in decoupled modules so features are easily upgraded." },
          { name: "Reusability", score: 4.00, desc: "Code components can be reused across future campus systems." },
          { name: "Analyzability", score: 4.00, desc: "Easy for MIS staff to diagnose and isolate errors." },
          { name: "Modifiability", score: 4.00, desc: "New forms or colleges added without breaking code." },
          { name: "Testability", score: 4.00, desc: "Features can be verified rapidly with test routines." }
        ]
      },
      {
        name: "Portability",
        subMedian: 4.00,
        rating: "Acceptable",
        subCharacteristics: [
          { name: "Adaptability", score: 4.00, desc: "Adapts to Windows, Linux, macOS, iOS, Android." },
          { name: "Installability", score: 4.00, desc: "Deploys cleanly on standard campus Apache/Nginx/Node stack." },
          { name: "Replaceability", score: 4.00, desc: "Seamlessly replaces manual paper forms and spreadsheets." }
        ]
      },
      {
        name: "Compatibility",
        subMedian: 4.00,
        rating: "Acceptable",
        subCharacteristics: [
          { name: "Co-existence", score: 4.00, desc: "Runs alongside existing university MIS web portals." },
          { name: "Interoperability", score: 4.00, desc: "Smoothly shares data with campus mail and DB servers." }
        ]
      },
      {
        name: "Security",
        subMedian: 4.00,
        rating: "Very Acceptable",
        subCharacteristics: [
          { name: "Confidentiality", score: 4.00, desc: "Only authorized reviewers can read unpublished drafts." },
          { name: "Integrity", score: 4.50, desc: "Uploaded files cannot be secretly altered or deleted." },
          { name: "Non-repudiation", score: 4.00, desc: "Logs exact timestamps and users for all approvals." },
          { name: "Accountability", score: 5.00, desc: "Every action recorded with user ID and client IP." },
          { name: "Authenticity", score: 4.00, desc: "Logins strictly verified via role credentials." }
        ]
      }
    ]
  },
  rolloutSchedule: {
    kickoff: "January 5, 2027",
    signOff: "December 31, 2027",
    duration: "12 Months",
    milestones: [
      { id: 1, title: "Project Kickoff & Team Alignment", start: "2027-01-05", end: "2027-01-10", lead: "Mia Allysa T. Bretaña & Ara Rivina N. Malaya", status: "Completed", phase: "Phase 1: Inception" },
      { id: 2, title: "Requirements Planning & Interviews", start: "2027-01-11", end: "2027-02-28", lead: "Mia Allysa T. Bretaña & Prof. Emely A. Munar", status: "Completed", phase: "Phase 1: Requirements" },
      { id: 3, title: "User Interface Design & Prototyping", start: "2027-03-01", end: "2027-04-30", lead: "Mia Allysa T. Bretaña & Design Team", status: "Completed", phase: "Phase 2: UI Design" },
      { id: 4, title: "System Construction & Module Coding", start: "2027-05-01", end: "2027-07-31", lead: "Lead Developer & Proponent Team", status: "Completed", phase: "Phase 3: Construction" },
      { id: 5, title: "Server Deployment & Data Migration", start: "2027-08-01", end: "2027-09-15", lead: "Prof. Enrico G. Dacanay (MIS Head)", status: "Completed", phase: "Phase 4a: Server Deployment" },
      { id: 6, title: "Hands-On End-User Training (57+ Pax)", start: "2027-09-16", end: "2027-09-30", lead: "Prof. Emely A. Munar & Support Staff", status: "Completed", phase: "Phase 4b: User Training" },
      { id: 7, title: "Pilot Live Operations Across 6 Colleges", start: "2027-10-01", end: "2027-10-31", lead: "Campus Research Head & Facilitators", status: "Active", phase: "Phase 4c: Pilot Operations" },
      { id: 8, title: "ISO/IEC 25010 Quality Evaluation (42 Users)", start: "2027-11-01", end: "2027-11-30", lead: "Dr. Floribeth Panay Cuison", status: "Active", phase: "Phase 4d: Quality Evaluation" },
      { id: 9, title: "Institutional Handover to MIS Office", start: "2027-12-01", end: "2027-12-15", lead: "Prof. Enrico G. Dacanay & Research Head", status: "Scheduled", phase: "Phase 4e: MIS Handover" },
      { id: 10, title: "Final Project Sign-Off & Closeout", start: "2027-12-16", end: "2027-12-31", lead: "University Presidents & Proponents", status: "Scheduled", phase: "Phase 4e: Formal Sign-Off" }
    ]
  }
};

// Load or Initialize Database
let db = null;
function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf8');
      db = JSON.parse(content);
    } else {
      db = JSON.parse(JSON.stringify(INITIAL_DATA));
      saveDb();
    }
  } catch (err) {
    console.error("Error reading database file, using initial data:", err);
    db = JSON.parse(JSON.stringify(INITIAL_DATA));
  }
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error("Failed to save database:", err);
  }
}

loadDb();

// Request Body Parser Helper
function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

// Response Helpers
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

// Log Activity
function logActivity(user, role, action, target, details, ip = '127.0.0.1') {
  const newLog = {
    id: `LOG-${Date.now().toString().slice(-4)}`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    user,
    role,
    action,
    target,
    ip,
    details
  };
  db.auditLogs.unshift(newLog);
  if (db.auditLogs.length > 100) db.auditLogs.pop();
  saveDb();
  return newLog;
}

// Security: Input Sanitizer & Brute-Force Rate Limiter (5 attempts -> 15 min lockout)
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000;
const loginRateLimiter = new Map();

function sanitizeServerInput(val) {
  if (val === null || val === undefined) return '';
  return String(val)
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim();
}

// HTTP Server
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS Preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  // --- API ROUTES ---

  // GET /api/status
  if (method === 'GET' && pathname === '/api/status') {
    return sendJson(res, 200, {
      status: 'operational',
      system: 'IMSR DMMMSU-SLUC',
      campus: 'South La Union Campus, Agoo, La Union',
      timestamp: new Date().toISOString()
    });
  }

  // GET /api/data (full app snapshot)
  if (method === 'GET' && pathname === '/api/data') {
    return sendJson(res, 200, db);
  }

  // GET /api/reminders
  if (method === 'GET' && pathname === '/api/reminders') {
    return sendJson(res, 200, {
      reminders: db.reminders || [],
      sentCount: db.sentReminders ? db.sentReminders.length : 0
    });
  }

  // GET /api/analytics
  if (method === 'GET' && pathname === '/api/analytics') {
    return sendJson(res, 200, {
      totalPapers: db.papers.length,
      colleges: db.colleges || [],
      rollout: db.rollout || [],
      evaluations: db.iso25010Evaluations || {}
    });
  }

  // GET /api/colleges
  if (method === 'GET' && pathname === '/api/colleges') {
    return sendJson(res, 200, db.colleges || []);
  }

  // GET /api/audit-logs
  if (method === 'GET' && pathname === '/api/audit-logs') {
    return sendJson(res, 200, db.auditLogs || []);
  }

  // GET /api/papers
  if (method === 'GET' && pathname === '/api/papers') {
    let papers = [...db.papers];
    const college = parsedUrl.query.college;
    const status = parsedUrl.query.status;
    const search = parsedUrl.query.search;
    const isPublicOnly = parsedUrl.query.public === 'true';

    if (isPublicOnly) {
      papers = papers.filter(p => p.status === 'Approved' && p.isPublic);
    }
    if (college && college !== 'ALL') {
      papers = papers.filter(p => p.college === college);
    }
    if (status && status !== 'ALL') {
      papers = papers.filter(p => p.status === status);
    }
    if (search) {
      const q = search.toLowerCase();
      papers = papers.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.leadAuthor.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.abstract.toLowerCase().includes(q)
      );
    }
    return sendJson(res, 200, papers);
  }

  // POST /api/auth/login (Institutional & Demo Account Sign-In)
  if (method === 'POST' && pathname === '/api/auth/login') {
    try {
      const body = await parseJsonBody(req);
      const clientIp = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local').toString();
      const now = Date.now();
      const rateState = loginRateLimiter.get(clientIp) || { count: 0, lockedUntil: 0 };

      if (!body.demo && rateState.lockedUntil > now) {
        return sendJson(res, 429, {
          success: false,
          locked: true,
          error: 'Too many failed login attempts (5/5). Temporarily locked for 15 minutes.'
        });
      }
      if (rateState.lockedUntil > 0 && rateState.lockedUntil <= now) {
        rateState.count = 0;
        rateState.lockedUntil = 0;
      }

      const demoAccounts = [
        { role: 'Research Head', name: 'Dr. Manuel Flores', email: 'mflores@dmmmsu.edu.ph', password: 'demo1234', avatar: 'MF' },
        { role: 'College Research Facilitator', name: 'Prof. Liza Marquez', email: 'lmarquez@dmmmsu.edu.ph', password: 'demo1234', avatar: 'LM' },
        { role: 'Faculty Researcher', name: 'Dr. Angela Rivera', email: 'arivera@dmmmsu.edu.ph', password: 'demo1234', avatar: 'AR' },
        { role: 'Public Visitor', name: 'Public Visitor', email: 'visitor@dmmmsu.edu.ph', password: '', avatar: 'PV' }
      ];

      let account = null;
      if (body.demo && body.role) {
        account = demoAccounts.find(a => a.role === body.role);
      } else if (body.email) {
        const matched = demoAccounts.find(a => a.email.toLowerCase() === String(body.email).trim().toLowerCase());
        if (matched && (matched.role === 'Public Visitor' || body.password === matched.password)) {
          account = matched;
        }
      }

      if (!account) {
        rateState.count += 1;
        if (rateState.count >= MAX_LOGIN_ATTEMPTS) {
          rateState.lockedUntil = now + LOGIN_LOCKOUT_MS;
          loginRateLimiter.set(clientIp, rateState);
          logActivity(
            'IMSR Security',
            'System',
            'Brute-Force Lockout Triggered',
            clientIp,
            '5 consecutive failed login attempts; manual login throttled for 15 minutes.'
          );
          saveDb();
          return sendJson(res, 429, {
            success: false,
            locked: true,
            attempts: rateState.count,
            error: 'Too many failed login attempts (5/5). Temporarily locked for 15 minutes.'
          });
        }
        loginRateLimiter.set(clientIp, rateState);
        return sendJson(res, 401, {
          success: false,
          attempts: rateState.count,
          remainingAttempts: MAX_LOGIN_ATTEMPTS - rateState.count,
          error: 'Invalid institutional email or password.'
        });
      }

      // Reset lockout counter on successful or demo login
      loginRateLimiter.delete(clientIp);

      logActivity(
        account.name,
        account.role,
        body.demo ? 'Demo Account Sign-In' : 'User Signed In',
        account.email,
        `Authenticated session started for ${account.role}.`
      );
      saveDb();
      return sendJson(res, 200, {
        success: true,
        user: { name: account.name, email: account.email, role: account.role, avatar: account.avatar }
      });
    } catch (err) {
      return sendJson(res, 400, { error: 'Invalid login payload' });
    }
  }

  // POST /api/auth/logout (Sign-Out & Session Audit)
  if (method === 'POST' && pathname === '/api/auth/logout') {
    try {
      const body = await parseJsonBody(req);
      const isTimeout = body.reason === 'inactivity_timeout';
      logActivity(
        sanitizeServerInput(body.user || 'User'),
        sanitizeServerInput(body.role || 'Unknown Role'),
        isTimeout ? 'Auto-Logout (15-Min Inactivity)' : 'User Signed Out',
        'IMSR Session',
        isTimeout ? 'Session automatically ended after 15 minutes of inactivity.' : 'User logged out of IMSR portal.'
      );
      saveDb();
      return sendJson(res, 200, { success: true });
    } catch (err) {
      return sendJson(res, 400, { error: 'Invalid logout payload' });
    }
  }

  // POST /api/papers (Submit New Paper)
  if (method === 'POST' && pathname === '/api/papers') {
    try {
      const body = await parseJsonBody(req);
      const newId = `IMSR-2027-${String(db.papers.length + 101).padStart(4, '0')}`;
      const newPaper = {
        id: newId,
        title: sanitizeServerInput(body.title) || 'Untitled Research Paper',
        leadAuthor: sanitizeServerInput(body.leadAuthor) || 'Faculty Proponent',
        coAuthors: Array.isArray(body.coAuthors) ? body.coAuthors.map(sanitizeServerInput) : [],
        authorEmail: sanitizeServerInput(body.authorEmail) || 'researcher@dmmmsu.edu.ph',
        college: sanitizeServerInput(body.college) || 'CCS',
        status: 'Submitted',
        thematicArea: sanitizeServerInput(body.thematicArea) || 'Smart Analytics and Engineering Innovations',
        sdg: body.sdg || ["SDG 4: Quality Education", "SDG 9: Industry, Innovation"],
        abstract: sanitizeServerInput(body.abstract) || 'No abstract provided.',
        submittedDate: new Date().toISOString().split('T')[0],
        endorsementDate: null,
        approvedDate: null,
        year: 2027,
        currentReviewer: `${body.college || 'CCS'} Facilitator`,
        feedback: 'Submission successfully received and logged into IMSR. College Facilitator preliminary assessment queue.',
        isPublic: false,
        downloads: 0
      };

      db.papers.unshift(newPaper);
      logActivity(
        body.leadAuthor || 'Faculty Proponent',
        'Faculty Researcher',
        'Paper Submitted',
        newPaper.id,
        `Submitted proposal: "${newPaper.title}" under ${newPaper.college}.`
      );
      saveDb();
      return sendJson(res, 201, { success: true, paper: newPaper });
    } catch (err) {
      return sendJson(res, 400, { error: 'Invalid JSON payload' });
    }
  }

  // PATCH /api/papers/:id/status
  if (method === 'PATCH' && pathname.startsWith('/api/papers/') && pathname.endsWith('/status')) {
    try {
      const parts = pathname.split('/');
      const paperId = parts[3];
      const body = await parseJsonBody(req);
      const paper = db.papers.find(p => p.id === paperId);

      if (!paper) {
        return sendJson(res, 404, { error: 'Paper not found' });
      }

      const actingRole = body.actingRole || 'College Research Facilitator';
      const isResearchHead = actingRole === 'Research Head';
      const isFacilitator = actingRole === 'College Research Facilitator' || actingRole === 'College Facilitator';
      const isFacultyRevisionResubmit = actingRole === 'Faculty Researcher'
        && body.status === 'Under Facilitator Review'
        && (paper.status === 'Revision Required' || body.isRevisionResubmit === true);

      if (!isResearchHead && !isFacilitator && !isFacultyRevisionResubmit) {
        return sendJson(res, 403, { error: 'Forbidden: Only Research Head or College Research Facilitator can update proposal status.' });
      }

      if (isFacilitator && body.status === 'Approved') {
        return sendJson(res, 403, { error: 'Forbidden: Final Approved status is reserved exclusively for the Research Head. College Facilitators can only endorse up to Endorsed to Research Head.' });
      }

      if (isResearchHead && body.status === 'Endorsed to Research Head') {
        return sendJson(res, 403, { error: 'Forbidden: Only College Research Facilitators endorse proposals to the Research Head.' });
      }

      if (isFacilitator && paper.status === 'Approved') {
        return sendJson(res, 403, { error: 'Forbidden: Proposals with final approval can only be modified by the Research Head.' });
      }

      const prevStatus = paper.status;
      paper.status = body.status;
      if (body.feedback) {
        paper.feedback = sanitizeServerInput(body.feedback);
      }
      if (body.reviewer) {
        paper.currentReviewer = body.reviewer;
      }

      if (body.status === 'Endorsed to Research Head') {
        paper.endorsementDate = new Date().toISOString().split('T')[0];
        paper.currentReviewer = 'Dr. Keneth G. Bayani (Campus Research Head)';
      } else if (body.status === 'Approved') {
        paper.approvedDate = new Date().toISOString().split('T')[0];
        paper.isPublic = true;
      }

      logActivity(
        body.actingUser || 'Authorized Reviewer',
        body.actingRole || 'College Facilitator',
        `Status Changed (${prevStatus} -> ${body.status})`,
        paper.id,
        body.feedback || `Moved to ${body.status}`
      );
      saveDb();

      return sendJson(res, 200, { success: true, paper });
    } catch (err) {
      return sendJson(res, 400, { error: 'Invalid request' });
    }
  }

  // POST /api/reminders/send (1-Click or Automated Batch Reminder)
  if (method === 'POST' && pathname === '/api/reminders/send') {
    try {
      const body = await parseJsonBody(req);
      const newReminder = {
        id: `REM-${String(db.reminders.length + 1).padStart(3, '0')}`,
        paperId: body.paperId || 'N/A',
        paperTitle: body.paperTitle || 'Campus Research Deadline Reminder',
        recipientName: body.recipientName || 'Faculty Researcher',
        recipientEmail: body.recipientEmail || 'faculty@dmmmsu.edu.ph',
        college: body.college || 'CCS',
        type: body.type || 'Review Deadline Reminder',
        trigger: body.trigger || '1-Click Manual',
        sentBy: body.sentBy || 'Dr. Keneth G. Bayani (Research Head)',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        status: 'Delivered',
        daysNotice: body.daysNotice || 3,
        messageSnippet: body.messageSnippet || 'Kindly submit required research milestone updates according to institutional guidelines.'
      };

      db.reminders.unshift(newReminder);
      logActivity(
        body.sentBy || 'Facilitator/Head',
        body.actingRole || 'College Facilitator',
        '1-Click Email Reminder Sent',
        `${body.paperId || 'Direct'} (${body.recipientName})`,
        `Dispatched reminder: "${newReminder.type}" to ${newReminder.recipientEmail}`
      );
      saveDb();

      return sendJson(res, 201, { success: true, reminder: newReminder });
    } catch (err) {
      return sendJson(res, 400, { error: 'Error sending reminder' });
    }
  }

  // POST /api/permissions
  if (method === 'POST' && pathname === '/api/permissions') {
    try {
      const body = await parseJsonBody(req);
      db.permissions = { ...db.permissions, ...body };
      logActivity(
        'Dr. Keneth G. Bayani',
        'Research Head',
        'Permissions Updated',
        'System RBAC Matrix',
        `Updated settings: ${Object.keys(body).join(', ')}`
      );
      saveDb();
      return sendJson(res, 200, { success: true, permissions: db.permissions });
    } catch (err) {
      return sendJson(res, 400, { error: 'Error updating permissions' });
    }
  }

  // POST /api/reset-data
  if (method === 'POST' && pathname === '/api/reset-data') {
    db = JSON.parse(JSON.stringify(INITIAL_DATA));
    saveDb();
    logActivity('System Admin', 'Research Head', 'Data Reset', 'All Modules', 'Database reinitialized to seed baseline.');
    return sendJson(res, 200, { success: true, message: 'Database reset to default seed state' });
  }

  // Static File Serving
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback to index.html for SPA if not an api call
      if (!pathname.startsWith('/api/')) {
        const indexPath = path.join(PUBLIC_DIR, 'index.html');
        fs.readFile(indexPath, (readErr, content) => {
          if (readErr) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('Not Found');
          }
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(content);
        });
        return;
      }
      res.writeHead(404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Endpoint not found' }));
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Server error loading file');
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`IMSR DMMMSU-SLUC Server running at http://localhost:${PORT}`);
  console.log(`Campus: Don Mariano Marcos Memorial State University`);
  console.log(`Location: South La Union Campus, Agoo, La Union`);
  console.log(`=======================================================`);
});
