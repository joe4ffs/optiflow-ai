# OptiFlow AI

**A Bangla-first production planner that plans, and automatically re-plans, daily work for small garment subcontractors.**

> **Status: Round 1: static mockup + documentation only. All backend, database and AI code is written during the Dec 11-20 build phase.**
>
> Aethermind 2026 National Innovation Challenge · Category 2.5 Industry and Enterprise Automation · SDG 8.2 and 9.4

**Live mockup:** `[PLACEHOLDER: https://joe4ffs.github.io/optiflow-ai/ — confirm after GitHub Pages is enabled]`
**Pitch deck (PDF):** `[PLACEHOLDER: Google Drive link]` · **Video pitch:** `[PLACEHOLDER: YouTube link]`

---

## The problem

In a small garment subcontractor unit, the production supervisor decides every day which order goes first, on which line, and with which worker, usually on paper, in Excel or over WhatsApp. When a machine breaks, fabric arrives late or a rush order comes in, the plan collapses, and the urgent order is often noticed too late. Late orders mean penalties, air freight, overtime and lost buyers.

This matters at scale: ready-made garments earned US$39.34 billion in FY2024-25, 81.49% of Bangladesh's merchandise exports [S1, S2]. Mapping studies found over one third of garment facilities were subcontractors, most outside the industry associations [S3, S4]. ERP adoption is concentrated in large exporters, while small and medium factories still rely on semi-manual processes [S7]. Delays are costly: exporters report automatic buyer discounts of 5–10% for shipments 15+ days late [S14], and in a 2026 BKMEA survey 87% of 134 knitwear exporters missed shipment dates and nearly 60% gave discounts [S11].

- **User:** production supervisor / planner
- **Buyer:** factory owner
- **Evidence base:** 21 published sources reviewed ([docs/evidence-synthesis.md](docs/evidence-synthesis.md), citations in [docs/sources.md](docs/sources.md)). **No primary interviews or surveys were conducted before Round 1**; they are planned during the pilot ([docs/primary-research-plan.md](docs/primary-research-plan.md)).

## The solution: Plan → Disrupt → Replan

| 1. Plan | 2. Disrupt | 3. Replan |
|---|---|---|
| Enter orders, deadlines, fabric dates, machines and worker skills (or upload Excel). OptiFlow proposes who does what, where and when, and explains why. | A machine breaks. The supervisor reports it in two taps. | OptiFlow moves work, protects the tightest deadlines, flags what is still at risk and suggests a fix. The supervisor accepts or overrides. |

![Plan board](docs/screenshots/plan.png)
![Replan after breakdown](docs/screenshots/replan.png)
![Manual vs OptiFlow](docs/screenshots/compare.png)

**Excel records the plan. OptiFlow makes it and repairs it.**

### What the mockup shows (6 screens)

1. **Dashboard:** KPIs and orders under today's manual first-come-first-served plan
2. **Add order:** form + Excel/CSV upload card (visual only)
3. **Plan board:** machine lanes on a 5-day timeline, "Why this plan", worker hours
4. **Disruption:** "Sewing Line A is down" → Replan
5. **Replan result:** moved / delayed / protected cards, at-risk flag with suggested fix, Accept / Override
6. **Compare:** first-come-first-served vs OptiFlow on the same sample scenario

EN / বাংলা toggle on every screen. Works on a 360 px phone and on desktop.

## Data statement

**All data in the mockup is synthetic and illustrative.** The factory, buyers, orders, workers, schedules, risk labels and metrics in [`mockup/data/scenario.js`](mockup/data/scenario.js) were written by hand to tell one consistent story. They are **not measured results**, and every metric screen is labelled "Illustrative sample scenario". The "Replan" button opens a pre-written screen; no algorithm runs.

Sample scenario: 3 orders (A: 500 shirts due Day 3, B: 1,000 due Day 5, C: 300 due Day 2), 3 machines (cutting table, two sewing lines) plus a manual finishing table, 5 workers with a skills matrix, 8-hour shifts.

| Illustrative metric | First-come-first-served | OptiFlow plan |
|---|---|---|
| Late orders | 2 of 3 | 0 of 3 |
| All orders ready | Day 5, 12:00 | Day 4, 14:00 |
| Machine utilization | 47% | 57% |
| Overtime | 0 h | 0 h |
| Workload imbalance (max − min worker hours) | 18 h | 1 h |

After the Sewing Line A breakdown, the pre-written replan keeps 0 orders late but flags Order B as **at risk**, with a suggested fix of 3 overtime hours.

## Planned architecture and technology (build phase, PLANNED)

Not built yet. Details in [docs/architecture-planned.md](docs/architecture-planned.md).

- **Prediction model:** job duration and delay risk with ranges and confidence, trained first on synthetic data, then on factory history uploaded as CSV/Excel
- **Optimizer:** constraint programming (e.g. Google OR-Tools CP-SAT) for assignment and scheduling; replans from "now" after a disruption
- **Feedback loop:** compare predicted vs actual times and improve estimates
- **Optional LLM layer:** only for Bangla commands and plain-language explanations, not the core product
- **Frontend:** this mockup, Bangla + English, mobile-first

Non-goals: no ERP, no IoT/sensors, no predictive maintenance, no worker ranking or surveillance. The supervisor can always override.

## SDG alignment

- **8.2:** higher productivity through technological upgrading in a labour-intensive sector
- **9.4:** more efficient use of industrial resources (machines, energy, labour)

Pilot indicators: late-order rate, machine idle hours, overtime hours, workload balance, delay-driven air-freight shipments. Baselines are measured in pilots; no figures are claimed yet. See [docs/sdg-alignment.md](docs/sdg-alignment.md).

## Business model (summary)

Owner pays a monthly subscription per production line (tiered). **Hypothesis price: about US$12–25 per line per month** (Assumption, not measured; to be validated in pilot), derived as 25–50% of a published SME manufacturing-ERP price of US$49/user/month [S20]. ROI logic: at a 5% late-shipment discount [S14], preventing one late order worth ≥ US$500 a month covers one line. Channels: direct visits, factory-to-factory referral, industry associations. See [docs/business-model.md](docs/business-model.md).

## Repository

```
mockup/                 static site (deployed): index.html, assets/, data/scenario.js
docs/                   evidence synthesis, sources, problem & market, primary research plan, business model, SDG, planned architecture, deck, video script
scripts/                check-round1-compliance.sh, install-hooks.sh
.github/workflows/      pages.yml: deploys mockup/ to GitHub Pages
```

Run locally: open `mockup/index.html` in a browser (no build, no server).

Compliance check (runs as a pre-commit hook after `bash scripts/install-hooks.sh`):

```bash
bash scripts/check-round1-compliance.sh
```

## Rule-compliance statement

- Repository created **2026-12-03** (on or after Nov 25, 2026), public, **MIT License**.
- Before **Dec 11, 2026, 12:00 PM** this repository contains only a static frontend mockup and documentation: no backend, database, API integration, AI/ML model code, or scheduling/optimization logic. The mockup makes no network calls (apart from loading web fonts) and stores nothing.
- No pre-existing code was imported.

## AI and third-party tools disclosure

| Tool / asset | Used for | License |
|---|---|---|
| Claude Code (Anthropic), model Claude Opus | Helped write the mockup code (HTML/CSS/JS), the sample scenario, the compliance script, the documentation, the Bangla UI strings, the deck and the video script; also used to search for and summarise published sources. Every cited figure was checked on the source page (see docs/sources.md). All content was reviewed by the team. | Commercial tool |
| Inter (Google Fonts) | Latin UI font | SIL OFL 1.1 |
| Noto Sans Bengali (Google Fonts) | Bangla UI font | SIL OFL 1.1 |
| Icons | Simple inline SVG drawn for this project | MIT (this repo) |
| Google Chrome (headless) | Screenshots and deck PDF export | — |
| Automated browser capture script (written with Claude Code) + FFmpeg | Recorded the silent screen recording of the real mockup used in the video; the voiceover is recorded by the team. It is a capture of the actual prototype, not AI-generated imagery. | FFmpeg: LGPL/GPL |
| GitHub Pages / GitHub Actions | Hosting the static mockup | — |

No JavaScript libraries or frameworks are used. No image or video in this repo was fully generated by AI. Bangla strings were drafted with AI help and should be reviewed by a native speaker on the team `[PLACEHOLDER: reviewed by ___]`.

## Team: DU_STSR (University of Dhaka)

| Name | University | Role | GitHub |
|---|---|---|---|
| `[PLACEHOLDER: member names]` | University of Dhaka | `[PLACEHOLDER]` | `[PLACEHOLDER]` |

## License

[MIT](LICENSE)
