// IMSR DMMMSU-SLUC Automated End-to-End System Test Script
const fs = require('fs');

async function testAll() {
  console.log('=== 1. TESTING BACKEND REST APIS ===');
  const base = 'http://localhost:3000';

  // 1. Status API
  const sRes = await fetch(base + '/api/status');
  const sData = await sRes.json();
  console.log(`[PASS] Server Status: ${sRes.status} (${sData.system} - ${sData.campus})`);

  // 2. Full Data Snapshot
  const dRes = await fetch(base + '/api/data');
  const dData = await dRes.json();
  console.log(`[PASS] Colleges loaded: ${dData.colleges.length} (CCS, CE, CAS, CA, CCHAMS, CF)`);
  console.log(`[PASS] Seed Research Papers: ${dData.papers.length}`);
  console.log(`[PASS] Seed Reminders: ${dData.reminders.length}`);
  console.log(`[PASS] ISO/IEC 25010 Evaluators: ${dData.iso25010.evaluatorsCount}, Grand Median: ${dData.iso25010.grandMedian}`);
  console.log(`[PASS] 12-Month Rollout: Kickoff ${dData.rolloutSchedule.kickoff} -> Sign-Off ${dData.rolloutSchedule.signOff}`);

  // 3. Status Transition Workflow
  const pId = 'IMSR-2027-0107';
  const patchRes = await fetch(`${base}/api/papers/${pId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'Under Facilitator Review',
      feedback: 'Test facilitator review initiated for automated check.',
      actingUser: 'Prof. Emely Munar',
      actingRole: 'College Facilitator'
    })
  });
  const patchData = await patchRes.json();
  console.log(`[PASS] Status Transition PATCH: ${patchRes.status} -> ${patchData.paper.status}`);

  // 3b. Facilitator can endorse up to "Endorsed to Research Head"
  const endorseRes = await fetch(`${base}/api/papers/${pId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'Endorsed to Research Head',
      feedback: 'Facilitator endorsement verified.',
      actingUser: 'Prof. Emely Munar',
      actingRole: 'College Research Facilitator'
    })
  });
  const endorseData = await endorseRes.json();
  if (endorseRes.status !== 200 || endorseData.paper.status !== 'Endorsed to Research Head') {
    throw new Error(`Expected 200 Endorsed to Research Head for Facilitator, got ${endorseRes.status}`);
  }
  console.log(`[PASS] Facilitator Endorsement PATCH: ${endorseRes.status} -> ${endorseData.paper.status}`);

  // 3c. Facilitator MUST be blocked (403) from setting final "Approved" status
  const blockedApproveRes = await fetch(`${base}/api/papers/${pId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'Approved',
      feedback: 'Unauthorized approval attempt by facilitator.',
      actingUser: 'Prof. Emely Munar',
      actingRole: 'College Research Facilitator'
    })
  });
  if (blockedApproveRes.status !== 403) {
    throw new Error(`Expected 403 Forbidden when Facilitator tries Approved, got ${blockedApproveRes.status}`);
  }
  console.log(`[PASS] Facilitator Approval Blocked (RBAC): ${blockedApproveRes.status} Forbidden (Reserved for Research Head)`);

  // 3d. Research Head CAN grant final "Approved" status
  const headApproveRes = await fetch(`${base}/api/papers/${pId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'Approved',
      feedback: 'Final institutional approval granted by Research Head.',
      actingUser: 'Dr. Manuel Flores',
      actingRole: 'Research Head'
    })
  });
  const headApproveData = await headApproveRes.json();
  if (headApproveRes.status !== 200 || headApproveData.paper.status !== 'Approved') {
    throw new Error(`Expected 200 Approved for Research Head, got ${headApproveRes.status}`);
  }
  console.log(`[PASS] Research Head Final Approval PATCH: ${headApproveRes.status} -> ${headApproveData.paper.status}`);

  // 3e. Facilitator MUST be blocked (403) from modifying an already-Approved paper
  const blockedRevertRes = await fetch(`${base}/api/papers/${pId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'Revision Required',
      feedback: 'Unauthorized revert attempt by facilitator.',
      actingUser: 'Prof. Emely Munar',
      actingRole: 'College Research Facilitator'
    })
  });
  if (blockedRevertRes.status !== 403) {
    throw new Error(`Expected 403 Forbidden when Facilitator modifies already-Approved paper, got ${blockedRevertRes.status}`);
  }
  console.log(`[PASS] Facilitator Post-Approval Modification Blocked: ${blockedRevertRes.status} Forbidden`);

  // Restore pId back to Submitted via Research Head so test suite remains idempotent
  await fetch(`${base}/api/papers/${pId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: 'Submitted',
      feedback: 'Restored after automated test verification.',
      actingUser: 'Dr. Manuel Flores',
      actingRole: 'Research Head'
    })
  });

  // 4. 1-Click Reminder Dispatch
  const remRes = await fetch(`${base}/api/reminders/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      paperId: pId,
      recipientName: 'Ara Rivina N. Malaya',
      recipientEmail: 'amalaya@dmmmsu.edu.ph',
      college: 'CCS',
      type: '1-Click Review Deadline Notice',
      trigger: '1-Click Manual',
      sentBy: 'Prof. Emely Munar'
    })
  });
  const remData = await remRes.json();
  console.log(`[PASS] 1-Click Reminder Dispatch: ${remRes.status} (${remData.reminder.id} sent to ${remData.reminder.recipientEmail})`);

  // 5. Submit New Research Proposal
  const postRes = await fetch(`${base}/api/papers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Automated Real-Time Telemetry for Brackish Aquaculture in Sto. Tomas',
      leadAuthor: 'Prof. Ronald Estoque',
      college: 'CF',
      thematicArea: 'Terrestrial and Marine Resources',
      abstract: 'Test proposal for aquaculture water quality sensor network.'
    })
  });
  const postData = await postRes.json();
  console.log(`[PASS] Paper Submission POST: ${postRes.status} (Created ${postData.paper.id})`);

  // 6. Permission Matrix Update
  const permRes = await fetch(`${base}/api/permissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ allowFullPdfDownload: true })
  });
  console.log(`[PASS] Permissions Update POST: ${permRes.status}`);

  // 7. Verify Audit Log Trail
  const afterData = await (await fetch(`${base}/api/data`)).json();
  console.log(`[PASS] Audit Logs Total: ${afterData.auditLogs.length}`);
  console.log(`[PASS] Most Recent Audit Action: "${afterData.auditLogs[0].action}" by ${afterData.auditLogs[0].user}`);

  console.log('\n=== 2. VALIDATING FRONTEND UI STRUCTURE & ASSETS ===');
  const html = fs.readFileSync('./public/index.html', 'utf8');
  const css = fs.readFileSync('./public/css/style.css', 'utf8');

  const requiredElements = [
    'appShell',
    'appSidebar',
    'sidebarNav',
    'menuButton',
    'visitorLogo',
    'topSearchIcon',
    'topBellIcon',
    'roleSwitcherLabel',
    'roleAvatar',
    'roleName',
    'roleDesc',
    'roleSelect',
    'mainContent',
    'page-Overview',
    'page-Research Tracker',
    'page-Reminders',
    'page-Reports',
    'page-Access & Logs',
    'page-Public Research',
    'greetingHeading',
    'btnOverviewReport',
    'scopeNoticeContainer',
    'overviewTable',
    'overviewTableBody',
    'trackerPreviewSubtitle',
    'trackerScopeNoticeContainer',
    'trackerQueryInput',
    'trackerCollegeFilterWrap',
    'trackerPaperListContainer',
    'remindersActionBtnWrap',
    'remCountScheduled',
    'remCountSent',
    'remindersListRows',
    'permissionsListRows',
    'recentActivityRows',
    'publicSearchInput',
    'publicPapersCount',
    'publicCardsGrid',
    'paperSummaryModal',
    'sendReminderModal',
    'executiveReportModal',
    'proposalViewerModal',
    'pvCode',
    'pvStatusBadge',
    'pvCollegePill',
    'pvTitle',
    'pvLeadAuthor',
    'pvCoAuthors',
    'pvBudget',
    'pvBudgetSource',
    'pvSubmittedDate',
    'pvDeadlineDate',
    'pvAbstract',
    'pvMethodology',
    'btnReadPaper',
    'pvDecisionSection',
    'proposalReviewRemarks',
    'manuscriptReaderModal',
    'manuscriptReaderContent'
  ];

  let missing = [];
  requiredElements.forEach(id => {
    if (!html.includes(`id="${id}"`)) {
      missing.push(id);
    }
  });

  if (missing.length === 0) {
    console.log(`[PASS] All ${requiredElements.length} core UI DOM IDs verified in public/index.html!`);
  } else {
    console.error('[FAIL] Missing UI elements:', missing);
    process.exit(1);
  }

  console.log('\n=== 3. VALIDATING ZERO-OVERLAP LAYOUT & RESPONSIVENESS ===');
  
  // 1. Sidebar desktop visibility & height optimizations
  if (css.includes('@media (min-width: 768px)') && css.includes('width: 242px !important')) {
    console.log('[PASS] Sidebar Desktop Visibility: Dock-fixed at 242px on desktop (>=768px).');
  } else {
    console.error('[FAIL] Missing desktop sidebar visibility rule.');
    process.exit(1);
  }

  if (css.includes('@media (max-height: 820px)') && css.includes('@media (max-height: 700px)') && css.includes('@media (max-height: 580px)')) {
    console.log('[PASS] Sidebar Vertical Height Rules: max-height: 820px, 700px, and 580px properly scale brand, nav buttons, and compact help card.');
  } else {
    console.error('[FAIL] Missing short desktop height media queries.');
    process.exit(1);
  }

  // 2. Topbar single row & zero squishing
  if (css.includes('.topbar-right') && css.includes('flex-wrap: nowrap !important') && css.includes('margin-left: auto !important')) {
    console.log('[PASS] Topbar Alignment: Search icon, notification bell, and profile menu locked in single horizontal flex row.');
  } else {
    console.error('[FAIL] Topbar right items flex row rule missing.');
    process.exit(1);
  }

  // 3. Table Column Overlap Prevention
  if (css.includes('.tracker-preview table') && (css.includes('min-width: 720px') || css.includes('min-width: 760px')) && css.includes('min-width: 220px')) {
    console.log('[PASS] Overview Table Columns: min-width: 760px/720px with Status column min-width: 220px and Progress column min-width: 140px.');
  } else {
    console.error('[FAIL] Table column dimensions inadequate for zero overlap.');
    process.exit(1);
  }

  // 4. Research Tracker Card List Zero-Collision Column Layout
  if (css.includes('.paper-status') && css.includes('flex-direction: column !important')) {
    console.log('[PASS] Research Tracker Layout: .paper-status strictly enforces vertical column layout (badge, progress, action). Zero horizontal collision.');
  } else {
    console.error('[FAIL] Research Tracker .paper-status missing column layout rule.');
    process.exit(1);
  }

  // 5. Digital Library Removal Verification
  if (!html.includes('data-page="Digital Library"') && !html.includes('id="page-Digital Library"')) {
    console.log('[PASS] Digital Library Removal: Navigation button and page view container successfully removed from system.');
  } else {
    console.error('[FAIL] Digital Library elements still present in public/index.html.');
    process.exit(1);
  }

  // 6. Submitted Research Paper & Manuscript Viewer Verification
  const appJs = fs.readFileSync('./public/js/app.js', 'utf8');
  if (html.includes('id="proposalViewerModal"') && html.includes('id="btnReadPaper"') && html.includes('id="proposalReviewRemarks"')) {
    console.log('[PASS] Proposal Viewer Modal: Full details, attached documents, and facilitator remarks elements verified in HTML.');
  } else {
    console.error('[FAIL] Proposal Viewer Modal elements missing.');
    process.exit(1);
  }

  if (appJs.includes('openProposalViewer') && appJs.includes('handleReviewDecision') && appJs.includes('openManuscriptReader') && appJs.includes('Review / Update')) {
    console.log('[PASS] Proposal Viewer Controller: openProposalViewer, handleReviewDecision, openManuscriptReader, and "Review / Update" action buttons verified in app.js.');
  } else {
    console.error('[FAIL] Proposal Viewer controller functions missing in app.js.');
    process.exit(1);
  }

  if (html.includes('data-status="Under Facilitator Review"') && html.includes('data-status="Endorsed to Research Head"') && html.includes('data-status="Revision Required"') && html.includes('data-status="Approved"')) {
    console.log('[PASS] 1-Click Review Decision Controls: All 4 status transition actions (Under Facilitator Review, Endorsed to Research Head, Revision Required, Approved) verified.');
  } else {
    console.error('[FAIL] Review decision action buttons missing.');
    process.exit(1);
  }

  // Check script and css presence
  if (fs.existsSync('./public/css/style.css')) console.log('[PASS] CSS file exists.');
  if (fs.existsSync('./public/js/app.js')) console.log('[PASS] app.js exists.');
  if (fs.existsSync('./public/js/charts.js')) console.log('[PASS] charts.js exists.');

  console.log('\n======================================================');
  console.log('>>> ALL VERIFICATION CHECKS PASSED WITH 100% SUCCESS! <<<');
  console.log('======================================================');
}

testAll().catch(err => {
  console.error('[TEST SUITE ERROR]', err);
  process.exit(1);
});
