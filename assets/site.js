/* Emerging Sciences — small, dependency-free site interactions */
(() => {
  "use strict";
  // Set your public contact email here before publishing.
  window.ES_CONFIG = { contactEmail: "REPLACE_WITH_YOUR_EMAIL" };
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }));
  }

  const classDescriptions = {
    1: "Explore letters, numbers and the world around you.",
    2: "Grow confidence with foundational ideas and skills.",
    3: "Connect new ideas through reading, numbers and discovery.",
    4: "Build understanding through questions and practice.",
    5: "Strengthen foundations and prepare for new challenges.",
    6: "Explore concepts across subjects with growing independence.",
    7: "Connect ideas, explain your thinking and practise.",
    8: "Develop deeper understanding and problem-solving habits.",
    9: "Build strong subject foundations and study strategies.",
    10: "Strengthen concepts and prepare for board-level learning.",
    11: "Explore subject concepts in greater depth.",
    12: "Consolidate knowledge and prepare for future pathways."
  };
  document.querySelectorAll("[data-classes]").forEach(group => {
    group.dataset.classes.split(",").forEach(raw => {
      const n = Number(raw);
      const card = document.createElement("a");
      card.className = "class-card";
      card.href = `class.html?class=${n}`;
      card.innerHTML = `<span class="class-card-top">EMERGING SCIENCES <span>↗</span></span><strong>${String(n).padStart(2, "0")}</strong><span class="class-label">CLASS ${n}</span><p>${classDescriptions[n]}</p><span class="class-card-bottom">Explore learning <b>→</b></span>`;
      group.appendChild(card);
    });
  });

  const search = document.getElementById("resourceSearch");
  const resourceCards = [...document.querySelectorAll(".resource-card")];
  const empty = document.getElementById("emptyState");
  if (search) {
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let shown = 0;
      resourceCards.forEach(card => {
        const match = `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
        card.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }


  // Class-wise learning hub: class.html?class=10
  const classPage = document.getElementById("classLearningHub");
  const subjectPage = document.getElementById("subjectLearningHub");
  const getParam = key => new URLSearchParams(window.location.search).get(key);
  const classNo = Math.min(12, Math.max(1, Number(getParam("class")) || 1));

  const subjectSets = {
    primary: [
      ["Mathematics", "∑", "Numbers, shapes and logical thinking."],
      ["Environmental Studies", "◎", "Discover nature and the world around you."],
      ["English", "Aa", "Reading, writing and communication."],
      ["Hindi", "अ", "भाषा, पठन और अभिव्यक्ति."]
    ],
    middle: [
      ["Mathematics", "∑", "Build number sense, patterns and problem-solving."],
      ["Science", "⚛", "Explore living things, materials and energy."],
      ["English", "Aa", "Read, write and communicate with confidence."],
      ["Hindi", "अ", "भाषा, साहित्य और व्याकरण."],
      ["Social Science", "◎", "History, geography and civics."],
      ["Computer Studies", "⌘", "Digital skills and computational thinking."]
    ],
    secondary: [
      ["Mathematics", "∑", "Strengthen mathematical reasoning and methods."],
      ["Science", "⚛", "Explore physics, chemistry and biology."],
      ["English", "Aa", "Develop language and analytical skills."],
      ["Hindi", "अ", "भाषा, साहित्य और व्याकरण."],
      ["Social Science", "◎", "History, geography, political science and economics."],
      ["Information Technology", "⌘", "Build practical digital skills."]
    ],
    senior: [
      ["Mathematics", "∑", "Explore advanced mathematical concepts."],
      ["Physics", "⌁", "Understand matter, motion, energy and interactions."],
      ["Chemistry", "⚗", "Study substances, reactions and structure."],
      ["Biology", "✿", "Explore life, organisms and living systems."],
      ["English", "Aa", "Strengthen communication and interpretation."],
      ["Computer Science", "⌘", "Develop computational and programming skills."],
      ["Accountancy", "▤", "Understand financial records and reporting."],
      ["Business Studies", "↗", "Explore organisations and business decisions."],
      ["Economics", "◇", "Understand choices, markets and economies."],
      ["History", "◎", "Explore people, events and historical change."],
      ["Geography", "⌖", "Understand places, environments and spatial patterns."]
    ]
  };
  const stageFor = n => n <= 5 ? "primary" : n <= 8 ? "middle" : n <= 10 ? "secondary" : "senior";
  const subjectSlug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  if (classPage) {
    const heading = document.getElementById("classHubTitle");
    const intro = document.getElementById("classHubIntro");
    const list = document.getElementById("classSubjectList");
    if (heading) heading.textContent = `Class ${classNo}`;
    if (intro) intro.textContent = `Explore your Class ${classNo} subjects. Choose a subject to open its chapter space, learning resources and practice area.`;
    if (list) {
      subjectSets[stageFor(classNo)].forEach(([name, symbol, desc]) => {
        const card = document.createElement("a");
        card.className = "subject-card class-subject-card";
        card.href = `subject.html?class=${classNo}&subject=${encodeURIComponent(name)}`;
        card.innerHTML = `<span class="subject-symbol">${symbol}</span><div><h3>${name}</h3><p>${desc}</p></div><span class="subject-arrow">↗</span>`;
        list.appendChild(card);
      });
    }
    document.querySelectorAll("[data-class-number]").forEach(el => el.textContent = classNo);
  }

  if (subjectPage) {
    const chosen = getParam("subject") || "Mathematics";
    const safeName = chosen.slice(0, 60);
    const title = document.getElementById("subjectHubTitle");
    const subline = document.getElementById("subjectHubIntro");
    const chapterList = document.getElementById("chapterList");
    if (title) title.textContent = safeName;
    if (subline) subline.textContent = `Class ${classNo} · ${safeName}`;
    const chapterNames = [
      ["Chapter 01", "Concepts & foundations"],
      ["Chapter 02", "Core ideas and methods"],
      ["Chapter 03", "Worked examples"],
      ["Chapter 04", "Applications and practice"],
      ["Chapter 05", "Revision and assessment"]
    ];
    if (chapterList) {
      chapterNames.forEach(([num, label], index) => {
        const item = document.createElement("article");
        item.className = "chapter-card";
        item.innerHTML = `<span class="chapter-number">${num}</span><div><h3>${label}</h3><p>Chapter content can be added here for your selected curriculum.</p><div class="chapter-tags"><span>Notes</span><span>Video</span><span>Practice</span></div></div><span class="chapter-lock" aria-label="Content not added yet">＋</span>`;
        chapterList.appendChild(item);
      });
    }
    const crumb = document.getElementById("subjectClassLink");
    if (crumb) crumb.href = `class.html?class=${classNo}`;
    const back = document.getElementById("subjectBackLink");
    if (back) back.href = `class.html?class=${classNo}`;
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const settings = window.ES_CONFIG || {};
      const recipient = settings.contactEmail || "REPLACE_WITH_YOUR_EMAIL";
      const help = document.getElementById("formHelp");
      if (recipient === "REPLACE_WITH_YOUR_EMAIL") {
        help.textContent = "Please set contactEmail in assets/site.js before using this form. Your details have not been sent.";
        help.classList.add("form-warning");
        return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent("Website enquiry — Emerging Sciences");
      const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\nMessage:\n${data.get("message")}`);
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      help.textContent = "Your email app should open with the message prepared. Please review and send it there.";
    });
  }
})();