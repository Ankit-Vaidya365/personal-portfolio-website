<<<<<<< HEAD
(function () {
  "use strict";

  /* ---------- Data (from the CV) ---------- */
  var ROLES = ["Ethical Hacker", "Fullstack Developer", "AI Enthusiast"];

  var SKILLS = [
    { cat: "Security", items: ["Ethical Hacking", "Networking", "Cyber Defense"] },
    { cat: "Programming", items: ["C", "JavaScript", "HTML"] },
    { cat: "Tools & OS", items: ["Kali Linux", "Ubuntu", "MS Office Suite"] },
    { cat: "Soft skills", items: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Adaptability"] }
  ];

  var COMMANDS = {
    whoami: [
      "Ankit Vaidya",
      "Ethical Hacker · Fullstack Developer · AI Enthusiast",
      "Imadol, Lalitpur, Nepal"
    ],
    about: [
      "Cybersecurity enthusiast with a growing foundation in ethical",
      "hacking, network security and full-stack web development,",
      "plus a keen interest in AI. Quick learner, collaborative."
    ],
    skills: [
      "[security]     Ethical Hacking, Networking, Cyber Defense",
      "[programming]  C, JavaScript, HTML",
      "[tools & os]   Kali Linux, Ubuntu, MS Office Suite",
      "[soft]         Communication, Leadership, Problem Solving,",
      "               Teamwork, Adaptability"
    ],
    ctf: [
      "MIT CTF Winner, 2026",
      "Model Institute of Technology"
    ],
    experience: [
      "Web Development Workshop, 2026",
      "Model Institute of Technology",
      "Built a fully working website from frontend to backend",
      "using HTML, CSS and JavaScript."
    ],
    education: [
      "2025-2029  Bachelor in Information Technology",
      "           Model Institute of Technology, Kathmandu",
      "+2         Science, Global School of Science, Mid-Baneshwor",
      "School     Little Angel's School, Hattiban"
    ],
    languages: ["English (fluent)", "Nepali (fluent)", "Hindi (fluent)"],
    contact: [
      "email     vaidyaankit635@gmail.com",
      "phone     +977-9740287670",
      "linkedin  linkedin.com/in/ankit-vaidya-42bbab3b6"
    ]
  };

  var HELP = [
    "Available commands:",
    "  whoami      who I am",
    "  about       short profile",
    "  skills      what I work with",
    "  ctf         achievement",
    "  experience  workshop experience",
    "  education   where I study",
    "  languages   languages I speak",
    "  contact     how to reach me",
    "  clear       clear the screen"
  ];

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }

  /* ---------- Rotating role text ---------- */
  var roleEl = $("role");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ri = 0, ci = ROLES[0].length, deleting = false;

  function tick() {
    var word = ROLES[ri];
    if (!deleting) {
      ci++;
      roleEl.textContent = word.slice(0, ci);
      if (ci === word.length) { deleting = true; return setTimeout(tick, 1600); }
      return setTimeout(tick, 70);
    }
    ci--;
    roleEl.textContent = word.slice(0, ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; return setTimeout(tick, 250); }
    setTimeout(tick, 35);
  }
  if (!reduce) { setTimeout(function () { deleting = true; tick(); }, 1800); }

  /* ---------- Terminal ---------- */
  var out = $("termOut");
  var form = $("termForm");
  var input = $("termIn");
  var chipsBox = $("termChips");
  var history = [], hIdx = 0;

  function addLine(text, cls) {
    var p = document.createElement("p");
    p.className = "ln" + (cls ? " " + cls : "");
    p.textContent = text;
    out.appendChild(p);
    return p;
  }
  function addCommandEcho(cmd) {
    var p = document.createElement("p");
    p.className = "ln cmd";
    var pfx = document.createElement("span");
    pfx.className = "pfx";
    pfx.textContent = "$ ";
    p.appendChild(pfx);
    p.appendChild(document.createTextNode(cmd));
    out.appendChild(p);
  }

  function run(raw) {
    var cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    addCommandEcho(raw.trim());

    if (cmd === "clear") { out.textContent = ""; return; }
    if (cmd === "help") { HELP.forEach(function (l, i) { addLine(l, i === 0 ? "hi" : ""); }); }
    else if (COMMANDS[cmd]) { COMMANDS[cmd].forEach(function (l, i) { addLine(l, i === 0 ? "hi" : ""); }); }
    else if (cmd === "sudo" || cmd.indexOf("sudo ") === 0) { addLine("Nice try. This is a read-only portfolio.", "dim"); }
    else { addLine("command not found: " + cmd + ". Type help.", "dim"); }

    addLine("");
    out.scrollTop = out.scrollHeight;
  }

  ["whoami", "skills", "ctf", "education", "contact", "help", "clear"].forEach(function (name) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.addEventListener("click", function () { run(name); input.focus({ preventScroll: true }); });
    chipsBox.appendChild(b);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    if (v.trim()) { history.push(v); hIdx = history.length; }
    input.value = "";
    run(v);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      hIdx = Math.max(0, hIdx - 1);
      input.value = history[hIdx];
    } else if (e.key === "ArrowDown" && history.length) {
      e.preventDefault();
      hIdx = Math.min(history.length, hIdx + 1);
      input.value = history[hIdx] || "";
    }
  });

  // Start with a realistic session already on screen.
  addLine("Welcome. Type a command or tap one below. Try help.", "dim");
  addLine("");
  run("whoami");

  /* ---------- Skills tabs ---------- */
  var tabsEl = $("skillTabs");
  var listEl = $("skillList");
  var tabNames = ["All"].concat(SKILLS.map(function (s) { return s.cat; }));
  var activeTab = "All";

  function renderSkills() {
    listEl.textContent = "";
    SKILLS.forEach(function (group) {
      if (activeTab !== "All" && activeTab !== group.cat) return;
      group.items.forEach(function (name) {
        var li = document.createElement("li");
        var small = document.createElement("small");
        small.textContent = group.cat;
        li.appendChild(small);
        li.appendChild(document.createTextNode(name));
        listEl.appendChild(li);
      });
    });
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      b.setAttribute("aria-selected", b.dataset.tab === activeTab ? "true" : "false");
    });
  }

  tabNames.forEach(function (name) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.tab = name;
    b.textContent = name;
    b.addEventListener("click", function () { activeTab = name; renderSkills(); });
    tabsEl.appendChild(b);
  });
  renderSkills();

  /* ---------- Copy buttons ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { }
    document.body.removeChild(ta);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".copy"), function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.dataset.copy;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = old; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else { fallbackCopy(text); done(); }
    });
  });
})();
=======
(function () {
  "use strict";

  /* ---------- Data (from the CV) ---------- */
  var ROLES = ["Ethical Hacker", "Fullstack Developer", "AI Enthusiast"];

  var SKILLS = [
    { cat: "Security", items: ["Ethical Hacking", "Networking", "Cyber Defense"] },
    { cat: "Programming", items: ["C", "JavaScript", "HTML"] },
    { cat: "Tools & OS", items: ["Kali Linux", "Ubuntu", "MS Office Suite"] },
    { cat: "Soft skills", items: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Adaptability"] }
  ];

  var COMMANDS = {
    whoami: [
      "Ankit Vaidya",
      "Ethical Hacker · Fullstack Developer · AI Enthusiast",
      "Imadol, Lalitpur, Nepal"
    ],
    about: [
      "Cybersecurity enthusiast with a growing foundation in ethical",
      "hacking, network security and full-stack web development,",
      "plus a keen interest in AI. Quick learner, collaborative."
    ],
    skills: [
      "[security]     Ethical Hacking, Networking, Cyber Defense",
      "[programming]  C, JavaScript, HTML",
      "[tools & os]   Kali Linux, Ubuntu, MS Office Suite",
      "[soft]         Communication, Leadership, Problem Solving,",
      "               Teamwork, Adaptability"
    ],
    ctf: [
      "MIT CTF Winner, 2026",
      "Model Institute of Technology"
    ],
    experience: [
      "Web Development Workshop, 2026",
      "Model Institute of Technology",
      "Built a fully working website from frontend to backend",
      "using HTML, CSS and JavaScript."
    ],
    education: [
      "2025-2029  Bachelor in Information Technology",
      "           Model Institute of Technology, Kathmandu",
      "+2         Science, Global School of Science, Mid-Baneshwor",
      "School     Little Angel's School, Hattiban"
    ],
    languages: ["English (fluent)", "Nepali (fluent)", "Hindi (fluent)"],
    contact: [
      "email     vaidyaankit635@gmail.com",
      "phone     +977-9740287670",
      "linkedin  linkedin.com/in/ankit-vaidya-42bbab3b6"
    ]
  };

  var HELP = [
    "Available commands:",
    "  whoami      who I am",
    "  about       short profile",
    "  skills      what I work with",
    "  ctf         achievement",
    "  experience  workshop experience",
    "  education   where I study",
    "  languages   languages I speak",
    "  contact     how to reach me",
    "  clear       clear the screen"
  ];

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }

  /* ---------- Rotating role text ---------- */
  var roleEl = $("role");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ri = 0, ci = ROLES[0].length, deleting = false;

  function tick() {
    var word = ROLES[ri];
    if (!deleting) {
      ci++;
      roleEl.textContent = word.slice(0, ci);
      if (ci === word.length) { deleting = true; return setTimeout(tick, 1600); }
      return setTimeout(tick, 70);
    }
    ci--;
    roleEl.textContent = word.slice(0, ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; return setTimeout(tick, 250); }
    setTimeout(tick, 35);
  }
  if (!reduce) { setTimeout(function () { deleting = true; tick(); }, 1800); }

  /* ---------- Terminal ---------- */
  var out = $("termOut");
  var form = $("termForm");
  var input = $("termIn");
  var chipsBox = $("termChips");
  var history = [], hIdx = 0;

  function addLine(text, cls) {
    var p = document.createElement("p");
    p.className = "ln" + (cls ? " " + cls : "");
    p.textContent = text;
    out.appendChild(p);
    return p;
  }
  function addCommandEcho(cmd) {
    var p = document.createElement("p");
    p.className = "ln cmd";
    var pfx = document.createElement("span");
    pfx.className = "pfx";
    pfx.textContent = "$ ";
    p.appendChild(pfx);
    p.appendChild(document.createTextNode(cmd));
    out.appendChild(p);
  }

  function run(raw) {
    var cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    addCommandEcho(raw.trim());

    if (cmd === "clear") { out.textContent = ""; return; }
    if (cmd === "help") { HELP.forEach(function (l, i) { addLine(l, i === 0 ? "hi" : ""); }); }
    else if (COMMANDS[cmd]) { COMMANDS[cmd].forEach(function (l, i) { addLine(l, i === 0 ? "hi" : ""); }); }
    else if (cmd === "sudo" || cmd.indexOf("sudo ") === 0) { addLine("Nice try. This is a read-only portfolio.", "dim"); }
    else { addLine("command not found: " + cmd + ". Type help.", "dim"); }

    addLine("");
    out.scrollTop = out.scrollHeight;
  }

  ["whoami", "skills", "ctf", "education", "contact", "help", "clear"].forEach(function (name) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.addEventListener("click", function () { run(name); input.focus({ preventScroll: true }); });
    chipsBox.appendChild(b);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    if (v.trim()) { history.push(v); hIdx = history.length; }
    input.value = "";
    run(v);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      hIdx = Math.max(0, hIdx - 1);
      input.value = history[hIdx];
    } else if (e.key === "ArrowDown" && history.length) {
      e.preventDefault();
      hIdx = Math.min(history.length, hIdx + 1);
      input.value = history[hIdx] || "";
    }
  });

  // Start with a realistic session already on screen.
  addLine("Welcome. Type a command or tap one below. Try help.", "dim");
  addLine("");
  run("whoami");

  /* ---------- Skills tabs ---------- */
  var tabsEl = $("skillTabs");
  var listEl = $("skillList");
  var tabNames = ["All"].concat(SKILLS.map(function (s) { return s.cat; }));
  var activeTab = "All";

  function renderSkills() {
    listEl.textContent = "";
    SKILLS.forEach(function (group) {
      if (activeTab !== "All" && activeTab !== group.cat) return;
      group.items.forEach(function (name) {
        var li = document.createElement("li");
        var small = document.createElement("small");
        small.textContent = group.cat;
        li.appendChild(small);
        li.appendChild(document.createTextNode(name));
        listEl.appendChild(li);
      });
    });
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      b.setAttribute("aria-selected", b.dataset.tab === activeTab ? "true" : "false");
    });
  }

  tabNames.forEach(function (name) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.tab = name;
    b.textContent = name;
    b.addEventListener("click", function () { activeTab = name; renderSkills(); });
    tabsEl.appendChild(b);
  });
  renderSkills();

  /* ---------- Copy buttons ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { }
    document.body.removeChild(ta);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".copy"), function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.dataset.copy;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = old; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else { fallbackCopy(text); done(); }
    });
  });
})();
>>>>>>> 5d19b6a61c16e6358489c40b9ee1012033981bb3
