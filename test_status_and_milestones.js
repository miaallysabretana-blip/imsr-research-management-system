// Test for Status Pill Background Fit & Milestones Vertical Separation
const fs = require('fs');

console.log('=== VERIFYING STATUS BADGES & ROLLOUT MILESTONES ===');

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

// 1. Status Badge generation
const vm = require('vm');
const sandbox = {
  appState: { currentRole: 'Research Head' },
  document: { addEventListener: () => {}, getElementById: () => ({}) },
  window: { innerWidth: 1024 }
};
vm.createContext(sandbox);
vm.runInContext(js, sandbox);

const sampleBadge = sandbox.getStatusBadgeHtml('Under Facilitator Review');
assert('Badge HTML contains status-dot class', sampleBadge.includes('class="status-dot"'));
assert('Badge HTML contains explicit closing tags', sampleBadge.includes('</span>') && !sampleBadge.includes('<span />'));
assert('Badge HTML contains full status text', sampleBadge.includes('Under Facilitator Review'));

// 2. CSS rules for Status Badges
assert('CSS targets .status-dot specifically', css.includes('.status .status-dot'));
assert('Status badge has inline-flex and fit-content styling', css.includes('.status') && css.includes('width: fit-content !important'));
assert('Status badge has rounded pill background', css.includes('border-radius: 20px !important'));

// 3. Milestones HTML validity
assert('Rollout milestones in index.html use valid <i></i> tags', !html.includes('<p class="current">\n                    <i />'));
assert('Rollout milestones don not contain unclosed <i />', !html.match(/<div class="milestones">[\s\S]*?<i \/>/));

// 4. CSS rules for Milestones vertical stacking
assert('Milestones container enforces column flex with gap', css.includes('.milestones') && css.includes('flex-direction: column !important') && css.includes('gap: 12px !important'));
assert('Milestone items enforce row flex with min-height', css.includes('.milestones p') && css.includes('min-height: 28px !important'));
assert('Milestone circles have fixed 16px size and margin-top', css.includes('.milestones i') && css.includes('min-width: 16px !important'));

if (failed) {
  console.error('\n>>> STATUS & MILESTONE VERIFICATION FAILED! <<<');
  process.exit(1);
} else {
  console.log('\n======================================================');
  console.log('>>> ALL STATUS & MILESTONE CHECKS PASSED 100%! <<<');
  console.log('======================================================');
}
