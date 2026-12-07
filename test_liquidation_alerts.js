// Automated test for IMSR Grant Liquidation Alerts & Controls
const fs = require('fs');
const vm = require('vm');
const path = require('path');

let passed = 0;
let failed = 0;

function assert(desc, condition) {
  if (condition) {
    console.log(`  [PASS] ${desc}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${desc}`);
    failed++;
  }
}

console.log('=== Testing IMSR Grant Liquidation Alerts ===\n');

const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const jsCode = fs.readFileSync(path.join(__dirname, 'public', 'js', 'app.js'), 'utf8');
const serverCode = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');

// 1. HTML & Backend Structure
assert('index.html has #remCountLiquidation stat card', html.includes('id="remCountLiquidation"'));
assert('index.html has #pvLiquidationBadge in Proposal Viewer', html.includes('id="pvLiquidationBadge"'));
assert('index.html has #btnSendLiquidationAlert button', html.includes('id="btnSendLiquidationAlert"'));
assert('index.html has #btnMarkLiquidated button', html.includes('id="btnMarkLiquidated"'));
assert('index.html has #pvLiquidationUploadSection for Faculty Researcher', html.includes('id="pvLiquidationUploadSection"') && html.includes('id="btnSubmitLiquidationReport"'));
assert('index.html has #pvLiquidationFileNote proof display', html.includes('id="pvLiquidationFileNote"'));
assert('index.html has #customReminderPreset dropdown with liquidation option', html.includes('id="customReminderPreset"') && html.includes('value="liquidation"'));
assert('server.js seeds Grant Liquidation Alert (REM-006)', serverCode.includes('REM-006') && serverCode.includes('Grant Liquidation Alert'));

// 2. VM Behavioral Simulation
const mockElements = {
  overviewDeadlinesList: { innerHTML: '' },
  deadlinesSubtitle: { textContent: '' },
  remindersActionBtnWrap: { style: {} },
  remCountSent: { textContent: '' },
  remCountScheduled: { textContent: '' },
  remCountLiquidation: { textContent: '' },
  remLiquidationSub: { textContent: '' },
  remindersListRows: { innerHTML: '' },
  sendReminderModal: { style: { display: 'none' } },
  customReminderPreset: { value: 'review' },
  customReminderAudience: { value: '' },
  customReminderTitle: { value: '' },
  customReminderMessage: { value: '' },
  reminderSuccessBanner: { style: { display: 'none' } },
  pvLiquidationBadge: { className: '', textContent: '' },
  pvLiquidationFileNote: { style: { display: 'none' }, textContent: '' },
  pvLiquidationActions: { style: { display: 'none' } },
  btnSendLiquidationAlert: { style: { display: 'none' } },
  btnMarkLiquidated: { style: { display: 'none' } },
  pvLiquidationUploadSection: { style: { display: 'none' } },
  liqNotesInput: { value: '' },
  liqSelectedFileChip: { innerHTML: '' },
  liqFileInput: { value: '' },
  pvActionToast: { innerHTML: '', style: { display: 'none' } },
  proposalViewerModal: { style: { display: 'none' } }
};

let lastAlert = '';
const sandbox = {
  console,
  Date,
  Math,
  setTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {},
  fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve({}) }),
  alert: (msg) => { lastAlert = msg; },
  sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  window: { innerWidth: 1280, print: () => {} },
  document: {
    body: { classList: { toggle: () => {}, add: () => {}, remove: () => {} } },
    addEventListener: () => {},
    getElementById: (id) => mockElements[id] || {
      style: {},
      classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
      querySelector: () => null,
      querySelectorAll: () => [],
      setAttribute: () => {},
      value: '',
      textContent: '',
      innerHTML: ''
    },
    querySelectorAll: () => []
  }
};

vm.createContext(sandbox);
vm.runInContext(jsCode + '\n;this.__appState = appState;', sandbox);
const appState = sandbox.__appState;

// Test A: Faculty Researcher Overview & Reminders see Liquidation Alert
appState.currentRole = 'Faculty Researcher';
sandbox.renderOverviewPage();
assert('Faculty Overview Deadlines shows Grant liquidation alert for CE-2027-011',
  mockElements.overviewDeadlinesList.innerHTML.includes('Grant liquidation alert') &&
  mockElements.overviewDeadlinesList.innerHTML.includes('CE-2027-011'));

sandbox.renderRemindersPage();
assert('Faculty Reminders shows liquidation count = 1', mockElements.remCountLiquidation.textContent === 1 || mockElements.remCountLiquidation.textContent === '1');
assert('Faculty Reminders list includes Liquidation Alert pill', mockElements.remindersListRows.innerHTML.includes('Liquidation Alert'));

// Faculty Researcher opens CE-2027-011 -> sees urgent chip, upload box visible, NO admin buttons
sandbox.openProposalViewer('CE-2027-011');
assert('Faculty Viewer shows urgent Liquidation Alert chip on CE-2027-011',
  mockElements.pvLiquidationBadge.className.includes('urgent') &&
  mockElements.pvLiquidationBadge.textContent.includes('Mar 22, 2027'));
assert('Faculty Viewer hides admin liquidation action buttons', mockElements.pvLiquidationActions.style.display === 'none');
assert('Faculty Viewer shows Upload Liquidation Report panel on CE-2027-011', mockElements.pvLiquidationUploadSection.style.display === 'block');

// Test A2: Faculty Researcher uploads scanned Liquidation Report & Accounting Receiving Copy
sandbox.handleLiquidationFileSelect([{ name: 'CE-2027-011_Accounting_Receiving_ORs.pdf', size: 512000 }]);
assert('File chip updates with selected liquidation proof filename', mockElements.liqSelectedFileChip.innerHTML.includes('CE-2027-011_Accounting_Receiving_ORs.pdf'));
mockElements.liqNotesInput.value = 'Submitted original ORs to Accounting (Ref #ACC-2027-019).';
const remBeforeLiqUpload = appState.reminders.length;
sandbox.handleLiquidationReportSubmit();
assert('Uploading liquidation report sets badge to submitted (Pending Head Verification)',
  mockElements.pvLiquidationBadge.className.includes('submitted') &&
  mockElements.pvLiquidationBadge.textContent.includes('Liquidation Submitted'));
assert('Uploaded liquidation proof filename is displayed in Viewer',
  mockElements.pvLiquidationFileNote.style.display === 'block' &&
  mockElements.pvLiquidationFileNote.textContent.includes('CE-2027-011_Accounting_Receiving_ORs.pdf'));
assert('Upload box hides cleanly after submission', mockElements.pvLiquidationUploadSection.style.display === 'none');
assert('Auto reminder dispatched to Research Head Dr. Manuel Flores',
  appState.reminders.length === remBeforeLiqUpload + 1 &&
  appState.reminders[0].audience.includes('Dr. Manuel Flores'));
assert('Toast confirms Liquidation Report Submitted', mockElements.pvActionToast.innerHTML.includes('Liquidation Report Submitted!'));

// Test B: College Facilitator can Send Liquidation Alert on pending approved paper (IMSR-2027-0101), CANNOT Mark Liquidated
appState.currentRole = 'College Research Facilitator';
sandbox.openProposalViewer('IMSR-2027-0101');
assert('Facilitator sees Send Liquidation Alert button on approved pending paper', mockElements.btnSendLiquidationAlert.style.display === 'inline-flex');
assert('Facilitator does NOT see Mark Liquidated button (Head Only)', mockElements.btnMarkLiquidated.style.display === 'none');
assert('Facilitator does NOT see researcher upload liquidation box', mockElements.pvLiquidationUploadSection.style.display === 'none');

const remBefore = appState.reminders.length;
sandbox.sendLiquidationAlertForCurrentPaper();
assert('Facilitator Send Liquidation Alert adds reminder entry', appState.reminders.length === remBefore + 1);
assert('New reminder has Liquidation category and mentions IMSR-2027-0101',
  appState.reminders[0].category === 'Liquidation' &&
  appState.reminders[0].title.includes('IMSR-2027-0101'));
assert('Action toast confirms Grant Liquidation Alert Sent', mockElements.pvActionToast.innerHTML.includes('Grant Liquidation Alert Sent!'));

// Test C: Send New Reminder Preset auto-fills Liquidation Alert
sandbox.openSendReminderModal('liquidation');
assert('Liquidation preset auto-fills liquidation subject', mockElements.customReminderTitle.value.includes('Grant Liquidation Alert'));
assert('Liquidation preset auto-fills accounting message', mockElements.customReminderMessage.value.includes('Official Receipts'));
sandbox.confirmSendReminder();
assert('Confirming liquidation preset logs a Liquidation reminder', appState.reminders[0].category === 'Liquidation');

// Test D: Research Head can Mark Liquidated & clears alert count
appState.currentRole = 'Research Head';
sandbox.renderRemindersPage();
assert('Research Head sees 3 funded studies pending liquidation initially',
  Number(mockElements.remCountLiquidation.textContent) === 3);

sandbox.openProposalViewer('CE-2027-011');
assert('Research Head sees uploaded liquidation proof and Mark Liquidated button on CE-2027-011',
  mockElements.pvLiquidationFileNote.textContent.includes('CE-2027-011_Accounting_Receiving_ORs.pdf') &&
  mockElements.btnMarkLiquidated.style.display === 'inline-flex');

sandbox.markCurrentPaperLiquidated();
assert('After Mark Liquidated, badge turns cleared', mockElements.pvLiquidationBadge.className.includes('cleared'));
assert('After Mark Liquidated, liquidation action buttons hide', mockElements.pvLiquidationActions.style.display === 'none');
sandbox.renderRemindersPage();
assert('Pending liquidation count decreases from 3 to 2', Number(mockElements.remCountLiquidation.textContent) === 2);

// Test E: Unapproved paper shows Not Yet Disbursed & no liquidation buttons
sandbox.openProposalViewer('CCS-2027-018');
assert('Unapproved paper shows Liquidation: Not Yet Disbursed', mockElements.pvLiquidationBadge.textContent.includes('Not Yet Disbursed'));
assert('Unapproved paper hides liquidation buttons', mockElements.pvLiquidationActions.style.display === 'none');

console.log(`\nLiquidation Alert Tests Completed: ${passed} passed, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
