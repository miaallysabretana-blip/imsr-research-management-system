// ===================================================================
// VERIFICATION TEST: FACULTY RESEARCHER SCOPING & CARD REMOVAL
// ===================================================================
const fs = require('fs');
const vm = require('vm');

console.log('=== STARTING FACULTY RESEARCHER SCOPING VERIFICATION ===\n');

function assert(desc, condition) {
  if (condition) {
    console.log(`[PASS] ${desc}`);
  } else {
    console.error(`[FAIL] ${desc}`);
    process.exit(1);
  }
}

// 1. Check HTML Elements
console.log('--- 1. Checking HTML Structure for Role Scoping Elements ---');
const html = fs.readFileSync('public/index.html', 'utf8');

assert('Research by college card has explicit ID overviewCollegeBarsCard', html.includes('id="overviewCollegeBarsCard"'));
assert('Lower dashboard grid has explicit ID overviewLowerGrid', html.includes('id="overviewLowerGrid"'));
assert('Overview stat labels and values have explicit IDs', html.includes('id="overviewStatActiveLabel"') && html.includes('id="overviewStatActive"'));
assert('Overview deadlines list container has explicit ID', html.includes('id="overviewDeadlinesList"'));
assert('Overview hero subtitle has explicit ID', html.includes('id="overviewHeroSubtitle"'));

// 2. Check CSS Rules for Faculty Grid
console.log('\n--- 2. Checking CSS Grid Rules for Faculty Researcher ---');
const css = fs.readFileSync('public/css/style.css', 'utf8');

assert('CSS defines 1-column layout for faculty-grid on lower dashboard', css.includes('.dashboard-grid.lower.faculty-grid') && css.includes('grid-template-columns: 1fr !important'));

// 3. Simulating Runtime Role Transitions
console.log('\n--- 3. Simulating Role Switch to Faculty Researcher ---');
const js = fs.readFileSync('public/js/app.js', 'utf8');

const mockElements = {
  overviewCollegeBarsCard: { style: { display: 'block' } },
  overviewLowerGrid: {
    classList: {
      classes: new Set(),
      toggle(cls, condition) { if (condition) this.classes.add(cls); else this.classes.delete(cls); },
      contains(cls) { return this.classes.has(cls); }
    }
  },
  overviewCollegeBars: { innerHTML: '' },
  overviewHeroSubtitle: { textContent: '' },
  overviewStatActiveLabel: { textContent: '' },
  overviewStatActive: { textContent: '' },
  overviewStatActiveNote: { textContent: '' },
  overviewStatAwaitingLabel: { textContent: '' },
  overviewStatAwaiting: { textContent: '' },
  overviewStatAwaitingNote: { textContent: '' },
  overviewStatApprovedLabel: { textContent: '' },
  overviewStatApproved: { textContent: '' },
  overviewStatApprovedNote: { textContent: '' },
  overviewStatTotalLabel: { textContent: '' },
  overviewStatTotal: { textContent: '' },
  overviewStatTotalNote: { textContent: '' },
  overviewTableBody: { innerHTML: '' },
  overviewDeadlinesList: { innerHTML: '' },
  deadlinesSubtitle: { textContent: '' },
  trackerPaperListContainer: { innerHTML: '' },
  trackerStatTotal: { textContent: '' },
  trackerStatReview: { textContent: '' },
  trackerStatEndorsed: { textContent: '' },
  trackerStatApproved: { textContent: '' },
  trackerStatTotalNote: { textContent: '' },
  trackerSubmissionsCountSubtitle: { textContent: '' },
  trackerQueryInput: { value: '' },
  trackerCollegeSelect: { value: 'All colleges' },
  trackerScopeNoticeContainer: { innerHTML: '' },
  trackerCollegeFilterWrap: { innerHTML: '' },
  scopeNoticeContainer: { innerHTML: '' },
  heroActionWrap: { style: {} },
  btnDeadlinesBell: { style: {} },
  deadlinesActionWrap: { style: {} },
  trackerPreviewSubtitle: { textContent: '' },
  pvCode: { textContent: '' },
  pvStatusBadge: { innerHTML: '' },
  pvCollegePill: { textContent: '' },
  pvTitle: { textContent: '' },
  pvLeadAuthor: { textContent: '' },
  pvCoAuthors: { textContent: '' },
  pvBudget: { textContent: '' },
  pvBudgetSource: { textContent: '' },
  pvSubmittedDate: { textContent: '' },
  pvDeadlineDate: { textContent: '' },
  pvAbstract: { textContent: '' },
  pvMethodology: { textContent: '' },
  proposalReviewRemarks: { value: '' },
  pvActionToast: { style: {} },
  proposalViewerModal: { style: {} },
  remindersActionBtnWrap: { style: {} },
  remCountSent: { textContent: '' },
  remCountScheduled: { textContent: '' },
  remindersListRows: { innerHTML: '' },
  pvRevisionUploadSection: { style: {} },
  revNotesInput: { value: '' },
  revFileInput: { value: '' },
  revSelectedFileChip: { innerHTML: '' }
};

const sandbox = {
  document: {
    addEventListener: () => {},
    getElementById: (id) => mockElements[id] || { style: {}, classList: { toggle: () => {}, add: () => {}, remove: () => {} }, textContent: '', innerHTML: '' },
    querySelectorAll: () => []
  },
  window: {
    innerWidth: 1280,
    jspdf: { jsPDF: class { setFillColor() {} rect() {} setTextColor() {} setFont() {} setFontSize() {} text() {} line() {} setDrawColor() {} splitTextToSize() { return ['']; } save() {} } }
  },
  alert: () => {},
  fetch: async () => ({ json: async () => ({ success: true }) }),
  console: console,
  setTimeout: (fn) => fn()
};

vm.createContext(sandbox);
vm.runInContext(js, sandbox);

// Switch role to Faculty Researcher
vm.runInContext(`
  appState.currentRole = 'Faculty Researcher';
  renderOverviewPage();
`, sandbox);

// 1. Verify "Research by college" card is HIDDEN
assert('Research by college card display is "none" for Faculty Researcher', mockElements.overviewCollegeBarsCard.style.display === 'none');
assert('Lower dashboard grid has faculty-grid class for 1-column fit', mockElements.overviewLowerGrid.classList.contains('faculty-grid'));

// 2. Verify Overview Stat Cards are personal to Faculty Researcher
assert('Stat card 1 is labeled "My active studies"', mockElements.overviewStatActiveLabel.textContent === 'My active studies');
assert('Stat card 1 count reflects 3 personal papers', parseInt(mockElements.overviewStatActive.textContent, 10) === 3);
assert('Stat card 2 is labeled "In review / Revision"', mockElements.overviewStatAwaitingLabel.textContent === 'In review / Revision');
assert('Stat card 3 is labeled "Approved studies"', mockElements.overviewStatApprovedLabel.textContent === 'Approved studies');
assert('Stat card 4 reflects allocated funding in College of Education', mockElements.overviewStatTotalLabel.textContent === 'Approved funding' && mockElements.overviewStatTotalNote.textContent === 'College of Education');

// 3. Verify Overview Subtitle is personalized
assert('Hero subtitle addresses personal research status', mockElements.overviewHeroSubtitle.textContent.includes('your submitted research proposals'));

// 4. Verify Overview Table contains ONLY Dr. Angela Rivera papers
const overviewTableHtml = mockElements.overviewTableBody.innerHTML;
assert('Overview table contains Dr. Angela Rivera papers', overviewTableHtml.includes('Dr. Angela P. Rivera'));
assert('Overview table DOES NOT contain other researchers (e.g. Dr. Maria Santos)', !overviewTableHtml.includes('Dr. Maria L. Santos'));
assert('Overview table DOES NOT contain Prof. Renato Dela Cruz', !overviewTableHtml.includes('Prof. Renato G. Dela Cruz'));
assert('Overview table DOES NOT contain Engr. Paolo Garcia', !overviewTableHtml.includes('Engr. Paolo M. Garcia'));

// 5. Verify Deadlines are personal to Dr. Angela Rivera
assert('Deadlines list references CE-2027-024 revision deadline', mockElements.overviewDeadlinesList.innerHTML.includes('CE-2027-024'));

// 6. Verify Research Tracker View for Faculty Researcher
vm.runInContext('renderTrackerPage();', sandbox);
const trackerHtml = mockElements.trackerPaperListContainer.innerHTML;
assert('Research Tracker contains CE-2027-024', trackerHtml.includes('CE-2027-024'));
assert('Research Tracker contains CE-2027-011', trackerHtml.includes('CE-2027-011'));
assert('Research Tracker contains CE-2027-035', trackerHtml.includes('CE-2027-035'));
assert('Research Tracker DOES NOT contain CCS-2027-018', !trackerHtml.includes('CCS-2027-018'));
assert('Research Tracker DOES NOT contain CA-2027-012', !trackerHtml.includes('CA-2027-012'));
assert('Research Tracker top stats count equals 3', parseInt(mockElements.trackerStatTotal.textContent, 10) === 3);
assert('Research Tracker top note indicates "Proponent submissions"', mockElements.trackerStatTotalNote.textContent === 'Proponent submissions');

// 6b. Verify Notification Bell / Read-Only Reminders Access for Faculty Researcher
assert('Faculty Researcher can open Reminders via notification bell', vm.runInContext("isPageAllowed('Faculty Researcher', 'Reminders')", sandbox) === true);
vm.runInContext('renderRemindersPage();', sandbox);
assert('Send new reminder button stays hidden for Faculty Researcher', mockElements.remindersActionBtnWrap.style.display === 'none');
assert('Faculty Researcher sees faculty deadline reminders', mockElements.remindersListRows.innerHTML.includes('Revised manuscript deadline'));
assert('Faculty Researcher does not see Research Head-only reminders', !mockElements.remindersListRows.innerHTML.includes('Final endorsement reminder'));

// 6c. Verify Revised Manuscript Upload & Resubmission on Revision Required Paper (CE-2027-024)
vm.runInContext("openProposalViewer('CE-2027-024');", sandbox);
assert('Revision Upload panel is visible when Faculty Researcher opens Revision Required paper', mockElements.pvRevisionUploadSection.style.display === 'block');
mockElements.revNotesInput.value = 'Added Section 3.2 parental consent forms and DepEd Region 1 rubric.';
vm.runInContext("handleRevisionFileSelect([{ name: 'CE-2027-024_Revised_v2.pdf', size: 204800 }]); handleRevisionResubmit();", sandbox);
const revisedPaper = vm.runInContext("appState.papers.find(p => p.code === 'CE-2027-024')", sandbox);
assert('Resubmitting revised manuscript moves paper back to Under Facilitator Review', revisedPaper.status === 'Under Facilitator Review' && revisedPaper.documents[0].name === 'CE-2027-024_Revised_v2.pdf');
assert('Resubmitting revised manuscript notifies College Research Facilitator', vm.runInContext("appState.reminders[0].audience.includes('Prof. Liza Marquez')", sandbox));
assert('Revision Upload panel hides once paper is back Under Facilitator Review', mockElements.pvRevisionUploadSection.style.display === 'none');

// 7. Verify Switching Back to Research Head Restores Campus-Wide View
console.log('\n--- 4. Simulating Role Switch back to Research Head ---');
vm.runInContext(`
  appState.currentRole = 'Research Head';
  renderOverviewPage();
`, sandbox);

assert('Research by college card display restored to "block"', mockElements.overviewCollegeBarsCard.style.display === 'block');
assert('Lower dashboard grid removes faculty-grid class', !mockElements.overviewLowerGrid.classList.contains('faculty-grid'));
assert('Stat card 1 restored to campus-wide "Active research"', mockElements.overviewStatActiveLabel.textContent === 'Active research');
assert('Stat card 4 restored to campus-wide "Researchers" (124)', mockElements.overviewStatTotalLabel.textContent === 'Researchers');

console.log('\n======================================================');
console.log('>>> FACULTY RESEARCHER SCOPING VERIFIED 100%! <<<');
console.log('======================================================');
