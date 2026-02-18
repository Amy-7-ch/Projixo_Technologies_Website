// ==================== EmailJS Configuration ====================
// ⚠️ IMPORTANT: Replace these with your actual EmailJS credentials
const EMAILJS_PUBLIC_KEY = "BsYAZPT_6cBSEv3GR"; // ← Replace with your EmailJS Public Key
const EMAILJS_SERVICE_ID = "service_9at9bek"; // ← Replace with your EmailJS Service ID
const EMAILJS_TEMPLATE_USER = "template_zoequ65"; // ← Replace with your Client Thank You Template ID
const EMAILJS_TEMPLATE_ADMIN = "template_wj8qbqf"; // ← Replace with your Admin Notification Template ID

// ==================== Initialize EmailJS ====================
(function () {
  emailjs.init(EMAILJS_PUBLIC_KEY);
})();

// ==================== DOM Elements ====================
const loader = document.getElementById("loader");
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const projectForm = document.getElementById("projectForm");
const submitBtn = document.getElementById("submitBtn");
const successModal = document.getElementById("successModal");
const errorModal = document.getElementById("errorModal");
const faqItems = document.querySelectorAll(".faq-item");
const animateOnScroll = document.querySelectorAll(".animate-on-scroll");
const statNumbers = document.querySelectorAll(".stat-number");
const particlesContainer = document.getElementById("particles");
const testimonialsTrack = document.getElementById("testimonialsTrack");
const indicators = document.querySelectorAll(".indicator");

// ==================== Loader ====================
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.classList.remove("loading");
    initAnimations();
  }, 2500);
});

// ==================== Particles Animation ====================
function createParticles() {
  const colors = ["#00d4ff", "#7c3aed", "#ff00aa", "#06ffa5"];

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 20;

    particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: -${delay}s;
            box-shadow: 0 0 ${size * 2}px ${color};
        `;

    particlesContainer.appendChild(particle);
  }
}

createParticles();

// ==================== Navbar Scroll Effect ====================
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  // Navbar background
  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Scroll progress
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (currentScroll / docHeight) * 100;
  scrollProgress.style.width = scrollPercent + "%";

  // Back to top button
  if (currentScroll > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }

  lastScroll = currentScroll;
});

// ==================== Mobile Navigation ====================
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
  document.body.style.overflow = navMenu.classList.contains("active")
    ? "hidden"
    : "";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.style.overflow = "";
  });
});

// ==================== Active Nav Link on Scroll ====================
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + sectionId) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveNav);

// ==================== Back to Top ====================
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ==================== Scroll Animations ====================
function initAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Animate stat numbers
        if (entry.target.querySelector(".stat-number")) {
          animateStatNumbers();
        }
      }
    });
  }, observerOptions);

  animateOnScroll.forEach((element) => {
    observer.observe(element);
  });
}

// ==================== Stat Counter Animation ====================
let statsAnimated = false;

function animateStatNumbers() {
  if (statsAnimated) return;
  statsAnimated = true;

  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-count"));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const counter = setInterval(() => {
      current += step;
      if (current >= target) {
        stat.textContent =
          target +
          (stat
            .closest(".stat-item")
            .querySelector(".stat-label")
            .textContent.includes("%")
            ? ""
            : "+");
        clearInterval(counter);
      } else {
        stat.textContent = Math.floor(current);
      }
    }, 16);
  });
}

// ==================== FAQ Accordion ====================
faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // Close all items
    faqItems.forEach((faq) => {
      faq.classList.remove("active");
    });

    // Open clicked item if it wasn't active
    if (!isActive) {
      item.classList.add("active");
    }
  });
});

// ==================== Testimonials Carousel ====================
let currentTestimonial = 0;
const totalTestimonials = 3;

// Update indicators based on scroll position
function updateIndicators() {
  const trackWidth = testimonialsTrack.scrollWidth / 2; // Divided by 2 because we have duplicates
  const cardWidth = 430; // Approximate card width + gap

  // Calculate current position based on animation
  const computedStyle = window.getComputedStyle(testimonialsTrack);
  const matrix = new DOMMatrix(computedStyle.transform);
  const currentX = Math.abs(matrix.m41);

  // Determine which testimonial is currently in view
  const index =
    Math.floor((currentX % trackWidth) / cardWidth) % totalTestimonials;

  indicators.forEach((indicator, i) => {
    indicator.classList.toggle("active", i === index);
  });
}

// Click on indicators to jump to specific testimonial
indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    const cardWidth = 430;
    const targetPosition = index * cardWidth;

    // Pause animation and set position
    testimonialsTrack.style.animationPlayState = "paused";
    testimonialsTrack.style.transform = `translateX(-${targetPosition}px)`;

    // Update active indicator
    indicators.forEach((ind) => ind.classList.remove("active"));
    indicator.classList.add("active");

    // Resume animation after a short delay
    setTimeout(() => {
      testimonialsTrack.style.animationPlayState = "running";
    }, 3000);
  });
});

// Auto-update indicators
setInterval(updateIndicators, 1000);

// ==================== Form Validation ====================
function validateForm() {
  let isValid = true;
  const fields = [
    { id: "fullName", message: "Please enter your full name" },
    { id: "contactNumber", message: "Please enter a valid contact number" },
    { id: "email", message: "Please enter a valid email address" },
    { id: "organization", message: "Please enter your organization" },
    { id: "projectTitle", message: "Please enter your project title" },
    { id: "projectDescription", message: "Please describe your project" },
  ];

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const formGroup = input.closest(".form-group");
    const errorMessage = formGroup.querySelector(".error-message");

    formGroup.classList.remove("error");

    if (!input.value.trim()) {
      formGroup.classList.add("error");
      errorMessage.textContent = field.message;
      isValid = false;
    }

    // Email validation
    if (field.id === "email" && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        formGroup.classList.add("error");
        errorMessage.textContent = "Please enter a valid email address";
        isValid = false;
      }
    }

    // Phone validation
    if (field.id === "contactNumber" && input.value.trim()) {
      const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
      if (!phoneRegex.test(input.value)) {
        formGroup.classList.add("error");
        errorMessage.textContent = "Please enter a valid contact number";
        isValid = false;
      }
    }
  });

  return isValid;
}

// ==================== Form Submission with EmailJS ====================
projectForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  // Show loading state
  submitBtn.classList.add("loading");
  submitBtn.disabled = true;

  // Collect form data
  const formData = {
    fullName: document.getElementById("fullName").value,
    contactNumber: document.getElementById("contactNumber").value,
    email: document.getElementById("email").value,
    organization: document.getElementById("organization").value,
    projectTitle: document.getElementById("projectTitle").value,
    projectDescription: document.getElementById("projectDescription").value,
    modifications:
      document.getElementById("modifications").value || "None specified",
    comments: document.getElementById("comments").value || "None",
  };

  try {
    // Send notification email to admin (YOU)
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ADMIN, {
      client_name: formData.fullName,
      client_email: formData.email,
      client_phone: formData.contactNumber,
      client_organization: formData.organization,
      project_title: formData.projectTitle,
      project_description: formData.projectDescription,
      modifications: formData.modifications,
      comments: formData.comments,
      submission_time: new Date().toLocaleString("en-IN", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }),
    });

    // Send thank you email to client
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_USER, {
      client_name: formData.fullName,
      client_email: formData.email,
      client_phone: formData.contactNumber,
      client_organization: formData.organization,
      project_title: formData.projectTitle,
      project_description: formData.projectDescription,
      modifications: formData.modifications,
      comments: formData.comments,
      submission_time: new Date().toLocaleString("en-IN", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }),
    });

    // Show success modal
    successModal.classList.add("active");

    // Reset form
    projectForm.reset();
  } catch (error) {
    console.error("EmailJS Error:", error);
    showErrorModal(
      error.text ||
        "There was an error submitting your request. Please try again or contact us directly.",
    );
  } finally {
    // Remove loading state
    submitBtn.classList.remove("loading");
    submitBtn.disabled = false;
  }
});

// ==================== Close Modal ====================
function closeModal() {
  successModal.classList.remove("active");
}

// Close modal on outside click
successModal.addEventListener("click", (e) => {
  if (e.target === successModal) {
    closeModal();
  }
});

// ==================== Error Modal Functions ====================
function showErrorModal(message) {
  const errorMessage = document.getElementById("errorMessage");
  if (errorMessage && message) {
    errorMessage.textContent = message;
  }
  if (errorModal) {
    errorModal.classList.add("active");
  }
}

function closeErrorModal() {
  if (errorModal) {
    errorModal.classList.remove("active");
  }
}

// Close error modal on outside click
if (errorModal) {
  errorModal.addEventListener("click", (e) => {
    if (e.target === errorModal) {
      closeErrorModal();
    }
  });
}

// Close modals on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (successModal && successModal.classList.contains("active")) {
      closeModal();
    }
    if (errorModal && errorModal.classList.contains("active")) {
      closeErrorModal();
    }
  }
});

// ==================== Smooth Scroll for Anchor Links ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ==================== Form Input Animations ====================
const formInputs = document.querySelectorAll(
  ".form-group input, .form-group textarea",
);

formInputs.forEach((input) => {
  input.addEventListener("focus", () => {
    input.closest(".form-group").classList.add("focused");
  });

  input.addEventListener("blur", () => {
    input.closest(".form-group").classList.remove("focused");
    if (input.value.trim()) {
      input.closest(".form-group").classList.remove("error");
    }
  });
});

// ==================== Tech Stack Hover Effects ====================
const techItems = document.querySelectorAll(".tech-item");

techItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "translateY(-8px) scale(1.02)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

// ==================== Project Card Tilt Effect ====================
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ==================== Service Cards Hover ====================
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.querySelector(".service-icon").style.transform =
      "scale(1.1) rotate(5deg)";
  });

  card.addEventListener("mouseleave", function () {
    this.querySelector(".service-icon").style.transform = "";
  });
});

// ==================== Founder Card Hover Effects ====================
const founderCards = document.querySelectorAll(".founder-card");

founderCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    const glow = card.querySelector(".founder-glow");
    if (glow) {
      glow.style.opacity = "0.4";
    }
  });

  card.addEventListener("mouseleave", () => {
    const glow = card.querySelector(".founder-glow");
    if (glow) {
      glow.style.opacity = "0";
    }
  });
});

// ==================== Intersection Observer for Staggered Animations ====================
const staggeredElements = document.querySelectorAll(
  ".services-grid .service-card, .projects-grid .project-card, .tech-grid .tech-item",
);

const staggerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, index * 100);
      }
    });
  },
  { threshold: 0.1 },
);

staggeredElements.forEach((element) => {
  staggerObserver.observe(element);
});

// ==================== Preload Critical Images ====================
function preloadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

preloadImages();

// ==================== Handle Founder Image Fallback ====================
document.querySelectorAll(".founder-img").forEach((img) => {
  img.addEventListener("error", function () {
    this.style.display = "none";
    const placeholder = this.nextElementSibling;
    if (placeholder && placeholder.classList.contains("image-placeholder")) {
      placeholder.style.display = "flex";
    }
  });

  img.addEventListener("load", function () {
    this.style.display = "block";
    const placeholder = this.nextElementSibling;
    if (placeholder && placeholder.classList.contains("image-placeholder")) {
      placeholder.style.display = "none";
    }
  });
});

// ==================== Keyboard Navigation ====================
document.addEventListener("keydown", (e) => {
  // Close mobile menu on Escape
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// ==================== Window Resize Handler ====================
let resizeTimeout;

window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Reset mobile menu on resize to desktop
    if (window.innerWidth > 992) {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
      document.body.style.overflow = "";
    }
  }, 250);
});

// ==================== Console Welcome Message ====================
console.log(
  "%c🚀 Welcome to Projixo!",
  "font-size: 24px; font-weight: bold; color: #00d4ff;",
);
console.log(
  "%cTurning Ideas into Industry-Ready Software Projects",
  "font-size: 14px; color: #7c3aed;",
);
console.log(
  "%cInterested in working with us? Visit our website or contact us!",
  "font-size: 12px; color: #888;",
);
