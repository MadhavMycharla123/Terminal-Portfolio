/* ==========================================
   SCRIPT.JS — MADHAV CYBEROPS TERMINAL
   ==========================================
   1. Background Matrix Rain
   2. Boot Sequence
   3. Terminal Engine (Command Processing)
   4. Scenario Simulations
   5. Anti-Gravity Floating Cards
   ========================================== */

'use strict';

// ==========================================
// BACKGROUND: MATRIX RAIN
// ==========================================
(function initMatrix() {
  const container = document.getElementById('particles');
  const chars = '01アイウエオカキクケコサシスセソタチツテトABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
  const count = Math.max(30, Math.floor(window.innerWidth / 40));
  const intervals = [];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.classList.add('matrix-char');
    el.style.left = `${Math.random() * 100}%`;
    el.style.animationDuration = `${6 + Math.random() * 12}s`;
    el.style.animationDelay = `${Math.random() * 10}s`;
    el.style.fontSize = `${9 + Math.random() * 6}px`;
    const updateChar = () => {
      el.textContent = chars[Math.floor(Math.random() * chars.length)];
    };
    updateChar();
    const iv = setInterval(updateChar, 200 + Math.random() * 400);
    intervals.push(iv);
    container.appendChild(el);
  }
  window.addEventListener('beforeunload', () => {
    intervals.forEach(id => clearInterval(id));
  });
  // Floating background shapes
  const shapeCount = 8;
  for (let i = 0; i < shapeCount; i++) {
    const shape = document.createElement('div');
    shape.classList.add('bg-shape');
    const size = 40 + Math.random() * 120;
    shape.style.width = `${size}px`;
    shape.style.height = `${size}px`;
    shape.style.left = `${Math.random() * 90}%`;
    shape.style.top = `${Math.random() * 90}%`;
    shape.style.animationDuration = `${8 + Math.random() * 10}s`;
    shape.style.animationDelay = `${Math.random() * 5}s`;
    shape.style.opacity = (0.3 + Math.random() * 0.4).toString();
    container.appendChild(shape);
  }
})();

// ==========================================
// BOOT SEQUENCE
// ==========================================
const BOOT_LINES = [
  { text: 'Bootloader Initiated', status: 'OK', delay: 0, color: 'green' },
  { text: 'Kernel Check', status: 'OK', delay: 400, color: 'green' },
  { text: 'Memory Scan', status: 'OK', delay: 800, color: 'green' },
  { text: 'Network Interfaces', status: 'OK', delay: 1200, color: 'green' },
  { text: 'Loading Security Modules', status: 'OK', delay: 1800, color: 'green' },
  { text: 'Threat Intelligence Feed', status: 'LIVE', delay: 2400, color: 'blue' },
  { text: 'Anti-Intrusion System', status: 'ACTIVE', delay: 3000, color: 'green' },
  { text: 'Firewall Configuration', status: 'READY', delay: 3600, color: 'green' },
  { text: 'Encrypting Session', status: 'OK', delay: 4200, color: 'green' },
  { text: 'Establishing Secure Channel', status: 'OK', delay: 4800, color: 'green' },
  { text: 'SOC Dashboard', status: 'LOADED', delay: 5500, color: 'green' },
];

const colorMap = {
  dim: '#4a4a4a',
  green: '#00FF41',
  blue: '#00D9FF',
  alert: '#FF0033',
  warn: '#FFB800',
};

async function typeAndRunHelp() {
  const cmd = 'help';
  const input = document.getElementById('cmd-input');
  input.value = '';
  for (let i = 0; i < cmd.length; i++) {
    input.value += cmd[i];
    playSound('typing');
    await new Promise(r => setTimeout(r, 200));
  }
  renderCommand(cmd);
  input.value = '';
}

async function runBootSequence() {
  const bootSeq = document.getElementById('boot-sequence');
  const bootText = document.getElementById('boot-text');
  const progressContainer = document.getElementById('boot-progress');
  const progressBar = document.getElementById('progress-bar');
  const progressPercent = document.getElementById('progress-percent');
  const bootSkipHint = document.getElementById('boot-skip-hint');
  const statusBox = document.getElementById('boot-status-box');
  const tipBox = document.getElementById('boot-tip');
  const uptimeEl = document.getElementById('boot-uptime');

  // Start Uptime Timer
  let startTime = Date.now();
  const uptimeInterval = setInterval(() => {
    const diff = Math.floor((Date.now() - startTime) / 1000);
    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');
    uptimeEl.textContent = `${h}:${m}:${s}`;
  }, 1000);

  // Show skip hint
  setTimeout(() => bootSkipHint.classList.remove('hidden'), 500);

  const skipHandler = () => {
    if (bootSeq.style.display !== 'none') {
      bootSeq.style.display = 'none';
      bootSkipHint.classList.add('hidden');
      clearInterval(uptimeInterval);
      removeHeroCards();
      const terminal = document.getElementById('terminal-interface');
      terminal.style.display = 'flex';
      terminal.style.opacity = '1';
      document.getElementById('cmd-input').focus();
    }
  };
  document.addEventListener('keydown', skipHandler);
  bootSeq.addEventListener('click', skipHandler);

  for (let i = 0; i < BOOT_LINES.length; i++) {
    const line = BOOT_LINES[i];
    await new Promise(resolve => setTimeout(resolve, i === 0 ? 0 : BOOT_LINES[i].delay - BOOT_LINES[i - 1].delay));
    
    // Play sound and react skull
    playSound('beep', 440 + (i * 20));
    reactSkull();

    const row = document.createElement('div');
    row.className = 'flex justify-between items-center w-full animate-fade-in';
    
    const prefix = (line.status === 'LIVE' || line.status === 'ACTIVE') ? '[!]' : '[>]';
    const prefixColor = line.status === 'LIVE' ? '#FF0033' : '#00FF41';

    row.innerHTML = `
      <div class="flex items-center gap-2 text-gray-400">
        <span style="color:${prefixColor}">${prefix}</span>
        <span>${line.text}</span>
      </div>
      <div class="flex-1 border-b border-dotted border-gray-800 mx-2 mt-2"></div>
      <div class="font-bold" style="color:${colorMap[line.color]}">${line.status}</div>
    `;
    
    bootText.appendChild(row);
    bootText.scrollTop = bootText.scrollHeight;

    // Show status box and progress bar mid-way
    if (i === 3) {
      statusBox.style.opacity = '1';
      progressContainer.classList.remove('hidden');
    }

    const percent = Math.round(((i + 1) / BOOT_LINES.length) * 100);
    progressBar.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;

    if (i === BOOT_LINES.length - 1) {
      tipBox.style.opacity = '1';
    }
  }

  await new Promise(r => setTimeout(r, 1500));

  // Cleanup
  document.removeEventListener('keydown', skipHandler);
  bootSeq.removeEventListener('click', skipHandler);
  bootSkipHint.classList.add('hidden');
  clearInterval(uptimeInterval);

  // Transition to Terminal
  bootSeq.style.transition = 'opacity 0.8s ease';
  bootSeq.style.opacity = '0';
  await new Promise(r => setTimeout(r, 850));
  bootSeq.style.display = 'none';

  const terminal = document.getElementById('terminal-interface');
  terminal.style.display = 'flex';
  terminal.style.opacity = '0';
  terminal.style.transition = 'opacity 0.6s ease';
  setTimeout(() => { terminal.style.opacity = '1'; }, 30);
  document.getElementById('cmd-input').focus();
  removeHeroCards();

  // Auto‑type help command
  setTimeout(() => typeAndRunHelp(), 700);
}

// ==========================================
// TERMINAL ENGINE
// ==========================================
const cmdInput = document.getElementById('cmd-input');
const output = document.getElementById('terminal-output');

const COMMANDS = {
  help: () => cloneTemplate('tpl-help'),
  whoami: () => cloneTemplate('tpl-whoami'),
  skills: () => cloneTemplate('tpl-skills'),
  projects: () => cloneTemplate('tpl-projects'),
  scenarios: () => cloneTemplate('tpl-scenarios'),
  thm: () => cloneTemplate('tpl-thm'),
  certs: () => cloneTemplate('tpl-certs'),
  contact: () => cloneTemplate('tpl-contact'),
  clear: () => { clearTerminal(); clearScenarioOutput(); return null; },
  antigravity: () => toggleAntigravity(),
  'security-scan': () => runSecurityScan(),
  cv: () => { renderTextOutput('Opening CV document in secure viewer...', 'info'); playSound('confirm'); window.open('https://example.com/madhav_cv.pdf', '_blank'); return null; },
  'ls -la': () => renderFakeLS(),
  ls: () => renderFakeLS(),
  pwd: () => renderTextOutput('/home/madhav/cyberops', 'info'),
  exit: () => { renderTextOutput('Session terminated. Goodbye, Analyst.', 'warn'); fadeOutSession(); return null; },
  reboot: () => { renderTextOutput('Rebooting system...', 'warn'); setTimeout(() => location.reload(), 1500); return null; },
};

function toggleAntigravity() {
  document.body.classList.toggle('antigravity-active');
  if (document.body.classList.contains('antigravity-active')) {
    renderTextOutput('Anti-gravity engine: ENGAGED', 'info');
    document.querySelectorAll('.hero-float-card').forEach(c => c.style.animationDuration = '3s');
  } else {
    renderTextOutput('Anti-gravity engine: DISENGAGED', 'info');
    document.querySelectorAll('.hero-float-card').forEach(c => c.style.animationDuration = '7s');
  }
  return null;
}

async function runSecurityScan() {
  renderTextOutput('Initializing deep security scan...', 'info');
  playSound('confirm');
  
  const steps = [
    'Scanning open ports...',
    'Checking firewall rules...',
    'Auditing user permissions...',
    'Verifying encryption protocols...',
    'Finalizing threat report...'
  ];

  for (let i = 0; i < steps.length; i++) {
    await new Promise(r => setTimeout(r, 600));
    renderTextOutput(`[${i+1}/${steps.length}] ${steps[i]}`, 'info');
    playSound('beep', 500 + i * 100);
  }

  await new Promise(r => setTimeout(r, 800));
  renderTextOutput('Scan complete. System integrity: 100% SECURE', 'ok');
  return null;
}

const cmdHistory = [];
let historyIndex = -1;

function clearScenarioOutput() {
  const out = document.getElementById('scenario-output');
  if (out) {
    out.innerHTML = '';
    out.classList.add('hidden');
  }
}

cmdInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const raw = cmdInput.value.trim();
    if (!raw) return;
    cmdHistory.unshift(raw);
    historyIndex = -1;
    renderCommand(raw);
    cmdInput.value = '';
  }
  // History navigation
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex < cmdHistory.length - 1) {
      historyIndex++;
      cmdInput.value = cmdHistory[historyIndex];
    }
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIndex > 0) {
      historyIndex--;
      cmdInput.value = cmdHistory[historyIndex];
    } else {
      historyIndex = -1;
      cmdInput.value = '';
    }
  }
  // Tab autocomplete with cycling
  if (e.key === 'Tab') {
    e.preventDefault();
    const partial = cmdInput.value.trim().toLowerCase();
    if (!partial) return;
    const matches = Object.keys(COMMANDS).filter(k => k.startsWith(partial));
    if (matches.length === 0) return;
    if (!cmdInput.dataset.autocompleteIndex) cmdInput.dataset.autocompleteIndex = '0';
    const idx = parseInt(cmdInput.dataset.autocompleteIndex, 10);
    const nextIdx = (idx + 1) % matches.length;
    cmdInput.value = matches[nextIdx];
    cmdInput.dataset.autocompleteIndex = nextIdx.toString();
  } else {
    delete cmdInput.dataset.autocompleteIndex;
  }
});

function renderCommand(raw) {
  const cmdLine = document.createElement('div');
  cmdLine.classList.add('cmd-entry');
  cmdLine.innerHTML = `<span class="cmd-prompt">root@madhav:~$</span> <span class="cmd-text">${escapeHtml(raw)}</span>`;
  output.appendChild(cmdLine);
  const cmd = raw.toLowerCase().trim();
  if (COMMANDS[cmd]) {
    const result = COMMANDS[cmd]();
    if (result) output.appendChild(result);
  } else {
    const errEl = document.createElement('div');
    errEl.classList.add('cmd-error', 'ml-2', 'mb-2', 'animate-fade-in');
    errEl.innerHTML = `bash: command not found: <span class="text-white">${escapeHtml(raw)}</span> — type <span class="text-white font-bold">help</span> for available modules.`;
    output.appendChild(errEl);
  }
  scrollBottom();
}

function fadeOutSession() {
  const term = document.getElementById('terminal-interface');
  const overlay = document.getElementById('session-terminated');
  overlay.classList.remove('hidden');
  term.style.transition = 'opacity 0.8s ease';
  term.style.opacity = '0';
  setTimeout(() => {
    term.style.display = 'none';
    overlay.classList.remove('opacity-0');
    overlay.classList.add('opacity-100');
  }, 800);
}

function cloneTemplate(id) {
  const tpl = document.getElementById(id);
  return tpl ? tpl.content.cloneNode(true) : null;
}

function clearTerminal() {
  output.innerHTML = '';
}

function renderTextOutput(text, type = 'ok') {
  const el = document.createElement('div');
  const colors = { ok: 'text-terminalGreen', info: 'text-cyberBlue', warn: 'text-yellow-400', error: 'text-alertRed' };
  el.className = `ml-2 mb-3 animate-fade-in ${colors[type] || 'text-terminalGreen'}`;
  el.textContent = text;
  output.appendChild(el);
  return null;
}

function renderFakeLS() {
  const items = [
    { perms: 'drwxr-xr-x', owner: 'madhav', name: 'projects/', color: '#00D9FF' },
    { perms: 'drwxr-xr-x', owner: 'madhav', name: 'scenarios/', color: '#00D9FF' },
    { perms: 'drwxr-xr-x', owner: 'madhav', name: 'tools/', color: '#00D9FF' },
    { perms: '-rw-r--r--', owner: 'madhav', name: 'whoami.txt', color: '#00FF41' },
    { perms: '-rw-r--r--', owner: 'madhav', name: 'thm_progress.log', color: '#00FF41' },
    { perms: '-rw-r--r--', owner: 'madhav', name: 'contact.enc', color: '#FFB800' },
    { perms: '-rwxr-xr-x', owner: 'madhav', name: 'vuln_scanner.py', color: '#FF0033' },
  ];
  const el = document.createElement('div');
  el.className = 'ml-2 mb-3 animate-fade-in text-sm';
  el.innerHTML = `
    <div class="text-gray-500 mb-2">total ${items.length} items</div>
    <pre class="text-gray-300">
${items.map(i => `${i.perms} 1 ${i.owner} ${i.owner} 4096 Jan 01 2026 ${i.name}`).join('\n')}
    </pre>`;
  output.appendChild(el);
  return null;
}

function scrollBottom() {
  setTimeout(() => { output.scrollTop = output.scrollHeight; }, 50);
}

function escapeHtml(text) {
  return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ==========================================
// SCENARIO SIMULATIONS
// ==========================================
const SCENARIOS = {
  recon: {
    title: '🛰 RECON MISSION — Nmap Scan Simulation',
    lines: [
      { text: 'Starting Nmap 7.94 ( https://nmap.org )', type: 'dim', delay: 0 },
      { text: 'Nmap scan report for target.internal (192.168.1.105)', type: 'info', delay: 400 },
      { text: 'Host is up (0.0023s latency).', type: 'ok', delay: 700 },
      { text: '', type: 'dim', delay: 900 },
      { text: 'PORT     STATE    SERVICE    VERSION', type: 'info', delay: 1000 },
      { text: '22/tcp   open     ssh        OpenSSH 8.9 (Ubuntu)', type: 'ok', delay: 1200 },
      { text: '80/tcp   open     http       Apache httpd 2.4.52', type: 'ok', delay: 1400 },
      { text: '443/tcp  open     ssl/https  Apache 2.4.52 (TLS 1.2)', type: 'ok', delay: 1600 },
      { text: '3306/tcp open     mysql      MySQL 8.0.32', type: 'warn', delay: 1800 },
      { text: '8080/tcp filtered http       No response', type: 'dim', delay: 2000 },
      { text: '', type: 'dim', delay: 2100 },
      { text: '⚠ MySQL port 3306 exposed! Potential unauthorized DB access risk.', type: 'alert', delay: 2300 },
      { text: '⚠ SSH on default port 22. Consider port obscurity hardening.', type: 'warn', delay: 2600 },
      { text: '', type: 'dim', delay: 2800 },
      { text: '✔ Analysis complete. 4 open ports, 2 findings logged.', type: 'ok', delay: 3000 },
    ]
  },
  attack: {
    title: '💉 WEB ATTACK — XSS & SQLi Simulation',
    lines: [
      { text: '> Targeting: http://target.lab/login', type: 'info', delay: 0 },
      { text: '> Injecting XSS payload into username field...', type: 'warn', delay: 500 },
      { text: "  Payload: <script>alert('XSS: Session hijacked')</script>", type: 'alert', delay: 900 },
      { text: '> Response: 200 OK — Payload reflected in page source!', type: 'alert', delay: 1300 },
      { text: '  ⚠ FINDING: Stored XSS possible. Input not sanitized.', type: 'alert', delay: 1600 },
      { text: '', type: 'dim', delay: 1800 },
      { text: '> Testing SQL Injection on /login?user=...', type: 'warn', delay: 2000 },
      { text: "  Payload: ' OR '1'='1' --", type: 'alert', delay: 2400 },
      { text: '> Response: 200 OK — Login bypassed!', type: 'alert', delay: 2800 },
      { text: "  Payload: ' UNION SELECT username,password FROM users --", type: 'alert', delay: 3200 },
      { text: '> Response: admin:$2y$10$d... (bcrypt hash leaked)', type: 'alert', delay: 3600 },
      { text: '', type: 'dim', delay: 3800 },
      { text: '✔ VULNERABILITIES FOUND: XSS (Stored), SQLi (Authentication Bypass)', type: 'ok', delay: 4000 },
      { text: '  Recommended fix: Parameterized queries + strict input validation.', type: 'info', delay: 4300 },
    ]
  },
  defense: {
    title: '🛡 SOC DETECTION — Log Analysis & Threat Response',
    lines: [
      { text: '> Loading SIEM event stream... [LIVE]', type: 'info', delay: 0 },
      { text: '', type: 'dim', delay: 300 },
      { text: '[2025-11-12 02:14:32] ALERT   | IDS-001 | Brute force on SSH from 45.76.210.88 (15 attempts)', type: 'alert', delay: 500 },
      { text: '[2025-11-12 02:14:39] WARN    | FW-002  | Inbound connection blocked: 45.76.210.88:443', type: 'warn', delay: 800 },
      { text: '[2025-11-12 02:15:01] ALERT   | WAF-003 | SQL Injection pattern in POST /api/login', type: 'alert', delay: 1100 },
      { text: '[2025-11-12 02:15:04] INFO    | SYS-004 | User root login from internal: 10.0.0.25', type: 'info', delay: 1400 },
      { text: '[2025-11-12 02:15:45] CRITICAL| IDS-005 | Data exfiltration pattern: 45 MB uploaded to 104.21.x.x', type: 'alert', delay: 1800 },
      { text: '', type: 'dim', delay: 2000 },
      { text: '> Analyst Response Protocol activated...', type: 'warn', delay: 2200 },
      { text: '> Isolating host: 10.0.0.25 from VLAN...  [DONE]', type: 'ok', delay: 2600 },
      { text: '> Revoking session tokens for root...     [DONE]', type: 'ok', delay: 2900 },
      { text: '> Creating IOC ticket: INC-2025-1112-001  [DONE]', type: 'ok', delay: 3200 },
      { text: '> Notifying Security Lead...             [SENT]', type: 'ok', delay: 3500 },
      { text: '', type: 'dim', delay: 3700 },
      { text: '✔ Incident contained. MTTR: 3m 18s | Threat Actor: APT-related IOCs matched.', type: 'ok', delay: 3900 },
    ]
  }
};

function runScenario(type, btn) {
  const scen = SCENARIOS[type];
  if (!scen) return;
  // Find output area relative to the button
  const container = btn.closest('.border');
  const outputEl = container.querySelector('.scenario-output-area');
  if (!outputEl) return;
  outputEl.classList.remove('hidden');
  outputEl.innerHTML = '<div class="text-gray-500 mb-2">Clearing previous output...</div>';
  setTimeout(() => {
    outputEl.innerHTML = '';
    const title = document.createElement('div');
    title.style.color = '#00D9FF';
    title.style.fontWeight = 'bold';
    title.style.marginBottom = '12px';
    title.textContent = scen.title;
    outputEl.appendChild(title);
    const typeColors = {
      dim: '#3d3d3d',
      ok: '#00FF41',
      info: '#00D9FF',
      warn: '#FFB800',
      alert: '#FF0033',
    };
    scen.lines.forEach(line => {
      setTimeout(() => {
        const el = document.createElement('div');
        el.classList.add('scenario-line');
        el.style.color = typeColors[line.type] || '#00FF41';
        el.textContent = line.text;
        outputEl.appendChild(el);
        outputEl.scrollTop = outputEl.scrollHeight;
        scrollBottom();
      }, line.delay);
    });
  }, 800);
}

// ==========================================
// ANTI-GRAVITY HERO FLOATING CARDS
// ==========================================
function createHeroFloatingCards() {
  const cards = [
    { text: '$ nmap -sV 192.168.1.1', top: '12%', left: '4%', duration: '7s', delay: '0s' },
    { text: 'ALERT: port 3306 exposed', top: '75%', left: '4%', duration: '9s', delay: '1s', color: '#FF0033' },
    { text: '[IDS] Intrusion blocked', top: '22%', right: '4%', duration: '8s', delay: '0.5s', color: '#FFB800' },
    { text: 'THM: Rank Active', top: '82%', right: '6%', duration: '6s', delay: '2s' },
    { text: '> SSH session established', top: '60%', left: '4%', duration: '10s', delay: '1.5s', color: '#00D9FF' },
    { text: '✔ Firewall rules loaded', top: '45%', right: '4%', duration: '11s', delay: '3s', color: '#00FF41' },
  ];
  cards.forEach(c => {
    const el = document.createElement('div');
    el.classList.add('hero-float-card');
    el.style.position = 'fixed';
    el.style.top = c.top || 'auto';
    el.style.left = c.left || 'auto';
    el.style.right = c.right || 'auto';
    el.style.zIndex = '5';
    el.style.color = c.color || '#00FF41';
    el.style.borderColor = c.color ? c.color + '44' : 'rgba(0,255,65,0.2)';
    el.style.animationDuration = c.duration;
    el.style.animationDelay = c.delay;
    el.textContent = c.text;
    document.body.appendChild(el);
  });
}

function removeHeroCards() {
  document.querySelectorAll('.hero-float-card').forEach(el => {
    el.style.transition = 'opacity 0.5s';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 600);
  });
}

// ==========================================
// THREAT FEED
// ==========================================
function startThreatFeed() {
  const ticker = document.getElementById('threat-ticker');
  const messages = [
    '[LIVE] IDS Alert: 3 blocked IPs in last 60s | CVE-2025-1337 published',
    '[LIVE] THM: 2 rooms active | New TryHackMe badge earned',
    '[LIVE] SOC: Suspicious login from 192.168.5.23',
    '[LIVE] Nmap: Port scan detected on 10.0.0.12',
    '[LIVE] Patch missing: OpenSSH 8.2 (CVE-2024-5678)'
  ];
  let idx = 0;
  setInterval(() => {
    ticker.textContent = messages[idx];
    idx = (idx + 1) % messages.length;
  }, 7000);
}

// ==========================================
// AUDIO ENGINE (Web Audio API)
// ==========================================
let audioCtx;
try {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
} catch (e) {
  console.warn('AudioContext not supported');
}

function playSound(type, freq = 440) {
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  if (type === 'beep') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  } else if (type === 'typing') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(100 + Math.random() * 200, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } else if (type === 'confirm') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  }
}

// ==========================================
// REACTIVE SKULL LOGIC
// ==========================================
function reactSkull() {
  const skull = document.getElementById('skull-container');
  const glitch = document.getElementById('skull-glitch');
  
  // Pulse effect
  skull.style.transform = 'translateY(-50%) scale(1.05)';
  setTimeout(() => { skull.style.transform = 'translateY(-50%) scale(1)'; }, 100);
  
  // Glitch flash
  if (Math.random() > 0.5) {
    glitch.style.opacity = '0.2';
    setTimeout(() => { glitch.style.opacity = '0'; }, 50);
  }
}

// Intelligence Layer (Floating Background Data)
function initIntelligenceLayer() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 15; i++) {
    const node = document.createElement('div');
    node.className = 'absolute text-[8px] font-mono text-terminalGreen/20 pointer-events-none select-none';
    node.style.left = Math.random() * 100 + '%';
    node.style.top = Math.random() * 100 + '%';
    node.textContent = Math.random().toString(16).slice(2, 8).toUpperCase();
    
    container.appendChild(node);
    
    // Slow float animation (with fallback)
    if (node.animate) {
      node.animate([
        { transform: 'translateY(0) translateX(0)', opacity: 0.1 },
        { transform: `translateY(${(Math.random() - 0.5) * 100}px) translateX(${(Math.random() - 0.5) * 100}px)`, opacity: 0.3 },
        { transform: 'translateY(0) translateX(0)', opacity: 0.1 }
      ], {
        duration: 10000 + Math.random() * 20000,
        iterations: Infinity,
        easing: 'ease-in-out'
      });
    }
  }
}

// ==========================================
// INIT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  createHeroFloatingCards();
  initIntelligenceLayer();
  runBootSequence();
  startThreatFeed();
});
