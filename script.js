const whatsappNumber = "5511988929691";
const whatsappMessage = "Olá, Menezes Paisagem Design. Gostaria de solicitar um orçamento para transformar meu espaço externo.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
const leafLayer = document.querySelector("[data-leaves]");

if (leafLayer) {
  const leafCount = window.matchMedia("(max-width: 760px)").matches ? 14 : 24;

  for (let index = 0; index < leafCount; index += 1) {
    const leaf = document.createElement("span");
    const size = 12 + Math.random() * 22;
    const left = Math.random() * 100;
    const drift = -90 + Math.random() * 180;
    const duration = 10 + Math.random() * 12;
    const delay = Math.random() * -18;
    const spin = 240 + Math.random() * 520;
    const opacity = 0.18 + Math.random() * 0.34;
    const rotate = -40 + Math.random() * 80;

    leaf.className = "leaf";
    leaf.style.setProperty("--size", `${size}px`);
    leaf.style.setProperty("--left", `${left}%`);
    leaf.style.setProperty("--drift", `${drift}px`);
    leaf.style.setProperty("--duration", `${duration}s`);
    leaf.style.setProperty("--delay", `${delay}s`);
    leaf.style.setProperty("--spin", `${spin}deg`);
    leaf.style.setProperty("--opacity", opacity.toFixed(2));
    leaf.style.setProperty("--rotate", `${rotate}deg`);
    leafLayer.appendChild(leaf);
  }
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const header = document.querySelector("[data-header]");
const progress = document.querySelector("[data-progress]");
const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  if (progress) {
    progress.style.width = `${percentage}%`;
  }
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  const closeNav = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));

  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.35 }
  );

  document.querySelectorAll("video[data-autoplay]").forEach((video) => {
    videoObserver.observe(video);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  document.querySelectorAll("video[data-autoplay]").forEach((video) => {
    video.play().catch(() => {});
  });
}
