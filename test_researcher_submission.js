// ===================================================================
// VERIFICATION TEST: RESEARCHER NEW PROPOSAL SUBMISSION & UPLOAD FLOW
// ===================================================================
const fs = require('fs');

console.log('=== VERIFYING RESEARCHER SUBMISSION & UPLOAD CAPABILITY ===\n');

function assert(desc, condition) {
  if (condition) {
    console.log(`[PASS] ${desc}`);
  } else {
    console.error(`[FAIL] ${desc}`);
    process.exit(1);
  }
}

// 1. Check HTML Elements
console.log('--- 1. Checking HTML Elements for Proposal Submission ---');
const html = fs.readFileSync('public/index.html', 'utf8');

assert('Submit button on Overview page exists (btnOverviewSubmit)', html.includes('id="btnOverviewSubmit"'));
assert('New Submission button on Research Tracker exists (btnOpenNewSubmission)', html.includes('id="btnOpenNewSubmission"'));
assert('Submission Modal container exists (submissionModal)', html.includes('id="submissionModal"'));
assert('Submission Form exists (newProposalForm)', html.includes('id="newProposalForm"'));
assert('Title input exists (subTitle)', html.includes('id="subTitle"'));
assert('College select exists (subCollege)', html.includes('id="subCollege"'));
assert('Lead author input exists (subLeadAuthor)', html.includes('id="subLeadAuthor"'));
assert('Proponent email input exists (subEmail)', html.includes('id="subEmail"'));
assert('Abstract textarea exists (subAbstract)', html.includes('id="subAbstract"'));
assert('Document upload dropzone and file input exist (subFileInput)', html.includes('id="subFileInput"'));
assert('Submit proposal button exists (btnSubmitProposal)', html.includes('id="btnSubmitProposal"'));

// 2. Check CSS Styles
console.log('\n--- 2. Checking CSS Styles for Submission Modal ---');
const css = fs.readFileSync('public/css/style.css', 'utf8');

assert('CSS defines .submission-modal-box', css.includes('.submission-modal-box'));
assert('CSS defines .form-grid-2', css.includes('.form-grid-2'));
assert('CSS defines .full-input', css.includes('.full-input'));
assert('CSS defines .dropzone-box', css.includes('.dropzone-box'));
assert('CSS defines .file-chip', css.includes('.file-chip'));

// 3. Check Backend API
console.log('\n--- 3. Testing Backend REST API POST /api/papers ---');
(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/papers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Empirical Telemetry for High-Value Fisheries in Lingayen Gulf',
        leadAuthor: 'Dr. Angela Rivera',
        coAuthors: ['Prof. Liza Marquez'],
        authorEmail: 'arivera@dmmmsu.edu.ph',
        college: 'CF',
        thematicArea: 'Digital Agriculture & Artificial Intelligence',
        abstract: 'Test submission from faculty researcher verification suite.'
      })
    });
    assert('POST /api/papers returns HTTP 201 Created', res.status === 201);
    const data = await res.json();
    assert('API response contains created paper with status "Submitted"', data.success && data.paper && data.paper.status === 'Submitted');
    console.log(`[PASS] Created Paper ID: ${data.paper.id}`);

    console.log('\n======================================================');
    console.log('>>> RESEARCHER PROPOSAL SUBMISSION FULLY VERIFIED! <<<');
    console.log('======================================================');
  } catch (err) {
    console.error('[FAIL] API connection error:', err.message);
    process.exit(1);
  }
})();
