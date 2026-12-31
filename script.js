/* ---------- Light / dark theme ---------- */
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");

function showTheme() {
  const dark = root.dataset.theme === "dark";
  toggle.setAttribute("aria-pressed", String(dark));
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0b1220" : "#eef4fb";
}
toggle.addEventListener("click", () => {
  if (root.dataset.theme === "dark") delete root.dataset.theme;
  else root.dataset.theme = "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme || "light");
  } catch {} // Private mode: the choice just lasts for this visit
  showTheme();
  dispatchEvent(new Event("themechange"));
});
showTheme();

/* ---------- Typing effect under the headline ---------- */
const TYPED = {
  en: ["Fullstack developer", "ASP.NET developer", "Golang & TypeScript developer", "QA-minded engineer"],
  id: ["Fullstack developer", "Developer ASP.NET", "Developer Golang & TypeScript", "Engineer berpola pikir QA"],
};

if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  // Screen readers keep the plain sentence; the moving words are only for the eye
  document.querySelector(".lead-text").classList.add("sr-only");
  const typed = document.createElement("span");
  typed.className = "typed";
  typed.setAttribute("aria-hidden", "true");
  document.querySelector(".lead").append(typed);

  let word = 0;
  let length = 0;
  let deleting = false;
  let timer;

  function type() {
    const words = TYPED[root.lang] || TYPED.en;
    const text = words[word];
    length += deleting ? -1 : 1;
    typed.textContent = text.slice(0, length);

    let wait = deleting ? 35 : 75;
    if (!deleting && length === text.length) {
      deleting = true;
      wait = 1900;
    } else if (deleting && length === 0) {
      deleting = false;
      word = (word + 1) % words.length;
      wait = 350;
    }
    timer = setTimeout(type, wait);
  }

  addEventListener("langchange", () => {
    clearTimeout(timer);
    word = length = 0;
    deleting = false;
    type();
  });
  timer = setTimeout(type, 1000); // Let the headline come in first
}

/* ---------- About tabs (click, or arrow keys / Home / End) ---------- */
const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectTab(tab, moveFocus) {
  tabs.forEach((t) => {
    const selected = t === tab;
    t.setAttribute("aria-selected", String(selected));
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
  });
  if (moveFocus) tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab, false));
  tab.addEventListener("keydown", (e) => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectTab(tabs[next], true);
  });
});

selectTab(tabs[0], false);

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -12% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ---------- Header background + current section ---------- */
const header = document.querySelector(".site-header");
const navLinks = [...header.querySelectorAll("nav a")];
const targets = navLinks.map((a) => document.querySelector(a.hash));

function onScroll() {
  header.classList.toggle("stuck", scrollY > 16);
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let current = -1;
  targets.forEach((t, i) => {
    if (t.getBoundingClientRect().top < innerHeight * 0.4) current = i;
  });
  if (atEnd) current = targets.length - 1;
  navLinks.forEach((a, i) => {
    if (i === current) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Pointer effects: only with a mouse, and only if motion is welcome ---------- */
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", (e) => {
    const box = hero.getBoundingClientRect();
    hero.style.setProperty("--x", e.clientX - box.left + "px");
    hero.style.setProperty("--y", e.clientY - box.top + "px");
    hero.classList.add("lit");
  });
  hero.addEventListener("pointerleave", () => hero.classList.remove("lit"));

  document.querySelectorAll(".plate").forEach((plate) => {
    plate.addEventListener("pointermove", (e) => {
      const box = plate.getBoundingClientRect();
      plate.style.setProperty("--px", ((e.clientX - box.left) / box.width) * 2 - 1);
      plate.style.setProperty("--py", ((e.clientY - box.top) / box.height) * 2 - 1);
    });
    plate.addEventListener("pointerleave", () => {
      plate.style.setProperty("--px", 0);
      plate.style.setProperty("--py", 0);
    });
  });
}
