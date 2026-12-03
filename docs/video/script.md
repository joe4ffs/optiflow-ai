# Video pitch: script and shot list (max 3:00, aim for 2:50)

Record a 1080p screen capture of the **live mockup** with a voiceover (faces optional). About 130 words per minute. Replace `[TEAM NAME]` and `[UNIVERSITY]`. Say each statistic with its source ("according to…"); all are listed in docs/sources.md. Time a read-through; trim if it runs past 2:55. Upload to YouTube as public or unlisted and test the link in an incognito window.

## Script

### [0:00–0:30] Introduction: team, product, problem (~65 words)
> We're Team `[TEAM NAME]` from `[UNIVERSITY]`. This is OptiFlow, a planning tool for small garment subcontractors in Bangladesh. Supervisors plan each day on paper or WhatsApp, and when a machine breaks or fabric is late, the plan collapses. According to a BKMEA survey reported by The Business Standard, 87 percent of surveyed knitwear exporters missed shipment dates during this year's gas crisis.

### [0:30–2:25] How it works & tech (~240 words)
> Here is our prototype, with a sample factory: three orders, three machines and five workers. Today the factory works orders in the order they arrived, and two of them will ship late. *(Dashboard.)*
>
> The supervisor enters orders, deadlines, workers' skills, machines and fabric arrival, or uploads an Excel sheet. *(Add order.)* OptiFlow will predict how long each job really takes and how risky each deadline is. Then an optimizer assigns every job to a machine and a worker and builds the schedule on this board. *(Plan board.)* It also explains why. Order C goes first because its deadline is nearest, and Order A starts cutting the moment its fabric arrives.
>
> Now the key moment: Sewing Line A breaks down. *(Click Machine down, then Replan.)* OptiFlow replans. It moves work to Line B, protects the tightest deadlines, and flags the one order still at risk, Order B, with a suggested fix: three hours of overtime. The supervisor can accept or override. *(Replan screen.)*
>
> Finally, on the same sample scenario, we compare first-come-first-served with OptiFlow: no late orders instead of two, all orders ready on Day 4 instead of Day 5, and much more balanced workloads. *(Compare screen; say "sample scenario".)*
>
> What you see today is our Round 1 prototype with sample data. During the build phase we build the prediction model, trained first on synthetic data and then on factory data uploaded as Excel, and an open-source constraint-programming optimizer, with a Bangla and English interface. *(Toggle বাংলা.)*

### [2:25–2:45] UN SDG (~40 words)
> OptiFlow supports SDG 8.2, productivity through technological upgrading, and SDG 9.4, resource-use efficiency. In pilots we will measure late-order rate, machine idle hours and overtime hours.

### [2:45–3:00] Future plan (~30 words)
> We start with small garment subcontractors, with a monthly subscription per production line, then expand to footwear, textile and packaging through industry associations. Thank you.

Total ≈ 380 words.

## Shot list

| Time | On screen | Action | Caption to add in editing |
|---|---|---|---|
| 0:00–0:08 | Title card: "OptiFlow AI · Team [TEAM NAME]" | — | — |
| 0:08–0:30 | Deck slide 1 (Problem), or a real photo of a paper plan *(only with permission)* | — | — |
| 0:30–0:45 | Mockup **Dashboard** | Point to the "2 / 3" late tile and red Late chips | "Sample data" |
| 0:45–0:58 | **Add order** | Scroll form, hover Upload card, click "Save and plan" | — |
| 0:58–1:25 | **Plan board** | Slowly point along the lanes; highlight "Why this plan" | "Sample data" |
| 1:25–1:35 | Click **Machine down** | Modal opens; pause on the details | — |
| 1:35–1:55 | Click **Replan** → Replan screen | Point to Moved / Protected / Delayed cards, then Order B risk card, click **Accept fix** | "Pre-authored prototype state" |
| 1:55–2:12 | **Compare** | Point to Late orders 2 → 0, All orders ready, imbalance 18 h → 1 h | "Illustrative sample scenario, not measured results" |
| 2:12–2:25 | Click **বাংলা** toggle | Show Bangla plan board | — |
| 2:25–2:45 | Deck slide 7 (SDG) | — | — |
| 2:45–3:00 | Deck slide 6 (Scale & plan) | End card with team name | — |

## Recording tips
- Use a private browser window at 100% zoom, 1920×1080; hide bookmarks.
- Quiet room; phone or earphone mic close to the mouth.
- Move the cursor slowly and pause 1 second on each click.
- Keep the "Prototype mockup. Sample data only" banner visible.
- Label any fully AI-generated image or video clip on screen (we currently use none).
