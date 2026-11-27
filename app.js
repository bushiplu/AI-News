(function () {
  const N = window.NEWS;
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let v = 0;

  function thumb(s) {
    const variant = v++ % 8;
    const img = s.image ? `<img src="${esc(s.image)}" alt="" loading="lazy">` : "";
    return `<div class="thumb" data-v="${variant}" data-icon="${s.image ? "" : esc(s.icon || "")}">${img}</div>`;
  }
  const badge = (s) => (s.ai ? `<span class="ai-badge">AI summary</span>` : "");
  const tag = (s) => (s.tag ? `<span class="tag">${esc(s.tag)}</span>` : "");
  const link = (s) => esc(s.url || "#");

  function card(s, cls = "card") {
    return `<article class="${cls}"><a href="${link(s)}">${thumb(s)}<h3>${esc(s.title)}${badge(s)}</h3></a></article>`;
  }

  // Date
  const now = new Date();
  $("today").textContent = "📅 " + now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("year").textContent = now.getFullYear();

  // Ticker
  $("ticker").innerHTML = N.ticker.map((t) => `<span>${esc(t)}</span>`).join("");

  // Lead
  const L = N.lead;
  $("leadStory").innerHTML = `<a href="${link(L)}">${thumb(L)}<h1>${esc(L.title)}</h1><p>${esc(L.summary)}</p><p class="meta">${esc(L.time)}${badge(L)}</p></a>`;
  $("leadSide").innerHTML = N.leadSide.map((s) => `<article><a href="${link(s)}">${thumb(s)}${tag(s)}<h3>${esc(s.title)}</h3><div class="meta">${esc(s.time || "")}</div></a></article>`).join("");
  $("topGrid").innerHTML = N.topGrid.map((s) => card(s)).join("");

  // Tabs
  function renderTab(which) {
    $("tabList").innerHTML = N[which].map((t) => `<li><a href="#">${esc(t)}</a></li>`).join("");
  }
  document.querySelectorAll(".tab").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderTab(btn.dataset.tab);
    })
  );
  renderTab("latest");

  // Models
  const M = N.models;
  $("modelsBlock").innerHTML = `
    <article class="big"><a href="#">${thumb(M.big)}<h3>${esc(M.big.title)}${badge(M.big)}</h3></a>
      <p>${esc(M.big.summary)} <a href="#">Read more</a></p></article>
    <div class="side-list">${M.list.map((s) => `<a class="row" href="${link(s)}">${thumb(s)}<h3>${esc(s.title)}</h3></a>`).join("")}</div>`;

  // Research + leaderboard
  $("researchGrid").innerHTML = N.research.map((s) => card(s)).join("");
  const max = Math.max(...N.leaderboard.map((r) => r[1]));
  $("leaderboard").innerHTML = N.leaderboard
    .map(([name, score], i) => `<tr><td>${i + 1}</td><td>${esc(name)}<div class="bar"><i style="width:${(score / max) * 100}%"></i></div></td><td>${score.toFixed(1)}</td></tr>`)
    .join("");

  // Business
  const B = N.business;
  $("businessBlock").innerHTML = `
    <div class="col">${B.colA.map((s) => card(s)).join("")}</div>
    <div class="col">${B.colB.map((s) => card(s)).join("")}</div>
    <div class="col"><ul class="bullets">${B.bullets.map((t) => `<li><a href="#">${esc(t)}</a></li>`).join("")}</ul></div>`;
  $("world").innerHTML = N.world.map(([r, c]) => `<a class="region" href="#"><b>${esc(r)}</b><span>${esc(c)}</span></a>`).join("");

  // Policy
  $("policyGrid").innerHTML = N.policy.map((s) => card(s)).join("");

  // Robotics
  $("roboticsBig").innerHTML = N.roboticsBig.map((s) => card(s)).join("");
  $("roboticsSmall").innerHTML = N.roboticsSmall.map((s) => card(s)).join("");
  $("pulse").innerHTML = N.pulse.map(([n, c, d]) => `<li><span>${esc(n)}</span><span class="${d}">${d === "up" ? "▲" : "▼"} ${esc(c)}</span></li>`).join("");

  // Archive calendar (current month)
  (function calendar() {
    const y = now.getFullYear(), m = now.getMonth();
    const first = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    let html = `<div class="cal-head">${now.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</div><div class="cal-grid">`;
    html += ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => `<b>${d}</b>`).join("");
    html += "<span></span>".repeat(first);
    for (let d = 1; d <= days; d++) {
      const cls = d === now.getDate() ? "today" : d > now.getDate() ? "future" : "";
      html += `<a href="#" class="${cls}">${d}</a>`;
    }
    $("calendar").innerHTML = html + "</div>";
  })();

  // Tools
  $("toolsGrid").innerHTML = N.tools.map((s) => card(s)).join("");

  // Mini columns
  Object.entries(N.mini).forEach(([id, sec]) => {
    $(id).innerHTML = `<div class="section-head"><h2>${esc(sec.title)}</h2><a href="#">More »</a></div>
      ${card(sec.lead)}
      <ul class="mini-list">${sec.list.map((t) => `<li><a href="#">${esc(t)}</a></li>`).join("")}</ul>`;
  });

  // Videos
  $("videoList").innerHTML = N.videos.map((s) => card(s)).join("");
})();
