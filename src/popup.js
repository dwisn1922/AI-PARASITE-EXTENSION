const enabled = document.getElementById('enabled');
const threshold = document.getElementById('threshold');
chrome.storage.sync.get(['parasiteEnabled','riskThreshold'], v => { enabled.checked = v.parasiteEnabled !== false; threshold.value = v.riskThreshold ?? 60; });
enabled.onchange = () => chrome.storage.sync.set({ parasiteEnabled: enabled.checked });
threshold.onchange = () => chrome.storage.sync.set({ riskThreshold: Number(threshold.value) });
