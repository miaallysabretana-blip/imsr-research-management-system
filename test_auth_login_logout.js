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
  ['loginScreen', 'loginEmail', 'loginPassword', 'loginError', 'appShell', 'visitorLogo', 'topSearchIcon', 'topBellIcon', 'roleAvatar', 'roleName', 'roleDesc', 'roleSelect', 'greetingHeading', 'sidebarNav'].forEach(id => {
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

  console.log('\n--- 4. Testing Backend REST Auth Endpoints ---');
  const base = 'http://localhost:3000';

  const badRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'mflores@dmmmsu.edu.ph', password: 'wrong' })
  });
  assert('POST /api/auth/login rejects invalid credentials with HTTP 401', badRes.status === 401);

  const goodRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'mflores@dmmmsu.edu.ph', password: 'demo1234' })
  });
  const goodData = await goodRes.json();
  assert('POST /api/auth/login accepts valid credentials with HTTP 200', goodRes.status === 200 && goodData.success && goodData.user.role === 'Research Head');

  const demoRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ demo: true, role: 'Faculty Researcher' })
  });
  const demoData = await demoRes.json();
  assert('POST /api/auth/login supports 1-click demo sign-in with HTTP 200', demoRes.status === 200 && demoData.user.role === 'Faculty Researcher');

  const outRes = await fetch(`${base}/api/auth/logout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user: 'Dr. Angela Rivera', role: 'Faculty Researcher' })
  });
  assert('POST /api/auth/logout returns HTTP 200', outRes.status === 200);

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
