# Planned architecture (build phase, Dec 11–20)

> **PLANNED ONLY.** Nothing on this page exists in the repo during Round 1. Before Dec 11, 2026, 12:00 PM the repo contains only the static mockup (`mockup/`) and documentation. All backend, database and AI code is written during the build phase.

## Overview

```
 Inputs                        Engine (planned)                            Output
 ┌──────────────────────┐     ┌──────────────────────────────────────┐    ┌───────────────────────┐
 │ Orders, deadlines    │     │ 1. Prediction model                  │    │ Plan board (Bangla/EN)│
 │ Fabric-ready dates   │ ──▶ │    job duration + delay risk,        │ ─▶ │ "Why this plan"       │
 │ Machines, workers,   │     │    with ranges and confidence        │    │ Risk flags + fixes    │
 │ skills matrix        │     │ 2. Optimizer (constraint programming)│    │ Accept / override     │
 │ Excel/CSV upload     │     │    assignment + schedule             │    └──────────┬────────────┘
 │ Disruption events    │     │ 3. Replan on disruption              │               │
 └──────────────────────┘     └──────────────────▲───────────────────┘               │
                                                 │  4. Feedback loop: predicted vs actual times
                                                 └───────────────────────────────────┘
```

## Components

| Component | Planned approach | Notes |
|---|---|---|
| Duration & delay-risk model | Gradient-boosted regression / quantile model trained on job history | Starts on **synthetic** data generated from documented assumptions; retrained when a factory uploads its own CSV/Excel history. Outputs a range (e.g. P10–P90), not a single number. |
| Optimizer | Constraint programming (e.g. Google OR-Tools CP-SAT, open source) | Constraints: deadlines, fabric-ready dates, machine capacity and downtime, worker skills, shift hours. Objective: minimise late orders, then overtime, then workload imbalance. |
| Replan | Re-run the optimizer from "now", freezing finished/in-progress work | Target: seconds for a small unit (to be measured, not claimed). |
| Feedback loop | Record actual start/finish; compare with predictions; update the model | Accuracy is reported only after it is measured. |
| Optional LLM layer | Bangla command parsing ("Line A is down until 2pm") and plain-language explanations | Not the core product; the plan never depends on it. |
| Frontend | The Round 1 mockup, connected to the engine | Bangla + English, mobile-first, Excel/CSV upload. |
| Data & tenancy | Per-factory data separation; multi-factory design | Details decided in the build phase. |

## Explicit non-goals

No ERP features, no IoT or sensors, no predictive-maintenance claims (OptiFlow re-plans **after** a breakdown; it does not predict one), no worker ranking or surveillance. The system recommends; the supervisor decides and can override.

## How we will measure improvement

Run the same scenario under a first-come-first-served baseline and under OptiFlow, and compare: late orders, total completion time, machine utilization, overtime hours, workload imbalance. In pilots, measure baseline values first, then compare.
