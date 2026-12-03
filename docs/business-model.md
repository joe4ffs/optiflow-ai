# Business model

> Prices are a **hypothesis derived from published price anchors**, labelled "Assumption, not measured; to be validated in pilot". `[S#]` = [sources.md](sources.md).

## Who pays, for what

- **Customer (payer):** factory owner of a small garment subcontractor unit.
- **User:** production supervisor / planner.
- **Product:** OptiFlow subscription: daily plan, automatic replan after disruptions, risk flags, Bangla/English, Excel/CSV upload.
- **Pricing model:** monthly subscription **per production line**, tiered (Starter 1–2 lines · Growth 3–6 lines · Multi-factory).
- **Pilot:** free for 1–2 factories in exchange for feedback and before/after measurements.

## Hypothesis price (Assumption, not measured; to be validated in pilot)

| Price anchor | Price | Source |
|---|---|---|
| MRPeasy, manufacturing ERP for small manufacturers (Starter) | US$49 / user / month | [S20, vendor page] |
| Zoho Inventory (inventory only, Standard) | US$29 / organization / month, billed annually | [S21, vendor page] |
| Small/medium-business ERPs (third-party estimate) | US$50–300 / month | [S23, vendor blog] |
| Garment planning suites, mid-size factories | US$20,000–50,000+ / year | [S23, vendor blog] |

```
Hypothesis fee per line per month = US$49 [S20] × 25–50%  ≈  US$12–25
```

Why lower than the anchor: OptiFlow covers only planning and replanning, and the upfront cost of ERP or cloud systems is a barrier for 66% of surveyed Dhaka SMEs [S8].

## Why the owner pays (ROI logic)

Published evidence on what a late order costs:
- Exporters report automatic buyer discounts of **5–10%** for shipments 15+ days late, and **15–20%** price cuts on air-shipped goods [S14].
- Nearly **60%** of surveyed knitwear exporters offered discounts after gas-crisis delays [S11].
- Buyers shifted orders worth **US$254m** elsewhere after the 2026 unrest [S13].

```
Value per month ≈ value of late orders prevented × discount avoided (5–10% [S14]) + air freight avoided + orders kept
Break-even: monthly fee ≤ value of late orders prevented × 5%
Example (Assumption, not measured): one line at US$25/month is covered by preventing
one late order worth ≥ US$500 a month at a 5% discount.
```

Open questions for the pilot: typical subcontract order value, and how much of a buyer's discount or air-freight cost is passed down from the exporter to the subcontractor.

## Channels

1. Direct visits in garment areas; demo on the supervisor's phone.
2. Factory-to-factory referral (subcontractors work for the same exporters).
3. Industry associations and training programmes (to be approached after the pilot).
4. Bangla video tutorials and Facebook groups used by supervisors.

## Costs (structure only)

| Cost | Type | Value |
|---|---|---|
| Cloud hosting + database | Variable per factory | to be measured in build phase |
| Optional LLM usage (Bangla commands) | Variable, capped | to be measured |
| Onboarding (Excel template, first setup visit) | Per new factory | to be measured in pilot |
| Support (Bangla, phone/WhatsApp) | Fixed | to be measured |

Unit economics (CAC, payback, gross margin) are calculated only after pilot data exists.

## Scale path

Garment subcontractors first → larger garment units → footwear, textile, packaging via **sector templates** (stages, machine types). Multi-factory design from day one.
