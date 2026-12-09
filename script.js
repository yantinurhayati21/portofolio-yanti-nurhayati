/* ---------- Mobile menu ---------- */
const sidemenu = document.getElementById("sidemenu");
const navToggle = document.getElementById("navToggle");

function setMenu(open) {
  sidemenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.firstElementChild.className = open ? "fas fa-times" : "fas fa-bars";
}
navToggle.addEventListener("click", () =>
  setMenu(!sidemenu.classList.contains("open"))
);
sidemenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => setMenu(false))
);

/* ---------- Navbar state + active link ---------- */
const navbar = document.getElementById("navbar");
const navLinks = [...sidemenu.querySelectorAll("a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  const pos = window.scrollY + 140;
  let current = 0;
  sections.forEach((s, i) => {
    if (s && s.offsetTop <= pos) current = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Tabs ---------- */
const tabLinks = document.querySelectorAll(".tab-links");
const tabContents = document.querySelectorAll(".tab-contents");
tabLinks.forEach((btn) =>
  btn.addEventListener("click", () => {
    tabLinks.forEach((b) => b.classList.remove("active-link"));
    tabContents.forEach((c) => c.classList.remove("active-tab"));
    btn.classList.add("active-link");
    document.getElementById(btn.dataset.tab).classList.add("active-tab");
  })
);

/* ---------- Typing effect ---------- */
const texts = ["Fullstack Developer", "ASP.NET Developer", "Golang & TypeScript Dev", "QA Minded Engineer"];
const typingEl = document.getElementById("typing-text");
let textIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = texts[textIndex];
  charIndex += deleting ? -1 : 1;
  typingEl.textContent = word.slice(0, charIndex);

  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1800;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    textIndex = (textIndex + 1) % texts.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
type();

/* ---------- Project filter ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const works = document.querySelectorAll(".work");
filterBtns.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    works.forEach((w) => {
      const show = f === "all" || w.dataset.cat === f;
      w.classList.toggle("hide", !show);
      if (show) w.classList.add("visible");
    });
  })
);

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

// Fallback: also reveal by position on scroll/resize, in case the observer
// does not fire (e.g. background tab, print preview, older browsers).
function revealInView() {
  const limit = window.innerHeight * 0.92;
  reveals.forEach((el) => {
    if (!el.classList.contains("visible") && el.getBoundingClientRect().top < limit) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", revealInView, { passive: true });
window.addEventListener("resize", revealInView);
revealInView();

/* ---------- Contact form (opens the visitor's email app) ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const subject = encodeURIComponent("Portfolio message from " + f.name.value);
  const body = encodeURIComponent(
    f.message.value + "\n\n" + f.name.value + " (" + f.email.value + ")"
  );
  window.location.href =
    "mailto:yantinurhayati051@gmail.com?subject=" + subject + "&body=" + body;
});

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
