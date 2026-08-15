// 🌐 Responsive Navigation + Smooth Scroll + Reveal Animation
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.getElementById("nav-links");
  const sections = document.querySelectorAll("section");

  // 1️⃣ Hamburger Menu
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("is-open");
    document.body.style.overflow = navLinks.classList.contains("active")
      ? "hidden"
      : "auto";
  });

  // Close nav on click
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.classList.remove("is-open");
      document.body.style.overflow = "auto";
    });
  });

  // 2️⃣ Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 60,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // 3️⃣ Reveal on Scroll
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top;
      if (top < triggerBottom) section.classList.add("show");
    });
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});
