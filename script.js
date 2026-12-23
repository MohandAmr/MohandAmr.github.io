// ============================================================
//  1. SMALL HELPERS
// ============================================================
const $ = (selector, parent = document) => parent.querySelector(selector);
const isPhone = () => window.innerWidth <= 700;

// Turns special characters into safe text, so your words can't break the page.
const safe = (text) =>
  String(text ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const safeLink = (url) => (/^https?:\/\//i.test(url || "") ? safe(url) : "");

// localStorage = a small storage space in the visitor's own browser.
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem("myos_" + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("myos_" + key, JSON.stringify(value)); return true; }
    catch { return false; }
  },
};

// Turns a normal Spotify link into the address of its small player.
const spotifyPlayer = (link) => {
  const found = String(link || "").match(/(track|album|playlist)\/(\w+)/);
  return found ? `https://open.spotify.com/embed/${found[1]}/${found[2]}` : "";
};

const tags = (list) =>
  `<div class="tags">${list.map((t) => `<span>${safe(t)}</span>`).join("")}</div>`;

// ============================================================
//  2. THE APPS
//  Each app has: name, icon (symbol for its folder), size,
//  html() = what is inside, and start() = code to run when it opens.
//  To add an app, copy one and change it, then draw it in icons.js.
// ============================================================
const APPS = {
  about: {
    name: "About me", size: [520, 400], desktop: true,
    icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
    html: () => `
      <h3>${safe(ME.name)}</h3>
      <div class="muted">${safe(ME.role)}, ${safe(ME.location)}</div>
      ${ME.about.map((p) => `<p>${safe(p)}</p>`).join("")}
      <div class="row">
        <button class="btn" data-open="projects">See my projects</button>
        <button class="btn quiet" data-open="contact">Contact me</button>
      </div>`,
  },

  projects: {
    name: "Projects", size: [600, 460], desktop: true,
    icon: '<path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    html: () => ME.projects.map((p) => `
      <article class="project">
        <h3>${safe(p.name)}</h3>
        <p>${safe(p.text)}</p>
        ${tags(p.tags)}
        ${safeLink(p.link) ? `<a href="${safeLink(p.link)}" target="_blank" rel="noopener">Open ${safe(p.name)}</a>` : ""}
      </article>`).join(""),
  },

  skills: {
    name: "Skills", size: [460, 380], desktop: true,
    icon: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8Z"/>',
    html: () => Object.entries(ME.skills)
      .map(([group, list]) => `<h4>${safe(group)}</h4>${tags(list)}`).join(""),
  },

  experience: {
    name: "Experience", size: [560, 460], desktop: true,
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18"/>',
    html: () => ME.experience.map((j) => `
      <article class="project">
        <h3>${safe(j.title)}</h3>
        <div class="muted">${safe(j.place)}, ${safe(j.dates)}</div>
        ${j.text ? `<p>${safe(j.text)}</p>` : ""}
      </article>`).join("") + `<h3>Certificates</h3>` + ME.certificates.map((c) => `
      <p>${safeLink(c.link) ? `<a href="${safeLink(c.link)}" target="_blank" rel="noopener">${safe(c.name)}</a>` : safe(c.name)}<br>
      <span class="muted">${safe(c.from)}</span></p>`).join(""),
  },

  contact: {
    name: "Contact", size: [480, 510], desktop: true,
    icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 8 9 6 9-6"/>',
    html: () => `
      <h3>Say hello</h3>
      ${ME.email ? `
        <form>
          <label class="field">Subject <input name="subject" required></label>
          <label class="field">Message <textarea name="message" required></textarea></label>
          <div class="row"><button class="btn">Write in my email app</button></div>
        </form>
        <p class="muted">Or write to ${safe(ME.email)}</p>`
      : `<p class="muted">Add your email in config.js and a message form will appear here.</p>`}
      <div class="row">
        ${ME.github ? `<a class="btn quiet" href="https://github.com/${encodeURIComponent(ME.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        ${safeLink(ME.linkedin) ? `<a class="btn quiet" href="${safeLink(ME.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : ""}
        ${safeLink(ME.kaggle) ? `<a class="btn quiet" href="${safeLink(ME.kaggle)}" target="_blank" rel="noopener">Kaggle</a>` : ""}
      </div>`,
    start(box) {
      $("form", box)?.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(e.target);
        location.href = `mailto:${ME.email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(data.get("message"))}`;
      });
    },
  },

  cv: {
    hide: () => !ME.cv,
    name: "My CV", size: [640, 540], desktop: true, flush: () => !!ME.cv,
    icon: '<path d="M6 3h8l5 5v13H6Z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    html: () => ME.cv
      ? `<iframe class="frame" src="${safe(ME.cv)}" title="My CV"></iframe>
         <div class="status"><a href="${safe(ME.cv)}" download>Download CV</a></div>`
      : `<h3>No CV yet</h3><p class="muted">Put cv.pdf in the site folder, then write "cv.pdf" next to cv in config.js.</p>`,
  },

  github: {
    name: "GitHub", size: [680, 540], hide: () => !ME.github,
    icon: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    html: () => `<p class="muted">Loading GitHub...</p>`,
    async start(box) {
      try {
        // fetch() asks another website for data. This one needs no key.
        const ask = async (path) => {
          const reply = await fetch(`https://api.github.com/users/${encodeURIComponent(ME.github)}${path}`);
          if (!reply.ok) throw new Error(reply.status);
          return reply.json();
        };
        // Promise.all = ask both questions at the same time and wait for both answers
        const [user, all] = await Promise.all([ask(""), ask("/repos?sort=updated&per_page=100")]);
        // Hide copies of other people's projects, the special profile repository,
        // and the names listed in hideRepos in config.js
        const hidden = [user.login, ...(ME.hideRepos || [])].map((name) => name.toLowerCase());
        const repos = all.filter((r) => !r.fork && !hidden.includes(r.name.toLowerCase()));
        box.innerHTML = `
          <header class="gh-top">
            <img src="${safeLink(user.avatar_url)}" alt="" width="84" height="84">
            <div>
              <h3>${safe(user.name || user.login)}</h3>
              <div class="muted">@${safe(user.login)}</div>
              ${user.bio ? `<p>${safe(user.bio)}</p>` : ""}
              <div class="gh-numbers muted"><span>${user.followers} followers</span><span>${user.following} following</span><span>${user.public_repos} repos</span></div>
              <a class="gh-open" href="${safeLink(user.html_url)}" target="_blank" rel="noopener">Open in GitHub</a>
            </div>
          </header>
          <h4 class="gh-title">Repositories</h4>
          <div class="gh-grid">${repos.map((r) => `
            <a class="gh-card" href="${safeLink(r.html_url)}" target="_blank" rel="noopener">
              <strong>${safe(r.name)}</strong>
              <span class="gh-text">${safe(r.description || "No description")}</span>
              <span class="gh-info">${r.language ? `<span>${safe(r.language)}</span>` : ""}<span>★ ${r.stargazers_count}</span></span>
            </a>`).join("") || "<p>No public repositories yet.</p>"}</div>`;
      } catch {
        box.innerHTML = `<p>GitHub didn't answer. Try again later, or <a href="https://github.com/${encodeURIComponent(ME.github)}" target="_blank" rel="noopener">open the profile on GitHub</a>.</p>`;
      }
    },
  },

  music: {
    name: "Spotify", size: [680, 520], flush: () => true, hide: () => !spotifyPlayer(ME.playlist),
    icon: '<circle cx="7" cy="17" r="3"/><circle cx="18" cy="15" r="3"/><path d="M10 17V6l11-2v11"/>',
    action: () => `<a class="bar-link" href="${safeLink(ME.playlist)}" target="_blank" rel="noopener">Open Playlist</a>`,
    html: () => `<iframe class="frame clear" src="${spotifyPlayer(ME.playlist)}" title="Spotify playlist" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`,
  },

  terminal: {
    name: "Terminal", size: [560, 360], flush: () => true,
    icon: '<path d="m5 7 5 5-5 5M12 18h7"/>',
    html: () => `<div class="terminal"><div class="out" aria-live="polite"></div>
      <form><span aria-hidden="true">&gt;</span><input aria-label="Command" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div>`,
    start: startTerminal,
  },

  notes: {
    name: "Notes", size: [420, 360], flush: () => true,
    icon: '<path d="M5 3h14v12l-5 6H5Z"/><path d="M14 21v-6h5M8 8h8M8 12h5"/>',
    html: () => `<textarea class="notes" aria-label="Your note" placeholder="Write a note"></textarea>
      <div class="status">Saved only in this browser</div>`,
    start(box) {
      const area = $("textarea", box);
      area.value = store.get("note", "");
      area.addEventListener("input", () => {
        $(".status", box).textContent = store.set("note", area.value)
          ? "Saved only in this browser" : "This browser is blocking saved notes";
      });
    },
  },

  calculator: {
    name: "Calculator", size: [290, 420], flush: () => true,
    icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    html: () => `<div class="calc"><output>0</output>${
      ["C", "±", "%", "÷", 7, 8, 9, "×", 4, 5, 6, "−", 1, 2, 3, "+", 0, ".", "="]
        .map((k) => `<button data-key="${k}" class="${"÷×−+=".includes(k) ? "op" : ""} ${k === 0 ? "wide" : ""}">${k}</button>`).join("")
    }</div>`,
    start: startCalculator,
  },

  snake: {
    name: "Snake", size: [400, 510], flush: () => true,
    icon: '<path d="M4 18h9a3.500 3.500 0 0 0 0-7h-3a3.500 3.500 0 0 1 0-7h8"/><circle cx="19" cy="4" r="1"/>',
    html: () => `<div class="snake">
      <div class="row"><strong class="score">Score 0</strong><button class="btn play">Start game</button></div>
      <canvas width="340" height="340" aria-label="Snake game board"></canvas>
      <div class="muted">Arrow keys, or swipe on the board</div></div>`,
    start: startSnake,
  },

  settings: {
    name: "Settings", size: [500, 400],
    icon: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>',
    html: () => `
      <h4>Wallpaper</h4>
      <div class="walls">${["ocean", "ember", "aurora", "dusk", "lagoon", "forest", "night"].map((w) =>
        `<button data-pick="wall" data-value="${w}" data-wall="${w}"><i></i>${w[0].toUpperCase() + w.slice(1)}</button>`).join("")}</div>
      <h4>Accent colour</h4>
      <div class="accents">${[["Orange", "#e8714a"], ["Gold", "#e5ad3c"], ["Green", "#5fb984"], ["Blue", "#64a8e0"], ["Pink", "#e58bb0"]].map(([n, c]) =>
        `<button data-pick="accent" data-value="${c}" aria-label="${n}" style="background:${c}"></button>`).join("")}</div>`,
    start(box) {
      box.addEventListener("click", (e) => {
        const button = e.target.closest("[data-pick]");
        if (!button) return;
        settings[button.dataset.pick] = button.dataset.value;
        applySettings();
      });
      applySettings();
    },
  },
};

const visibleApps = Object.keys(APPS).filter((id) => !APPS[id].hide?.());
const picture = (drawing) =>
  `<span class="tile"><svg viewBox="0 0 100 100" aria-hidden="true">${drawing}</svg></span>`;
const tile = (id) => picture(ART[id]);
// On the desktop everything is a folder, except the CV, which is a PDF file.
const deskPicture = (id) => (id === "cv" ? tile(id) : picture(folder(APPS[id].icon)));

// ============================================================
//  3. WINDOWS: open, close, bring to front, drag
// ============================================================
let topLayer = 10;   // the highest z-index used so far
let openCount = 0;   // moves each new window a little, so they don't hide each other
const openWindows = {};

function openApp(id) {
  if (!openWindows[id]) openWindows[id] = makeWindow(id);
  openWindows[id].hidden = false;
  bringToFront(id);
}

function makeWindow(id) {
  const app = APPS[id];
  const win = document.createElement("section");
  win.className = "window";
  win.setAttribute("aria-label", app.name);
  win.innerHTML = `
    <div class="titlebar">
      <div class="lights">
        <button class="close" aria-label="Close" title="Close"></button>
        <button class="min" aria-label="Minimize" title="Minimize"></button>
        <button class="full" aria-label="Full size" title="Full size"></button>
      </div>
      <h2>${app.name}</h2>
      ${app.action?.() ?? ""}
    </div>
    <div class="content ${app.flush?.() ? "flush" : ""}">${app.html()}</div>`;

  const area = $("#desktop").getBoundingClientRect();
  const width = Math.min(app.size[0], area.width - 20);
  const height = Math.min(app.size[1], area.height - 110);
  const shift = (openCount++ % 6) * 28;
  win.style.width = width + "px";
  win.style.height = height + "px";
  win.style.left = Math.max(10, Math.min(130 + shift, area.width - width - 10)) + "px";
  win.style.top = Math.max(8, Math.min(24 + shift, area.height - height - 95)) + "px";

  win.addEventListener("pointerdown", () => bringToFront(id));
  $(".close", win).onclick = () => closeApp(id);
  $(".min", win).onclick = () => { win.hidden = true; focusNext(); };
  $(".full", win).onclick = () => win.classList.toggle("max");
  makeDraggable(win);

  $("#windows").append(win);
  app.start?.($(".content", win), win);
  return win;
}

function bringToFront(id) {
  const win = openWindows[id];
  if (!win || win.hidden) return;
  if (!win.classList.contains("active")) win.style.zIndex = ++topLayer;
  for (const other of Object.values(openWindows)) other.classList.toggle("active", other === win);
  $("#active-app").textContent = APPS[id].name;
  updateDock();
}

function closeApp(id) {
  openWindows[id].dispatchEvent(new Event("closed"));  // lets the game stop itself
  openWindows[id].remove();
  delete openWindows[id];
  focusNext();
}

// After closing a window, the next highest one becomes active.
function focusNext() {
  const next = Object.keys(openWindows)
    .filter((id) => !openWindows[id].hidden)
    .sort((a, b) => openWindows[b].style.zIndex - openWindows[a].style.zIndex)[0];
  if (next) return bringToFront(next);
  Object.values(openWindows).forEach((w) => w.classList.remove("active"));
  $("#active-app").textContent = "Desktop";
  updateDock();
}

function makeDraggable(win) {
  const bar = $(".titlebar", win);
  let start = null;

  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a") || isPhone() || win.classList.contains("max")) return;
    // Remember where the mouse and the window were at the start.
    start = { x: e.clientX, y: e.clientY, left: win.offsetLeft, top: win.offsetTop };
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener("pointermove", (e) => {
    if (!start) return;
    // New place = old place + how far the mouse moved, kept on the screen.
    const left = start.left + e.clientX - start.x;
    const top = start.top + e.clientY - start.y;
    win.style.left = Math.max(80 - win.offsetWidth, Math.min(left, innerWidth - 80)) + "px";
    win.style.top = Math.max(0, Math.min(top, innerHeight - 170)) + "px";
  });
  bar.addEventListener("pointerup", () => (start = null));
  bar.addEventListener("pointercancel", () => (start = null));
  bar.addEventListener("dblclick", (e) => {
    if (!e.target.closest("button, a") && !isPhone()) win.classList.toggle("max");
  });
}

// ============================================================
//  4. DESKTOP ICONS AND DOCK
// ============================================================
$("#icons").innerHTML = visibleApps.filter((id) => APPS[id].desktop)
  .map((id) => `<button class="desk-icon" data-open="${id}">${deskPicture(id)}${APPS[id].name}</button>`).join("");
$("#dock").innerHTML = visibleApps
  .map((id) => `<button data-open="${id}" aria-label="${APPS[id].name}">${tile(id)}<span class="label">${APPS[id].name}</span></button>`).join("");

// One click listener for every button that has data-open="..."
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-open]");
  if (!button) return;
  if ($("#search").open) $("#search").close();
  openApp(button.dataset.open);
});

function updateDock() {
  document.querySelectorAll("#dock button").forEach((b) =>
    b.classList.toggle("running", !!openWindows[b.dataset.open]));
}

// Icons near the mouse grow more than icons far away.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#dock").addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || isPhone() || calm) return;
  for (const b of $("#dock").children) {
    const middle = $("#dock").getBoundingClientRect().left + b.offsetLeft + b.offsetWidth / 2;
    const near = Math.max(0, 1 - Math.abs(e.clientX - middle) / 110);
    b.style.transform = `translateY(${-near * 5}px) scale(${1 + near * 0.22})`;
  }
});
$("#dock").addEventListener("pointerleave", () => {
  for (const b of $("#dock").children) b.style.transform = "";
});

// ============================================================
//  5. SETTINGS, CLOCK, CALENDAR
// ============================================================
const settings = { theme: "dark", wall: "ocean", accent: "#64a8e0", ...store.get("look", {}) };

function applySettings() {
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.wall = settings.wall;
  root.style.setProperty("--accent", settings.accent);
  $("#theme-btn").textContent = settings.theme === "dark" ? "Light mode" : "Dark mode";
  document.querySelectorAll("[data-pick]").forEach((b) =>
    b.setAttribute("aria-pressed", settings[b.dataset.pick] === b.dataset.value));
  store.set("look", settings);
}
$("#theme-btn").onclick = () => {
  settings.theme = settings.theme === "dark" ? "light" : "dark";
  applySettings();
};

let shownDay = "";
function tick() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("#bar-clock").textContent = time;
  $("#big-clock").textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  if (shownDay !== now.toDateString()) {
    shownDay = now.toDateString();
    $("#big-date").textContent = now.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" });
    drawCalendar(now);
  }
}

function drawCalendar(now) {
  const year = now.getFullYear(), month = now.getMonth();
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;   // week starts on Monday
  const days = new Date(year, month + 1, 0).getDate();          // day 0 = last day of this month
  let html = ["M", "T", "W", "T", "F", "S", "S"].map((d) => `<span class="day-name">${d}</span>`).join("");
  html += "<span></span>".repeat(blanks);
  for (let d = 1; d <= days; d++) html += `<span class="${d === now.getDate() ? "today" : ""}">${d}</span>`;
  $("#calendar").innerHTML = `<div class="cal-title">${now.toLocaleDateString("en", { month: "long", year: "numeric" })}</div><div class="cal-grid">${html}</div>`;
}

// ============================================================
//  6. SEARCH (Ctrl + K)
// ============================================================
function openSearch() {
  if ($("#search").open) return;
  $("#search-input").value = "";
  showResults();
  $("#search").showModal();
  $("#search-input").focus();
}
function showResults() {
  const words = $("#search-input").value.trim().toLowerCase();
  const items = [
    ...visibleApps.map((id) => ({ id, label: APPS[id].name })),
    ...ME.projects.map((p) => ({ id: "projects", label: p.name })),
  ].filter((item) => item.label.toLowerCase().includes(words)).slice(0, 6);
  $("#search-results").innerHTML = items
    .map((i) => `<button data-open="${i.id}">${tile(i.id)}${safe(i.label)}</button>`).join("")
    || "<p>Nothing found. Try another word.</p>";
}
$("#search-btn").onclick = openSearch;
$("#search-input").addEventListener("input", showResults);
$("#search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); $("#search-results button")?.click(); }
});
$("#search").addEventListener("click", (e) => { if (e.target.id === "search") e.target.close(); });
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
});

// ============================================================
//  7. TERMINAL
//  To add a command, add a line to "commands".
// ============================================================
function startTerminal(box) {
  const out = $(".out", box), input = $("input", box);
  const history = [];
  let place = 0;

  const print = (text, className = "") => {
    const line = document.createElement("pre");
    line.className = className;
    line.textContent = text;
    out.append(line);
  };
  const commands = {
    help: () => "Commands: " + Object.keys(commands).join(", "),
    about: () => `${ME.name}\n${ME.role}, ${ME.location}\n\n${ME.about.join("\n")}`,
    skills: () => Object.entries(ME.skills).map(([g, l]) => `${g}: ${l.join(", ")}`).join("\n"),
    projects: () => ME.projects.map((p) => `${p.name}: ${p.text}`).join("\n"),
    experience: () => ME.experience.map((j) => `${j.title}, ${j.place} (${j.dates})`).join("\n"),
    date: () => new Date().toString(),
    echo: (words) => words,
    open: (name) => {
      const id = name.toLowerCase();
      if (!visibleApps.includes(id)) return "Use: open <app>\nApps: " + visibleApps.join(", ");
      openApp(id);
      return "Opening " + APPS[id].name;
    },
    clear: () => { out.textContent = ""; },
  };

  print(`${ME.osName} terminal. Type help to see the commands.`);
  $("form", box).addEventListener("submit", (e) => {
    e.preventDefault();
    const line = input.value.trim();
    input.value = "";
    if (!line) return;
    history.push(line);
    place = history.length;
    print("> " + line, "cmd");
    const [name, ...rest] = line.split(/\s+/);
    const key = name.toLowerCase();
    const answer = Object.hasOwn(commands, key)
      ? commands[key](rest.join(" "))
      : `I don't know "${name}". Type help.`;
    if (answer) print(answer);
    $(".terminal", box).scrollTop = 1e6;
  });
  input.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    place = Math.max(0, Math.min(history.length, place + (e.key === "ArrowUp" ? -1 : 1)));
    input.value = history[place] ?? "";
  });
  $(".terminal", box).addEventListener("click", () => { if (!String(getSelection())) input.focus(); });
  setTimeout(() => input.focus());
}

// ============================================================
//  8. CALCULATOR
// ============================================================
function startCalculator(box) {
  const screen = $("output", box);
  let shown = "0", saved = null, sign = null, fresh = true;
  const math = { "+": (a, b) => a + b, "−": (a, b) => a - b, "×": (a, b) => a * b, "÷": (a, b) => a / b };
  const tidy = (n) => (Number.isFinite(n) ? String(Number(n.toPrecision(10))) : "Error");

  box.addEventListener("click", (e) => {
    const key = e.target.dataset.key;
    if (key === undefined) return;
    if (key === "C" || shown === "Error") { shown = "0"; saved = sign = null; fresh = true; }

    if (/^\d$/.test(key)) {
      if (fresh || shown === "0") shown = key;
      else if (shown.length < 12) shown += key;
      fresh = false;
    } else if (key === ".") {
      if (fresh) shown = "0.";
      else if (!shown.includes(".")) shown += ".";
      fresh = false;
    } else if (key === "±") shown = tidy(-Number(shown));
    else if (key === "%") shown = tidy(Number(shown) / 100);
    else if (key !== "C") {                       // + − × ÷ or =
      if (sign && !fresh) shown = tidy(math[sign](saved, Number(shown)));
      saved = Number(shown);
      sign = key === "=" ? null : key;
      fresh = true;
    }
    screen.textContent = shown;
  });
}

// ============================================================
//  9. SNAKE GAME
//  The board is 17 x 17 squares. The snake is a list of squares.
// ============================================================
function startSnake(box, win) {
  const SIZE = 17, CELL = 20;
  const canvas = $("canvas", box), pen = canvas.getContext("2d");
  const button = $(".play", box), score = $(".score", box);
  let snake, food, direction, turns, timer = null;

  const square = (s, color) => {
    pen.fillStyle = color;
    pen.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
  };
  const draw = () => {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    square(food, "#f0625a");
    snake.forEach((s, i) => square(s, i ? "#6fae58" : "#b5e29f"));
  };
  const placeFood = () => {
    do food = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) };
    while (snake.some((s) => s.x === food.x && s.y === food.y));
  };
  const reset = () => {
    snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    direction = { x: 1, y: 0 };
    turns = [];
    placeFood();
    score.textContent = "Score 0";
    draw();
  };
  const stop = () => { clearInterval(timer); timer = null; };

  const step = () => {
    if (win.hidden) return;                       // pause while minimized
    direction = turns.shift() || direction;
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    const ate = head.x === food.x && head.y === food.y;
    const body = ate ? snake : snake.slice(0, -1);
    const hit = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE
      || body.some((s) => s.x === head.x && s.y === head.y);
    if (hit) {
      stop();
      score.textContent = `Game over, score ${snake.length - 3}`;
      button.textContent = "Play again";
      return;
    }
    snake.unshift(head);                          // add a new head
    if (ate) placeFood(); else snake.pop();       // no food: remove the tail
    score.textContent = `Score ${snake.length - 3}`;
    draw();
  };

  const turn = (x, y) => {
    const last = turns.at(-1) || direction;
    if (last.x === -x && last.y === -y) return;   // can't turn straight back
    if (turns.length < 3) turns.push({ x, y });
  };
  const keys = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  const onKey = (e) => {
    if (!timer || !keys[e.key] || !win.classList.contains("active")) return;
    e.preventDefault();
    turn(...keys[e.key]);
  };
  document.addEventListener("keydown", onKey);

  let touch = null;
  canvas.addEventListener("pointerdown", (e) => (touch = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener("pointermove", (e) => {
    if (!touch) return;
    const dx = e.clientX - touch.x, dy = e.clientY - touch.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    Math.abs(dx) > Math.abs(dy) ? turn(Math.sign(dx), 0) : turn(0, Math.sign(dy));
    touch = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener("pointerup", () => (touch = null));

  button.onclick = () => {
    stop(); reset();
    button.textContent = "Restart";
    button.blur();
    timer = setInterval(step, 130);
  };
  win.addEventListener("closed", () => { stop(); document.removeEventListener("keydown", onKey); });
  reset();
}

// ============================================================
//  10. START EVERYTHING
// ============================================================
document.title = `${ME.name} | ${ME.osName}`;
$("#os-name").textContent = ME.osName;
$("#page-title").textContent = `${ME.name}, ${ME.role}`;
$("#hello").textContent = `Welcome to ${ME.name}'s desktop. Open an icon to look around.`;
if (spotifyPlayer(ME.spotify)) {
  $("#player").innerHTML = `<iframe src="${spotifyPlayer(ME.spotify)}" title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
}
applySettings();
tick();
setInterval(tick, 1000);
if (!isPhone()) openApp("about");
