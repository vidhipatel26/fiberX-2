const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("nav-open");
  toggle.classList.toggle("open");
});

const slides = document.querySelectorAll(".banner-slider .slide");
const caption = document.querySelector(".caption-text");
const prevBtn = document.querySelector(".slider-btn--prev");
const nextBtn = document.querySelector(".slider-btn--next");
let currentSlide = 0;
let sliderTimer;

const updateSlide = (target) => {
  if (!slides.length) return;
  slides[currentSlide].classList.remove("slide--active");
  currentSlide = (target + slides.length) % slides.length;
  slides[currentSlide].classList.add("slide--active");
  if (caption) {
    caption.textContent =
      slides[currentSlide].dataset.caption || "FiberX solar expertise";
  }
};

const startAutoSlide = () => {
  sliderTimer = setInterval(() => {
    updateSlide(currentSlide + 1);
  }, 6000);
};

if (slides.length) {
  startAutoSlide();
  prevBtn?.addEventListener("click", () => {
    clearInterval(sliderTimer);
    updateSlide(currentSlide - 1);
    startAutoSlide();
  });
  nextBtn?.addEventListener("click", () => {
    clearInterval(sliderTimer);
    updateSlide(currentSlide + 1);
    startAutoSlide();
  });
}

document.querySelectorAll("[data-scroll-top]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

const header = document.querySelector(".primary-header");
const scrollLinks = document.querySelectorAll("a[href^='#']");

const clearHash = () => {
  const base = window.location.pathname + window.location.search;
  window.history.replaceState(null, "", base);
};

const smoothScrollTo = (targetY, duration = 200) => {
  const startY = window.scrollY;
  const distance = targetY - startY;
  let startTime = null;

  const ease = (t) => 0.5 - Math.cos(Math.PI * t) / 2;

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = ease(progress);
    window.scrollTo(0, startY + distance * eased);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

scrollLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetSelector = link.getAttribute("href");
    if (!targetSelector || targetSelector === "#") return;
    const target = document.querySelector(targetSelector);
    if (!target) return;
    event.preventDefault();
    const headerHeight = header?.offsetHeight || 0;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - headerHeight;
    smoothScrollTo(targetPosition);
    if (link.closest(".primary-nav")) {
      nav.classList.remove("nav-open");
      toggle.classList.remove("open");
    }
    setTimeout(clearHash, 200);
  });
});

