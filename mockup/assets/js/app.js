/*
 * OptiFlow AI: Round 1 static mockup.
 *
 * This file only renders pre-authored screens from data/scenario.js and
 * switches between them (navigation, language toggle, modal). It contains
 * no scheduling, optimization, prediction or network code. "Replan" simply
 * shows the pre-written "replan" state.
 */
(function () {
  "use strict";

  var S = window.OPTIFLOW_SCENARIO;
  var I = window.OPTIFLOW_I18N;
  var HORIZON = S.horizon.days * S.horizon.hoursPerDay; // 40 hours on the axis
  var BN_DIGITS = "০১২৩৪৫৬৭৮৯";

  var ui = {
    lang: "en",
    view: window.matchMedia("(max-width: 760px)").matches ? "list" : "timeline",
    planState: "fcfs",          // which pre-authored plan the dashboard shows
    fixAccepted: false,
    selected: null,
    firstRender: true
  };

  /* ---------------- helpers (text formatting only) ---------------- */
  function digits(s) {
    s = String(s);
    return ui.lang === "bn" ? s.replace(/[0-9]/g, function (d) { return BN_DIGITS[d]; }) : s;
  }
  function t(key, vars) {
    var s = I[ui.lang][key];
    if (s === undefined) s = I.en[key];
    if (s === undefined) s = key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function tx(o) { return o[ui.lang] || o.en; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* Axis position -> "Day 2, 10:00". End positions on a day boundary read as 16:00 of that day. */
  function timeLabel(h, isEnd) {
    var day, clock;
    if (isEnd && h > 0 && h % 8 === 0) { day = h / 8; clock = "16:00"; }
    else { day = Math.floor(h / 8) + 1; clock = pad(S.horizon.shiftStart + (h % 8)) + ":00"; }
    return t("dayTime", { d: digits(day), t: digits(clock) });
  }
  function shortTime(h, isEnd) {
    var day, clock;
    if (isEnd && h > 0 && h % 8 === 0) { day = h / 8; clock = "16:00"; }
    else { day = Math.floor(h / 8) + 1; clock = pad(S.horizon.shiftStart + (h % 8)) + ":00"; }
    return digits((ui.lang === "bn" ? "দি" : "D") + day + " " + clock);
  }
  function lane(id) { return S.lanes.filter(function (l) { return l.id === id; })[0]; }
  function order(id) { return S.orders.filter(function (o) { return o.id === id; })[0]; }
  function num(n) { return digits(Number(n).toLocaleString("en-US")); }

  var ICON = {
    alert: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/></svg>',
    check: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12 5 5L19 7"/></svg>',
    wrench: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"/></svg>',
    arrow: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    upload: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>',
    shield: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3z"/></svg>',
    info: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/></svg>',
    restart: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    x: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  function statusChip(status) {
    var key = { ontime: "statusOntime", atrisk: "statusAtrisk", late: "statusLate" }[status];
    return '<span class="chip chip-' + status + '"><i></i>' + esc(t(key)) + "</span>";
  }
  function riskChip(risk, withEst) {
    var key = { low: "riskLow", med: "riskMed", high: "riskHigh" }[risk];
    return '<span class="risk risk-' + risk + '" title="' + esc(t("riskEst")) + '">' + esc(t(key)) +
      (withEst ? ' <small>· ' + esc(t("riskEst")) + "</small>" : "") + "</span>";
  }
  function orderBadge(id) { return '<span class="obadge o-' + id + '">' + id + "</span>"; }
  function stageName(s) { return t("stage_" + s); }
  function sampleTag() { return '<span class="sample-tag">' + esc(t("sampleTag")) + "</span>"; }

  /* ---------------- guide (demo flow stepper) ---------------- */
  var STEPS = [
    { route: "dashboard", key: "step1" },
    { route: "plan", key: "step2" },
    { route: "disruption", key: "step3" },
    { route: "replan", key: "step4" },
    { route: "compare", key: "step5" }
  ];
  function renderGuide(route) {
    var idx = { dashboard: 0, add: 0, plan: 1, disruption: 2, replan: 3, compare: 4 }[route];
    var html = '<ol class="steps">';
    STEPS.forEach(function (s, i) {
      var cls = i < idx ? "done" : i === idx ? "current" : "";
      html += '<li class="' + cls + '"><a href="#/' + s.route + '"' + (i === idx ? ' aria-current="step"' : "") +
        '><span class="n">' + digits(i + 1) + "</span><span class=\"l\">" + esc(t(s.key)) + "</span></a></li>";
    });
    html += "</ol>";
    if (idx < STEPS.length - 1) {
      html += '<a class="btn btn-sm btn-ghost guide-next" href="#/' + STEPS[idx + 1].route + '">' + esc(t("next")) + ": " +
        esc(t(STEPS[idx + 1].key)) + ICON.arrow + "</a>";
    }
    document.getElementById("guide").innerHTML = '<div class="wrap guide-in"><span class="guide-title">' + esc(t("guideTitle")) + "</span>" + html + "</div>";
  }

  /* ---------------- screens ---------------- */
  function pageHead(title, sub, right) {
    return '<div class="page-head"><div><h1>' + esc(title) + "</h1>" + (sub ? '<p class="sub">' + esc(sub) + "</p>" : "") +
      "</div>" + (right ? '<div class="page-actions">' + right + "</div>" : "") + "</div>";
  }
  function statePill(state) {
    var key = { fcfs: "stateFcfs", plan: "statePlan", replan: "stateReplan" }[state];
    return '<p class="state-pill state-' + state + '"><span>' + esc(t(key)) + "</span> " + sampleTag() + "</p>";
  }

  function kpi(label, value, extra, tone) {
    return '<div class="kpi' + (tone ? " kpi-" + tone : "") + '"><p class="kpi-label">' + esc(label) + '</p><p class="kpi-value">' +
      value + "</p>" + (extra || "") + "</div>";
  }

  function screenDashboard() {
    var st = S.states[ui.planState];
    var k = st.kpis;
    var atRiskCount = ui.planState === "fcfs" ? k.late : k.atRisk;
    var actions = ui.planState === "fcfs"
      ? '<a class="btn btn-primary" href="#/plan">' + esc(t("planToday")) + ICON.arrow + "</a>"
      : '<a class="btn btn-primary" href="#/' + (ui.planState === "replan" ? "replan" : "plan") + '">' + esc(t("viewPlan")) + ICON.arrow + "</a>";
    actions = '<a class="btn btn-ghost" href="#/add">' + esc(t("addOrder")) + "</a>" + actions;

    var html = pageHead(t("dashTitle"), t("dashSub"), actions);
    html += statePill(ui.planState);

    html += '<section class="kpis" aria-label="KPIs">';
    html += kpi(t("kpiInProgress"), digits(k.inProgress));
    html += kpi(t("kpiAtRisk"), digits(atRiskCount) + '<span class="kpi-of"> / ' + digits(3) + "</span>", "", atRiskCount > 0 ? (ui.planState === "fcfs" ? "late" : "atrisk") : "ok");
    html += kpi(t("kpiUtil"), digits(k.utilization) + "%",
      '<div class="meter" aria-hidden="true"><span style="width:' + k.utilization + '%"></span></div><p class="kpi-hint">' + esc(t("kpiUtilHint")) + "</p>");
    html += kpi(t("kpiOvertime"), digits(k.overtime) + " " + esc(t("hours")),
      k.suggestedOvertime ? '<p class="kpi-hint warn">' + esc(t("kpiOvertimeSuggested", { n: digits(k.suggestedOvertime) })) + "</p>" : "");
    html += "</section>";

    if (ui.planState === "fcfs") {
      html += '<div class="callout callout-late">' + ICON.alert + "<p>" + esc(t("fcfsNote")) + "</p></div>";
    } else if (ui.planState === "replan") {
      html += '<div class="callout callout-atrisk">' + ICON.alert + "<p>" + esc(tx(st.risk)) + ' <a href="#/replan">' + esc(t("riskTitle")) + " →</a></p></div>";
    }

    html += '<section class="card"><div class="card-head"><h2>' + esc(t("ordersTitle")) + "</h2>" + sampleTag() + "</div>";
    html += '<table class="orders"><thead><tr><th scope="col">' + esc(t("colOrder")) + '</th><th scope="col">' + esc(t("colBuyer")) +
      '</th><th scope="col" class="num">' + esc(t("colQty")) + '</th><th scope="col">' + esc(t("colDue")) + '</th><th scope="col">' +
      esc(t("colFabric")) + '</th><th scope="col">' + esc(t("colReady")) + '</th><th scope="col">' + esc(t("colStatus")) +
      '</th><th scope="col">' + esc(t("colRisk")) + "</th></tr></thead><tbody>";
    S.orders.forEach(function (o) {
      var oc = st.outcomes[o.id];
      var delta = oc.status === "late" ? t("lateBy", { n: digits(oc.lateBy) }) : t("buffer", { n: digits(oc.buffer) });
      html += "<tr>" +
        '<td data-label="' + esc(t("colOrder")) + '">' + orderBadge(o.id) + "</td>" +
        '<td data-label="' + esc(t("colBuyer")) + '"><b>' + esc(o.buyer) + "</b><br><span class=\"muted\">" + esc(o.style) + "</span></td>" +
        '<td data-label="' + esc(t("colQty")) + '" class="num">' + num(o.qty) + "</td>" +
        '<td data-label="' + esc(t("colDue")) + '">' + esc(timeLabel(o.due, true)) + "</td>" +
        '<td data-label="' + esc(t("colFabric")) + '">' + esc(timeLabel(o.fabricReady)) + "</td>" +
        '<td data-label="' + esc(t("colReady")) + '"><b>' + esc(timeLabel(oc.finish, true)) + '</b><br><span class="muted">' + esc(delta) + "</span></td>" +
        '<td data-label="' + esc(t("colStatus")) + '">' + statusChip(oc.status) + "</td>" +
        '<td data-label="' + esc(t("colRisk")) + '">' + riskChip(oc.risk) + "</td></tr>";
    });
    html += "</tbody></table>";
    html += '<p class="fineprint">' + esc(t("colRisk")) + ": " + esc(t("riskEst")) + ". " + esc(t("illustrative")) + ".</p></section>";
    return html;
  }

  function screenAdd() {
    var html = pageHead(t("addTitle"), t("addSub"));
    html += '<div class="add-grid">';
    html += '<form class="card form" id="add-form" novalidate>' +
      field("buyer", t("fBuyer"), '<input id="buyer" type="text" placeholder="Sample Buyer 4" autocomplete="off">') +
      field("style", t("fStyle"), '<input id="style" type="text" placeholder="Polo shirt P-310" autocomplete="off">') +
      '<div class="row2">' +
      field("qty", t("fQty"), '<input id="qty" type="number" inputmode="numeric" min="1" placeholder="800">') +
      field("priority", t("fPriority"), '<select id="priority"><option>' + esc(t("pNormal")) + "</option><option>" + esc(t("pHigh")) + "</option><option>" + esc(t("pRush")) + "</option></select>") +
      "</div><div class=\"row2\">" +
      field("deadline", t("fDeadline"), '<select id="deadline">' + dayOptions(5) + "</select>") +
      field("fabric", t("fFabric"), '<select id="fabric">' + dayOptions(2) + "</select>") +
      "</div>" +
      '<button class="btn btn-primary btn-block" type="submit">' + esc(t("addSubmit")) + ICON.arrow + "</button>" +
      '<p class="fineprint">' + ICON.info + esc(t("addNote")) + "</p></form>";
    html += '<aside class="card upload"><div class="drop" aria-hidden="true">' + ICON.upload + "</div><h2>" + esc(t("uploadTitle")) + "</h2><p>" +
      esc(t("uploadBody")) + '</p><button class="btn btn-ghost" type="button" data-toast="uploadToast">' + esc(t("uploadBtn")) +
      '</button><p class="fineprint">' + esc(t("templateLink")) + "</p></aside>";
    html += "</div>";
    return html;
  }
  function field(id, label, control) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + "</label>" + control + "</div>";
  }
  function dayOptions(sel) {
    var out = "";
    for (var d = 1; d <= 5; d++) out += "<option" + (d === sel ? " selected" : "") + ">" + esc(t("day")) + " " + digits(d) + "</option>";
    return out;
  }

  /* ---------------- plan board ---------------- */
  function boardTimeline(st, state) {
    var html = '<div class="tl-scroll" role="region" aria-label="' + esc(t("planTitle")) + '" tabindex="0"><div class="tl">';
    html += '<div class="tl-head"><div class="tl-corner"></div><div class="tl-days">';
    for (var d = 1; d <= S.horizon.days; d++) {
      html += '<div class="tl-day"><b>' + esc(t("day")) + " " + digits(d) + '</b><span>' + digits("08") + "–" + digits("16") + "</span></div>";
    }
    html += "</div></div>";
    S.lanes.forEach(function (ln) {
      html += '<div class="tl-lane"><div class="tl-label"><b>' + ln.id + "</b><span>" + esc(tx(ln.name)) +
        (ln.kind === "manual" ? " · " + esc(t("manualStation")) : "") + '</span></div><div class="tl-track">';
      st.tasks.forEach(function (tk) {
        if (tk.from && tk.from.lane === ln.id) {
          html += '<div class="tl-ghost o-' + tk.order + '" style="left:' + pct(tk.from.start) + ";width:" + pct(tk.end - tk.start) +
            '" aria-hidden="true"><span>' + esc(t("from")) + "</span></div>";
        }
      });
      st.downtime.filter(function (dt) { return dt.lane === ln.id; }).forEach(function (dt) {
        html += '<div class="tl-down" style="left:' + pct(dt.start) + ";width:" + pct(dt.end - dt.start) + '"><span>' + ICON.wrench + esc(t("downtime")) + " · " +
          esc(shortTime(dt.start)) + "–" + esc(shortTime(dt.end, true)) + "</span></div>";
      });
      st.tasks.filter(function (tk) { return tk.lane === ln.id; }).forEach(function (tk) {
        html += taskCard(tk, true);
      });
      html += "</div></div>";
    });
    html += "</div></div>";
    return html;
  }
  function pct(h) { return (h / HORIZON * 100).toFixed(3) + "%"; }

  function taskLabel(tk) {
    return tk.order + " · " + stageName(tk.stage) + (tk.batch ? " · " + t("batch") + " " + digits(tk.batch) : "");
  }
  function taskAria(tk) {
    return t("colOrder") + " " + taskLabel(tk) + ", " + num(tk.qty) + " " + t("pcs") + ", " + tk.worker + ", " +
      lane(tk.lane).id + ", " + timeLabel(tk.start) + " – " + timeLabel(tk.end, true) + ", " + t("colRisk") + ": " +
      t({ low: "riskLow", med: "riskMed", high: "riskHigh" }[tk.risk]) + " (" + t("riskEst") + ")" +
      (tk.change ? ", " + t("ch_" + tk.change) : "");
  }
  function taskCard(tk, positioned) {
    var dur = tk.end - tk.start;
    var size = dur <= 1 ? "xs" : dur <= 3 ? "sm" : "lg";
    var cls = "task o-" + tk.order + " size-" + size + (tk.change ? " ch ch-" + tk.change : "") + (ui.selected === tk.id ? " is-selected" : "");
    var style = positioned ? ' style="left:' + pct(tk.start) + ";width:" + pct(dur) + '"' : "";
    var inner = "";
    if (tk.change && tk.change !== "done" && (size !== "xs" || !positioned)) inner += '<span class="ch-tag">' + esc(t("ch_" + tk.change)) + "</span>";
    if (!positioned || size === "lg") {
      inner += '<span class="t1">' + esc(taskLabel(tk)) + "</span>" +
        '<span class="t2">' + num(tk.qty) + " " + esc(t("pcs")) + " · " + tk.worker + " · " + esc(shortTime(tk.start)) + "–" + esc(shortTime(tk.end, true)) + "</span>" +
        '<span class="t3">' + riskChip(tk.risk, !positioned) + (tk.change === "done" ? '<span class="donemark">' + ICON.check + esc(t("ch_done")) + "</span>" : "") + "</span>";
    } else if (size === "sm") {
      inner += '<span class="t1">' + tk.order + " · " + esc(t("short_" + tk.stage)) + "</span><span class=\"t2\">" + tk.worker + "</span>" +
        '<span class="rdot rdot-' + tk.risk + '"></span>';
    } else {
      inner += '<span class="t1">' + tk.order + "</span>" + '<span class="rdot rdot-' + tk.risk + '"></span>';
    }
    return '<button type="button" class="' + cls + '"' + style + ' data-task="' + tk.id + '" aria-label="' + esc(taskAria(tk)) + '" title="' + esc(taskAria(tk)) + '">' + inner + "</button>";
  }

  function boardList(st) {
    var html = '<div class="lanes-list">';
    S.lanes.forEach(function (ln) {
      html += '<section class="lane-col"><h3><b>' + ln.id + "</b> " + esc(tx(ln.name)) + "</h3>";
      st.downtime.filter(function (dt) { return dt.lane === ln.id; }).forEach(function (dt) {
        html += '<div class="down-row">' + ICON.wrench + esc(t("downtime")) + ": " + esc(timeLabel(dt.start)) + " – " + esc(timeLabel(dt.end, true)) + "</div>";
      });
      st.tasks.filter(function (tk) { return tk.lane === ln.id; }).forEach(function (tk) { html += taskCard(tk, false); });
      html += "</section>";
    });
    return html + "</div>";
  }

  function legend() {
    var html = '<div class="legend"><span class="legend-title">' + esc(t("legendTitle")) + ":</span>";
    S.orders.forEach(function (o) { html += '<span class="lg">' + orderBadge(o.id) + " " + num(o.qty) + " " + esc(t("pcs")) + "</span>"; });
    html += '<span class="lg"><span class="rdot rdot-low"></span><span class="rdot rdot-med"></span><span class="rdot rdot-high"></span> ' + esc(t("colRisk")) + ": " + esc(t("riskEst")) + "</span></div>";
    return html;
  }

  function workloadBars(st) {
    var html = '<section class="card side"><div class="card-head"><h2>' + esc(t("workloadTitle")) + "</h2>" + sampleTag() + "</div><ul class=\"bars\">";
    S.workers.forEach(function (w) {
      var h = st.workload[w.id];
      html += '<li><span class="bw">' + w.id + '</span><span class="bt" aria-hidden="true"><span style="width:' + (h / 20 * 100) + '%"></span></span><span class="bh">' +
        digits(h) + " " + esc(t("hours")) + '</span><span class="bs">' + w.skills.map(function (s) { return esc(t("skill_" + s)); }).join(", ") + "</span></li>";
    });
    return html + '</ul><p class="fineprint">' + esc(t("workloadNote")) + "</p></section>";
  }

  function selectedDetail(st) {
    if (!ui.selected) return "";
    var tk = st.tasks.filter(function (x) { return x.id === ui.selected; })[0];
    if (!tk) return "";
    var ln = lane(tk.lane);
    var html = '<section class="card side detail"><div class="card-head"><h2>' + orderBadge(tk.order) + " " + esc(taskLabel(tk)) +
      '</h2><button class="icon-btn" type="button" data-close-detail aria-label="Close">' + ICON.x + "</button></div><dl>" +
      "<dt>" + esc(t("colQty")) + "</dt><dd>" + num(tk.qty) + " " + esc(t("pcs")) + "</dd>" +
      "<dt>" + esc(t("disMachineLabel")) + "</dt><dd>" + ln.id + " · " + esc(tx(ln.name)) + "</dd>" +
      "<dt>" + esc(t("worker")) + "</dt><dd>" + tk.worker + "</dd>" +
      "<dt>⏱</dt><dd>" + esc(timeLabel(tk.start)) + " – " + esc(timeLabel(tk.end, true)) + "</dd>" +
      "<dt>" + esc(t("colRisk")) + "</dt><dd>" + riskChip(tk.risk, true) + "</dd>";
    if (tk.change) html += "<dt>Δ</dt><dd>" + esc(t("ch_" + tk.change)) + (tk.from ? " (" + esc(t("from")) + " " + tk.from.lane + ", " + esc(timeLabel(tk.from.start)) + ")" : "") + "</dd>";
    return html + "</dl></section>";
  }

  function boardToolbar(state) {
    var html = '<div class="toolbar"><div class="seg" role="group" aria-label="View">' +
      '<button type="button" data-view="timeline" aria-pressed="' + (ui.view === "timeline") + '">' + esc(t("viewTimeline")) + "</button>" +
      '<button type="button" data-view="list" aria-pressed="' + (ui.view === "list") + '">' + esc(t("viewList")) + "</button></div>";
    html += legend();
    if (state === "plan") html += '<a class="btn btn-danger" href="#/disruption">' + ICON.wrench + esc(t("machineDown")) + "</a>";
    return html + "</div>";
  }

  function screenPlan(withModal) {
    var st = S.states.plan;
    var html = pageHead(t("planTitle"), t("planSub"));
    html += statePill("plan");
    html += boardToolbar("plan");
    html += '<div class="board-grid"><div class="board-main">' + (ui.view === "timeline" ? boardTimeline(st, "plan") : boardList(st)) + "</div>";
    html += '<aside class="board-side">' + selectedDetail(st) +
      '<section class="card side"><div class="card-head"><h2>' + esc(t("whyTitle")) + "</h2>" + sampleTag() + '</div><ol class="why">';
    st.why.forEach(function (w) { html += "<li>" + esc(tx(w)) + "</li>"; });
    html += "</ol></section>" + workloadBars(st) + "</aside></div>";
    return html;
  }

  function screenReplan() {
    var st = S.states.replan;
    var head = pageHead(t("replanTitle"), t("replanSub"),
      '<a class="btn btn-ghost" href="#/plan">' + esc(t("backToPlan")) + '</a><a class="btn btn-primary" href="#/compare">' + esc(t("seeCompare")) + ICON.arrow + "</a>");
    var html = head + '<p class="state-pill state-replan">' + ICON.check + "<span>" + esc(t("replanDone")) + " · " + esc(t("stateReplan")) + "</span> " + sampleTag() + "</p>";

    // decision card first on small screens, so it is visible without scrolling far
    var r = st.risk;
    html += '<section class="card decision' + (ui.fixAccepted ? " is-accepted" : "") + '"><div class="decision-icon">' + ICON.alert + '</div><div class="decision-body"><h2>' +
      esc(t("riskTitle")) + " " + orderBadge(r.order) + " " + statusChip("atrisk") + " " + riskChip("high", true) + "</h2><p>" + esc(tx(r)) + "</p><p class=\"fix\"><b>" +
      esc(tx(r.fix)) + '</b></p><div class="decision-actions">' +
      (ui.fixAccepted
        ? '<span class="chip chip-ontime"><i></i>' + esc(t("accepted")) + "</span>"
        : '<button type="button" class="btn btn-primary" data-accept>' + ICON.check + esc(t("accept")) + '</button><button type="button" class="btn btn-ghost" data-toast="overrideToast">' + esc(t("override")) + "</button>") +
      "</div></div></section>";

    html += boardToolbar("replan");
    html += '<div class="board-grid"><div class="board-main">' + (ui.view === "timeline" ? boardTimeline(st, "replan") : boardList(st)) + "</div>";
    html += '<aside class="board-side">' + selectedDetail(st);
    html += '<section class="card side"><div class="card-head"><h2>' + esc(t("changesTitle")) + "</h2>" + sampleTag() + '</div><ul class="changes">';
    st.summary.forEach(function (c) { html += '<li class="cs cs-' + c.kind + '">' + esc(tx(c)) + "</li>"; });
    html += "</ul></section>";
    html += '<section class="card side"><div class="card-head"><h2>' + esc(t("replanStats")) + "</h2>" + sampleTag() + '</div><dl class="stats">' +
      "<dt>" + esc(t("rsLate")) + "</dt><dd>" + esc(t("ofN", { a: digits(st.kpis.late), b: digits(3) })) + "</dd>" +
      "<dt>" + esc(t("rsRisk")) + "</dt><dd>" + esc(t("ofN", { a: digits(st.kpis.atRisk), b: digits(3) })) + "</dd>" +
      "<dt>" + esc(t("rsReady")) + "</dt><dd>" + esc(timeLabel(st.kpis.makespan, true)) + "</dd>" +
      "<dt>" + esc(t("rsOT")) + "</dt><dd>" + digits(st.kpis.suggestedOvertime) + " " + esc(t("hours")) + "</dd></dl></section>";
    html += workloadBars(st) + "</aside></div>";
    return html;
  }

  function disruptionModal() {
    return '<div class="modal-backdrop" data-close-modal></div>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="dis-title">' +
      '<div class="modal-head"><span class="modal-icon">' + ICON.wrench + '</span><h2 id="dis-title">' + esc(t("disTitle")) + "</h2>" +
      '<a class="icon-btn" href="#/plan" aria-label="' + esc(t("disCancel")) + '">' + ICON.x + "</a></div>" +
      '<fieldset class="dis-types"><legend>' + esc(t("disType")) + "</legend>" +
      '<label class="opt"><input type="radio" name="dtype" checked> ' + esc(t("disMachine")) + "</label>" +
      '<label class="opt is-disabled"><input type="radio" name="dtype" disabled> ' + esc(t("disFabric")) + " <small>(" + esc(t("disPlanned")) + ")</small></label>" +
      '<label class="opt is-disabled"><input type="radio" name="dtype" disabled> ' + esc(t("disRush")) + " <small>(" + esc(t("disPlanned")) + ")</small></label></fieldset>" +
      '<div class="dis-facts"><div><span>' + esc(t("disMachineLabel")) + "</span><b>M2 · " + esc(tx(lane("M2").name)) + "</b></div>" +
      "<div><span>" + esc(t("disFrom")) + "</span><b>" + esc(timeLabel(10)) + "</b></div>" +
      "<div><span>" + esc(t("disTo")) + "</span><b>" + esc(timeLabel(22)) + "</b></div></div>" +
      '<p class="dis-body">' + esc(t("disBody")) + "</p>" +
      '<div class="modal-actions"><a class="btn btn-ghost" href="#/plan">' + esc(t("disCancel")) + '</a><a class="btn btn-primary" id="replan-btn" href="#/replan">' +
      esc(t("disReplan")) + ICON.arrow + "</a></div>" +
      '<p class="fineprint">' + ICON.info + esc(t("disNote")) + "</p></div>";
  }

  function screenCompare() {
    var a = S.states.fcfs, b = S.states.plan;
    var html = pageHead(t("cmpTitle"), t("cmpSub"), '<a class="btn btn-ghost" href="#/dashboard" data-restart>' + ICON.restart + esc(t("restart")) + "</a>");
    html += '<p class="illus-label">' + ICON.info + esc(t("illustrative")) + "</p>";
    function col(st, title, sub, cls) {
      var k = st.kpis;
      var h = '<section class="card cmp ' + cls + '"><div class="cmp-head"><h2>' + esc(title) + "</h2><p>" + esc(sub) + "</p></div><dl class=\"metrics\">" +
        metric(t("mLate"), esc(t("ofN", { a: digits(k.late), b: digits(3) })), k.late > 0 ? "bad" : "good") +
        metric(t("mMakespan"), esc(timeLabel(k.makespan, true)) + ' <small>(' + digits(k.makespan) + " " + esc(t("hours")) + ")</small>", cls === "opti" ? "good" : "") +
        metric(t("mUtil"), digits(k.utilization) + "%", cls === "opti" ? "good" : "") +
        metric(t("mOvertime"), digits(k.overtime) + " " + esc(t("hours")), "") +
        metric(t("mImbalance") + ' <small>(' + esc(t("mImbalanceHint")) + ")</small>", digits(k.imbalance) + " " + esc(t("hours")), cls === "opti" ? "good" : "bad") +
        "</dl><h3>" + esc(t("perOrder")) + '</h3><ul class="per-order">';
      S.orders.forEach(function (o) {
        var oc = st.outcomes[o.id];
        h += "<li>" + orderBadge(o.id) + '<span class="po-t">' + esc(timeLabel(oc.finish, true)) + "</span>" + statusChip(oc.status) + "</li>";
      });
      return h + "</ul></section>";
    }
    html += '<div class="cmp-grid">' + col(a, t("cmpFcfs"), t("cmpFcfsSub"), "fcfs") + col(b, t("cmpOpti"), t("cmpOptiSub"), "opti") + "</div>";
    html += '<div class="cmp-foot"><section class="card"><h2>' + esc(t("defsTitle")) + '</h2><ul class="defs"><li>' + esc(t("defLate")) + "</li><li>" + esc(t("defUtil")) + "</li><li>" + esc(t("defImb")) + "</li></ul></section>";
    html += '<section class="card roi"><h2>' + esc(t("roiTitle")) + "</h2><p>" + esc(t("roiBody")) + "</p><p class=\"fineprint\">" + ICON.info + esc(t("roiNote")) + "</p></section></div>";
    return html;
  }
  function metric(label, value, tone) {
    return '<div class="metric' + (tone ? " m-" + tone : "") + '"><dt>' + label + "</dt><dd>" + value + "</dd></div>";
  }

  /* ---------------- router ---------------- */
  function currentRoute() {
    var r = (location.hash || "").replace(/^#\/?/, "");
    return ["dashboard", "add", "plan", "disruption", "replan", "compare"].indexOf(r) >= 0 ? r : "dashboard";
  }

  function render() {
    var route = currentRoute();
    if (route === "plan" || route === "disruption") { if (ui.planState === "fcfs") ui.planState = "plan"; if (route === "plan" && ui.planState === "replan") ui.planState = "plan"; }
    if (route === "replan") ui.planState = "replan";

    var app = document.getElementById("app");
    var html;
    switch (route) {
      case "add": html = screenAdd(); break;
      case "plan": case "disruption": html = screenPlan(); break;
      case "replan": html = screenReplan(); break;
      case "compare": html = screenCompare(); break;
      default: html = screenDashboard();
    }
    app.innerHTML = '<div class="wrap screen screen-' + route + '">' + html + "</div>";
    document.getElementById("modal-root").innerHTML = route === "disruption" ? disruptionModal() : "";
    document.body.classList.toggle("has-modal", route === "disruption");

    document.querySelectorAll(".nav a").forEach(function (a) {
      var r = a.getAttribute("data-route");
      var active = r === route || (r === "plan" && (route === "disruption" || route === "replan"));
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    renderGuide(route);
    document.title = "OptiFlow AI · " + t({ dashboard: "navDashboard", add: "navAdd", plan: "navPlan", disruption: "disTitle", replan: "replanTitle", compare: "navCompare" }[route]);

    if (route === "disruption") {
      var btn = document.getElementById("replan-btn");
      if (btn) btn.focus();
    } else if (!ui.firstRender && !ui.keepScroll) {
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
    }
    ui.firstRender = false;
    ui.keepScroll = false;
  }

  function applyStaticStrings() {
    document.documentElement.lang = ui.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === ui.lang)); });
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-lang],[data-view],[data-task],[data-toast],[data-accept],[data-close-detail],[data-close-modal],[data-restart]");
    if (!el) return;
    if (el.hasAttribute("data-lang")) {
      ui.lang = el.getAttribute("data-lang"); ui.keepScroll = true; applyStaticStrings(); render();
    } else if (el.hasAttribute("data-view")) {
      ui.view = el.getAttribute("data-view"); ui.keepScroll = true; render();
    } else if (el.hasAttribute("data-task")) {
      ui.selected = el.getAttribute("data-task"); ui.keepScroll = true; render();
      var d = document.querySelector(".detail");
      if (d && window.matchMedia("(max-width: 1020px)").matches) d.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (el.hasAttribute("data-close-detail")) {
      ui.selected = null; ui.keepScroll = true; render();
    } else if (el.hasAttribute("data-toast")) {
      toast(t(el.getAttribute("data-toast")));
    } else if (el.hasAttribute("data-accept")) {
      ui.fixAccepted = true; ui.keepScroll = true; render(); toast(t("acceptedToast"));
    } else if (el.hasAttribute("data-close-modal")) {
      location.hash = "#/plan";
    } else if (el.hasAttribute("data-restart")) {
      ui.planState = "fcfs"; ui.fixAccepted = false; ui.selected = null;
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "add-form") { e.preventDefault(); location.hash = "#/plan"; }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && currentRoute() === "disruption") location.hash = "#/plan";
  });

  window.addEventListener("hashchange", function () { ui.selected = null; render(); });

  applyStaticStrings();
  render();
})();
