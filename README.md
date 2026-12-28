# Free-Certificate Automation Playbooks

**Most "free certificate" lists are wrong. This repo records what actually issues a downloadable, publicly verifiable credential — and ships the runnable pipeline that gets there.**

[中文](README.zh-CN.md) · [Playbooks](playbooks/) · [Answer bank](answers/) · [Principles](docs/00-principles.md) · [Scheduling](docs/02-scheduling.md)

[![markdown-lint](https://github.com/yaping-pro/cert-playbooks/actions/workflows/markdown-lint.yml/badge.svg)](https://github.com/yaping-pro/cert-playbooks/actions/workflows/markdown-lint.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Why this repo exists

A credential only counts if the issuer actually issues it. This repo verifies, platform by platform, which courses deliver a **downloadable, publicly verifiable** certificate — and which ones leave only a learning record that looks like one.

- Some issue a generated PDF with a public UUID (`cs50.harvard.edu/certificates/<uuid>`).
- Some issue a blockchain-anchored badge (Accredible / Credly).
- Some issue nothing at all — only a "learning record" inside the product dashboard.

Every rejection here is backed by a captured HTTP status or DOM fragment, not opinion.

Current ledger: **73 certificates collected by the maintainer**, **9 platforms rejected with evidence**, **3 pending**.

## What makes it different

| Project | Core audience | Technical route | Risk / cost | License | Created |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **cert-playbooks** (this repo) | Builders who want to reproduce or extend a pipeline | Browser automation + answer banks + verification scripts | Human gates documented; no fabricated certs; you still need your own accounts | MIT | 2026-12-22 |
| [awesome-certificates](https://github.com/PanXProject/awesome-certificates) | Learners browsing a broad catalog | Curated Markdown list | Links may rot; no automation; no issuance checks | CC0-1.0 | 2020-12-24 |
| [Free-Certifications](https://github.com/ArslanYM/Free-Certifications) | Learners looking for free course lists | Curated list | Links may rot; no automation; no issuance checks | MIT | 2023-04-02 |

Choose this repo when you need **runnable pipelines and evidence**; choose the lists when you just want a catalog.

## Pipeline

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-dark.svg">
  <img alt="Certificate automation pipeline: harvest collects questions, the answer bank maps stems to exact option text, solve submits answers, badge extracts the UUID and downloads the credential, archive verifies name and course. Human gates stop the automated path." src="docs/assets/architecture-light.svg">
</picture>

The key guard is text matching, not option index. Attempts re-shuffle both questions and options; the answer bank stores the **option text**. The archive step re-checks the PDF with `pdftotext` for name and course title. Identity, proctoring, and attendance are real human gates and are recorded as gates, never automated away.

## 30-second demo

No browser, account, or network needed:

```bash
git clone https://github.com/yaping-pro/cert-playbooks.git
cd cert-playbooks
node scripts/demo.mjs
```

It runs a synthetic quiz twice with rotated options and prints `6/6 checks passed`. This is the same text-matching rule the browser scripts use.

## What is inside

| Layer | Contents |
| :--- | :--- |
| `playbooks/` | One file per platform: exact URLs, pass thresholds, submit commands, every trap hit |
| `answers/` | Verified answer banks (100 %-scored) — reusable once a new quiz is harvested |
| `scripts/` | Runnable automation: harvest → solve → badge → archive |
| `docs/` | The reasoning: judging criteria, browser API surface, scheduling model |

> In-flight / pending projects (CS50W, Cybersecurity, etc.) are tracked in [the pending ledger](playbooks/pending.md).

## Platform matrix

| Platform | Cert type | Pass rule | Daily cap | Playbook |
| :--- | :--- | :--- | :--- | :--- |
| Claude Academy | PDF, public verify page | 75 % | **3 badges/day** | [Claude Academy playbook](playbooks/claude-academy.md) |
| CS50 (P / SQL / AI / R / x / W) | PDF, public UUID | `check50` green | — | [CS50 playbook](playbooks/cs50.md) |
| Oxford Saïd × UNESCO | Accredible, on-chain | module quizzes | — | [Oxford playbook](playbooks/oxford-family.md) |
| Oxford × Harvard LWC | PDF | per-module green | — | [Oxford playbook](playbooks/oxford-family.md) |
| Oxford TGHN | PDF | ≥ 80 % quiz | — | [Oxford playbook](playbooks/oxford-family.md) |
| HHS / OHRP | PDF | completion | — | [Oxford playbook](playbooks/oxford-family.md) |
| IBM Cognitive Class | PNG (element crop) | completion | — | [IBM playbook](playbooks/ibm-cognitive-class.md) |
| Huawei HarmonyOS | PDF, tiered | score bands | — | [Huawei playbook](playbooks/huawei-harmonyos.md) |
| Berkeley Agentic AI MOOC | certificate by email, tiered | all lecture quizzes (completion) + public learning post | — | [Berkeley playbook](playbooks/berkeley-agentic-ai.md) |
| Stanford Code in Place | certificate on completion | 6 weeks + **mandatory section attendance** (not automatable) | — | [Code in Place playbook](playbooks/code-in-place.md) |
| gacco × Tohoku University | PDF, public S3 link | ≥ 60 %, quizzes + final | — | [gacco playbook](playbooks/gacco.md) |
| K-MOOC × Kyung Hee University | certificate, public lookup | ≥ 60 %, weekly quizzes + midterm + final | — | [K-MOOC playbook](playbooks/kmooc.md) |
| Microsoft Applied Skills (AI) | digital credential (LinkedIn) | lab assessment: Beginner 30 min / Intermediate 45 min, retake after 72 h | — | [Microsoft playbook](playbooks/microsoft-applied-skills.md) |
| CAAC UOM | e-certificate, 2-year validity | 45 min video + online exam ≥ 80 % + face recognition | max 2/day | [CAAC playbook](playbooks/caac-uom.md) |
| OpenAI Academy | **none** | course + ≥ 80 % | — | [OpenAI playbook](playbooks/openai-academy.md) |
| 9 rejected platforms | **none** | — | — | [Rejected platforms](playbooks/rejected-platforms.md) |

## Quick start (browser pipeline)

```bash
git clone https://github.com/yaping-pro/cert-playbooks.git
cd cert-playbooks
cp config.example.json config.json        # set space / workDir / outDir / slug

# 1. harvest: walk every lesson, dump questions (order and options shuffle per attempt)
ego-browser nodejs < scripts/claude/harvest.mjs

# 2. answer: fill work/map_<slug>.json, keyed by stem keywords -> exact option text
#    (see answers/map_*.json for the format that scored 100 %)

# 3. solve: click by text, advance, submit
ego-browser nodejs < scripts/claude/solve.mjs

# 4. badge: UUID from the badge page -> PDF -> archive
ego-browser nodejs < scripts/claude/badge.mjs
```

## The eight rules that actually decide success

1. **Match by text, never by index.** Every attempt re-shuffles both question order and option order. Index-based answers scored 4/8; text-matching scored 12/12 on the same quiz.
2. **Pass thresholds differ.** Claude Academy is **75 %**, TGHN is **80 %**, CS50 is binary (all `check50` checks green). Guessing "70 %" costs a whole delivery cycle.
3. **Quota lives at the door.** After 3 daily badges, the quiz page itself says `This quiz opens again tomorrow` — no questions, no options. Lesson progress is *not* quota-bound, so pre-walking is free.
4. **Certificates are fetched by UUID, not by button.** `grep -o 'certificates/[0-9a-f-]\{36\}'` on the page, then `curl .../<uuid>.pdf?size=letter`. Public, no cookie needed.
5. **Client-side generated PDFs stay blank.** If the platform renders with `html2canvas`, a headless screenshot yields an empty page — crop the DOM element instead.
6. **Human-gated steps are real.** Identity confirmation, camera proctoring, Google Form reviews and CS50's name checkbox cannot be automated; document them as gates, do not fake them.
7. **`check50` needs credentials.** Without `CS50_GH_USER` / `CS50_TOKEN` it fails as `lib50._errors.Error`, which looks like a problem with your code.
8. **Never archive an unverifiable artifact as a certificate.** OpenAI Academy has no export path (`/home/badges`, `/home/credentials` … all 404); a self-made summary is a note, not a credential.

## Safety and honesty

- No certificate in this repo is fabricated. Every archived file was downloaded from an issuer-controlled endpoint and re-verified with `pdftotext` for name and course title.
- Automation stops at hard gates rather than bypassing them. Where a platform requires a human (proctoring, identity, legal acknowledgement), the playbook records the gate.
- Credentials, cookies and session tokens live in `config.json` and `~/.local/state`, both git-ignored.
- The public tree contains **no personal emails, account IDs, certificate numbers, or local usernames**.

## Search terms

free certificate automation · verifiable credentials · browser automation playbooks · CS50 certificate · Claude Academy · Oxford Saïd · K-MOOC · gacco · CAAC UOM

## License

[MIT](LICENSE) — documentation and automation only; certificates themselves belong to their issuers.
