// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Sticky Navbar Shadow

window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");

  if (window.scrollY > 50) {
    header.style.boxShadow = "0 8px 25px rgba(0,0,0,.15)";
  } else {
    header.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
  }
});

// =========================
// Scroll Reveal Animation
// =========================

const revealElements = document.querySelectorAll(
  ".about-image, .about-content",
);

function revealOnScroll() {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;

    const revealTop = element.getBoundingClientRect().top;

    if (revealTop < windowHeight - 120) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// =========================
// Product Button Click
// =========================

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    alert("Thank you for choosing FreshFarm!");
  });
});

// =========================
// Feature Card Animation
// =========================

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-12px) scale(1.03)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// =========================
// Contact Form
// =========================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Thank you! Your message has been sent successfully.");

  form.reset();
});
