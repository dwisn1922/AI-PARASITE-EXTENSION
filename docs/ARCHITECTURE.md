# Architecture — AI Parasite

## Core loop

1. **Observe** — content script membaca DOM, URL, judul, teks, link, dan script halaman.
2. **Infer** — background service worker mengklasifikasi konteks: NFT marketplace, social account, faucet/wallet flow, atau generic site.
3. **Reason** — signal detector memberi bobot risiko: wallet connect, token approval, obfuscation, urgency bait, shortlink, secret request.
4. **Act** — overlay realtime memberi skor, verdict, alasan, dan rekomendasi tanpa user mengetik prompt.
5. **Adapt** — MutationObserver dan SPA navigation hook memicu analisis ulang saat halaman berubah.

## Long-chain reasoning design

Versi prototype memakai chain deterministik:

`page context -> domain classification -> signal extraction -> weighted risk model -> verdict -> user guidance`

Versi lanjut bisa mengganti tahap `Infer` dan `Reason` dengan LLM lokal atau remote:

- Agent A: Website Flow Interpreter
- Agent B: Security/Risk Analyst
- Agent C: Trust & Reputation Analyst
- Agent D: UX Coach yang merangkum aksi aman untuk user

Keempat agent berkolaborasi lewat shared page context, lalu aggregator memilih output final.
