/* =========================================================
   Diya P S Portfolio - script.js
   EDIT THE DATA ARRAYS (sections 1-5) to customise the site.
   ========================================================= */

/* ---------- 1. SKILLS DATA: level is 1 (beginner) to 5 ---------- */
const defaultSkills = {
  "Programming Languages": [["C", 2], ["Python", 2], ["Java", 1], ["JavaScript", 1]],
  "Web Development": [["HTML", 3], ["CSS", 2], ["JavaScript", 1]],
  "CS Fundamentals": [["Data Structures and Algorithms", 1], ["Object-Oriented Programming", 1], ["Database Management Systems", 1], ["Computer Networks", 1], ["Operating Systems", 1]],
  "Tools and Platforms": [["Git and GitHub", 1], ["VS Code", 3], ["MySQL", 1], ["Linux basics", 1]]
};
const levelNames = ["", "Beginner", "Learning", "Comfortable", "Confident", "Strong"];

/* ---------- 2. ACHIEVEMENTS DATA (ALL SAMPLES - replace with real ones) ---------- */
// Fields: category, title, text, date, link ("" if none)
const achievements = [
  { category: "Academic", title: "Semester result (sample)", text: "Describe your real semester result, rank or academic award here.", date: "Year 1, Sem 1", link: "" },
  { category: "Programming", title: "HackerRank practice (sample)", text: "Mention how many problems or badges you earned, once you earn them.", date: "2026", link: "https://www.hackerrank.com" },
  { category: "Project", title: "Personal portfolio website (sample)", text: "This website can be your first project achievement.", date: "2026", link: "" },
  { category: "Technical Event", title: "Workshop or hackathon (sample)", text: "Add the event name, what you did and what you learned.", date: "Add date", link: "" },
  { category: "Learning", title: "Online course (sample)", text: "Add an NPTEL, Coursera or similar course after completing it.", date: "Add date", link: "" },
  { category: "Leadership", title: "Volunteering (sample)", text: "Add a college event you helped organise or a peer session you led.", date: "Add date", link: "" }
];

/* ---------- 3. PROJECTS DATA ---------- */
// repo / demo: paste your real URLs. "#" shows a friendly notice instead.
const projects = [
  { title: "Personal Portfolio Website", icon: "</>", tech: ["HTML", "CSS", "JavaScript"], text: "A responsive site that presents my skills and journey.", more: "Practices layout, responsive design and DOM scripting.", repo: "#", demo: "#" },
  { title: "Simple Calculator", icon: "+ −", tech: ["HTML", "CSS", "JavaScript"], text: "A calculator for basic arithmetic.", more: "Practices functions, events and handling user input.", repo: "#", demo: "#" },
  { title: "Student Record System", icon: "[ ]", tech: ["Python"], text: "Add, search, update and delete student records.", more: "Practices lists, dictionaries, files and functions.", repo: "#", demo: "#" },
  { title: "To-Do List App", icon: "✓", tech: ["JavaScript"], text: "Add, complete and delete daily tasks.", more: "Practices arrays, DOM updates and events.", repo: "#", demo: "#" },
  { title: "Library Management System", icon: "DB", tech: ["Python", "MySQL"], text: "Track books and members with a database.", more: "Practices SQL tables, queries and Python connectors.", repo: "#", demo: "#" },
  { title: "Number Guessing Game", icon: "?", tech: ["Python"], text: "Guess the secret number in as few tries as you can.", more: "Practices loops, conditions and random numbers.", repo: "#", demo: "#" },
  { title: "Tic-Tac-Toe Game", icon: "X O", tech: ["HTML", "CSS", "JavaScript"], text: "Two-player game in the browser.", more: "Practices game logic, arrays and winning checks.", repo: "#", demo: "#" }
];

/* ---------- 4. CERTIFICATES DATA (samples) ---------- */
const certificates = [
  { title: "Programming Certificate (sample)", org: "Issuer name", date: "Add date" },
  { title: "Python Certificate (sample)", org: "Issuer name", date: "Add date" },
  { title: "Web Development Certificate (sample)", org: "Issuer name", date: "Add date" },
  { title: "Database Certificate (sample)", org: "Issuer name", date: "Add date" },
  { title: "Technical Workshop Certificate (sample)", org: "Issuer name", date: "Add date" },
  { title: "Online Course Completion (sample)", org: "Issuer name", date: "Add date" }
];

/* ---------- 5. TIMELINES (samples; edit freely) ---------- */
const activities = [
  { when: "Add date", title: "College workshop (sample)", text: "What you attended and learned." },
  { when: "Add date", title: "Technical seminar (sample)", text: "Topic and speaker." },
  { when: "Add date", title: "Coding bootcamp or hackathon (sample)", text: "Your role and result." },
  { when: "Add date", title: "Tech fest or department activity (sample)", text: "What you took part in." },
  { when: "Add date", title: "Volunteering / peer learning (sample)", text: "How you helped others." }
];
const education = [
  { when: "2026 – Present", title: "BCA, First Year", text: "Jain University Kochi (Bachelor of Computer Applications)." },
  { when: "Expected 2029", title: "Graduation", text: "Expected completion of the 3-year BCA. [Check your course length]" },
  { when: "Previous", title: "Higher Secondary / Class 12", text: "[Add your school, board, stream and year]" }
];

/* ---------- Small helper: build an element quickly ---------- */
function make(tag, className, html) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (html !== undefined) el.innerHTML = html;
  return el;
}
/* Shows text safely (stops user-typed text acting as HTML) */
function safe(text) {
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}

/* ---------- 6. SKILLS: render, change level, remove, add ---------- */
let skills = JSON.parse(JSON.stringify(defaultSkills));
try { // remember edits in this browser; ignore if storage is blocked
  const saved = localStorage.getItem("diya-skills");
  if (saved) skills = JSON.parse(saved);
} catch (e) {}

function saveSkills() {
  try { localStorage.setItem("diya-skills", JSON.stringify(skills)); } catch (e) {}
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = "";
  Object.keys(skills).forEach(group => {
    const card = make("article", "card", "<h3>" + group + "</h3>");
    skills[group].forEach((skill, i) => {
      const row = make("div", "skill",
        "<span>" + safe(skill[0]) + "</span><button class='x-btn' aria-label='Remove " + safe(skill[0]) + "'>×</button>");
      const bar = make("div", "skill-bar", "<div style='width:" + skill[1] * 20 + "%'></div>");
      bar.title = "Click to change level";
      const label = make("small", "", levelNames[skill[1]]);
      // click the bar: level goes up by 1, then back to 1
      bar.addEventListener("click", () => { skill[1] = skill[1] % 5 + 1; saveSkills(); renderSkills(); });
      // click ×: remove the skill
      row.querySelector("button").addEventListener("click", () => { skills[group].splice(i, 1); saveSkills(); renderSkills(); });
      card.append(row, bar, label);
    });
    // add-skill mini form
    const form = make("form", "add-skill", "<input type='text' placeholder='Add a skill' aria-label='Add a skill to " + group + "'><button class='btn btn-outline btn-small'>Add</button>");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.querySelector("input").value.trim();
      if (name) { skills[group].push([name, 1]); saveSkills(); renderSkills(); }
    });
    card.append(form);
    grid.append(card);
  });
}

/* ---------- 7. ACHIEVEMENTS with category filter ---------- */
const categories = ["All", "Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"];

function renderAchievements(filter) {
  const grid = document.getElementById("ach-grid");
  grid.innerHTML = "";
  achievements.filter(a => filter === "All" || a.category === filter).forEach(a => {
    const card = make("article", "card ach",
      "<span class='tag'>" + a.category + "</span><h3>" + a.title + "</h3><p>" + a.text + "</p>" +
      "<span class='date'>" + a.date + "</span><span class='sample'>Sample placeholder</span>");
    const proof = make("div", "proof", "Proof image placeholder (click to preview)");
    proof.setAttribute("role", "button"); proof.tabIndex = 0;
    proof.addEventListener("click", () => openPreview(a.title, a.text));
    proof.addEventListener("keydown", e => { if (e.key === "Enter") openPreview(a.title, a.text); });
    card.append(proof);
    if (a.link) { const l = make("a", "", "Related link"); l.href = a.link; l.target = "_blank"; l.rel = "noopener"; card.append(l); }
    grid.append(card);
  });
}
function buildFilters() {
  const box = document.getElementById("ach-filters");
  categories.forEach(cat => {
    const b = make("button", "filter" + (cat === "All" ? " active" : ""), cat);
    b.addEventListener("click", () => {
      box.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      renderAchievements(cat);
    });
    box.append(b);
  });
}

/* ---------- 8. PROJECTS (click a card to expand) ---------- */
function linkBtn(label, url, kind) {
  const a = make("a", "btn btn-small " + kind, label);
  a.href = url;
  if (url === "#") { // no real link yet
    a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); alert("Add your real " + label + " link in script.js first."); });
  } else { a.target = "_blank"; a.rel = "noopener"; a.addEventListener("click", e => e.stopPropagation()); }
  return a;
}
function renderProjects() {
  const grid = document.getElementById("project-grid");
  projects.forEach(p => {
    const card = make("article", "card project",
      "<div class='preview-img' role='img' aria-label='" + p.title + " preview placeholder'>" + safe(p.icon) + "</div>" +
      "<div class='project-body'><h3>" + p.title + "</h3><p>" + p.text + "</p>" +
      "<div class='techs'>" + p.tech.map(t => "<span>" + t + "</span>").join("") + "</div>" +
      "<p class='more'>" + p.more + "</p></div>");
    const btns = make("div", "btn-row");
    btns.append(linkBtn("GitHub", p.repo, "btn-outline"), linkBtn("Live Demo", p.demo, "btn-primary"));
    card.querySelector(".project-body").append(btns);
    card.addEventListener("click", () => card.classList.toggle("open"));
    grid.append(card);
  });
}

/* ---------- 9. CERTIFICATES + preview window ---------- */
const dialog = document.getElementById("preview");
function openPreview(title, text) {
  document.getElementById("preview-title").textContent = title;
  document.getElementById("preview-text").textContent = text;
  dialog.showModal();
}
function renderCerts() {
  const grid = document.getElementById("cert-grid");
  certificates.forEach(c => {
    const card = make("article", "card cert", "<h3>" + c.title + "</h3><p>" + c.org + " · " + c.date + "</p>");
    const b = make("button", "btn btn-outline btn-small", "View Certificate");
    b.addEventListener("click", () => openPreview(c.title, c.org + " · " + c.date));
    card.append(b);
    grid.append(card);
  });
}
document.getElementById("preview-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); }); // click outside closes

/* ---------- 10. TIMELINES ---------- */
function renderTimeline(id, items) {
  const list = document.getElementById(id);
  items.forEach(i => list.append(make("li", "", "<time>" + i.when + "</time><h3>" + i.title + "</h3><p>" + i.text + "</p>")));
}

/* ---------- 11. NAVIGATION: hamburger, active link, back-to-top ---------- */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
hamburger.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", open);
});
navMenu.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => {
  navMenu.classList.remove("open"); hamburger.setAttribute("aria-expanded", false);
}));

const sections = document.querySelectorAll("main section");
const backTop = document.getElementById("back-top");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  document.querySelectorAll(".nav-link").forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  backTop.classList.toggle("visible", window.scrollY > 500);
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- 12. SCROLL REVEAL ---------- */
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); revealer.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => revealer.observe(el));

/* ---------- 13. TYPING ANIMATION ---------- */
const phrases = ["BCA 1st-Year Student", "Curious Programmer", "Learning Something New Every Day"];
let p = 0, c = 0, deleting = false;
const typingEl = document.getElementById("typing");
function type() {
  const word = phrases[p];
  c += deleting ? -1 : 1;
  typingEl.textContent = word.slice(0, c);
  let delay = deleting ? 40 : 90;
  if (!deleting && c === word.length) { deleting = true; delay = 1500; }
  else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
  setTimeout(type, delay);
}

/* ---------- 14. DARK / LIGHT MODE ---------- */
const themeBtn = document.getElementById("theme-toggle");
function setTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  themeBtn.textContent = mode === "light" ? "☀️" : "🌙";
  try { localStorage.setItem("diya-theme", mode); } catch (e) {}
}
themeBtn.addEventListener("click", () => setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light"));

/* ---------- 15. CONTACT FORM VALIDATION (no server: nothing is sent) ---------- */
const form = document.getElementById("contact-form");
function setError(id, msg) { form.querySelector("[data-for='" + id + "']").textContent = msg; }
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim();
  const subject = form.subject.value.trim(), message = form.message.value.trim();
  let ok = true;
  setError("name", name.length < 2 ? "Enter your name (at least 2 letters)." : "");
  setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email, like name@example.com.");
  setError("subject", subject ? "" : "Enter a subject.");
  setError("message", message.length < 10 ? "Write at least 10 characters." : "");
  form.querySelectorAll(".error").forEach(x => { if (x.textContent) ok = false; });
  const status = document.getElementById("form-status");
  // Honest message: a real site would need a backend (or a service like Formspree) to send this.
  status.textContent = ok ? "Looks good! This demo site has no server, so nothing was sent. Please email me directly." : "";
  if (ok) form.reset();
});

/* ---------- START EVERYTHING ---------- */
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("diya-theme") || "dark"; } catch (e) {}
setTheme(savedTheme);
renderSkills(); buildFilters(); renderAchievements("All");
renderProjects(); renderCerts();
renderTimeline("activity-timeline", activities);
renderTimeline("education-timeline", education);
document.getElementById("year").textContent = new Date().getFullYear();
type();
window.dispatchEvent(new Event("scroll"));
