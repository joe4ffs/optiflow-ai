# Speaker notes (7 slides)

Replace `[TEAM NAME]` and `[UNIVERSITY]` before presenting. Say the source aloud with each statistic. Do not read numbers that are not in `docs/sources.md`.

**1. Problem.** We are Team `[TEAM NAME]` from `[UNIVERSITY]`, and this is OptiFlow AI. In a small garment subcontractor, the supervisor plans every day on paper, Excel or WhatsApp, and when a machine breaks or fabric is late the plan collapses and orders ship late. According to a BKMEA survey reported by The Business Standard, 87 percent of 134 knitwear exporters missed shipment dates in this year's gas crisis, and nearly 60 percent had to give buyers discounts.

**2. Market & alternatives.** Ready-made garments earned 39.34 billion dollars last fiscal year, about 81 percent of Bangladesh's exports, and mapping studies found that over a third of garment facilities are subcontractors, most outside the associations. In an SME Foundation journal survey of 742 Dhaka SMEs, only 7 percent used ERP, and cost and skills were the top barriers; garment planning suites are built and priced for large exporters. Our evidence comes from 21 published sources; we have not interviewed factories yet, and that is the first task of our pilot.

**3. Solution.** OptiFlow runs a simple loop: plan, disrupt, replan. It builds the day's plan, and when Sewing Line A breaks it moves work, protects the tightest deadlines and flags the one order still at risk with a fix the supervisor can accept or override. Excel records the plan; OptiFlow makes it and repairs it.

**4. How it works.** Inputs go into a prediction model that estimates job duration and delay risk, then a constraint-programming optimizer builds the schedule, and actual times feed back to improve the model. Today we have the mockup and documentation, as Round 1 rules require; the model and optimizer are built in the Dec 11 to 20 build phase, starting on synthetic data and then on each factory's uploaded Excel.

**5. Business model.** The owner pays a monthly subscription per production line. Exporters report that big buyers automatically deduct 5 to 10 percent for shipments 15 or more days late, according to The Loadstar. Our hypothesis price is about 12 to 25 dollars per line per month, a quarter to a half of a published small-manufacturer ERP price; it is an assumption we will validate in free pilots.

**6. Scale & plan.** We start with garment subcontractors, then reuse the same engine for footwear, textile and packaging through sector templates, with multi-factory support and Bangla-first onboarding. Next: build in December, pilot with one or two factories, then launch.

**7. SDG & impact.** OptiFlow supports SDG 8.2, productivity through technological upgrading, and 9.4, resource-use efficiency. We will measure late-order rate, machine idle hours, overtime and workload balance in pilots; published line-balancing studies in Bangladeshi factories raised sewing-line efficiency from the mid-40s to around 80 percent, which shows the size of the gap. Those are other studies' results, and the numbers in our mockup are a sample scenario, not results.
