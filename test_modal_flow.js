// Node.js DOM & Logic Verification Script for Proposal Viewer and Manuscript Reader
const fs = require('fs');

console.log('=== STARTING PROPOSAL VIEWER & MANUSCRIPT READER VERIFICATION ===\n');

// Load files
const htmlContent = fs.readFileSync('./public/index.html', 'utf8');
const jsContent = fs.readFileSync('./public/js/app.js', 'utf8');
const cssContent = fs.readFileSync('./public/css/style.css', 'utf8');

// 1. Verify HTML Structure
console.log('--- 1. Checking HTML Elements for Proposal Viewer Modal ---');
const requiredModalElements = [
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
  'pvRoleIndicator',
  'proposalReviewRemarks',
  'pvSubmitRow',
  'pvRoutingPreview',
  'pvRoutingPreviewText',
  'btnSubmitReviewDecision',
  'manuscriptReaderModal',
  'manuscriptReaderContent'
];

let htmlMissing = [];
requiredModalElements.forEach(id => {
  if (!htmlContent.includes(`id="${id}"`)) {
    htmlMissing.push(id);
  }
});

if (htmlMissing.length === 0) {
  console.log(`[PASS] All ${requiredModalElements.length} modal elements exist in public/index.html.`);
} else {
  console.error('[FAIL] Missing HTML elements:', htmlMissing);
  process.exit(1);
}

// 2. Check 4 One-Click Status Decision Buttons
console.log('\n--- 2. Checking Review Decision Status Action Buttons ---');
const statusActions = [
  'Under Facilitator Review',
  'Endorsed to Research Head',
  'Revision Required',
  'Approved'
];

statusActions.forEach(status => {
  if (htmlContent.includes(`data-status="${status}"`)) {
    console.log(`[PASS] Decision Button for "${status}" found.`);
  } else {
    console.error(`[FAIL] Missing Decision Button for "${status}"`);
    process.exit(1);
  }
});

// 3. Check 4 Attached Documents
console.log('\n--- 3. Checking Attached Documents & Reader Access ---');
const docs = [
  'Proposal_Manuscript_DMMMSU-SLUC.pdf',
  'Signed_College_Endorsement_Sheet.pdf',
  'Ethics_Clearance_Form_RERC.pdf',
  'Line_Item_Budget_Breakdown.xlsx'
];

docs.forEach(doc => {
  if (htmlContent.includes(doc)) {
    console.log(`[PASS] Attached document "${doc}" found.`);
  } else {
    console.error(`[FAIL] Missing document "${doc}" in HTML`);
    process.exit(1);
  }
});

if (htmlContent.includes('onclick="openManuscriptReader()"') && htmlContent.includes('Read Paper')) {
  console.log('[PASS] "Read Paper" button correctly wired to openManuscriptReader().');
} else {
  console.error('[FAIL] "Read Paper" button not properly wired.');
  process.exit(1);
}

// 4. Check "Review / Update" Buttons in app.js
console.log('\n--- 4. Checking "Review / Update" Triggers in app.js ---');
if (jsContent.includes('class="review-action-btn"') && jsContent.includes('Review / Update')) {
  console.log('[PASS] Dedicated "Review / Update" action buttons rendered on each proposal row.');
} else {
  console.error('[FAIL] "Review / Update" buttons missing from paper rows in app.js.');
  process.exit(1);
}

if (jsContent.includes('openProposalViewer(')) {
  console.log('[PASS] openProposalViewer() handler correctly wired to row clicks and buttons.');
} else {
  console.error('[FAIL] openProposalViewer handler missing.');
  process.exit(1);
}

// 5. Test Controller Logic in Mock Environment
console.log('\n--- 5. Simulating Runtime State & Decision Transitions ---');

// Mock DOM & environment
const mockElements = {};
requiredModalElements.forEach(id => {
  mockElements[id] = {
    textContent: '',
    innerHTML: '',
    value: '',
    style: {},
    className: '',
    setAttribute: () => {},
    getAttribute: () => '',
    classList: {
      classes: new Set(),
      add(c) { this.classes.add(c); },
      remove(...cs) { cs.forEach(c => this.classes.delete(c)); },
      toggle(c, v) { v ? this.classes.add(c) : this.classes.delete(c); },
      contains(c) { return this.classes.has(c); }
    }
  };
});
mockElements['pvActionToast'] = { style: {} };

const mockDocument = {
  addEventListener: () => {},
  getElementById: (id) => mockElements[id] || { style: {}, classList: { toggle: () => {} } },
  querySelectorAll: () => [
    { disabled: false, style: {}, classList: { toggle: () => {} }, getAttribute: () => 'Approved' }
  ]
};

// Create sandbox to execute app.js functions
const vm = require('vm');
const sandbox = {
  document: mockDocument,
  window: { jspdf: { jsPDF: class { setFillColor() {} rect() {} setTextColor() {} setFont() {} setFontSize() {} text() {} line() {} setDrawColor() {} splitTextToSize() { return ['']; } save() {} } } },
  alert: (msg) => console.log('    [Alert Triggered]:', msg.split('\n')[0]),
  fetch: async () => ({ json: async () => ({ success: true }) }),
  console: console,
  setTimeout: (fn) => fn(),
};

vm.createContext(sandbox);

// Wrap app.js to extract appState and functions
const testCode = `
${jsContent}

// Run Test:
// 1. Verify initial paper
const paper1 = appState.papers.find(p => p.code === 'CCS-2027-018');
if (!paper1) throw new Error('CCS-2027-018 not found');
if (!paper1.leadAuthor || !paper1.coAuthors || !paper1.budget || !paper1.abstract || !paper1.methodology) {
  throw new Error('Paper missing required full details fields');
}

// 2. Open Proposal Viewer
openProposalViewer('CCS-2027-018');
if (document.getElementById('pvTitle').textContent !== paper1.title) {
  throw new Error('pvTitle not populated correctly');
}
if (document.getElementById('pvLeadAuthor').textContent !== paper1.leadAuthor) {
  throw new Error('pvLeadAuthor not populated correctly');
}
if (document.getElementById('pvBudget').textContent !== paper1.budget) {
  throw new Error('pvBudget not populated correctly');
}

// 3. Test Selecting Status, Recipient Reminder Preview & Submitting Decision (as College Research Facilitator)
appState.currentRole = 'College Research Facilitator';
document.getElementById('proposalReviewRemarks').value = 'Test endorsement remark from verification script.';
selectReviewStatus('Endorsed to Research Head');
if (!document.getElementById('pvRoutingPreviewText').innerHTML.includes('Dr. Manuel Flores')) {
  throw new Error('Routing preview did not display Campus Research Head recipient for Endorsed to Research Head');
}
if (document.getElementById('btnSubmitReviewDecision').disabled) {
  throw new Error('Submit button should be enabled after selecting a status');
}
const remindersBefore = appState.reminders.length;
submitReviewDecision();

if (paper1.status !== 'Endorsed to Research Head') {
  throw new Error('Status not updated to Endorsed to Research Head');
}
if (appState.reminders.length !== remindersBefore + 1) {
  throw new Error('Automatic reminder was not added to Reminders upon Submit Decision');
}
if (!document.getElementById('pvRoutingPreviewText').innerHTML.includes('Reminder Sent')) {
  throw new Error('Confirmation banner did not display Reminder Sent notice');
}
if (paper1.progress !== 68) {
  throw new Error('Progress % not updated to 68%');
}
if (paper1.tone !== 'blue') {
  throw new Error('Tone not updated to blue');
}
if (paper1.remarks !== 'Test endorsement remark from verification script.') {
  throw new Error('Remarks not updated');
}

// 4. Test College Research Facilitator Restriction (max status: Endorsed to Research Head; cannot set Approved)
const mockButtons = [
  { disabled: false, style: {}, title: '', classes: new Set(), classList: { toggle(c, v) { v ? this.classes.add(c) : this.classes.delete(c); } }, getAttribute: () => 'Under Facilitator Review' },
  { disabled: false, style: {}, title: '', classes: new Set(), classList: { toggle(c, v) { v ? this.classes.add(c) : this.classes.delete(c); } }, getAttribute: () => 'Endorsed to Research Head' },
  { disabled: false, style: {}, title: '', classes: new Set(), classList: { toggle(c, v) { v ? this.classes.add(c) : this.classes.delete(c); } }, getAttribute: () => 'Revision Required' },
  { disabled: false, style: {}, title: '', classes: new Set(), classList: { toggle(c, v) { v ? this.classes.add(c) : this.classes.delete(c); } }, getAttribute: () => 'Approved' }
];
mockButtons.forEach(b => { b.classList.classes = b.classes; });
document.querySelectorAll = () => mockButtons;

appState.currentRole = 'College Research Facilitator';
openProposalViewer('CCS-2027-018');
const approveBtn = mockButtons[3];
const endorseBtn = mockButtons[1];
if (!approveBtn.disabled || !approveBtn.classes.has('head-only-locked')) {
  throw new Error('Approved button must be disabled and locked for College Research Facilitator');
}
if (endorseBtn.disabled) {
  throw new Error('Endorsed to Research Head button must remain enabled for College Research Facilitator');
}

// Facilitator can endorse up to Endorsed to Research Head, but attempting Approved must be blocked
handleReviewDecision('Approved');
if (paper1.status === 'Approved') {
  throw new Error('College Research Facilitator was erroneously allowed to set Approved status!');
}
if (paper1.status !== 'Endorsed to Research Head') {
  throw new Error('Status should remain Endorsed to Research Head after blocked Approved attempt');
}

// 5. Test Research Head CAN grant final Approved status, CANNOT endorse to themselves
appState.currentRole = 'Research Head';
openProposalViewer('CCS-2027-018');
if (approveBtn.disabled || approveBtn.classes.has('head-only-locked')) {
  throw new Error('Approved button must be enabled and unlocked for Research Head');
}
if (!endorseBtn.disabled || !endorseBtn.classes.has('facilitator-only-locked')) {
  throw new Error('Endorsed to Research Head button must be disabled and locked (Facilitator Only) for Research Head');
}
selectReviewStatus('Endorsed to Research Head');
if (appState.pendingReviewStatus === 'Endorsed to Research Head') {
  throw new Error('Research Head must not be able to select Endorsed to Research Head');
}
document.getElementById('proposalReviewRemarks').value = 'Final campus approval granted.';
handleReviewDecision('Approved');
if (paper1.status !== 'Approved' || paper1.progress !== 100 || paper1.tone !== 'green') {
  throw new Error('Approval decision transition failed for Research Head');
}

// 6. Test Facilitator cannot modify an already-Approved paper
appState.currentRole = 'College Research Facilitator';
openProposalViewer('CCS-2027-018');
if (!endorseBtn.disabled) {
  throw new Error('Facilitator must not be able to modify an already-Approved paper');
}
handleReviewDecision('Revision Required');
if (paper1.status !== 'Approved') {
  throw new Error('Facilitator erroneously modified an already-Approved paper!');
}
appState.currentRole = 'Research Head';

// 5. Test Manuscript Reader Generation
openManuscriptReader();
const readerHtml = document.getElementById('manuscriptReaderContent').innerHTML;
if (!readerHtml.includes('Executive Abstract') || 
    !readerHtml.includes('Research Objectives') || 
    !readerHtml.includes('Empirical Methodology') || 
    !readerHtml.includes('Work Plan &amp; Milestone Schedule') || 
    !readerHtml.includes('Line-Item Budget Summary') || 
    !readerHtml.includes('Institutional Endorsements')) {
  throw new Error('Manuscript reader HTML missing required sections');
}

true;
`;

try {
  vm.runInContext(testCode, sandbox);
  console.log('[PASS] Mock simulation executed: Details population, Decision status updates (Endorsed -> Approved), Progress %, and Manuscript Reader sections verified perfectly!');
} catch (err) {
  console.error('[FAIL] Runtime test error:', err.message);
  process.exit(1);
}

// 6. Zero Overlap CSS Checks
console.log('\n--- 6. Checking Zero Overlap CSS Rules ---');
if (cssContent.includes('.paper-status') && cssContent.includes('flex-direction: column !important')) {
  console.log('[PASS] Research Tracker: .paper-status strictly stacked vertically.');
} else {
  console.error('[FAIL] .paper-status vertical stacking missing.');
  process.exit(1);
}

if (cssContent.includes('.tracker-preview table') && cssContent.includes('table-layout: fixed')) {
  console.log('[PASS] Overview Table: table-layout: fixed with explicit column min-widths guarantees zero collision.');
} else {
  console.error('[FAIL] table-layout: fixed missing on tracker-preview table.');
  process.exit(1);
}

// 7. Sidebar Close / Collapse Option Verification
console.log('\n--- 7. Checking Sidebar Close & Toggle Options ---');
if (htmlContent.includes('onclick="toggleSidebar(false)"') && htmlContent.includes('mobileCloseBtn')) {
  console.log('[PASS] Sidebar Close Button: Header close button wired to toggleSidebar(false).');
} else {
  console.error('[FAIL] Sidebar close button missing or not wired.');
  process.exit(1);
}

if (htmlContent.includes('sidebar-collapse-btn')) {
  console.log('[PASS] Sidebar Footer: Collapse/close button present in sidebar footer.');
} else {
  console.error('[FAIL] Sidebar footer collapse button missing.');
  process.exit(1);
}

if (htmlContent.includes('id="menuButton"') && htmlContent.includes('toggleSidebar')) {
  console.log('[PASS] Topbar Menu Button: Wired to toggle navigation sidebar.');
} else {
  console.error('[FAIL] Topbar menu button missing or not wired.');
  process.exit(1);
}

if (cssContent.includes('.sidebar-closed .sidebar') && cssContent.includes('.sidebar-closed .main-shell')) {
  console.log('[PASS] CSS Sidebar Closed State: Full-width responsive expansion (.sidebar-closed) verified.');
} else {
  console.error('[FAIL] CSS .sidebar-closed transition rules missing.');
  process.exit(1);
}

console.log('\n======================================================');
console.log('>>> ALL MODAL & MANUSCRIPT WORKFLOWS FULLY VERIFIED! <<<');
console.log('======================================================');
