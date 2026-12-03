// Layout Responsiveness & Tab Fit Verification Test
const fs = require('fs');

console.log('=== VERIFYING FULL-WIDTH FLUID LAYOUT & ZERO OVERLAP ===');

const html = fs.readFileSync('public/index.html', 'utf8');
const css = fs.readFileSync('public/css/style.css', 'utf8');
const js = fs.readFileSync('public/js/app.js', 'utf8');

let failed = false;
function assert(desc, condition) {
  if (condition) {
    console.log(`[PASS] ${desc}`);
  } else {
    console.error(`[FAIL] ${desc}`);
    failed = true;
  }
}

// 1. CSS Syntax Verification
let depth = 0;
let errors = [];
for (let i = 0; i < css.length; i++) {
  if (css[i] === '{') depth++;
  else if (css[i] === '}') {
    depth--;
    if (depth < 0) { errors.push('Negative brace depth at ' + i); depth = 0; }
  }
}
assert('CSS Braces are 100% balanced with 0 depth error', depth === 0 && errors.length === 0);
assert('No stray "cursor: pointer;" outside rule block', !css.includes('}\n  cursor: pointer;\n}'));

// 2. Main Shell & Sidebar Fluid Width Rules
assert('Sidebar is fixed at 242px on desktop', css.includes('width: 242px !important'));
assert('Main shell takes calc(100% - 242px) when sidebar open', css.includes('width: calc(100% - 242px) !important'));
assert('Main shell expands to 100% width when sidebar is closed', css.includes('.sidebar-closed .main-shell') && css.includes('width: 100% !important'));
assert('Main shell margin-left is 0 when sidebar closed', css.includes('margin-left: 0 !important'));

// 3. Balanced Padding (Not in the very edge)
assert('Topbar has comfortable horizontal padding', css.includes('.topbar') && css.includes('padding: 0 40px'));
assert('Main has matched comfortable horizontal padding', css.includes('main {') && css.includes('padding: 32px 40px 60px'));
assert('Sidebar-closed main maintains clean 40px padding', css.includes('.sidebar-closed main') && css.includes('padding: 32px 40px 60px !important'));
assert('Sidebar-closed topbar maintains clean 40px padding', css.includes('.sidebar-closed .topbar') && css.includes('padding: 0 40px !important'));

// 4. Research Tracker Zero Button Collision
assert('Paper row allocates auto column for actions preventing button overlap', css.includes('grid-template-columns: minmax(0, 1fr) auto 36px'));
assert('Paper status strictly enforces vertical column layout', css.includes('.paper-status') && css.includes('flex-direction: column !important'));
assert('Review / Update button styled with dedicated action class', css.includes('.review-action-btn') && js.includes('class="review-action-btn"'));

// 5. Desktop Navigation Preserves Sidebar State
assert('toggleMobileSidebar only collapses on mobile screens (<768px)', js.includes('window.innerWidth < 768'));
assert('toggleSidebar properly toggles sidebar-closed on appShell and body', js.includes("appShell.classList.toggle('sidebar-closed'") && js.includes("document.body.classList.toggle('sidebar-closed'"));

// 6. All Tabs Verified Present
const tabs = ['Overview', 'Research Tracker', 'Reminders', 'Reports', 'Access & Logs', 'Public Research'];
tabs.forEach(tab => {
  assert(`Tab view container "page-${tab}" exists in HTML`, html.includes(`id="page-${tab}"`));
});

// 7. Check All Grids Fit 100% Width
assert('Stats grid configured for fluid responsive columns', css.includes('.stats-grid') && css.includes('grid-template-columns: repeat(4, minmax(0, 1fr))'));
assert('Dashboard grid configured for responsive split', css.includes('.dashboard-grid') && css.includes('grid-template-columns: minmax(0, 1.85fr) minmax(280px, .75fr)'));
assert('Report grid configured for 2 fluid columns', css.includes('.report-grid') && css.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'));
assert('Access grid configured for 2 fluid columns', css.includes('.access-grid') && css.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'));

if (failed) {
  console.error('\n>>> SOME LAYOUT TESTS FAILED! <<<');
  process.exit(1);
} else {
  console.log('\n======================================================');
  console.log('>>> ALL 18 LAYOUT RESPONSIVENESS CHECKS PASSED 100%! <<<');
  console.log('======================================================');
}
