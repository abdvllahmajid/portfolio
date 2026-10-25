/* Abdullah Majid portfolio scripts */
const projects = [
  {
    title: "Talent Bridge (Job Portal)",
    desc: "A desktop job portal built in Core Java with a Swing interface and a MySQL database, made for the CSC241 Object Oriented Programming course with a teammate.",
    points: [
      "Three roles: Job Seekers apply with cover letters, Employers post jobs and review applicants, Admins manage users and see charts",
      "OOP in practice: abstract User class, inheritance, polymorphism, encapsulation, Singleton, and interfaces",
      "Custom Graphics2D interface with pie and bar charts, and JDBC with prepared statements",
    ],
    links: [{ text: "Read the project report (PDF)", url: "talent-bridge-report.pdf" }],
  },
  {
    title: "Green Bus Tracker, Sahiwal",
    desc: "A mobile app for Green Bus riders in Sahiwal that works without an internet connection. It is currently in development.",
    points: [
      "Covers Green Bus routes in Sahiwal and related trip info",
      "Works offline, so riders can check it anywhere",
      "Status: in development, more features on the way",
    ],
    links: [{ text: "Follow progress on GitHub", url: "https://github.com/abdvllahmajid" }],
  },
  {
    title: "This portfolio",
    desc: "A single-page personal site made with HTML, CSS, and JavaScript.",
    points: [
      "Dark and light themes",
      "Scroll progress bar and two small games",
      "Responsive layout and reduced-motion support",
    ],
    links: [{ text: "Source code", url: "https://github.com/abdvllahmajid" }],
  },
  {
    title: "Itemsfolio",
    desc: "My own local web store for Sahiwal, where people can browse products in a few categories.",
    points: ["Fashion and wearables", "Home decor", "Tech accessories"],
    links: [{ text: "Visit the store", url: "https://itemsfolio.ai.studio/" }],
  },
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Year */
$("#year").textContent = new Date().getFullYear();

/* Theme (remembers choice) */
const root = document.documentElement;
const themeBtn = $("#theme");
let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch (e) {}
const startDark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
function setTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeBtn.textContent = dark ? "☀️" : "🌙";
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {}
}
setTheme(startDark);
themeBtn.onclick = () => setTheme(root.dataset.theme !== "dark");

/* Mobile menu */
const links = $("#links"),
  menuBtn = $("#menuBtn");
menuBtn.onclick = () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
};
$$("#links a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  }),
);

/* Hero: typed Java code, then "run" it */
const codeLines = [
  `<span class="c">// Abdullah.java</span>`,
  `<span class="k">public class</span> <span class="t">Abdullah</span> {`,
  `  <span class="k">public static void</span> main(String[] args) {`,
  `    String role = <span class="s">"BSSE student"</span>;`,
  `    System.out.println(<span class="s">"Hello from " + role</span>);`,
  `  }`,
  `}`,
];
const typedEl = $("#typed"),
  outText = $("#outText");
const plain = codeLines.map((l) => l.replace(/<[^>]+>/g, ""));
function renderPartial(lineIdx, charIdx) {
  // show finished lines with colors, current line as plain text so tags never break
  let html = codeLines.slice(0, lineIdx).join("\n");
  if (lineIdx < codeLines.length) {
    html += (lineIdx ? "\n" : "") + plain[lineIdx].slice(0, charIdx).replace(/</g, "&lt;");
  }
  typedEl.innerHTML = html + '<span class="caret"></span>';
}
function typeOut(text, el, speed, done) {
  let i = 0;
  (function step() {
    el.textContent = text.slice(0, i++);
    if (i <= text.length) setTimeout(step, speed);
    else done && done();
  })();
}
function runHero() {
  if (reduce) {
    typedEl.innerHTML = codeLines.join("\n");
    outText.textContent = "Hello from BSSE student";
    return;
  }
  let l = 0,
    c = 0;
  (function tick() {
    renderPartial(l, c);
    if (l >= codeLines.length) {
      typedEl.innerHTML = codeLines.join("\n");
      setTimeout(
        () =>
          typeOut("javac Abdullah.java && java Abdullah", outText, 35, () =>
            setTimeout(() => {
              outText.textContent = "Hello from BSSE student";
            }, 500),
          ),
        400,
      );
      return;
    }
    if (c < plain[l].length) {
      c++;
      setTimeout(tick, 22);
    } else {
      l++;
      c = 0;
      setTimeout(tick, 120);
    }
  })();
}
runHero();

/* Scroll: progress bar, back-to-top, active link */
const bar = $("#progress"),
  topBtn = $("#top");
const sections = $$("main section");
const navLinks = $$("#links a");
function onScroll() {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  topBtn.classList.toggle("show", h.scrollTop > 600);
  let current = "";
  sections.forEach((s) => {
    if (h.scrollTop >= s.offsetTop - 140) current = s.id;
  });
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
topBtn.onclick = () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

/* Reveal headings and count up numbers */
function countUp(el) {
  const target = +el.dataset.count,
    suffix = el.dataset.suffix || "";
  if (reduce) {
    el.textContent = target + suffix;
    return;
  }
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const t = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n + suffix;
    if (n >= target) clearInterval(t);
  }, 30);
}
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      if (el.dataset.count) countUp(el);
      if (el.dataset.w) {
        el.style.setProperty("--w", el.dataset.w + "%");
        el.style.width = el.dataset.w + "%";
      }
      io.unobserve(el);
    });
  },
  { threshold: 0.25 },
);
$$(".reveal, [data-count], .bar i").forEach((el) => io.observe(el));

/* Project filters */
$$(".filter").forEach(
  (btn) =>
    (btn.onclick = () => {
      $$(".filter").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      const f = btn.dataset.f;
      $$(".card").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
    }),
);

/* Project modal */
const modal = $("#modal");
let lastFocus = null;
function openModal(i) {
  const p = projects[i];
  lastFocus = document.activeElement;
  $("#mTitle").textContent = p.title;
  $("#mDesc").textContent = p.desc;
  $("#mList").innerHTML = p.points.map((x) => `<li>${x}</li>`).join("");
  $("#mLinks").innerHTML = p.links
    .map(
      (l) => `<a class="btn primary" href="${l.url}" target="_blank" rel="noopener">${l.text}</a>`,
    )
    .join("");
  modal.classList.add("open");
  $("#mClose").focus();
}
function closeModal() {
  modal.classList.remove("open");
  lastFocus && lastFocus.focus();
}
$$(".card").forEach((c) => (c.onclick = () => openModal(+c.dataset.id)));
$("#mClose").onclick = closeModal;
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

/* ===== Sound (soft clicks, can be switched off) ===== */
let soundOn = true;
try {
  if (localStorage.getItem("sound") === "off") soundOn = false;
} catch (e) {}
const soundBtn = $("#sound");
function paintSound() {
  soundBtn.textContent = soundOn ? "🔊" : "🔇";
  soundBtn.setAttribute("aria-pressed", soundOn);
}
paintSound();
let ac;
function beep(freq = 520, dur = 0.05, vol = 0.04) {
  if (!soundOn) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + dur);
  } catch (e) {}
}
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  paintSound();
  try {
    localStorage.setItem("sound", soundOn ? "on" : "off");
  } catch (e) {}
  if (soundOn) beep(660);
});
document.addEventListener("click", (e) => {
  if (e.target.closest("#sound")) return;
  if (e.target.closest("button, a, .card")) beep();
});

/* ===== Custom cursor ring (mouse devices only) ===== */
if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const ring = $("#ring");
  let tx = 0,
    ty = 0,
    x = 0,
    y = 0;
  addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    ring.classList.add("on");
  });
  document.addEventListener("mouseleave", () => ring.classList.remove("on"));
  document.addEventListener("mouseover", (e) =>
    ring.classList.toggle("big", !!e.target.closest("a, button, .card, input, textarea")),
  );
  (function loop() {
    x += (tx - x) * 0.2;
    y += (ty - y) * 0.2;
    ring.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(loop);
  })();
}

/* ===== Game 1: Guess the Java output ===== */
const quiz = [
  { q: 'System.out.println(10 + 5 + "Java");', o: ["15Java", "105Java", "Java15", "Error"], a: 0 },
  { q: 'System.out.println("Java" + 10 + 5);', o: ["Java15", "Java105", "15Java", "Error"], a: 1 },
  { q: "int x = 5;\nx += 3 * 2;\nSystem.out.println(x);", o: ["16", "11", "8", "30"], a: 1 },
  { q: "System.out.println(7 / 2);", o: ["3.5", "4", "3", "3.0"], a: 2 },
  {
    q: 'String a = new String("hi");\nSystem.out.println(a == "hi");',
    o: ["true", "false", "hi", "Error"],
    a: 1,
  },
];
let qi = 0,
  qScore = 0,
  qBest = 0;
try {
  qBest = +localStorage.getItem("quizBest") || 0;
} catch (e) {}
$("#qBest").textContent = qBest;
function showQ() {
  const body = $("#quizBody"),
    item = quiz[qi];
  $("#qCount").textContent = `Question ${qi + 1} of ${quiz.length}`;
  body.innerHTML = "";
  const code = document.createElement("div");
  code.className = "qcode";
  code.textContent = item.q;
  body.appendChild(code);
  const opts = document.createElement("div");
  opts.className = "opts";
  body.appendChild(opts);
  item.o.forEach((t, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = t;
    b.onclick = () => {
      $$(".opt", opts).forEach((x) => (x.disabled = true));
      const ok = i === item.a;
      b.classList.add(ok ? "right" : "wrong");
      if (!ok) opts.children[item.a].classList.add("right");
      if (ok) {
        qScore++;
        beep(740, 0.08);
      } else beep(220, 0.15);
      const next = document.createElement("button");
      next.className = "btn primary";
      next.textContent = qi === quiz.length - 1 ? "See result" : "Next question";
      next.onclick = () => {
        qi++;
        qi < quiz.length ? showQ() : showResult();
      };
      body.appendChild(next);
    };
    opts.appendChild(b);
  });
}
function showResult() {
  if (qScore > qBest) {
    qBest = qScore;
    try {
      localStorage.setItem("quizBest", qBest);
    } catch (e) {}
    $("#qBest").textContent = qBest;
  }
  $("#qCount").textContent = "Finished";
  const msg =
    qScore === quiz.length
      ? "Perfect score. You think like the compiler."
      : qScore >= 3
        ? "Nice work. Check the ones you missed."
        : "Good try. Run these in your IDE to see why.";
  $("#quizBody").innerHTML =
    `<div class="qcode">You scored ${qScore} out of ${quiz.length}.\n${msg}</div>`;
  const again = document.createElement("button");
  again.className = "btn primary";
  again.textContent = "Play again";
  again.onclick = () => {
    qi = 0;
    qScore = 0;
    showQ();
  };
  $("#quizBody").appendChild(again);
}
showQ();

/* ===== Game 2: Snake ===== */
(function () {
  const cv = $("#snake"),
    ctx = cv.getContext("2d"),
    N = 15,
    S = 20;
  let snake,
    dir,
    nextDir,
    food,
    score,
    timer = null,
    best = 0;
  try {
    best = +localStorage.getItem("snakeBest") || 0;
  } catch (e) {}
  $("#sBest").textContent = best;
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  function placeFood() {
    do {
      food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
    } while (snake.some((s) => s.x === food.x && s.y === food.y));
  }
  function draw(msg) {
    ctx.fillStyle = css("--code-bg");
    ctx.fillRect(0, 0, 300, 300);
    if (snake) {
      ctx.fillStyle = css("--accent");
      ctx.fillRect(food.x * S + 3, food.y * S + 3, S - 6, S - 6);
      snake.forEach((s, i) => {
        ctx.fillStyle = i ? css("--teal") : css("--code-ink");
        ctx.fillRect(s.x * S + 1, s.y * S + 1, S - 2, S - 2);
      });
    }
    if (msg) {
      ctx.fillStyle = "rgba(0,0,0,.55)";
      ctx.fillRect(0, 120, 300, 60);
      ctx.fillStyle = "#fff";
      ctx.font = "600 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(msg, 150, 156);
    }
  }
  function end() {
    clearInterval(timer);
    timer = null;
    beep(160, 0.3);
    if (score > best) {
      best = score;
      try {
        localStorage.setItem("snakeBest", best);
      } catch (e) {}
      $("#sBest").textContent = best;
    }
    draw("Game over. Score " + score);
    $("#sStart").textContent = "Play again";
  }
  function step() {
    dir = nextDir;
    const h = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (h.x < 0 || h.y < 0 || h.x >= N || h.y >= N || snake.some((s) => s.x === h.x && s.y === h.y))
      return end();
    snake.unshift(h);
    if (h.x === food.x && h.y === food.y) {
      score++;
      $("#sScore").textContent = score;
      beep(880, 0.04);
      placeFood();
    } else snake.pop();
    draw();
  }
  function start() {
    snake = [
      { x: 7, y: 7 },
      { x: 6, y: 7 },
    ];
    dir = nextDir = { x: 1, y: 0 };
    score = 0;
    $("#sScore").textContent = 0;
    placeFood();
    draw();
    clearInterval(timer);
    timer = setInterval(step, 130);
    $("#sStart").textContent = "Restart";
  }
  function turn(d) {
    const m = { u: { x: 0, y: -1 }, d: { x: 0, y: 1 }, l: { x: -1, y: 0 }, r: { x: 1, y: 0 } }[d];
    if (!timer || (m.x === -dir.x && m.y === -dir.y)) return;
    nextDir = m;
  }
  $("#sStart").onclick = start;
  $$(".pad button").forEach((b) => b.addEventListener("click", () => turn(b.dataset.d)));
  addEventListener("keydown", (e) => {
    const k = {
      ArrowUp: "u",
      w: "u",
      ArrowDown: "d",
      s: "d",
      ArrowLeft: "l",
      a: "l",
      ArrowRight: "r",
      d: "r",
    }[e.key];
    if (k && timer) {
      e.preventDefault();
      turn(k);
    }
  });
  let sx, sy;
  cv.addEventListener(
    "touchstart",
    (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    },
    { passive: true },
  );
  cv.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - sx,
        dy = e.changedTouches[0].clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
      turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "r" : "l") : dy > 0 ? "d" : "u");
    },
    { passive: true },
  );
  draw("Press Start");
})();

/* Contact form: opens the visitor's email app (no server needed) */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value.trim(),
    msg = $("#msg").value.trim();
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(msg + "\n\n" + name);
  location.href = `mailto:dev.abdullahmajid@gmail.com?subject=${subject}&body=${body}`; // EDIT: your email
});