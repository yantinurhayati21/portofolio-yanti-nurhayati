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
