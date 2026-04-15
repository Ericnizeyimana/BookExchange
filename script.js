const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const yearEl = document.querySelectorAll("#year");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const savedTheme = localStorage.getItem("rsbe-theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
}

const updateThemeButton = () => {
  if (!themeToggle) {
    return;
  }
  themeToggle.textContent = body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
};

updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    localStorage.setItem("rsbe-theme", body.classList.contains("dark-mode") ? "dark" : "light");
    updateThemeButton();
  });
}

yearEl.forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const clockEl = document.getElementById("clock");
const greetingEl = document.getElementById("greeting");

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const greeting =
    hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";

  if (clockEl) {
    clockEl.textContent = `${hours.toString().padStart(2, "0")}:${minutes}`;
  }

  if (greetingEl) {
    greetingEl.textContent = greeting;
  }
}

updateClock();
setInterval(updateClock, 1000);

const slides = document.querySelectorAll(".slide");
const sliderButtons = document.querySelectorAll("[data-slide]");
let currentSlide = 0;

function showSlide(index) {
  if (!slides.length) {
    return;
  }

  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
  });
}

sliderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.getAttribute("data-slide");
    showSlide(direction === "next" ? currentSlide + 1 : currentSlide - 1);
  });
});

if (slides.length) {
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

const modalTriggers = document.querySelectorAll("[data-open-modal]");
const closeButtons = document.querySelectorAll(".modal-close");

modalTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modalId = trigger.getAttribute("data-open-modal");
    const modal = document.getElementById(modalId);

    if (modal) {
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    }
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const modal = button.closest(".modal");
    if (modal) {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.show").forEach((modal) => {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    });
  }
});

const contactForm = document.getElementById("contactForm");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [
      {
        input: document.getElementById("name"),
        message: "Please enter your full name.",
      },
      {
        input: document.getElementById("email"),
        message: "Please enter a valid email address.",
      },
      {
        input: document.getElementById("subject"),
        message: "Please enter a subject.",
      },
      {
        input: document.getElementById("message"),
        message: "Please enter your message.",
      },
    ];

    let hasError = false;

    fields.forEach(({ input, message }) => {
      const errorEl = input.parentElement.querySelector(".error-message");
      errorEl.textContent = "";

      if (!input.value.trim()) {
        errorEl.textContent = message;
        hasError = true;
      }

      if (input.id === "email" && input.value.trim() && !validateEmail(input.value.trim())) {
        errorEl.textContent = "Please enter a valid email address.";
        hasError = true;
      }
    });

    const feedback = document.getElementById("formFeedback");

    if (hasError) {
      feedback.textContent = "Please correct the highlighted fields and try again.";
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = "Your message has been validated successfully. In a live site, it would now be submitted.";
    feedback.className = "form-feedback success";
    contactForm.reset();
  });
}

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector("input[type='email']");
    const feedback = newsletterForm.querySelector(".form-feedback");

    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      feedback.textContent = "Please enter a valid email before subscribing.";
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = "Subscription successful. Thank you for joining our newsletter.";
    feedback.className = "form-feedback success";
    newsletterForm.reset();
  });
}
