// Automated Verification: Institutional Login, Logout & 1-Click Demo Accounts
const fs = require('fs');
const vm = require('vm');

async function verifyAuthFlow() {
  console.log('=== VERIFYING LOGIN, LOGOUT & 1-CLICK DEMO ACCOUNTS ===\n');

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

  console.log('--- 1. Checking Login, Logout & Demo Account HTML Elements ---');
  assert('Login screen container exists (#loginScreen)', html.includes('id="loginScreen"'));
  assert('Login form exists (#loginForm)', html.includes('id="loginForm"'));
  assert('Email input exists (#loginEmail)', html.includes('id="loginEmail"'));
  assert('Password input exists (#loginPassword)', html.includes('id="loginPassword"'));
  assert('Password show/hide button exists (#btnTogglePassword)', html.includes('id="btnTogglePassword"'));
  assert('Sign In submit button exists (#btnLoginSubmit)', html.includes('id="btnLoginSubmit"'));
  assert('Login error banner exists (#loginError)', html.includes('id="loginError"'));
  assert('Demo accounts grid exists (#demoAccountsGrid)', html.includes('id="demoAccountsGrid"'));
  assert('Demo button for Research Head exists', html.includes("loginWithDemoAccount('Research Head')"));
  assert('Demo button for College Research Facilitator exists', html.includes("loginWithDemoAccount('College Research Facilitator')"));
  assert('Demo button for Faculty Researcher exists', html.includes("loginWithDemoAccount('Faculty Researcher')"));
  assert('Demo button for Public Visitor exists', html.includes("loginWithDemoAccount('Public Visitor')"));
  assert('Topbar Log out button exists (#btnLogout)', html.includes('id="btnLogout"') && html.includes('onclick="handleLogout()"'));

  console.log('\n--- 2. Checking Auth & Demo UI CSS Styles ---');
  assert('CSS defines .login-screen', css.includes('.login-screen'));
  assert('CSS defines .login-card', css.includes('.login-card'));
  assert('CSS defines .demo-accounts-grid', css.includes('.demo-accounts-grid'));
  assert('CSS defines .demo-account-btn', css.includes('.demo-account-btn'));
  assert('CSS defines .logout-btn', css.includes('.logout-btn'));

  console.log('\n--- 3. Simulating Frontend Login, Demo Click & Logout Flow ---');
  const mockStore = {};
  const mockSessionStorage = {
    getItem: (k) => (k in mockStore ? mockStore[k] : null),
    setItem: (k, v) => { mockStore[k] = String(v); },
    removeItem: (k) => { delete mockStore[k]; }
  };

  const mockEls = {};
  const makeEl = () => ({
    style: {},
    value: '',
    type: 'password',
    textContent: '',
    innerHTML: '',
    className: '',
    classList: { toggle: () => {}, contains: () => false },
    querySelectorAll: () => []
  });
  ['loginScreen', 'loginEmail', 'loginPassword', 'loginError', 'btnLoginSubmit', 'appShell', 'visitorLogo', 'topSearchIcon', 'topBellIcon', 'roleAvatar', 'roleName', 'roleDesc', 'roleSelect', 'greetingHeading', 'sidebarNav'].forEach(id => {
    mockEls[id] = makeEl();
  });

  const sandbox = {
    document: {
      addEventListener: () => {},
      getElementById: (id) => mockEls[id] || makeEl(),
      querySelectorAll: () => []
    },
    window: { innerWidth: 1280 },
    sessionStorage: mockSessionStorage,
    alert: () => {},
    fetch: async () => ({ json: async () => ({ success: true }) }),
    console,
    setTimeout: (fn) => fn()
  };

  vm.createContext(sandbox);
  vm.runInContext(js, sandbox);

  // Initial state -> Login screen visible
  vm.runInContext('initAuthSession();', sandbox);
  assert('Initial unauthenticated session shows #loginScreen', mockEls.loginScreen.style.display === 'flex');

  // Wrong password rejected
  mockEls.loginEmail.value = 'mflores@dmmmsu.edu.ph';
  mockEls.loginPassword.value = 'wrongpass';
  vm.runInContext('handleLoginSubmit({ preventDefault() {} });', sandbox);
  assert('Wrong password keeps user on login screen and displays error', mockEls.loginScreen.style.display === 'flex' && mockEls.loginError.style.display === 'block');

  // Valid manual login succeeds
  mockEls.loginPassword.value = 'demo1234';
  vm.runInContext('handleLoginSubmit({ preventDefault() {} });', sandbox);
  assert('Valid manual login hides #loginScreen and authenticates Research Head', mockEls.loginScreen.style.display === 'none' && vm.runInContext('appState.isAuthenticated && appState.currentRole === "Research Head"', sandbox));
  assert('Session persisted to sessionStorage', !!mockStore.imsr_auth_session);

  // Logout clears session & shows login screen again
  vm.runInContext('handleLogout();', sandbox);
  assert('Logout restores #loginScreen and clears sessionStorage', mockEls.loginScreen.style.display === 'flex' && !mockStore.imsr_auth_session && vm.runInContext('!appState.isAuthenticated', sandbox));

  // 1-Click Demo Account: College Research Facilitator
  vm.runInContext("loginWithDemoAccount('College Research Facilitator');", sandbox);
  assert('1-Click Demo Facilitator signs in as Prof. Liza Marquez', mockEls.loginScreen.style.display === 'none' && vm.runInContext('appState.currentRole === "College Research Facilitator" && appState.isAuthenticated', sandbox));

  // 1-Click Demo Account: Public Visitor
  vm.runInContext('handleLogout(); loginWithDemoAccount("Public Visitor");', sandbox);
  assert('1-Click Demo Public Visitor routes directly to Public Research', mockEls.loginScreen.style.display === 'none' && vm.runInContext('appState.currentRole === "Public Visitor" && appState.currentPage === "Public Research"', sandbox));

  // Security Control 1: 15-Minute Inactivity Auto-Logout
  vm.runInContext('loginWithDemoAccount("Research Head");', sandbox);
  const autoLoggedOut = vm.runInContext('checkInactivityTimeout(Date.now() + 15 * 60 * 1000 + 1000);', sandbox);
  assert('15-minute inactivity triggers automatic logout and displays session expiry notice', autoLoggedOut === true && mockEls.loginScreen.style.display === 'flex' && mockEls.loginError.textContent.includes('15 minutes'));

  // Security Control 2: 5-Wrong-Password Temporary Lockout (Frontend)
  mockEls.loginEmail.value = 'mflores@dmmmsu.edu.ph';
  mockEls.loginPassword.value = 'badpass';
  for (let i = 0; i < 5; i++) {
    vm.runInContext('handleLoginSubmit({ preventDefault() {} });', sandbox);
  }
  assert('5 consecutive wrong passwords trigger 15-minute lockout and disable submit button', vm.runInContext('appState.loginLockedUntil > Date.now()', sandbox) && mockEls.btnLoginSubmit.disabled === true && mockEls.loginError.textContent.includes('Security Lockout'));

  // Even with right password, manual login stays locked during lockout window
  mockEls.loginPassword.value = 'demo1234';
  vm.runInContext('handleLoginSubmit({ preventDefault() {} });', sandbox);
  assert('Manual login blocked while 15-minute lockout is active', vm.runInContext('!appState.isAuthenticated', sandbox));

  // Demo button still recovers cleanly for live presentations
  vm.runInContext('loginWithDemoAccount("Research Head");', sandbox);
  assert('1-Click Demo Account unlocks and signs in cleanly for demo', vm.runInContext('appState.isAuthenticated && appState.failedLoginAttempts === 0', sandbox));

  // Security Control 3: HTML / XSS Input Sanitization (Frontend)
  const sanitized = vm.runInContext('sanitizeInput("<script>alert(1)</script><b>Research</b> javascript:void(0)")', sandbox);
  assert('Frontend sanitizeInput strips <script>, javascript:, and escapes HTML tags', !sanitized.includes('<script>') && !sanitized.includes('<b>') && !sanitized.toLowerCase().includes('javascript:') && sanitized.includes('&lt;b&gt;Research&lt;/b&gt;'));

  console.log('\n--- 4. Testing Backend REST Auth, Lockout & Sanitization Endpoints ---');
  const base = 'http://localhost:3000';

  // Reset any prior rate limit via valid login
  await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ demo: true, role: 'Research Head' })
  });

  const badRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'mflores@dmmmsu.edu.ph', password: 'wrong' })
  });
  assert('POST /api/auth/login rejects invalid credentials with HTTP 401', badRes.status === 401);

  // Trigger 4 more failed attempts -> 5th returns HTTP 429 Too Many Requests
  let fifthStatus = 0;
  for (let i = 0; i < 4; i++) {
    const r = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'mflores@dmmmsu.edu.ph', password: 'wrong' })
    });
    fifthStatus = r.status;
  }
  assert('Backend triggers HTTP 429 lockout on 5th consecutive failed password', fifthStatus === 429);

  // Clear lockout via demo sign-in so subsequent checks succeed
  const demoUnlockRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ demo: true, role: 'Faculty Researcher' })
  });
  const demoData = await demoUnlockRes.json();
  assert('POST /api/auth/login supports 1-click demo sign-in with HTTP 200', demoUnlockRes.status === 200 && demoData.user.role === 'Faculty Researcher');

  const goodRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'mflores@dmmmsu.edu.ph', password: 'demo1234' })
  });
  const goodData = await goodRes.json();
  assert('POST /api/auth/login accepts valid credentials with HTTP 200', goodRes.status === 200 && goodData.success && goodData.user.role === 'Research Head');

  // Verify backend HTML/XSS sanitization on POST /api/papers
  const xssPaperRes = await fetch(`${base}/api/papers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: '<script>alert("xss")</script>Clean <b>Title</b>',
      leadAuthor: 'Dr. Test',
      college: 'CCS',
      abstract: 'Testing <img src=x onerror=alert(1)> sanitization'
    })
  });
  const xssPaperData = await xssPaperRes.json();
  assert('Backend POST /api/papers strips <script> and escapes HTML tags', xssPaperRes.status === 201 && !xssPaperData.paper.title.includes('<script>') && !xssPaperData.paper.title.includes('<b>') && xssPaperData.paper.title.includes('&lt;b&gt;Title&lt;/b&gt;'));

  const outRes = await fetch(`${base}/api/auth/logout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user: 'Dr. Angela Rivera', role: 'Faculty Researcher', reason: 'inactivity_timeout' })
  });
  assert('POST /api/auth/logout logs inactivity auto-logout with HTTP 200', outRes.status === 200);

  if (failed) {
    console.error('\n>>> AUTH VERIFICATION FAILED! <<<');
    process.exit(1);
  } else {
    console.log('\n======================================================');
    console.log('>>> LOGIN, LOGOUT & DEMO ACCOUNTS VERIFIED 100%! <<<');
    console.log('======================================================');
  }
}

verifyAuthFlow().catch(err => {
  console.error('[TEST ERROR]', err);
  process.exit(1);
});
