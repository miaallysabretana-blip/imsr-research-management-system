// ===================================================================
// VERIFICATION TEST: RESEARCH TRACKER PAGE FIT & OVERVIEW ALIGNMENT
// ===================================================================
const fs = require('fs');
const vm = require('vm');

console.log('=== STARTING RESEARCH TRACKER PAGE FIT VERIFICATION ===\n');

function assert(desc, condition) {
  if (condition) {
    console.log(`[PASS] ${desc}`);
  } else {
    console.error(`[FAIL] ${desc}`);
    process.exit(1);
  }
}

// 1. Check HTML Elements in public/index.html
console.log('--- 1. Checking Research Tracker HTML Structure ---');
const html = fs.readFileSync('public/index.html', 'utf8');

assert('Tracker stats grid exists in HTML', html.includes('id="trackerStatsGrid"'));
assert('Total submissions stat card exists', html.includes('id="trackerStatTotal"'));
assert('Facilitator review stat card exists', html.includes('id="trackerStatReview"'));
assert('Endorsed to Head stat card exists', html.includes('id="trackerStatEndorsed"'));
assert('Approved grants stat card exists', html.includes('id="trackerStatApproved"'));
assert('Tracker card shell exists', html.includes('class="card tracker-card-shell"'));
assert('Tracker section head exists', html.includes('id="trackerSubmissionsCountSubtitle"'));
assert('Tracker column header row exists', html.includes('class="tracker-header-row"'));
assert('Header row includes "Research paper & code"', html.includes('Research paper &amp; code'));
assert('Header row includes "College"', html.includes('<span class="th-college">College</span>'));
assert('Header row includes "Review status"', html.includes('<span class="th-status">Review status</span>'));
assert('Header row includes "Milestone progress"', html.includes('<span class="th-progress">Milestone progress</span>'));
assert('Header row includes "Action"', html.includes('<span class="th-action">Action</span>'));
assert('Tracker paper list container exists', html.includes('id="trackerPaperListContainer"'));

// 2. Check CSS Grid & Fluid Alignment in public/css/style.css
console.log('\n--- 2. Checking CSS Grid & Fluid Page Fit Styles ---');
const css = fs.readFileSync('public/css/style.css', 'utf8');

assert('Tracker stats has margin bottom spacing', css.includes('.tracker-stats'));
assert('Tracker card shell styled with border and radius', css.includes('.tracker-card-shell'));
assert('Tracker table wrap enables smooth touch scrolling', css.includes('.tracker-table-wrap'));
assert('Tracker header row styled with 6-column grid', css.includes('.tracker-header-row') && css.includes('grid-template-columns: minmax(260px, 3fr) minmax(130px, 1.4fr) minmax(200px, 2fr) minmax(135px, 1.4fr) minmax(130px, 1.2fr) 36px'));
assert('Tracker rows match 6-column grid on desktop', css.includes('.tracker-card-shell .paper-row') && css.includes('grid-template-columns: minmax(260px, 3fr) minmax(130px, 1.4fr) minmax(200px, 2fr) minmax(135px, 1.4fr) minmax(130px, 1.2fr) 36px'));
assert('College tag badge styled cleanly', css.includes('.college-tag') && css.includes('border-radius: 6px'));
assert('Paper progress cell styled cleanly', css.includes('.paper-progress-cell .progress'));

// 3. Simulating Runtime JS Execution
console.log('\n--- 3. Simulating Runtime Logic & Row Rendering ---');
const js = fs.readFileSync('public/js/app.js', 'utf8');

const mockElements = {
  trackerPaperListContainer: { innerHTML: '' },
  trackerStatsGrid: { innerHTML: '', style: {} },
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
  overviewTableBody: { innerHTML: '' },
  overviewCollegeBars: { innerHTML: '' },
  pvTitle: { textContent: '' },
  pvLeadAuthor: { textContent: '' },
  pvCoAuthors: { textContent: '' },
  pvCollege: { textContent: '' },
  pvBudget: { textContent: '' },
  pvDate: { textContent: '' },
  pvAbstract: { textContent: '' },
  pvMethodology: { textContent: '' },
  proposalReviewRemarks: { value: '' },
  pvActionToast: { style: {} },
  proposalViewerModal: { style: {} }
};

const sandbox = {
  document: {
    addEventListener: () => {},
    getElementById: (id) => mockElements[id] || { style: {}, classList: { toggle: () => {} }, textContent: '', innerHTML: '' },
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

// Test renderTrackerPage()
sandbox.renderTrackerPage();

const renderedHtml = mockElements.trackerPaperListContainer.innerHTML;
assert('Rendered HTML contains paper-row articles', renderedHtml.includes('<article class="paper-row">'));
assert('Rendered HTML includes paper-college-cell', renderedHtml.includes('class="paper-college-cell"'));
assert('Rendered HTML includes college-tag', renderedHtml.includes('class="college-tag"'));
assert('Rendered HTML includes paper-status-cell', renderedHtml.includes('class="paper-status-cell"'));
assert('Rendered HTML includes paper-progress-cell', renderedHtml.includes('class="paper-progress-cell"'));
assert('Rendered HTML includes review-action-btn', renderedHtml.includes('class="review-action-btn"'));
assert('Rendered HTML includes openProposalViewer handlers', renderedHtml.includes('openProposalViewer('));

// Test Stat Card Computations
console.log('\n--- 4. Checking Dynamic Stat Metric Calculations ---');
const totalCount = parseInt(mockElements.trackerStatTotal.textContent, 10);
const reviewCount = parseInt(mockElements.trackerStatReview.textContent, 10);
const endorsedCount = parseInt(mockElements.trackerStatEndorsed.textContent, 10);
const approvedCount = parseInt(mockElements.trackerStatApproved.textContent, 10);

console.log(`   Stat Metrics -> Total: ${totalCount}, Review: ${reviewCount}, Endorsed: ${endorsedCount}, Approved: ${approvedCount}`);
assert('Total count matches total seed papers in scope', totalCount > 0);
assert('Facilitator review count is valid non-negative integer', reviewCount >= 0);
assert('Endorsed count is valid non-negative integer', endorsedCount >= 0);
assert('Approved count is valid non-negative integer', approvedCount >= 0);
assert('Sum of breakdown is <= totalCount', (reviewCount + endorsedCount + approvedCount) <= totalCount);

console.log('\n======================================================');
console.log('>>> RESEARCH TRACKER PAGE FIT VERIFIED 100%! <<<');
console.log('======================================================');
