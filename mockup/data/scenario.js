/*
 * OptiFlow AI: Round 1 mockup sample scenario.
 *
 * EVERYTHING in this file is hand-authored, illustrative sample data.
 * Nothing here is computed, optimized or predicted. The three plan states
 * (first-come-first-served, OptiFlow plan, replan after breakdown) are
 * pre-written screen states. The real planning engine is built during the
 * Dec 11-20 build phase.
 *
 * Time axis: 5 days x one 8-hour shift (08:00-16:00).
 * "Hour" values below are positions on that axis: 0 = Day 1 08:00,
 * 8 = Day 2 08:00, ... 40 = end of Day 5 (16:00).
 * Deadlines are the end of the due day's shift.
 */
window.OPTIFLOW_SCENARIO = {
  factory: {
    en: "Sample Garment Subcontractor (synthetic)",
    bn: "নমুনা গার্মেন্টস সাবকন্ট্রাক্টর (কাল্পনিক)"
  },
  horizon: { days: 5, hoursPerDay: 8, shiftStart: 8 },

  orders: [
    { id: "C", qty: 300,  buyer: "Sample Buyer 3", style: "Kids polo K-07",    due: 16, dueDay: 2, fabricReady: 0, priority: "high",   received: 3 },
    { id: "A", qty: 500,  buyer: "Sample Buyer 1", style: "Woven shirt S-101", due: 24, dueDay: 3, fabricReady: 2, priority: "normal", received: 2 },
    { id: "B", qty: 1000, buyer: "Sample Buyer 2", style: "Basic tee T-220",   due: 40, dueDay: 5, fabricReady: 0, priority: "normal", received: 1 }
  ],

  /* Standard hours per stage (sample values, vary by style). */
  stdHours: {
    A: { cut: 3, sew: 12, fin: 3 },
    B: { cut: 8, sew: 20, fin: 6 },
    C: { cut: 2, sew: 6,  fin: 2 }
  },

  lanes: [
    { id: "M1", kind: "machine", name: { en: "Cutting Table",   bn: "কাটিং টেবিল" } },
    { id: "M2", kind: "machine", name: { en: "Sewing Line A",   bn: "সেলাই লাইন A" } },
    { id: "M3", kind: "machine", name: { en: "Sewing Line B",   bn: "সেলাই লাইন B" } },
    { id: "FT", kind: "manual",  name: { en: "Finishing Table", bn: "ফিনিশিং টেবিল" } }
  ],

  workers: [
    { id: "W1", skills: ["cut", "fin"] },
    { id: "W2", skills: ["cut", "sew"] },
    { id: "W3", skills: ["sew"] },
    { id: "W4", skills: ["sew", "fin"] },
    { id: "W5", skills: ["sew", "fin"] }
  ],

  states: {
    /* ---------- 1. Baseline: manual first-come-first-served ---------- */
    fcfs: {
      tasks: [
        { id: "F1", order: "B", stage: "cut", qty: 1000, lane: "M1", worker: "W1", start: 0,  end: 8,  risk: "low" },
        { id: "F2", order: "A", stage: "cut", qty: 500,  lane: "M1", worker: "W1", start: 8,  end: 11, risk: "med" },
        { id: "F3", order: "C", stage: "cut", qty: 300,  lane: "M1", worker: "W1", start: 11, end: 13, risk: "high" },
        { id: "F4", order: "B", stage: "sew", qty: 1000, lane: "M2", worker: "W2", start: 8,  end: 28, risk: "low" },
        { id: "F5", order: "A", stage: "sew", qty: 500,  lane: "M3", worker: "W3", start: 11, end: 23, risk: "high" },
        { id: "F6", order: "C", stage: "sew", qty: 300,  lane: "M3", worker: "W3", start: 23, end: 29, risk: "high" },
        { id: "F7", order: "A", stage: "fin", qty: 500,  lane: "FT", worker: "W4", start: 23, end: 26, risk: "high" },
        { id: "F8", order: "B", stage: "fin", qty: 1000, lane: "FT", worker: "W4", start: 28, end: 34, risk: "low" },
        { id: "F9", order: "C", stage: "fin", qty: 300,  lane: "FT", worker: "W5", start: 34, end: 36, risk: "high" }
      ],
      downtime: [],
      outcomes: {
        C: { finish: 36, status: "late",   risk: "high", lateBy: 20 },
        A: { finish: 26, status: "late",   risk: "high", lateBy: 2 },
        B: { finish: 34, status: "ontime", risk: "low",  buffer: 6 }
      },
      workload: { W1: 13, W2: 20, W3: 18, W4: 9, W5: 2 },
      kpis: { inProgress: 3, late: 2, atRisk: 2, utilization: 47, overtime: 0, makespan: 36, imbalance: 18 }
    },

    /* ---------- 2. OptiFlow plan (pre-authored) ---------- */
    plan: {
      tasks: [
        { id: "P1",  order: "C", stage: "cut", qty: 300, lane: "M1", worker: "W1", start: 0,  end: 2,  risk: "low" },
        { id: "P2",  order: "A", stage: "cut", qty: 500, lane: "M1", worker: "W2", start: 2,  end: 5,  risk: "med" },
        { id: "P3",  order: "B", stage: "cut", qty: 500, lane: "M1", worker: "W1", start: 5,  end: 9,  risk: "low", batch: 1 },
        { id: "P4",  order: "B", stage: "cut", qty: 500, lane: "M1", worker: "W1", start: 9,  end: 13, risk: "low", batch: 2 },
        { id: "P5",  order: "C", stage: "sew", qty: 300, lane: "M2", worker: "W4", start: 2,  end: 8,  risk: "low" },
        { id: "P6",  order: "A", stage: "sew", qty: 500, lane: "M3", worker: "W3", start: 5,  end: 17, risk: "med" },
        { id: "P7",  order: "B", stage: "sew", qty: 500, lane: "M2", worker: "W2", start: 9,  end: 19, risk: "low", batch: 1 },
        { id: "P8",  order: "B", stage: "sew", qty: 500, lane: "M3", worker: "W5", start: 17, end: 27, risk: "low", batch: 2 },
        { id: "P9",  order: "C", stage: "fin", qty: 300, lane: "FT", worker: "W5", start: 8,  end: 10, risk: "low" },
        { id: "P10", order: "A", stage: "fin", qty: 500, lane: "FT", worker: "W4", start: 17, end: 20, risk: "med" },
        { id: "P11", order: "B", stage: "fin", qty: 500, lane: "FT", worker: "W4", start: 20, end: 23, risk: "low", batch: 1 },
        { id: "P12", order: "B", stage: "fin", qty: 500, lane: "FT", worker: "W1", start: 27, end: 30, risk: "low", batch: 2 }
      ],
      downtime: [],
      outcomes: {
        C: { finish: 10, status: "ontime", risk: "low", buffer: 6 },
        A: { finish: 20, status: "ontime", risk: "med", buffer: 4 },
        B: { finish: 30, status: "ontime", risk: "low", buffer: 10 }
      },
      workload: { W1: 13, W2: 13, W3: 12, W4: 12, W5: 12 },
      kpis: { inProgress: 3, late: 0, atRisk: 0, utilization: 57, overtime: 0, makespan: 30, imbalance: 1 },
      why: [
        { en: "Order C goes first because its deadline (Day 2) is nearest. Cutting starts at 08:00 and sewing on Line A at 10:00, so C is ready on Day 2 at 10:00, 6 hours early.",
          bn: "অর্ডার C আগে যাচ্ছে কারণ এর ডেডলাইন (দিন ২) সবচেয়ে কাছে। সকাল ০৮:০০-এ কাটিং আর ১০:০০-এ লাইন A-তে সেলাই শুরু, তাই C দিন ২-এর ১০:০০-এ তৈরি, ৬ ঘণ্টা আগে।" },
        { en: "Order A starts cutting at 10:00, exactly when its fabric arrives, and keeps Sewing Line B for 12 hours. It is ready on Day 3 at 12:00.",
          bn: "অর্ডার A-এর কাপড় ১০:০০-এ আসে, ঠিক তখনই কাটিং শুরু। সেলাই লাইন B টানা ১২ ঘণ্টা A-এর জন্য রাখা। A দিন ৩-এর ১২:০০-এ তৈরি।" },
        { en: "Order B (1,000 pcs, due Day 5) is split into two batches of 500, one per sewing line, so finishing can start early. It is ready on Day 4 at 14:00.",
          bn: "অর্ডার B (১,০০০ পিস, দিন ৫) ৫০০ পিসের দুই ব্যাচে ভাগ, দুই সেলাই লাইনে একটি করে, যাতে ফিনিশিং আগে শুরু হয়। B দিন ৪-এর ১৪:০০-এ তৈরি।" },
        { en: "W1 and W2 cut because they have the cutting skill. Sewing and finishing are spread so every worker has 12–13 hours this week instead of 2–20.",
          bn: "W1 ও W2 কাটিং করে কারণ তাদের কাটিং দক্ষতা আছে। সেলাই ও ফিনিশিং এমনভাবে ভাগ যে সবার কাজ এই সপ্তাহে ১২–১৩ ঘণ্টা, ২–২০ ঘণ্টা নয়।" }
      ]
    },

    /* ---------- 3. Replan after Sewing Line A (M2) breakdown (pre-authored) ---------- */
    replan: {
      tasks: [
        { id: "R1",  order: "C", stage: "cut", qty: 300, lane: "M1", worker: "W1", start: 0,  end: 2,  risk: "low", change: "done" },
        { id: "R2",  order: "A", stage: "cut", qty: 500, lane: "M1", worker: "W2", start: 2,  end: 5,  risk: "med", change: "done" },
        { id: "R3",  order: "B", stage: "cut", qty: 500, lane: "M1", worker: "W1", start: 5,  end: 9,  risk: "low", change: "done", batch: 1 },
        { id: "R4",  order: "B", stage: "cut", qty: 500, lane: "M1", worker: "W1", start: 9,  end: 13, risk: "low", batch: 2 },
        { id: "R5",  order: "C", stage: "sew", qty: 300, lane: "M2", worker: "W4", start: 2,  end: 8,  risk: "low", change: "done" },
        { id: "R6",  order: "A", stage: "sew", qty: 500, lane: "M3", worker: "W3", start: 5,  end: 17, risk: "med", change: "protected" },
        { id: "R7a", order: "B", stage: "sew", qty: 50,  lane: "M2", worker: "W2", start: 9,  end: 10, risk: "low", change: "interrupted", batch: 1 },
        { id: "R7b", order: "B", stage: "sew", qty: 450, lane: "M3", worker: "W2", start: 17, end: 26, risk: "high", change: "moved", from: { lane: "M2", start: 10 }, batch: 1 },
        { id: "R8",  order: "B", stage: "sew", qty: 500, lane: "M2", worker: "W5", start: 22, end: 32, risk: "high", change: "moved", from: { lane: "M3", start: 17 }, batch: 2 },
        { id: "R9",  order: "C", stage: "fin", qty: 300, lane: "FT", worker: "W5", start: 8,  end: 10, risk: "low", change: "done" },
        { id: "R10", order: "A", stage: "fin", qty: 500, lane: "FT", worker: "W4", start: 17, end: 20, risk: "med", change: "protected" },
        { id: "R11", order: "B", stage: "fin", qty: 500, lane: "FT", worker: "W4", start: 26, end: 29, risk: "high", change: "delayed", from: { lane: "FT", start: 20 }, batch: 1 },
        { id: "R12", order: "B", stage: "fin", qty: 500, lane: "FT", worker: "W1", start: 32, end: 35, risk: "high", change: "delayed", from: { lane: "FT", start: 27 }, batch: 2 }
      ],
      downtime: [ { lane: "M2", start: 10, end: 22 } ],
      outcomes: {
        C: { finish: 10, status: "ontime", risk: "low",  buffer: 6 },
        A: { finish: 20, status: "ontime", risk: "med",  buffer: 4 },
        B: { finish: 35, status: "atrisk", risk: "high", buffer: 5 }
      },
      workload: { W1: 13, W2: 13, W3: 12, W4: 12, W5: 12 },
      kpis: { inProgress: 3, late: 0, atRisk: 1, utilization: 55, overtime: 0, suggestedOvertime: 3, makespan: 35, imbalance: 1 },
      summary: [
        { kind: "down",
          en: "Sewing Line A (M2) is down from Day 2 10:00 to Day 3 14:00 (12 working hours). 50 pcs of Order B batch 1 were sewn before it stopped.",
          bn: "সেলাই লাইন A (M2) দিন ২ ১০:০০ থেকে দিন ৩ ১৪:০০ পর্যন্ত বন্ধ (১২ কর্মঘণ্টা)। বন্ধের আগে অর্ডার B ব্যাচ ১-এর ৫০ পিস সেলাই হয়েছে।" },
        { kind: "protected",
          en: "Protected: Order A keeps Sewing Line B and is still ready on Day 3 at 12:00. Order C had already finished sewing.",
          bn: "সুরক্ষিত: অর্ডার A সেলাই লাইন B-তেই থাকছে, দিন ৩ ১২:০০-এ তৈরি। অর্ডার C-এর সেলাই আগেই শেষ।" },
        { kind: "moved",
          en: "Moved: the remaining 450 pcs of B batch 1 go to Sewing Line B right after Order A (Day 3 09:00). B batch 2 goes to Sewing Line A once it is repaired (Day 3 14:00).",
          bn: "সরানো হয়েছে: B ব্যাচ ১-এর বাকি ৪৫০ পিস অর্ডার A-এর পরেই সেলাই লাইন B-তে (দিন ৩ ০৯:০০)। B ব্যাচ ২ মেরামতের পর সেলাই লাইন A-তে (দিন ৩ ১৪:০০)।" },
        { kind: "delayed",
          en: "Delayed: both finishing batches of Order B move later. B is now ready on Day 5 at 11:00, only 5 hours before its deadline.",
          bn: "পিছিয়েছে: অর্ডার B-এর দুই ফিনিশিং ব্যাচ পরে গেছে। B এখন দিন ৫ ১১:০০-এ তৈরি, ডেডলাইনের মাত্র ৫ ঘণ্টা আগে।" }
      ],
      risk: {
        order: "B",
        en: "Order B is At risk (High, estimated). Both of its remaining sewing batches now end late on Day 4, and any further stoppage would push it past the Day 5 deadline.",
        bn: "অর্ডার B ঝুঁকিতে (বেশি, আনুমানিক)। এর বাকি দুই সেলাই ব্যাচ এখন দিন ৪-এর শেষে শেষ হয়, আর একটি থামাও হলে দিন ৫-এর ডেডলাইন পার হয়ে যাবে।",
        fix: {
          en: "Suggested fix: 2 hours of overtime for W5 on Day 3 (Sewing Line A) and 1 hour for W1 on Day 4 (finishing). Estimated ready time for Order B moves from Day 5 11:00 to Day 4 17:00. Total overtime: 3 hours.",
          bn: "প্রস্তাবিত সমাধান: দিন ৩-এ W5-এর ২ ঘণ্টা ওভারটাইম (সেলাই লাইন A) আর দিন ৪-এ W1-এর ১ ঘণ্টা (ফিনিশিং)। অর্ডার B-এর আনুমানিক তৈরির সময় দিন ৫ ১১:০০ থেকে এগিয়ে দিন ৪ ১৭:০০। মোট ওভারটাইম: ৩ ঘণ্টা।"
        }
      }
    }
  }
};
