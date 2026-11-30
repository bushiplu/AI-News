(function () {
  const N = window.NEWS;
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Language ----------
  // Bengali is the default. ?lang=en in the URL or the toggle button switches to English.
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") || localStorage.getItem("lang") || "bn";
  if (lang !== "bn" && lang !== "en") lang = "bn";

  // Interface text: key: [Bengali, English]
  const UI = {
    siteName: ["এআই বার্তা", "AI Barta"],
    tagline: ["মানুষের জন্য লেখা এআই সংবাদ · এআই দিয়ে বাছাই করা", "AI news, written for humans · curated with AI"],
    pageTitle: ["এআই বার্তা — প্রতিদিনের এআই সংবাদ", "AI Barta — AI News, Every Day"],
    loc: ["ঢাকা", "Dhaka"],
    live: ["সরাসরি আপডেট", "Live updates"],
    todayEd: ["আজকের পত্রিকা", "Today's Edition"],
    epaper: ["ই-পেপার", "E-Paper"],
    newsletter: ["নিউজলেটার", "Newsletter"],
    archive: ["আর্কাইভ", "Archive"],
    langSwitch: ["English", "বাংলা"],
    mastAd: ["বিজ্ঞাপন · ৭২৮×৯০", "Advertisement · 728×90"],
    navTop: ["প্রধান খবর", "Top Stories"],
    navModels: ["মডেল", "Models"],
    navResearch: ["গবেষণা", "Research"],
    navBusiness: ["ব্যবসা", "Business"],
    navPolicy: ["নীতি", "Policy"],
    navRobotics: ["রোবোটিক্স", "Robotics"],
    navTools: ["টুলস", "Tools"],
    navStartups: ["স্টার্টআপ", "Startups"],
    navEthics: ["নৈতিকতা", "Ethics"],
    navOpinion: ["মতামত", "Opinion"],
    navMore: ["অন্যান্য ▾", "More ▾"],
    breaking: ["সংবাদ শিরোনাম", "Breaking"],
    ad: ["বিজ্ঞাপন", "Advertisement"],
    adBrand: ["আপনার ব্র্যান্ড এখানে", "Your brand here"],
    ad300: ["৩০০×২৫০", "300×250"],
    noteTitle: ["এই পত্রিকা যেভাবে কাজ করে", "How this paper works"],
    noteBody: ["এআই বার্তা হাজারো উৎস থেকে খবর খুঁজে, একই বিষয়ের খবর একসঙ্গে সাজিয়ে সারসংক্ষেপের খসড়া তৈরি করতে এআই ব্যবহার করে। প্রকাশের আগে প্রতিটি লেখা একজন মানব সম্পাদক যাচাই করেন।",
               "AI Barta uses AI to scan thousands of sources, cluster related stories and draft summaries. Every published article is reviewed by a human editor before it goes live."],
    noteSign: ["— সম্পাদকমণ্ডলী", "— The Editors"],
    tabLatest: ["সর্বশেষ", "Latest"],
    tabPopular: ["সর্বাধিক পঠিত", "Most read"],
    allNews: ["সব খবর", "All news"],
    adSpace: ["বিজ্ঞাপনের জায়গা", "AD SPACE"],
    more: ["আরও »", "More »"],
    readMore: ["বিস্তারিত", "Read more"],
    aiSummary: ["এআই সারসংক্ষেপ", "AI summary"],
    secModels: ["মডেল", "Models"],
    secResearch: ["গবেষণা", "Research"],
    secBusiness: ["ব্যবসা ও বিনিয়োগ", "Business & Funding"],
    secPolicy: ["নীতি ও নিয়ন্ত্রণ", "Policy & Regulation"],
    secRobotics: ["রোবোটিক্স ও হার্ডওয়্যার", "Robotics & Hardware"],
    secTools: ["টুলস ও পণ্য", "Tools & Products"],
    epHead: ["যুক্তি দিয়ে ভাবে যে যন্ত্র: এ বছরের সবচেয়ে বড় অগ্রগতি", "Machines that reason: inside this year's biggest leap"],
    readEdition: ["আজকের সংস্করণ পড়ুন", "Read today's edition"],
    leaderboard: ["মডেল র‍্যাংকিং", "Model Leaderboard"],
    leaderFine: ["পাবলিক বেঞ্চমার্কের সম্মিলিত স্কোর। নমুনা তথ্য।", "Composite score from public benchmarks. Sample data."],
    world: ["বিশ্বজুড়ে এআই", "AI Around the World"],
    storiesToday: ["আজ {n}টি খবর", "{n} stories today"],
    optRegion: ["অঞ্চল", "Region"],
    optAsia: ["এশিয়া", "Asia"],
    optEurope: ["ইউরোপ", "Europe"],
    optAmericas: ["আমেরিকা", "Americas"],
    optAfrica: ["আফ্রিকা", "Africa"],
    optTopic: ["বিষয়", "Topic"],
    search: ["খুঁজুন", "Search"],
    subTitle: ["প্রতিদিনের এআই ব্রিফ", "Get the Daily AI Brief"],
    subBody: ["গুরুত্বপূর্ণ পাঁচটি খবর, প্রতিদিন সকালে আপনার ইনবক্সে। পড়তে লাগবে মাত্র তিন মিনিট।", "Five stories that matter, in your inbox every morning. Three minutes to read."],
    subPh: ["আপনার ইমেইল", "you@example.com"],
    subBtn: ["সাবস্ক্রাইব করুন", "Subscribe"],
    subThanks: ["ধন্যবাদ! নিশ্চিত করতে আপনার ইনবক্স দেখুন।", "Thanks! Check your inbox to confirm."],
    advertise: ["আমাদের সঙ্গে বিজ্ঞাপন দিন", "Advertise with us"],
    pulse: ["এআই বাজার পরিস্থিতি", "AI Market Pulse"],
    pulseFine: ["উদাহরণমূলক সূচক। বিনিয়োগ পরামর্শ নয়।", "Illustrative index values. Not financial advice."],
    photos: ["ছবি", "Photos"],
    video: ["ভিডিও", "Video"],
    mediaCaption: ["ছবিতে: বিশ্বের সবচেয়ে বড় রোবোটিক্স মেলায় এক সপ্তাহ", "In pictures: a week at the world's largest robotics expo"],
    about: ["আমাদের সম্পর্কে", "About"],
    privacy: ["গোপনীয়তা নীতি", "Privacy Policy"],
    terms: ["শর্তাবলি", "Terms"],
    aiPolicy: ["এআই ব্যবহার নীতি", "AI Use Policy"],
    catHealth: ["স্বাস্থ্য ও এআই", "Health AI"],
    catEdu: ["শিক্ষা", "Education"],
    catClimate: ["জলবায়ু ও এআই", "Climate AI"],
    rights: ["সর্বস্বত্ব সংরক্ষিত।", "All rights reserved."],
    editorLine: ["সম্পাদক: আপনার নাম · কার্যালয়: আপনার ঠিকানা, ঢাকা", "Editor: Your Name · Newsroom: your address, Dhaka"],
    contactLine: ["যোগাযোগ: hello@aibarta.example · বিজ্ঞাপন: ads@aibarta.example", "Contact: hello@aibarta.example · Advertising: ads@aibarta.example"],
    footerNote: ["এআই-সহায়তায় তৈরি প্রতিবেদন। প্রকাশের আগে প্রতিটি খবর একজন মানব সম্পাদক যাচাই করেন।", "AI-assisted reporting. Every story is reviewed by a human editor before publication."]
  };

  const ui = (key) => (UI[key] ? UI[key][lang === "bn" ? 0 : 1] : key);
  const tx = (v) => (v && typeof v === "object" ? v[lang] || v.bn : v || "");
  const locale = () => (lang === "bn" ? "bn-BD" : "en-GB");
  const num = (n, opts) => Number(n).toLocaleString(locale(), opts);

  // ---------- Bangla calendar (Bangladesh revised calendar) ----------
  const BN_MONTHS = [
    ["বৈশাখ", "Boishakh"], ["জ্যৈষ্ঠ", "Joishtho"], ["আষাঢ়", "Asharh"], ["শ্রাবণ", "Shrabon"],
    ["ভাদ্র", "Bhadro"], ["আশ্বিন", "Ashwin"], ["কার্তিক", "Kartik"], ["অগ্রহায়ণ", "Agrahayan"],
    ["পৌষ", "Poush"], ["মাঘ", "Magh"], ["ফাল্গুন", "Falgun"], ["চৈত্র", "Choitro"]
  ];
  function banglaDate(d) {
    const day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    let startYear = d.getFullYear();
    if (day < Date.UTC(startYear, 3, 14)) startYear--;
    const nextYear = startYear + 1;
    const leap = (nextYear % 4 === 0 && nextYear % 100 !== 0) || nextYear % 400 === 0;
    const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
    let left = Math.round((day - Date.UTC(startYear, 3, 14)) / 86400000);
    let m = 0;
    while (left >= lengths[m]) { left -= lengths[m]; m++; }
    const name = BN_MONTHS[m][lang === "bn" ? 0 : 1];
    return `${num(left + 1)} ${name} ${num(startYear - 593, { useGrouping: false })}`;
  }

  // ---------- Building blocks ----------
  let v = 0;
  function thumb(s) {
    const variant = v++ % 8;
    const img = s.image ? `<img src="${esc(s.image)}" alt="" loading="lazy">` : "";
    return `<div class="thumb" data-v="${variant}" data-icon="${s.image ? "" : esc(s.icon || "")}">${img}</div>`;
  }
  const badge = (s) => (s.ai ? `<span class="ai-badge">${ui("aiSummary")}</span>` : "");
  const tag = (s) => (s.tag ? `<span class="tag">${esc(tx(s.tag))}</span>` : "");
  const link = (s) => esc(s.url || "#");
  const card = (s) => `<article class="card"><a href="${link(s)}">${thumb(s)}<h3>${esc(tx(s.title))}${badge(s)}</h3></a></article>`;
  const li = (t) => `<li><a href="#">${esc(tx(t))}</a></li>`;

  // ---------- Render ----------
  function render() {
    v = 0;
    const now = new Date();
    document.documentElement.lang = lang;
    document.title = ui("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = ui(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = ui(el.dataset.i18nPh)));
    $("langToggle").textContent = ui("langSwitch");

    const greg = now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    $("today").textContent = `📅 ${greg} · ${banglaDate(now)}`;
    $("year").textContent = num(now.getFullYear(), { useGrouping: false });

    $("ticker").innerHTML = N.ticker.map((t) => `<span>${esc(tx(t))}</span>`).join("");

    const Ld = N.lead;
    $("leadStory").innerHTML = `<a href="${link(Ld)}">${thumb(Ld)}<h1>${esc(tx(Ld.title))}</h1><p>${esc(tx(Ld.summary))}</p><p class="meta">${esc(tx(Ld.time))}${badge(Ld)}</p></a>`;
    $("leadSide").innerHTML = N.leadSide.map((s) => `<article><a href="${link(s)}">${thumb(s)}${tag(s)}<h3>${esc(tx(s.title))}</h3><div class="meta">${esc(tx(s.time))}</div></a></article>`).join("");
    $("topGrid").innerHTML = N.topGrid.map(card).join("");

    renderTab(document.querySelector(".tab.active").dataset.tab);

    const M = N.models;
    $("modelsBlock").innerHTML = `
      <article class="big"><a href="#">${thumb(M.big)}<h3>${esc(tx(M.big.title))}${badge(M.big)}</h3></a>
        <p>${esc(tx(M.big.summary))} <a href="#">${ui("readMore")}</a></p></article>
      <div class="side-list">${M.list.map((s) => `<a class="row" href="${link(s)}">${thumb(s)}<h3>${esc(tx(s.title))}</h3></a>`).join("")}</div>`;

    $("researchGrid").innerHTML = N.research.map(card).join("");
    const max = Math.max(...N.leaderboard.map((r) => r[1]));
    $("leaderboard").innerHTML = N.leaderboard
      .map(([name, score], i) => `<tr><td>${num(i + 1)}</td><td>${esc(tx(name))}<div class="bar"><i style="width:${(score / max) * 100}%"></i></div></td><td>${num(score, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td></tr>`)
      .join("");

    const B = N.business;
    $("businessBlock").innerHTML = `
      <div class="col">${B.colA.map(card).join("")}</div>
      <div class="col">${B.colB.map(card).join("")}</div>
      <div class="col"><ul class="bullets">${B.bullets.map(li).join("")}</ul></div>`;
    $("world").innerHTML = N.world.map(([r, c]) => `<a class="region" href="#"><b>${esc(tx(r))}</b><span>${ui("storiesToday").replace("{n}", num(c))}</span></a>`).join("");

    $("policyGrid").innerHTML = N.policy.map(card).join("");

    $("roboticsBig").innerHTML = N.roboticsBig.map(card).join("");
    $("roboticsSmall").innerHTML = N.roboticsSmall.map(card).join("");
    $("pulse").innerHTML = N.pulse
      .map(([n, c]) => {
        const up = c >= 0;
        return `<li><span>${esc(tx(n))}</span><span class="${up ? "up" : "down"}">${up ? "▲ +" : "▼ −"}${num(Math.abs(c), { minimumFractionDigits: 1 })}%</span></li>`;
      })
      .join("");

    renderCalendar(now);

    $("toolsGrid").innerHTML = N.tools.map(card).join("");

    Object.entries(N.mini).forEach(([id, sec]) => {
      $(id).innerHTML = `<div class="section-head"><h2>${esc(tx(sec.title))}</h2><a href="#">${ui("more")}</a></div>
        ${card(sec.lead)}
        <ul class="mini-list">${sec.list.map(li).join("")}</ul>`;
    });

    $("videoList").innerHTML = N.videos.map(card).join("");
  }

  function renderTab(which) {
    $("tabList").innerHTML = N[which].map(li).join("");
  }

  function renderCalendar(now) {
    const y = now.getFullYear(), m = now.getMonth();
    const first = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    const week = lang === "bn" ? ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"] : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    let html = `<div class="cal-head">${now.toLocaleDateString(locale(), { month: "long", year: "numeric" })}</div><div class="cal-grid">`;
    html += week.map((d) => `<b>${d}</b>`).join("");
    html += "<span></span>".repeat(first);
    for (let d = 1; d <= days; d++) {
      const cls = d === now.getDate() ? "today" : d > now.getDate() ? "future" : "";
      html += `<a href="#" class="${cls}">${num(d)}</a>`;
    }
    $("calendar").innerHTML = html + "</div>";
  }

  // ---------- Events ----------
  document.querySelectorAll(".tab").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderTab(btn.dataset.tab);
    })
  );

  $("langToggle").addEventListener("click", () => {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem("lang", lang);
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    history.replaceState(null, "", url);
    render();
  });

  $("subForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.innerHTML = `<p class="thanks">${ui("subThanks")}</p>`;
  });

  render();
})();
