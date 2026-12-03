# Problem and market

> **Evidence base:** 21 published sources reviewed (details in [evidence-synthesis.md](evidence-synthesis.md), citations in [sources.md](sources.md)). **No primary interviews or surveys were conducted before Round 1**; they are planned during the pilot ([primary-research-plan.md](primary-research-plan.md)). `[S#]` = source number.

## 1. Who has the problem

**Segment:** small garment subcontractor units in Bangladesh that sew for larger exporting factories. Working assumption: roughly 50–200 machines (to be validated in the pilot).

**User:** the production supervisor / planner who decides every morning which order runs first, on which line, with which workers.
**Buyer:** the owner, who bears the cost of late orders.

## 2. The problem

1. **Planning is manual in small units.** Large exporters are the main ERP adopters, while small and medium RMG factories "still rely on fragmented or semi-manual processes" [S7]. Among 742 Dhaka SMEs, only 7% used integrated systems such as ERP [S8].
2. **Plans break often.** In one case study, late fabric/trims and sample re-work pushed a full shipment 45 days past its date [S10]. In a 2026 BKMEA survey, 87% of 134 knitwear exporters missed shipment dates during the gas crisis [S11]. November 2026 labour unrest halted production at hundreds of factories for 1 to 16 days [S12, S13].
3. **Late orders are expensive.** Exporters report automatic buyer discounts of 5–10% for shipments 15+ days late, and 15–20% price cuts demanded on air-shipped goods [S14]. Nearly 60% of surveyed knitwear exporters had to give discounts after delays [S11]. Buyers moved orders worth US$254m to other countries after the 2026 unrest [S13].
4. **Better line planning has measurable upside.** In published Bangladeshi case studies, line balancing raised sewing-line efficiency from 43% to 82% [S16] and from 47% to 77% [S17] (those studies' results, not ours).

## 3. Why this segment matters

- Ready-made garments earned **US$39.34 billion** in FY2024-25, **81.49%** of Bangladesh's US$48.28 billion merchandise exports [S1, S2].
- Mapping studies found **more than 7,000** (NYU Stern, 2015) and **over 8,000** (BRAC University) garment factories; in the BRAC mapping **over one third** were subcontractors, most not registered with any industry association [S3, S4].
- Subcontracted factories appear to work under more financial pressure (repeated wage delays reported by 13% of their workers vs 1% in direct exporters, per a University of Nottingham survey cited in an opinion piece; sample not fully representative) [S19].

## 4. Market size

No source gives a **current** count of subcontractor units or their software spend, so we do not publish a TAM/SAM figure. Bottom-up method, with what is and isn't sourced:

```
Subcontractor units  ≈ total garment factories (>8,000 [S4]) × share that are subcontractors (>1/3 [S4])
                     → more than ~2,600 units in the 2017 mapping (Assumption: arithmetic on a 2017 study, not a current count)
Lines per unit        = [not sourced: to be measured in pilot]
Annual revenue        = units × lines × hypothesis fee (US$12–25 per line per month, see business-model.md) × 12
```

## 5. Existing alternatives and the gap

| Alternative | What it does well | Gap for a small subcontractor |
|---|---|---|
| Paper board / notebook | Free, familiar | No re-planning help; urgent orders noticed late |
| Excel sheet | Flexible, cheap; common in small firms [S7, S8] | Records the plan; does not make or repair it |
| WhatsApp groups | Fast communication | Messages are not a plan; nothing checks deadlines or capacity |
| Garment ERP / planning suites (FastReactPlan, WFX, SAP, Oracle, Infor…) [S22] | Full features for large exporters | Estimated US$20,000–50,000+ a year for mid-size factories [S23, vendor blog]; cost and skills are the top SME barriers (66% / 67%) [S8] |
| Generic SME manufacturing ERP (e.g. MRPeasy, US$49/user/month) [S20] | Affordable, cloud | English-first, generic; not built for daily garment line replanning |

**OptiFlow's position:** Excel records the plan; OptiFlow makes it and repairs it, in Bangla, at a price per production line, ready to use in minutes.

## 6. Evidence gaps (stated openly)

See the gap list in [evidence-synthesis.md](evidence-synthesis.md#summary-of-gaps). The biggest: we have no direct evidence from subcontractor supervisors yet. That is the first task of the pilot.
