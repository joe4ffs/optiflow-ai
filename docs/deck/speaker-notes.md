# Speaker notes (7 slides)

Replace every `[PLACEHOLDER]` with real details before presenting. Do not read numbers that are not in `docs/sources.md`.

**1. Problem.** We are Team `[TEAM NAME]` from `[UNIVERSITY]`, and this is OptiFlow AI. In a small garment subcontractor, the supervisor plans every day on paper, Excel or WhatsApp, and when a machine breaks or fabric is late the plan collapses and orders ship late. `[Read one real interview quote, or say "our interviews are in progress".]`

**2. Market & alternatives.** Ready-made garments earned 39.34 billion dollars last fiscal year, about 81 percent of Bangladesh's exports, and mapping studies found that over a third of garment facilities are subcontractors, most outside the associations. Today they use paper, Excel and WhatsApp, which record a plan but never repair it, while ERP tools are built for large exporters. We spoke to `[N]` people and got `[N]` survey responses.

**3. Solution.** OptiFlow runs a simple loop: plan, disrupt, replan. It builds the day's plan, and when Sewing Line A breaks it moves work, protects the tightest deadlines and flags the one order still at risk with a fix the supervisor can accept or override. Excel records the plan; OptiFlow makes it and repairs it.

**4. How it works.** Inputs go into a prediction model that estimates job duration and delay risk, then a constraint-programming optimizer builds the schedule, and actual times feed back to improve the model. Today we have the mockup and documentation, as Round 1 rules require; the model and optimizer are built in the Dec 11 to 20 build phase, starting on synthetic data and then on each factory's uploaded Excel.

**5. Business model.** The owner pays a monthly subscription per production line. The logic is simple: if OptiFlow prevents one late order a month, it should pay for itself. Our price range `[PLACEHOLDER]` comes from interviews, and we start with free pilots.

**6. Scale & plan.** We start with garment subcontractors, then reuse the same engine for footwear, textile and packaging through sector templates, with multi-factory support and Bangla-first onboarding. Next: build in December, pilot with one or two factories, then launch.

**7. SDG & impact.** OptiFlow supports SDG 8.2, productivity through technological upgrading, and 9.4, resource-use efficiency. We will measure late-order rate, machine idle hours, overtime and workload balance in pilots; the numbers in our mockup are a sample scenario, not results.
