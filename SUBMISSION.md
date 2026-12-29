# Devpost submission (Open Agentic Web Challenge)

Event: Open Agentic Web Challenge (Cognizant) on Devpost.
Deadline: **11 January 2027, 08:00 Pacific Time (16:00 UTC)**. Checked on the official rules page on 29 Dec 2026. Winners: on or around 19 January 2027. Entry is free.

Status on 29 Dec 2026: the repo is public, the site is live on GitHub Pages, and the public files return HTTP 200 with `access-control-allow-origin: *`. Still missing: the demo video, screenshots, and the Devpost form submission.

## What is already done

- Public repo with MIT licence: <https://github.com/brijbuilds/agentlint>
- Live site: <https://brijbuilds.github.io/agentlint/>
- Sample peer site on the same host: <https://brijbuilds.github.io/agentlint/peer/>
- Checked on 29 Dec 2026: `agent-manifest.json`, `agent_lint.network.json`, `links.json`, `peer/agent-manifest.json` and `peer/harbor_ledger.network.json` all return 200 with the CORS header `*`.
- `npm test` has 45 tests; `npm run check` audits the published files offline.

## What is left

1. Open <https://brijbuilds.github.io/agentlint/> in a clean browser window.
2. Audit the peer site: click **Audit the sample peer site**, then check that the report shows conforming. The peer on GitHub Pages is at `/agentlint/peer/`, not `/peer/harbor_ledger/`.
3. To show a real cross-origin read, audit the GitHub Pages URL from a second host (for example the local `npm start` server on `http://localhost:3000`) or open the live site and audit a site on another origin.
4. Record the video with [DEMO.md](DEMO.md): under 2 minutes, browser footage, your own voice, public on YouTube.
5. Take three screenshots (report with trace, consent dialog, AI model settings with any key masked).
6. Register on the Devpost page with the Devpost account `brijbuilds` and submit the form below.

## Submission fields (ready to paste)

**Project name**

```
AgentLint
```

**Tagline**

```
An agentic website that audits other agentic websites, in the visitor's browser.
```

**Repository URL**

```
https://github.com/brijbuilds/agentlint
```

**Website URL**

```
https://brijbuilds.github.io/agentlint/
```

**Video URL**

```
https://www.youtube.com/watch?v=<your-video-id>
```

**Text description**

```
AgentLint is an open agentic website whose job is to check other agentic websites.

It publishes its own agent network as a public JSON manifest and a resolved network file. The network has two agents: desk, the front agent, and lint_auditor. The page runs them in the visitor's browser, with no server-side agent runtime. You give it a URL, either a site base or a peer-network URL. desk passes the request to lint_auditor, which calls the site's own registered action, website_audit_site. That action fetches the target site's public files from the visitor's browser and checks them against the Worldwide Agentic Web MVP profile 0.2.

The checks are the parts a conforming agentic site needs: a public agent-manifest.json with name, front_man and hocon; cross-origin reads, proven by the browser rather than claimed; an exact network-name match, or a clean refusal instead of a different network; a public, fully resolved network definition; agents with descriptions and targets that resolve; a published front agent; every agent reachable from it with no cycles; peer links that obey the publisher's peer policy; and optional links.json and A2A Agent Card. Each check gets a pass, a fail or a warning with its reason. A failed required check makes the verdict "not conforming".

The site includes a second, independent agentic website in peer/ (Harbor Ledger, sample data). When AgentLint runs on one origin and the peer on another, the peer network is discovered by exact name, the visitor is asked for consent with the origin and purpose named, and the peer graph then runs in the caller's browser using the caller's router. Its manifest cannot change the router, it never receives the visitor's key, and private context is withheld. Errors fail closed and are reported, not hidden. Execution is bounded by agent-call, depth, step and time budgets, and a repeated identical call stops the loop.

The site works with no key: it ships a small scripted router so every check can be run by a judge with no account. Any OpenAI-compatible router, including Mozilla Otari, can be added in the AI model settings panel; the key stays in the browser and is sent only to that router.

AgentLint is also a reusable building block. Its src/ folder is a dependency-free browser SDK: manifest discovery, network validation, an agent runtime with consent and budgets, an OpenAI-compatible router, and the conformance audit. Another agentic website can import it and add a "is my site ready?" check, or use it to validate a peer before calling it. The same audit runs offline in the repository (npm run check) and as 45 tests (npm test).

Why it fits the challenge: the open agentic web will grow only if publishers can check their own work and if visitors can see what a site actually publishes. AgentLint makes conformance a two-second browser action, and it treats trust honestly: a pass covers the published files and the graph, not the publisher's behaviour.

Live site: https://brijbuilds.github.io/agentlint/
Source: https://github.com/brijbuilds/agentlint
```

**Built with**

```
JavaScript, ES modules, HTML, CSS, JSON, Node.js (tests and dev server), Worldwide Agentic Web MVP Profile 0.2
```

**"Try it out" links**

```
Live site: https://brijbuilds.github.io/agentlint/
Sample peer: https://brijbuilds.github.io/agentlint/peer/
Source: https://github.com/brijbuilds/agentlint
```

**Optional: Mozilla Otari**

The default router hint is hosted Otari (`https://api.otari.ai/api/v1`, model `alibaba/qwen3.8-flash`), but the demo does not call it by default. If you want the Otari credit, sign in at <https://otari.ai/>, add your account email to the submission, and in one or two sentences describe a problem you met and how Otari could improve. Only do this if you really tried it: the form asks for the email on your Otari account.

## Final checklist

- [x] Public GitHub repo, MIT licence, README with run instructions
- [x] Deployed static site with `Access-Control-Allow-Origin: *` on `agent-manifest.json` and the network file
- [ ] `npm test` passes (45 tests) and `npm run check` says `OK` (run once more before you submit)
- [ ] Video under two minutes, public on YouTube, shows the browser and the report
- [ ] Three screenshots, no keys or personal data visible
- [ ] Description pasted, links added to the Devpost form
- [ ] Submitted before 11 January 2027, 16:00 UTC
