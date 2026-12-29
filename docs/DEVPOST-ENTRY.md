# Devpost entry text (Open Agentic Web Challenge)

Event: Open Agentic Web Challenge (Cognizant) on Devpost.
Deadline: **11 January 2027, 08:00 Pacific Time (16:00 UTC)**.

Paste each block below into the matching Devpost field. Do not change the tool or the links.

## Project name

```
AgentLint
```

## Elevator pitch (under 200 characters)

```
An agentic website that audits other agentic websites, in the visitor's browser, with consent and no server runtime.
```

## Full description (markdown)

AgentLint is an open agentic website whose job is to check other agentic websites.

It publishes its own agent network as a public JSON manifest and a resolved network file. The network has two agents: `desk`, the front agent, and `lint_auditor`. The page runs them in the visitor's browser, with no server-side agent runtime. You give it a URL, either a site base or a peer-network URL. `desk` passes the request to `lint_auditor`, which calls the site's own registered action, `website_audit_site`. That action fetches the target site's public files from the visitor's browser and checks them against the Worldwide Agentic Web MVP profile 0.2.

The checks are the parts a conforming agentic site needs: a public `agent-manifest.json` with `name`, `front_man` and `hocon`; cross-origin reads, proven by the browser rather than claimed; an exact network-name match, or a clean refusal instead of a different network; a public, fully resolved network definition; agents with descriptions and targets that resolve; a published front agent; every agent reachable from it with no cycles; peer links that obey the publisher's peer policy; and optional `links.json` and A2A Agent Card. Each check gets a pass, a fail or a warning with its reason. A failed required check makes the verdict "not conforming".

The site includes a second, independent agentic website in `peer/` (Harbor Ledger, sample data). When AgentLint runs on one origin and the peer on another, the peer network is discovered by exact name, the visitor is asked for consent with the origin and purpose named, and the peer graph then runs in the caller's browser using the caller's router. Its manifest cannot change the router, it never receives the visitor's key, and private context is withheld. Errors fail closed and are reported, not hidden. Execution is bounded by agent-call, depth, step and time budgets, and a repeated identical call stops the loop.

The site works with no key: it ships a small scripted router so every check can be run by a judge with no account. Any OpenAI-compatible router, including Mozilla Otari, can be added in the AI model settings panel; the key stays in the browser and is sent only to that router.

AgentLint is also a reusable building block. Its `src/` folder is a dependency-free browser SDK: manifest discovery, network validation, an agent runtime with consent and budgets, an OpenAI-compatible router, and the conformance audit. Another agentic website can import it and add an "is my site ready?" check, or use it to validate a peer before calling it. The same audit runs offline in the repository (`npm run check`) and as 45 tests (`npm test`).

Why it fits the challenge: the open agentic web will grow only if publishers can check their own work and if visitors can see what a site actually publishes. AgentLint makes conformance a two-second browser action, and it treats trust honestly: a pass covers the published files and the graph, not the publisher's behaviour.

Live site: <https://brijbuilds.github.io/agentlint/>
Source: <https://github.com/brijbuilds/agentlint>
Demo video: <https://github.com/brijbuilds/agentlint/blob/main/docs/demo.mp4>

## Built with

```
JavaScript, ES Modules, HTML, CSS, JSON, Node.js (tests and dev server), Worldwide Agentic Web MVP Profile 0.2
```

## Live URL

```
https://brijbuilds.github.io/agentlint/
```

## Repository URL

```
https://github.com/brijbuilds/agentlint
```

## Video URL

```
https://github.com/brijbuilds/agentlint/blob/main/docs/demo.mp4
```

The video is also in the repository at `docs/demo.mp4` (1280 × 720, 2 minutes 9 seconds, 2.4 MB). If the Devpost video field accepts only YouTube or Vimeo links, upload this file and paste the new link in place of the URL above.

## "Try it out" links

```
Live site: https://brijbuilds.github.io/agentlint/
Sample peer: https://brijbuilds.github.io/agentlint/peer/
Source: https://github.com/brijbuilds/agentlint
Demo video: https://github.com/brijbuilds/agentlint/blob/main/docs/demo.mp4
```

## Screenshots

- Hero page: `docs/hero.png`
- Audit result: `docs/audit-result.png`
- Peer page: `docs/peer-page.png`

## What we learned

Conformance is not a claim; it is something a browser can prove. Reading a peer across origins from the visitor's tab is a real test, while reading it on the same origin proves nothing. That is why the report states which case happened and never calls a same-origin read cross-origin access.

Consent and scope are part of the protocol, not decoration. The peer network must be discovered by its exact name, the visitor must agree to the origin and the purpose, the peer must run with the caller's router, and private context and keys must stay out of the peer's reach. Failing closed and naming the failed check is better than guessing or hiding an error.

We also learned that a small, dependency-free SDK in plain browser modules makes the checks easy to reuse: the same audit runs in the page, in Node tests, and offline in the repository. A published file can still be wrong or untrustworthy, so the report says exactly what a pass covers: the published files and the graph, not the publisher's behaviour.
