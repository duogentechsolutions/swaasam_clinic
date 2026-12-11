// ---- Clinic details: edit these ----
const CONFIG = {
  phoneNumber: "910000000000", // country code + number, digits only
  phoneDisplay: "+91 00000 00000",
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const isDesktop = () => window.innerWidth > 760;

$$(".js-phone").forEach((a) => { a.href = `tel:+${CONFIG.phoneNumber}`; a.textContent = CONFIG.phoneDisplay; });
$("#year").textContent = new Date().getFullYear();

/* ---------- Text splitting ---------- */
// Word mask reveal that keeps <em> styling
function splitWords(el) {
  el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  let i = 0;
  const wrap = (word, italic) =>
    `<span class="w" aria-hidden="true"><span style="--i:${i++}">${italic ? `<em>${word}</em>` : word}</span></span>`;
  const out = [];
  el.childNodes.forEach((node) => {
    const italic = node.nodeType === 1 && node.tagName === "EM";
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      out.push(/^\s+$/.test(part) ? " " : wrap(part, italic));
    });
  });
  el.innerHTML = out.join("");
}
$$(".reveal-words").forEach(splitWords);

// Scrubbed statement
const scrub = $("#scrub");
scrub.setAttribute("aria-label", scrub.textContent.trim());
scrub.innerHTML = scrub.textContent.trim().split(/\s+/).map((w) => `<span class="sw" aria-hidden="true">${w}</span>`).join(" ");
const scrubWords = $$(".sw", scrub);

// Footer wordmark letters
const footerWord = $(".footer-word");
footerWord.innerHTML = `<span class="footer-word-clip">${[..."Swaasam"]
  .map((c, i) => `<span class="ch" style="--i:${i}">${c}</span>`).join("")}<em class="ch" style="--i:7">.</em></span>`;

// Line-draw setup
$$(".draw path, .draw circle").forEach((p) => p.setAttribute("pathLength", "1"));
$$(".plate-art .dash, .fig .dash").forEach((p) => p.removeAttribute("pathLength"));

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
}
const scrollToTarget = (target) => {
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
};
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(id === "#top" ? 0 : target);
  });
});

/* ---------- Mobile menu ---------- */
const menu = $("#menu");
const menuBtn = $("#menuBtn");
function openMenu() {
  menu.classList.add("open"); menu.setAttribute("aria-hidden", "false");
  menuBtn.setAttribute("aria-expanded", "true"); $(".menu-label").textContent = "Close";
  document.body.classList.add("locked"); lenis && lenis.stop();
}
function closeMenu() {
  if (!menu.classList.contains("open")) return;
  menu.classList.remove("open"); menu.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false"); $(".menu-label").textContent = "Menu";
  document.body.classList.remove("locked"); lenis && lenis.start();
}
menuBtn.addEventListener("click", () => (menu.classList.contains("open") ? closeMenu() : openMenu()));
document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

/* ---------- Counters ---------- */
const counters = $$("[data-count]");
function runCount(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  const dur = 2200;
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 5))).toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
if (!reduceMotion) counters.forEach((el) => (el.textContent = "0"));

/* ---------- Reveal on view ---------- */
$$(".index li").forEach((li, i) => { li.classList.add("reveal-row"); li.style.setProperty("--d", `${(i % 10) * 0.05}s`); });

function startObservers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.matches("[data-count]") && !reduceMotion) runCount(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  $$(".reveal-words, .fade:not(.hero .fade), .index li, .footer-word, [data-count]").forEach((el) => io.observe(el));

  // Active nav link
  const links = $$("[data-nav]");
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "expertise", "facilities", "visit"].forEach((id) => navIO.observe($(`#${id}`)));
}

/* ---------- Pinned horizontal expertise ---------- */
const expertise = $("#expertise");
const track = $("#hTrack");
const hBar = $("#hBar");
let hDistance = 0;
function layoutHorizontal() {
  if (isDesktop() && !reduceMotion) {
    hDistance = track.scrollWidth - window.innerWidth;
    expertise.style.height = `${hDistance + window.innerHeight}px`;
  } else {
    hDistance = 0;
    expertise.style.height = "";
    track.style.transform = "";
  }
}

/* ---------- Scroll-driven frame ---------- */
const nav = $("#nav");
const stepsWrap = $("#steps");
const stepItems = $$(".steps li");
const figs = $$(".fig");
let lastY = 0;

function frame() {
  const y = window.scrollY;
  const vh = window.innerHeight;
  const vw = window.innerWidth;

  // Nav hides on scroll down, returns on scroll up
  if (!menu.classList.contains("open")) nav.classList.toggle("hide", y > vh && y > lastY + 2);
  if (y < lastY - 2) nav.classList.remove("hide");
  lastY = y;

  // Statement words light up as you read
  const sr = scrub.getBoundingClientRect();
  const sp = clamp((vh * 0.85 - sr.top) / (sr.height + vh * 0.35));
  const lit = Math.floor(sp * scrubWords.length);
  scrubWords.forEach((w, i) => w.classList.toggle("on", i < lit));

  // Horizontal track
  if (hDistance > 0) {
    const er = expertise.getBoundingClientRect();
    const hp = clamp(-er.top / (er.height - vh));
    track.style.transform = `translate3d(${-hp * hDistance}px,0,0)`;
    hBar.style.setProperty("--hp", hp);
  }

  // Draw figures when they enter view (either axis)
  figs.forEach((f) => {
    if (f.classList.contains("drawn")) return;
    const r = f.getBoundingClientRect();
    if (r.left < vw * 0.85 && r.top < vh * 0.85 && r.bottom > 0) f.classList.add("drawn");
  });

  // Journey line
  const jr = stepsWrap.getBoundingClientRect();
  const jp = clamp((vh * 0.75 - jr.top) / (vh * 0.5));
  stepsWrap.style.setProperty("--sp", jp);
  stepItems.forEach((li, i) => li.classList.toggle("lit", jp >= i / (stepItems.length - 1) - 0.001));
}

function loop(t) {
  lenis && lenis.raf(t);
  frame();
  requestAnimationFrame(loop);
}

/* ---------- Loader → page ---------- */
const loader = $("#loader");
const plate = $("#plate");
function enterPage() {
  document.body.classList.add("ready");
  setTimeout(() => plate.classList.add("drawn"), 700);
  setTimeout(() => $(".plate-art .draw").classList.add("breathe"), 3200);
  startObservers();
}

layoutHorizontal();
window.addEventListener("resize", () => { layoutHorizontal(); lenis && lenis.resize(); });
requestAnimationFrame(loop);

if (reduceMotion) {
  loader.remove();
  enterPage();
} else {
  document.body.classList.add("locked");
  lenis && lenis.stop();
  loader.classList.add("run");
  const num = $("#loaderNum");
  const bar = $("#loaderBar");
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const start = performance.now();
  const dur = 1800;
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    num.textContent = String(Math.round(e * 100)).padStart(3, "0");
    bar.style.transform = `scaleX(${e})`;
    if (p < 1) return requestAnimationFrame(tick);
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
      loader.classList.add("done");
      document.body.classList.remove("locked");
      lenis && lenis.start();
      layoutHorizontal();
      setTimeout(enterPage, 350);
      setTimeout(() => loader.remove(), 1400);
    });
  };
  requestAnimationFrame(tick);
}
