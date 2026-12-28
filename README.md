# Free-Certificate Automation Playbooks

> Repeatable, verifiable pipelines for earning **free, verifiable** professional certificates — and for
> correctly identifying the platforms where no certificate exists.

[中文说明](README.zh-CN.md) · [Principles](docs/00-principles.md) · [ego-browser API](docs/01-ego-browser.md) · [Scheduling](docs/02-scheduling.md)

---

## Why this repo exists

Most "free certificate" lists are wrong. Between December 2025 and April 2026 this work verified, one
platform at a time, which courses actually issue a **downloadable, publicly verifiable credential**:

- some issue a generated PDF with a public UUID (`cs50.harvard.edu/certificates/<uuid>`),
- some issue a blockchain-anchored badge (Accredible / Credly),
- some issue nothing at all — only a "learning record" inside the product dashboard.

The last category is the expensive one: it looks identical to a credential until you try to download it.
Every rejection in this repo is backed by a captured HTTP status or DOM fragment, not by opinion.

Current state: **73 certificates collected**, 9 platforms rejected with evidence, 3 still pending.

## What is inside

| Layer | Contents |
| :--- | :--- |
| `playbooks/` | One file per platform: exact URLs, pass thresholds, submit commands, every trap hit |
| `answers/` | Verified answer banks (100 %-scored) — reusable once a new quiz is harvested |
| `scripts/` | Runnable automation: harvest → solve → badge → archive |
| `docs/` | The reasoning: judging criteria, browser API surface, scheduling model |

> In-flight / pending projects (CS50W, Cybersecurity, etc.) are tracked in [playbooks/pending.md](playbooks/pending.md).

```mermaid
flowchart LR
  A[harvest<br/>walk lessons, dump stems + options] --> B[answer bank<br/>stem keywords → option text]
  B --> C[solve<br/>click by normalized text, immune to shuffling]
  C --> D{score ≥ pass?}
  D -- no --> C
  D -- yes --> E[badge page<br/>extract UUID]
  E --> F[download PDF/PNG<br/>verify name + course]
  F --> G[archive<br/>~/certificates]
```

## Platform matrix

| Platform | Cert type | Pass rule | Daily cap | Playbook |
| :--- | :--- | :--- | :--- | :--- |
| Claude Academy | PDF, public verify page | 75 % | **3 badges/day** | [link](playbooks/claude-academy.md) |
| CS50 (P / SQL / AI / R / x / W) | PDF, public UUID | `check50` green | — | [link](playbooks/cs50.md) |
| Oxford Saïd × UNESCO | Accredible, on-chain | module quizzes | — | [link](playbooks/oxford-family.md) |
| Oxford × Harvard LWC | PDF | per-module green | — | [link](playbooks/oxford-family.md) |
| Oxford TGHN | PDF | ≥ 80 % quiz | — | [link](playbooks/oxford-family.md) |
| HHS / OHRP | PDF | completion | — | [link](playbooks/oxford-family.md) |
| IBM Cognitive Class | PNG (element crop) | completion | — | [link](playbooks/ibm-cognitive-class.md) |
| Huawei HarmonyOS | PDF, tiered | score bands | — | [link](playbooks/huawei-harmonyos.md) |
| Berkeley Agentic AI MOOC | certificate by email, tiered | all lecture quizzes (completion) + public learning post | — | [link](playbooks/berkeley-agentic-ai.md) |
| Stanford Code in Place | certificate on completion | 6 weeks + **mandatory section attendance** (not automatable) | — | [link](playbooks/code-in-place.md) |
| gacco × Tohoku University | PDF, public S3 link | ≥ 60 %, quizzes + final | — | [link](playbooks/gacco.md) |
| K-MOOC × Kyung Hee University | certificate, public lookup | ≥ 60 %, weekly quizzes + midterm + final | — | [link](playbooks/kmooc.md) |
| Microsoft Applied Skills (AI) | digital credential (LinkedIn) | lab assessment: Beginner 30 min / Intermediate 45 min, retake after 72 h | — | [link](playbooks/microsoft-applied-skills.md) |
| CAAC UOM | e-certificate, 2-year validity | 45 min video + online exam ≥ 80 % + face recognition | max 2/day | [link](playbooks/caac-uom.md) |
| OpenAI Academy | **none** | course + ≥ 80 % | — | [link](playbooks/openai-academy.md) |
| 9 rejected platforms | **none** | — | — | [link](playbooks/rejected-platforms.md) |

## Quick start

```bash
git clone <this-repo> && cd cert-playbooks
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

1. **Match by text, never by index.** Every attempt re-shuffles both question order and option order.
   Index-based answers scored 4/8; text-matching scored 12/12 on the same quiz.
2. **Pass thresholds differ.** Claude Academy is **75 %**, TGHN is **80 %**, CS50 is binary
   (all `check50` checks green). Guessing "70 %" costs a whole delivery cycle.
3. **Quota lives at the door.** After 3 daily badges, the quiz page itself says
   `This quiz opens again tomorrow` — no questions, no options. Lesson progress is *not* quota-bound,
   so pre-walking is free.
4. **Certificates are fetched by UUID, not by button.** `grep -o 'certificates/[0-9a-f-]\{36\}'` on the
   page, then `curl .../<uuid>.pdf?size=letter`. Public, no cookie needed.
5. **Client-side generated PDFs stay blank.** If the platform renders with `html2canvas`, a headless
   screenshot yields an empty page — crop the DOM element instead.
6. **Human-gated steps are real.** Identity confirmation, camera proctoring, Google Form reviews and
   CS50's name checkbox cannot be automated; document them as gates, do not fake them.
7. **`check50` needs credentials.** Without `CS50_GH_USER` / `CS50_TOKEN` it fails as
   `lib50._errors.Error`, which looks like a problem with your code.
8. **Never archive an unverifiable artifact as a certificate.** OpenAI Academy has no export path
   (`/home/badges`, `/home/credentials` … all 404); a self-made summary is a note, not a credential.

## Safety and honesty

- No certificate in this repo is fabricated. Every archived file was downloaded from an issuer-controlled
  endpoint and re-verified with `pdftotext` for name and course title.
- Automation stops at hard gates rather than bypassing them. Where a platform requires a human
  (proctoring, identity, legal acknowledgement), the playbook records the gate.
- Credentials, cookies and session tokens live in `config.json` and `~/.local/state`, both git-ignored.

## License

[MIT](LICENSE) — documentation and automation only; certificates themselves belong to their issuers.
