// Renders everything on powerlifting.html from js/lifts-data.js.
(() => {
  const D = window.LIFT_DATA;
  const KG_TO_LB = 2.20462;
  let unit = localStorageGet("unit") || "lb";

  function localStorageGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function localStorageSet(k, v) { try { localStorage.setItem(k, v); } catch {} }

  const conv = (kg) => (unit === "lb" ? kg * KG_TO_LB : kg);
  const fmt = (kg, dp = 1) => {
    const v = conv(kg);
    return (Math.round(v * 10 ** dp) / 10 ** dp).toLocaleString(undefined, { maximumFractionDigits: dp });
  };
  const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  const $ = (s) => document.querySelector(s);

  const meets = D.meets;
  const chrono = [...meets].reverse();
  const best = {
    squat: Math.max(...meets.map((m) => m.best.squat)),
    bench: Math.max(...meets.map((m) => m.best.bench)),
    deadlift: Math.max(...meets.map((m) => m.best.deadlift)),
  };
  const bestTotal = Math.max(...meets.map((m) => m.totalKg));
  const bestDots = Math.max(...meets.map((m) => m.dots));
  const wins = meets.filter((m) => m.place === 1).length;

  // ---------- Count-up animation ----------
  function countUp(el, to, dp) {
    const start = performance.now(), dur = 1200;
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toLocaleString(undefined, { minimumFractionDigits: dp, maximumFractionDigits: dp });
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ---------- Top stats ----------
  function renderStats() {
    const u = unit;
    $("#stats").innerHTML = `
      <div class="stat"><span class="eyebrow">Best total</span><div class="num"><span data-count="${conv(bestTotal)}" data-dp="1"></span><small>${u}</small></div><div class="sub">S + B + D at a meet</div></div>
      <div class="stat"><span class="eyebrow">Peak Dots</span><div class="num"><span data-count="${bestDots}" data-dp="2"></span></div><div class="sub">Strength relative to bodyweight</div></div>
      <div class="stat"><span class="eyebrow">Meets</span><div class="num"><span data-count="${meets.length}" data-dp="0"></span></div><div class="sub">Since ${D.lifter.startedPowerlifting}</div></div>
      <div class="stat"><span class="eyebrow">First-place finishes</span><div class="num"><span data-count="${wins}" data-dp="0"></span><small>/ ${meets.length}</small></div><div class="sub">Gold every time so far</div></div>`;
    document.querySelectorAll("#stats [data-count]").forEach((el) => countUp(el, +el.dataset.count, +el.dataset.dp));
  }

  // ---------- Lift bars ----------
  function renderBars() {
    const gym = { squat: D.gymPRs.squatKg, bench: D.gymPRs.benchKg, deadlift: D.gymPRs.deadliftKg };
    const scale = Math.max(...Object.values(gym), ...Object.values(best)) * 1.12;
    const rows = ["squat", "bench", "deadlift"].map((k) => {
      const pct = (best[k] / scale) * 100;
      const gpct = (gym[k] / scale) * 100;
      return `
        <div class="lift-row">
          <div class="name">${k[0].toUpperCase() + k.slice(1)}</div>
          <div class="bar-track">
            <div class="bar-fill" data-w="${pct}"></div>
            <div class="bar-gym" style="left:${gpct}%" data-label="gym PR ${fmt(gym[k], 0)}"></div>
          </div>
          <div class="val">${fmt(best[k])} ${unit}<small>best in competition</small></div>
        </div>`;
    }).join("");
    const wrap = $("#bars");
    wrap.innerHTML = rows;
    const go = () => wrap.querySelectorAll(".bar-fill").forEach((b) => (b.style.width = b.dataset.w + "%"));
    if (wrap.closest(".reveal")?.classList.contains("in")) go();
    else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { setTimeout(go, 150); o.disconnect(); } }, { threshold: 0.3 }).observe(wrap);
  }

  // ---------- Progress chart (SVG, no libraries) ----------
  function renderChart() {
    const W = 640, H = 300, P = { l: 52, r: 52, t: 20, b: 46 };
    const n = chrono.length;
    const totals = chrono.map((m) => conv(m.totalKg));
    const dots = chrono.map((m) => m.dots);
    const tMax = Math.ceil(Math.max(...totals) * 1.12 / 50) * 50;
    const dMin = Math.floor((Math.min(...dots) - 20) / 10) * 10, dMax = Math.ceil((Math.max(...dots) + 10) / 10) * 10;
    const slot = (W - P.l - P.r) / n;
    const x = (i) => P.l + slot * i + slot / 2;
    const yT = (v) => H - P.b - (v / tMax) * (H - P.t - P.b);
    const yD = (v) => H - P.b - ((v - dMin) / (dMax - dMin)) * (H - P.t - P.b);
    const bw = Math.min(90, slot * 0.5);

    let g = "";
    for (let i = 0; i <= 4; i++) {
      const v = (tMax / 4) * i, y = yT(v);
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" stroke="rgba(244,239,230,.08)"/>`;
      g += `<text x="${P.l - 8}" y="${y + 4}" text-anchor="end" fill="#8a8174" font-size="11" font-family="JetBrains Mono">${Math.round(v)}</text>`;
      const dv = dMin + ((dMax - dMin) / 4) * i;
      g += `<text x="${W - P.r + 8}" y="${yD(dv) + 4}" fill="#c79a2b" font-size="11" font-family="JetBrains Mono">${Math.round(dv)}</text>`;
    }
    const bars = chrono.map((m, i) => {
      const segs = [["squat", "#d9481f"], ["bench", "#e8784f"], ["deadlift", "#f2a27f"]];
      let acc = 0;
      return segs.map(([k, c]) => {
        const v = conv(m.best[k]);
        const y1 = yT(acc + v), y0 = yT(acc);
        acc += v;
        return `<rect class="grow" x="${x(i) - bw / 2}" y="${y1}" width="${bw}" height="${y0 - y1}" fill="${c}"><title>${k}: ${fmt(m.best[k])} ${unit}</title></rect>`;
      }).join("") +
      `<text x="${x(i)}" y="${yT(acc) - 8}" text-anchor="middle" fill="#f4efe6" font-size="13" font-family="Archivo Black">${fmt(m.totalKg, 0)}</text>` +
      `<text x="${x(i)}" y="${H - P.b + 18}" text-anchor="middle" fill="#b9b0a3" font-size="11" font-family="JetBrains Mono">${m.name}</text>` +
      `<text x="${x(i)}" y="${H - P.b + 33}" text-anchor="middle" fill="#8a8174" font-size="10" font-family="JetBrains Mono">${fmtDate(m.date)}</text>`;
    }).join("");
    const pts = dots.map((d, i) => `${x(i)},${yD(d)}`).join(" ");
    const line = `<polyline points="${pts}" fill="none" stroke="#c79a2b" stroke-width="3" stroke-linejoin="round"/>` +
      dots.map((d, i) => `<circle cx="${x(i)}" cy="${yD(d)}" r="6" fill="#0f0d0b" stroke="#c79a2b" stroke-width="3"><title>Dots ${d}</title></circle>
        <text x="${x(i) + 10}" y="${yD(d) - 10}" fill="#c79a2b" font-size="12" font-family="JetBrains Mono">${d}</text>`).join("");

    $("#chart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Meet totals and Dots over time">${g}${bars}${line}</svg>`;
    $("#chart-unit").textContent = unit;
  }

  // ---------- Attempts ----------
  function renderAttempts() {
    let made = 0, taken = 0;
    const blocks = meets.filter((m) => m.squat).map((m) => {
      const rows = ["squat", "bench", "deadlift"].map((k) => {
        const cells = m[k].map((a) => {
          if (a == null) return `<div class="att">—</div>`;
          taken++; if (a > 0) made++;
          return `<div class="att ${a > 0 ? "good" : "miss"}">${fmt(Math.abs(a))}</div>`;
        }).join("");
        return `<div class="lbl">${k}</div>${cells}`;
      }).join("");
      return `<div class="meet-attempts"><h4>${m.name}</h4><span class="when">${fmtDate(m.date)} · ${m.federation} · ${unit}</span>
        <div class="att-grid"><div></div><div class="lbl" style="text-align:center">1st</div><div class="lbl" style="text-align:center">2nd</div><div class="lbl" style="text-align:center">3rd</div>${rows}</div></div>`;
    }).join("");
    $("#attempts").innerHTML = blocks + (taken ? `<p class="hit-rate"><b>${made}/${taken}</b> attempts made (${Math.round((made / taken) * 100)}%)</p>` : "");
  }

  // ---------- Meet table ----------
  function renderTable() {
    $("#meet-rows").innerHTML = meets.map((m, i) => {
      const prev = meets[i + 1];
      const delta = prev ? `+${(m.dots - prev.dots).toFixed(2)}` : "debut";
      return `<tr>
        <td>${fmtDate(m.date)}</td>
        <td><b>${m.name}</b><br><span style="color:#8a8174;font-size:.85rem">${m.federation} · ${m.division}</span></td>
        <td class="place">${m.place === 1 ? "🥇 1st" : m.place}</td>
        <td>${fmt(m.bodyweightKg)}</td>
        <td>${fmt(m.best.squat)}</td><td>${fmt(m.best.bench)}</td><td>${fmt(m.best.deadlift)}</td>
        <td class="big">${fmt(m.totalKg)}</td>
        <td>${m.dots} <span style="color:#9fe0b5;font-size:.8rem">${delta}</span></td>
      </tr>`;
    }).join("");
    document.querySelectorAll(".u").forEach((el) => (el.textContent = unit));
  }

  // ---------- Projection + cohort ----------
  function renderProjection() {
    const peakLb = bestTotal * KG_TO_LB;
    const show = (lb) => (unit === "lb" ? lb : lb / KG_TO_LB).toFixed(1);
    $("#proj").innerHTML = D.projection.map((p) => `
      <div class="proj-card">
        <span class="eyebrow">${p.label} · by ${p.by}</span>
        <div class="num">${show(p.totalLb)}<small style="font-size:.4em;color:#8a8174"> ${unit}</small></div>
        <div class="range">range ${show(p.low)}–${show(p.high)}</div>
        <div class="delta">+${show(p.totalLb - peakLb)} ${unit} vs. current best</div>
      </div>`).join("");
    $("#cohort-size").textContent = D.cohort.size.toLocaleString();
    $("#cohort-blurb").textContent = D.cohort.blurb;
    $("#cohort").innerHTML = D.cohort.milestones.map((c) => `<div><b>${c.pct}%</b><span>reached ${c.dots} Dots</span></div>`).join("");
  }

  function renderAll() {
    document.querySelectorAll(".unit-toggle button").forEach((b) => b.classList.toggle("on", b.dataset.unit === unit));
    renderStats(); renderBars(); renderChart(); renderAttempts(); renderTable(); renderProjection();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".unit-toggle button").forEach((b) =>
      b.addEventListener("click", () => { unit = b.dataset.unit; localStorageSet("unit", unit); renderAll(); }));
    $("#gym-note").textContent = D.gymPRs.note;
    renderAll();
  });
})();
