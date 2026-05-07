# AI Parasite — An Agent That Lives on Other People’s Websites

AI Parasite is a browser extension prototype that acts as an **AI layer on top of the internet**. It enters any website, understands the page context in real time, and proactively helps users without waiting for prompts and without requiring special API integrations from the website.

## Main problem solved

The internet is increasingly filled with pages that look normal but contain hidden risks:

- NFT scams/fake collections on marketplaces.
- Fake X/Twitter accounts impersonating founders, projects, or support teams.
- Faucets/airdrops that inject malicious scripts, wallet drainers, or dangerous approval requests.
- Users often only realize the danger after clicking, signing, or approving a transaction.

The problem is that mainstream AI assistants are still **passive**. Users have to open a chatbot, explain the context, copy-paste links, and wait for an answer.

AI Parasite flips that pattern: the agent lives inside the browser, reads page context, and automatically provides analysis while the user is browsing.

## Why it is unconventional

Most AI tools:

- wait for prompts,
- do not see real-time page context,
- depend on platform APIs/integrations,
- react only after the user asks.

AI Parasite:

- **proactive** — appears immediately when a page has risk signals,
- **real-time context-aware** — reads the DOM, links, scripts, and SPA page changes,
- **API-less** — does not need the OpenSea API, Twitter API, or faucet API,
- **portable** — works across many websites because it runs as a browser extension.

## Example use cases

### OpenSea / NFT marketplace

When a user opens an NFT page, the extension detects the marketplace context and provides a risk probability based on signals such as urgency bait, external links, and suspicious text patterns.

### X / Twitter

When a user opens an account profile, the agent can provide an initial trust score based on page signals, short links, impersonation wording, and suspicious promotional patterns.

### Faucet / Airdrop

When a user opens a faucet, the agent detects wallet connect prompts, sign message requests, token approval keywords, obfuscated scripts, or wallet drainer indicators.

## Core logic flow

```text
Website opens
  -> content script reads DOM, URL, text, links, scripts
  -> classify website context
  -> extract risk signals
  -> weighted scoring
  -> verdict: Looks Normal / Needs Review / High Risk
  -> overlay displays reasons + safety recommendations
  -> MutationObserver monitors real-time page changes
```

## Long-chain reasoning

This prototype uses a deterministic reasoning chain:

1. **Context acquisition**: collects the title, URL, body text, links, and script metadata.
2. **Website flow understanding**: classifies whether the page is an NFT page, social account, faucet/wallet flow, or generic site.
3. **Risk decomposition**: breaks risk into smaller signals such as `wallet-connect`, `token-approval`, `obfuscated-script`, `urgency-bait`, and `secret-request`.
4. **Weighted inference**: each signal has a weight; the total weight becomes a risk score from 0–100.
5. **Actionable explanation**: the agent does not only provide a score, but also gives reasons and safe next-step recommendations.

## Future multi-agent collaboration

The architecture can be expanded into a multi-agent system:

- **Flow Interpreter Agent** — understands what stage the user is in: browsing, checkout, wallet connect, signing, or claiming.
- **Security Analyst Agent** — detects malicious scripts, obfuscation, and dangerous wallet permissions.
- **Reputation Analyst Agent** — evaluates accounts, domains, or collections based on page patterns and external sources.
- **UX Guardian Agent** — simplifies the result into a short warning that users can immediately understand.
- **Decision Aggregator** — combines the output of all agents into a final score and recommendation.

## Prototype features

- Chrome Extension Manifest V3.
- Real-time overlay on all websites.
- Local heuristic risk scoring.
- SPA navigation and DOM change detection.
- Popup for basic configuration toggles.
- Does not send data externally by default.

## Local installation

1. Clone this repository.
2. Open Chrome/Brave: `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the `ai-parasite` project folder.
6. Open any website and check the overlay in the bottom-right corner.

## Project structure

```text
ai-parasite/
├── manifest.json
├── src/
│   ├── background.js
│   ├── content.js
│   ├── styles.css
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── docs/
│   └── ARCHITECTURE.md
├── package.json
├── LICENSE
└── README.md
```

## Roadmap

- Local/on-device LLM integration for deeper reasoning.
- Wallet transaction simulator before the user signs.
- Domain reputation cache.
- Visual phishing detector.
- Multi-agent risk adjudication.
- Privacy mode where all analysis stays local.

## Security note

This prototype is an analysis assistant, not an absolute security guarantee. For high-value crypto transactions, always perform manual verification, check the contract, verify the domain, and never enter a seed phrase or private key.
