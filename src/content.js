const STATE = { lastUrl: location.href, latest: null };

initParasite();

function initParasite() {
  createWidget();
  observeNavigation();
  setTimeout(runAnalysis, 700);
  setInterval(() => {
    if (location.href !== STATE.lastUrl) {
      STATE.lastUrl = location.href;
      runAnalysis();
    }
  }, 1200);
}

function observeNavigation() {
  const push = history.pushState;
  history.pushState = function (...args) { push.apply(this, args); setTimeout(runAnalysis, 500); };
  window.addEventListener('popstate', () => setTimeout(runAnalysis, 500));
  new MutationObserver(debounce(runAnalysis, 1600)).observe(document.documentElement, { childList: true, subtree: true });
}

function runAnalysis() {
  const payload = collectPageContext();
  chrome.runtime.sendMessage({ type: 'PARASITE_PAGE_ANALYSIS', payload }, response => {
    if (chrome.runtime.lastError || !response?.ok) return;
    STATE.latest = response.analysis;
    renderWidget(response.analysis);
  });
}

function collectPageContext() {
  const text = document.body?.innerText?.slice(0, 8000) || '';
  const scripts = [...document.scripts].map(s => s.src || s.textContent?.slice(0, 300) || '');
  const links = [...document.links].slice(0, 80).map(a => ({ href: a.href, text: a.innerText.slice(0, 80) }));
  return { url: location.href, title: document.title, text, links, signals: detectSignals(text, scripts, links) };
}

function detectSignals(text, scripts, links) {
  const t = text.toLowerCase();
  const allScript = scripts.join('\n').toLowerCase();
  const signals = [];
  addIf(signals, t.includes('connect wallet') || t.includes('sign message'), 'wallet-connect', 'Wallet/signature flow terdeteksi', 28);
  addIf(signals, /approve|setapprovalforall|permit|transferfrom/i.test(t + allScript), 'token-approval', 'Keyword approval/transfer token ditemukan', 34);
  addIf(signals, /eval\(|atob\(|fromcharcode|obfusc/i.test(allScript), 'obfuscated-script', 'Script terlihat obfuscated/dynamic execution', 45);
  addIf(signals, links.some(l => /bit\.ly|t\.co|tinyurl|shorturl/i.test(l.href)), 'short-link', 'Shortlink terdeteksi', 16);
  addIf(signals, /(airdrop|free mint|urgent|limited time|claim now|double your)/i.test(t), 'urgency-bait', 'Bahasa urgency/free reward terdeteksi', 22);
  addIf(signals, /(seed phrase|private key|recovery phrase)/i.test(t), 'secret-request', 'Halaman menyebut seed/private key', 60);
  addIf(signals, location.hostname.split('.').length > 3, 'deep-subdomain', 'Subdomain panjang/kompleks', 10);
  return signals;
}

function addIf(list, condition, id, label, weight) { if (condition) list.push({ id, label, weight }); }

function createWidget() {
  if (document.getElementById('ai-parasite-root')) return;
  const root = document.createElement('div');
  root.id = 'ai-parasite-root';
  root.innerHTML = `<div class="ap-card"><div class="ap-head"><b>AI Parasite</b><button id="ap-toggle">×</button></div><div id="ap-body">Menganalisa halaman…</div></div>`;
  document.documentElement.appendChild(root);
  root.querySelector('#ap-toggle').onclick = () => root.classList.toggle('ap-minimized');
}

function renderWidget(a) {
  const body = document.getElementById('ap-body');
  if (!body) return;
  const color = a.score >= 75 ? '#ef4444' : a.score >= 45 ? '#f59e0b' : '#22c55e';
  body.innerHTML = `
    <div class="ap-score" style="--ap-color:${color}">${a.score}/100 · ${escapeHtml(a.verdict)}</div>
    <div class="ap-type">${escapeHtml(a.domainType)} · ${escapeHtml(a.host)}</div>
    <ul>${a.signals.slice(0,5).map(s => `<li>${escapeHtml(s.label)} (+${s.weight})</li>`).join('') || '<li>Tidak ada sinyal risiko besar.</li>'}</ul>
    <details><summary>Saran</summary>${a.suggestions.map(s => `<p>${escapeHtml(s)}</p>`).join('')}</details>`;
}

function debounce(fn, ms) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); }; }
function escapeHtml(str) { return String(str).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
