# Evidence synthesis (desk research)

> **Method.** No interviews or surveys were conducted before Round 1. This page summarises **21 published sources** (17 research, news and official sources + 4 vendor pages), each opened and checked on 2026-12-03. `[S#]` refers to [sources.md](sources.md). Results from other studies are **those studies' results, not OptiFlow's**. Estimates are labelled **"Assumption, not measured"**.

## A. How small factories plan production today

- A 2025 study of ERP in Bangladeshi RMG finds that large export-oriented manufacturers are the main ERP adopters, while small and medium factories "still rely on fragmented or semi-manual processes" [S7].
- The same study notes that manual records and Excel sheets are common in traditional inventory systems, and that adoption in small and medium factories is held back by implementation cost, customisation needs and limited digital literacy [S7].
- In a survey of 742 Dhaka SMEs (about 38% in manufacturing), 97% used some digital tool (mostly mobile payments and social media), but only 7% used integrated systems such as ERP or CRM; Excel is listed among the inventory tools in use [S8].
- A readiness study of 135 RMG factories of all sizes found major challenges in IR 4.0 strategy design and equipment organisation; ERP was the technology named most often (about 19% of mentions) as essential [S9].
- A planning-software vendor describes spreadsheets as the usual "before" state for apparel planning in Bangladesh [S22, vendor page].

**Gap:** no verified source gives the share of *subcontractor* units that plan on paper, Excel or WhatsApp. We state this as our working assumption, to be validated in the pilot.

## B. Causes of late delivery and disruption

- A case study of one Bangladeshi garment order found that sample re-work added up to 22 days, late in-house arrival of fabric and trims delayed the order, and the full shipment needed a 45-day extension past the agreed date [S10].
- In a BKMEA survey of 134 member factories during the 2026 gas crisis, 87% missed shipment dates and about 55% reported cancelled or reduced orders [S11].
- Labour unrest in November 2026 halted production at hundreds of factories; BGMEA's preliminary survey of 317 factories (stopped for 1 to 16 days) put losses at US$428m in FOB value [S12, S13].
- Delays in releasing imported raw materials at Chattogram customs (15 to 46 days, per BKMEA in 2019) forced exporters into costly air shipment or discounts [S15].

**Gap:** we could not verify a source that quantifies **machine breakdowns** or **absenteeism** as causes of late delivery (the candidate study was behind a 403). Machine breakdown is used in our demo as an example disruption, not as a sourced statistic.

## C. Cost of delays

- Exporters report that major buyers' systems automatically apply a **5–10% discount** when shipments are 15 or more days late; buyers who accepted airfreight demanded **15–20% price cuts** (2024) [S14].
- Nearly **60%** of surveyed knitwear exporters had to offer discounts to buyers because of gas-crisis delays (2026) [S11].
- In the November 2026 unrest, buyers shifted confirmed orders for **59 million garments worth US$254m** to other countries, and exporters turned to costly airfreight [S13]; buying houses estimated losses of Tk3,000–4,000 crore [S12].
- Exporters have publicly asked buyers not to demand discounts, forced air shipment or cancellations after delays [S12], which shows these are the usual penalties.

**Estimate (Assumption, not measured):**
```
Cost of one late order ≈ order value × late-shipment discount (5–10% [S14]) + air freight (not quantified) + risk of losing the order [S13]
```
We have **no sourced order value** for a subcontractor and no sourced air-freight rate, so we do not publish a taka figure. We also do not know how much of a buyer's discount an exporter passes down to its subcontractor; this is an open question for the pilot.

## D. Productivity gaps and measured improvements in comparable factories

- One RMG sewing line went from **43.04% to 81.78%** line efficiency (19 → 10 workstations) after time study and line balancing [S16].
- Another Bangladeshi sewing line went from **47% to 77%** line efficiency, with output per hour rising from 57 to 94 pieces [S17].
- A 2024 comparison of line-balancing methods on an apparel sewing line raised balance accuracy from **78% to 90%** and cut bottleneck stations from 9 to 4, though the best-balanced methods needed more machines (52 vs 43) [S18].
- Takeaway: baseline line efficiencies in these case studies sit around 43–47%, and structured planning of the line raised them substantially. These are **results of manual industrial-engineering studies in specific factories**, not OptiFlow results; OptiFlow aims to make similar planning routine and fast for small units.

**Gap:** no verified study measures the effect of *digital production-planning software* in small Bangladeshi factories. A vendor claims 3–10% productivity gains, but we do not use vendor ROI claims.

## E. Subcontractor share and vulnerability

- NYU Stern's 2015 mapping found more than 7,000 export-oriented garment factories, including thousands of previously unacknowledged subcontractors [S3].
- A BRAC University mapping found over 8,000 factories; over one third of facilities identified were subcontractors, most not registered with any industry association [S4].
- An opinion article citing a University of Nottingham survey reports that workers in subcontracted factories were far more likely to report repeated wage delays (13% vs 1% in direct exporters). Our interpretation: subcontractors operate under more financial pressure. The survey's sample was not fully representative [S19].

**Gap:** the mapping figures date from 2015–2017; no current count of subcontractor units was found.

## F. Existing alternatives and adoption barriers

- Planning and ERP tools named for Bangladeshi apparel factories include FastReactPlan, SAP S/4HANA, Oracle, WFX, Infor, Odoo Manufacturing and Kinaxis [S22, vendor page].
- A competitor's blog estimates WFX at **$20,000–50,000 a year** for mid-size factories and FastReactPlan at **$30,000+ a year** [S23, vendor blog, third-party estimates]. These are built for large exporters, not 50–200-machine units.
- Barriers for SMEs in a 742-firm Dhaka survey: awareness gap (72%), technical skill deficit (67%), financial constraints, i.e. the upfront cost of ERP or cloud systems (66%) [S8].
- Small and medium RMG factories face high implementation cost, customisation needs and low digital literacy among staff and supervisors [S7].

**Gap:** no independent (non-vendor) source lists prices of garment planning tools in Bangladesh.

## G. Price anchors and hypothesis price

| Anchor | Price | Source |
|---|---|---|
| MRPeasy (manufacturing ERP for small manufacturers), Starter | US$49 per user per month | [S20, vendor page] |
| Zoho Inventory (inventory only), Standard | US$29 per organization per month, billed annually | [S21, vendor page] |
| Small/medium-business ERPs (third-party estimate) | US$50–300 per month | [S23, vendor blog] |
| Garment planning suites for mid-size factories | US$20,000–50,000+ per year | [S23, vendor blog] |

**Hypothesis price (Assumption, not measured; to be validated in pilot):**
```
Fee per production line per month = cheapest manufacturing-ERP anchor (US$49 [S20]) × 25–50%
                                  ≈ US$12–25 per line per month
```
Why below the anchor: OptiFlow covers only planning and replanning (narrower scope), and 66% of SMEs name upfront cost as a barrier [S8].

**Break-even logic (Assumption, not measured):**
```
Fee is covered when: value of late orders prevented per month × discount avoided (5–10% [S14]) ≥ monthly fee
Example: at US$25 per line and a 5% discount, preventing one late order worth ≥ US$500 a month covers one line.
```

## Summary of gaps

1. Share of subcontractors planning on paper/Excel/WhatsApp: **not found** (assumption).
2. Machine breakdown and absenteeism as measured causes of delay: **not verified**.
3. Typical subcontractor order value and air-freight cost: **not found**, so no taka cost-of-delay figure.
4. Effect of digital planning software in small Bangladeshi factories: **not found** (only manual line-balancing studies).
5. Current count of subcontractor units: **not found** (2015–2017 mapping only).
6. Independent price data for garment planning tools in Bangladesh: **not found** (vendor pages only).
