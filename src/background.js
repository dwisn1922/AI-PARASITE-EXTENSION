chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({ parasiteEnabled: true, riskThreshold: 60 });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PARASITE_PAGE_ANALYSIS') {
    const enriched = enrichAnalysis(message.payload);
    sendResponse({ ok: true, analysis: enriched });
  }
  return true;
});

function enrichAnalysis(payload) {
  const host = payload.url ? new URL(payload.url).hostname : 'unknown';
  const domainType = classifyDomain(host, payload.text);
  const signals = payload.signals || [];
  const score = Math.min(100, Math.max(0, Math.round(signals.reduce((sum, s) => sum + s.weight, 0))));
  const verdict = score >= 75 ? 'High Risk' : score >= 45 ? 'Needs Review' : 'Looks Normal';
  const suggestions = buildSuggestions(domainType, signals, score);
  return { host, domainType, score, verdict, signals, suggestions, createdAt: new Date().toISOString() };
}

function classifyDomain(host, text = '') {
  const h = host.toLowerCase();
  const t = text.toLowerCase();
  if (h.includes('opensea') || t.includes('nft') || t.includes('collection')) return 'NFT Marketplace';
  if (h.includes('twitter') || h.includes('x.com') || t.includes('followers')) return 'Social Account';
  if (t.includes('faucet') || t.includes('claim') || t.includes('connect wallet')) return 'Crypto Faucet / Wallet Flow';
  return 'Generic Website';
}

function buildSuggestions(type, signals, score) {
  const names = new Set(signals.map(s => s.id));
  const out = [];
  if (type === 'NFT Marketplace') out.push('Cek umur collection, volume, holder distribution, dan link official sebelum beli.');
  if (type === 'Social Account') out.push('Bandingkan username, bio, umur akun, pola engagement, dan link eksternal.');
  if (type === 'Crypto Faucet / Wallet Flow') out.push('Jangan sign transaksi/approve token kalau ada script obfuscated atau permission berlebihan.');
  if (names.has('wallet-connect')) out.push('Wallet connection terdeteksi: baca request signature dengan teliti.');
  if (names.has('obfuscated-script')) out.push('Ada indikasi script tersamarkan: perlakukan halaman sebagai berisiko sampai diverifikasi.');
  if (score < 45) out.push('Tidak ada red flag besar, tapi tetap verifikasi manual untuk transaksi bernilai tinggi.');
  return out;
}
