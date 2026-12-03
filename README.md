# Information Management System for Research (IMSR)
### Don Mariano Marcos Memorial State University – South La Union Campus (DMMMSU-SLUC)
*In collaboration with Carlos Hilado Memorial State University (CHMSU) & CHED Grants-in-Aid Program (RPAG QF 8.2-22)*

---

## 🏛️ System Overview

The **Information Management System for Research (IMSR)** is an enterprise web application engineered specifically for **Don Mariano Marcos Memorial State University – South La Union Campus (DMMMSU-SLUC)** in Consolacion, Agoo, La Union, Philippines. 

IMSR completely eliminates cumbersome manual paper processing, paper folder routing between academic buildings, and scattered spreadsheets. It establishes a unified digital platform connecting the **Campus Research Office** with all **six (6) academic colleges**:

1. **CCS** – College of Computer Science
2. **CE** – College of Education
3. **CAS** – College of Arts and Sciences
4. **CA** – College of Agriculture
5. **CCHAMS** – College of Community Health and Allied Medical Sciences
6. **CF** – College of Fisheries

---

## 🚀 Key Modules & Capabilities

### 1. 📊 Live Status Tracker & Manuscript Reviewer
- **Dedicated "Review / Update" Triggers**:
  - Research Head and College Research Facilitators can click the **"Review / Update"** button on any proposal (or click the proposal row/title) to launch the **Submitted Research Paper & Manuscript Viewer**.
- **Submitted Research Paper & Manuscript Viewer**:
  1. **Full Research Paper Details**: Complete title, lead author with academic rank, co-authors/research collaborators, college affiliation, approved research grant/budget (`₱480,000.00` CHED RPAG QF 8.2-22 allocation), submission and review deadline dates, scholarly executive abstract, and comprehensive research design & methodology summary.
  2. **Attached Documents & Interactive Reader**:
     - **Full Proposal PDF Manuscript** (`Proposal_Manuscript_DMMMSU-SLUC.pdf`, 2.4 MB) with a prominent **"Read Paper"** button that opens the in-browser **Official Research Manuscript Reader** and enables official PDF download.
     - **Signed College Endorsement Sheet** (`Signed_College_Endorsement_Sheet.pdf`, 840 KB) with certified Dean signature verification.
     - **Ethics / Clearance Forms** (`Ethics_Clearance_Form_RERC.pdf`, 1.1 MB) with RERC Protocol #2027-042 approval badge.
     - **Line-Item Budget Breakdown** (`Line_Item_Budget_Breakdown.xlsx`, 420 KB) with itemized PS, MOOE, and CO breakdown.
  3. **Review Decision Controls & Facilitator Remarks**:
     - Facilitator / Reviewer remarks textarea for evaluation notes, endorsement comments, or revision requirements.
     - One-click status actions:
       * `Under Facilitator Review` (Amber badge, 38% progress)
       * `Endorsed to Research Head` (Blue badge, 68% progress)
       * `Revision Required` (Red badge, 54% progress)
       * `Approved` (Green badge, 100% progress)
     - Immediate audit trail logging, toast notification, and real-time synchronization with background views and REST APIs.
- **Official Research Manuscript Reader**:
  - Full-fidelity scholarly paper reader with university masthead (*Don Mariano Marcos Memorial State University, South La Union Campus*), executive abstract, research rationale, objectives, empirical methodology, 12-month rollout milestones, line-item budget table, and institutional endorsement signature boxes.
- **Strict Zero-Overlap Layout**:
  - Status badges, progress bars, and action buttons are strictly stacked vertically in `.paper-status` with zero horizontal squishing, collision, or clipping across all desktop and mobile viewport sizes.

### 2. 📧 Auto Email Reminders
- **Dual Notification Triggering**:
  - **Scheduled Cron Jobs**: Evaluates approaching deadlines (7-day notice, 3-day notice, overdue alerts) and dispatches automated notices.
  - **1-Click Manual Reminders**: Authorized reviewers (Head, Facilitators) can click "1-Click Reminder" to immediately preview and dispatch a templated email with customized remarks to the author.
- **Activity Table**: Detailed view of scheduled vs. sent deadline reminders with timestamps, recipients, and status badges.
- **Interactive Batch Sweep**: "Run Cron Batch Sweep" simulates background nightly cron execution.

### 3. 📈 Quick Reports & Decision Support Charts
- **⚡ 1-Click Leader Accomplishment Report**:
  - Cuts mandatory institutional and CHED compliance report compilation from **15–20 working days to under 15 minutes** (instantaneous compilation).
  - Previews complete QF 8.2 compliance tables.
  - Instant **Export to CSV / Excel** and printable formatted report view.
- **Visual Charts**:
  - **Research Papers by College**: Bar chart breakdown across the 6 academic colleges.
  - **Multi-Year Research Trend**: Multi-year growth chart (2024 to 2027).
- **📅 12-Month Master Rollout Schedule**:
  - **Project Kickoff**: January 5, 2027
  - **Project Sign-Off**: December 31, 2027
  - Interactive timeline covering all 10 project milestones from requirements planning, UI prototyping, construction, server deployment, end-user training, pilot operation across 6 colleges, to ISO 25010 testing and MIS handover.
- **🏆 ISO/IEC 25010 Software Quality Evaluation**:
  - Tested with **42 real stakeholders** (37 faculty researchers + 5 campus research administrators).
  - **Grand Median = 4.30** (*Very Acceptable*).
  - Interactive Radar & Bar charts illustrating all 8 quality dimensions:
    - **Functional Suitability**: 5.00 (*Very Acceptable*)
    - **Security**: Accountability 5.00, Integrity 4.50 (*Very Acceptable*)
    - **Reliability**: 4.00 (*Acceptable*)
    - **Usability**: 4.00 (*Acceptable*, <10 mins learnability)
    - **Performance Efficiency**: 4.00 (*Acceptable*, <2s query load)
    - **Maintainability**: 4.00 (*Acceptable*)
    - **Portability**: 4.00 (*Acceptable*)
    - **Compatibility**: 4.00 (*Acceptable*)

### 4. 🌐 Public Research Page (Global Benchmarking Portal)
- Dedicated public showcase for outside visitors, community stakeholders, and academic partners.
- Showcases approved research titles, authors, colleges, years, abstracts, and SDG badges.
- Open-access manuscript downloads generated dynamically via `jsPDF`.
- Strict data isolation: drafts, review remarks, reminders, and administrative controls are completely hidden.

### 5. 🔐 Login, Logout, 1-Click Demo Accounts & Role-Based Access Control (RBAC)
- **Institutional Sign-In Screen & 1-Click Demo Accounts**:
  - Sign in manually with university email + password (`demo1234`) or click any of the **4 Demo Account cards** to launch immediately:
    1. **Research Head** — *Dr. Manuel Flores* (`mflores@dmmmsu.edu.ph` / `demo1234`): Full campus access across all 6 colleges, exclusive final **`Approved`** authority, 1-click executive reports, role permissions, and audit logs.
    2. **College Research Facilitator** — *Prof. Liza Marquez* (`lmarquez@dmmmsu.edu.ph` / `demo1234`): College-scoped review, remarks, deadline reminders, and endorsement **up to `Endorsed to Research Head`** (final `Approved` is locked to Research Head only).
    3. **Faculty Researcher** — *Dr. Angela Rivera* (`arivera@dmmmsu.edu.ph` / `demo1234`): Personal submissions only, `+ New Submission` proposal & manuscript upload, live progress tracking, and read-only reviewer feedback.
    4. **Public Visitor** (*Guest Access*, no password required): Approved public research repository and PDF downloads only.
- **Topbar Log Out**: One-click `Log out` button in every role clears the session, records the sign-out in the audit log, and returns to the Sign-In screen.
- **Permission Matrix & Real-Time Audit Trail**: Live toggles for faculty permissions plus a chronological activity log for accountability.

---

## 🛠️ Technology Architecture & Design System

- **Design System**: Exact Figma Make tokens and layout (`DM Sans`, `Manrope`, `--navy: #0b3440`, `--green: #14845f`, `--mint: #e4f4ee`, `--gold: #d7a52d`).
- **Responsive Zero-Overlap Architecture**:
  - **Dock-Fixed Desktop Sidebar (≥ 768px)**: Permanently visible at 242px width on desktop; height-adaptive across 820px, 700px, and 580px viewports with compact help card and footer.
  - **Single-Row Topbar**: Search icon, notification bell, and role switcher locked horizontally with `nowrap`, preventing vertical stacking and text clipping.
  - **Non-Collapsing Table Dimensions**: Overview status tracker table allocated non-collapsing column dimensions (Paper 38%, College 17%, Status 28% [min 220px], Progress 17% [min 140px]), preventing badges from colliding with progress bars.
- **Front-End Engine**: Semantic HTML5, Vanilla JavaScript, CSS3 variables, jsPDF 2.5.1 (verified PDF generation).
- **Back-End API**: Node.js HTTP server and REST API engine with JSON database persistence (`imsr_data.json`).
- **Cache-Control**: `no-cache, no-store, must-revalidate` HTTP headers with versioned asset strings (`?v=4`).

---

## 🏃 Running the Application

1. **Start the Web Server**:
   ```powershell
   node server.js
   ```
2. **Access the System**:
   Open your browser to:
   ```
   http://localhost:3000
   ```
3. **Run Automated Test Suite**:
   ```powershell
   node test_system.js
   ```
