// js/main.js

// 1. Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const header = document.querySelector(".header");
  const nav = document.querySelector(".navbar");
  const logo = document.querySelector(".logo");

  // Create hamburger button (only visible on mobile)
  const hamburger = document.createElement("button");
  hamburger.classList.add("hamburger");
  hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;
  header.querySelector(".container").insertBefore(hamburger, nav);

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
    body.classList.toggle("menu-open");
  });

  // Close menu when clicking a link
  document.querySelectorAll(".navbar a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      nav.classList.remove("active");
      body.classList.remove("menu-open");
    });
  });

  // 2. Smooth Scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = header.offsetHeight;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // 3. Sticky header + scroll effect
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Optional: hide header on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 200) {
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
    }

    lastScroll = currentScroll;
  });

  // 4. Fade-in sections on scroll (using Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // one-time animation
      }
    });
  }, observerOptions);

  // Observe main sections
  document
    .querySelectorAll(".hero, .features, .cta, .feature-card")
    .forEach((el) => {
      observer.observe(el);
    });
});
// js/main.js – Enhanced version

document.addEventListener("DOMContentLoaded", () => {
  // ... Keep all previous code (hamburger, smooth scroll, header scroll, observer fade-in) ...

  // 5. Featured Events Carousel (infinite loop style)
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.querySelector(".carousel-prev");
  const nextBtn = document.querySelector(".carousel-next");
  const cardWidth = 360 + 32; // card + margin
  let currentIndex = 0;
  const totalCards = document.querySelectorAll(".event-card").length / 2; // since duplicated

  function moveCarousel() {
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalCards;
    moveCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    moveCarousel();
  });

  // Auto-slide every 6 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalCards;
    moveCarousel();
  }, 6000);

  // 6. Countdown Timer (example: counts down to March 15, 2026)
  function countdown() {
    const targetDate = new Date("2026-03-15T09:00:00").getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      document.getElementById("countdown").innerHTML =
        "<h3>Event Started!</h3>";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days
      .toString()
      .padStart(2, "0");
    document.getElementById("hours").textContent = hours
      .toString()
      .padStart(2, "0");
    document.getElementById("minutes").textContent = minutes
      .toString()
      .padStart(2, "0");
    document.getElementById("seconds").textContent = seconds
      .toString()
      .padStart(2, "0");
  }

  setInterval(countdown, 1000);
  countdown(); // initial call

  // 7. Newsletter Form Validation (frontend only)
  const form = document.getElementById("newsletterForm");
  const message = document.getElementById("formMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.textContent = "Please enter a valid email address.";
      message.className = "form-message error";
      return;
    }

    // Simulate success (later connect to backend)
    message.textContent = "Thank you! You’re subscribed.";
    message.className = "form-message success";
    form.reset();
  });

  // 8. Back to Top Button
  const backToTop = document.createElement("div");
  backToTop.classList.add("back-to-top");
  backToTop.innerHTML = "&uarr;";
  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  // Auth Modal Logic
  const authModal = document.getElementById("authModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const formMessageModal = document.getElementById("formMessageModal");

  // Open modal functions
  function openModal(tab = "login") {
    authModal.classList.add("active");
    switchTab(tab);
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    authModal.classList.remove("active");
    document.body.style.overflow = "";
    formMessageModal.textContent = "";
    loginForm.reset();
    signupForm.reset();
  }

  // Tab switching
  function switchTab(tab) {
    const tabs = document.querySelectorAll(".tab-btn");
    const forms = document.querySelectorAll(".auth-form");
    const links = document.querySelectorAll(".switch-link");

    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    forms.forEach((f) => f.classList.toggle("active", f.id === tab + "Form"));

    // Also update active class on tab buttons
    tabs.forEach((t) => {
      if (t.dataset.tab === tab) t.classList.add("active");
      else t.classList.remove("active");
    });
  }

  // Event listeners
  document.querySelectorAll(".header-actions a").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (link.textContent.includes("Log In")) {
        openModal("login");
      } else if (link.textContent.includes("Get Started")) {
        openModal("signup");
      }
    });
  });

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  // Tab buttons
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Switch links inside forms
  document.querySelectorAll(".switch-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(link.dataset.tab);
    });
  });

  // Form submissions (frontend simulation)
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPassword").value;

    if (!email || !pass) {
      formMessageModal.textContent = "Please fill in all fields.";
      formMessageModal.className = "form-message error";
      return;
    }

    // Simulate success (later: send to backend)
    formMessageModal.textContent = "Logging in... Redirecting!";
    formMessageModal.className = "form-message success";
    setTimeout(() => {
      closeModal();
      alert("Logged in successfully! (Demo)");
    }, 1200);
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const pass = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirmPassword").value;

    if (!name || !email || !pass || !confirm) {
      formMessageModal.textContent = "Please complete all fields.";
      formMessageModal.className = "form-message error";
      return;
    }

    if (pass !== confirm) {
      formMessageModal.textContent = "Passwords do not match.";
      formMessageModal.className = "form-message error";
      return;
    }

    if (pass.length < 8) {
      formMessageModal.textContent = "Password must be at least 8 characters.";
      formMessageModal.className = "form-message error";
      return;
    }

    // Simulate success
    showMessage(
      formMessageModal,
      "Account created! Welcome to Enventify 🎉",
      "success",
    );
    setTimeout(() => {
      closeModal();
      window.location.href = "dashboard.html"; // ← Add this line
    }, 2200);
    showMessage(
      formMessageModal,
      "Logged in successfully! Redirecting...",
      "success",
    );
    ssetTimeout(() => {
      closeModal();
      window.location.href = "dashboard.html"; // ← Add this line
    }, 1800);
  });
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("createEventForm");
    const steps = document.querySelectorAll(".step-content");
    const progressFill = document.getElementById("progressFill");
    const stepIndicators = document.querySelectorAll(".step");
    const nextBtns = document.querySelectorAll(".next-btn");
    const prevBtns = document.querySelectorAll(".prev-btn");
    let currentStep = 1;

    // Update UI for current step
    function goToStep(step) {
      currentStep = step;
      steps.forEach((s, i) => s.classList.toggle("active", i + 1 === step));
      stepIndicators.forEach((ind, i) =>
        ind.classList.toggle("active", i + 1 <= step),
      );
      progressFill.style.width = `${(step / steps.length) * 100}%`;
    }

    // Basic validation (expand as needed)
    function validateStep(step) {
      const current = document.getElementById(`step${step}`);
      const required = current.querySelectorAll("[required]");
      let valid = true;

      required.forEach((field) => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = "#dc3545";
        } else {
          field.style.borderColor = "#ced4da";
        }
      });

      // Extra checks (e.g. end date > start date)
      if (step === 1) {
        const start = document.getElementById("startDate").value;
        const end = document.getElementById("endDate").value;
        if (start && end && new Date(end) <= new Date(start)) {
          valid = false;
          alert("End date must be after start date.");
        }
      }

      return valid;
    }

    // Next button
    nextBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (validateStep(currentStep)) {
          if (currentStep < steps.length) {
            goToStep(currentStep + 1);
          }
        } else {
          alert("Please fill in all required fields correctly.");
        }
      });
    });

    // Previous button
    prevBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (currentStep > 1) goToStep(currentStep - 1);
      });
    });

    // Dynamic ticket types (simple example – add one by default)
    const ticketContainer = document.getElementById("ticketTypesContainer");
    const addTicketBtn = document.getElementById("addTicketBtn");

    function addTicketType() {
      const index = ticketContainer.children.length + 1;
      const ticketHTML = `
      <div class="ticket-type">
        <h4>Ticket Type ${index}</h4>
        <div class="form-row">
          <div class="form-group half">
            <label>Name *</label>
            <input type="text" placeholder="e.g., General Admission, VIP" required>
          </div>
          <div class="form-group half">
            <label>Price (₹) *</label>
            <input type="number" min="0" placeholder="0 for free" required>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group half">
            <label>Quantity Available *</label>
            <input type="number" min="1" required>
          </div>
          <div class="form-group half">
            <label>Sales End Date</label>
            <input type="date">
          </div>
        </div>
      </div>
    `;
      ticketContainer.insertAdjacentHTML("beforeend", ticketHTML);
    }

    addTicketBtn.addEventListener("click", addTicketType);
    addTicketType(); // Start with one ticket type

    // Final submit (review step)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (validateStep(5)) {
        // In real app → collect all data and send to backend
        alert(
          "Event published successfully! (Demo mode – data would be saved now)",
        );
        // window.location.href = 'my-events.html'; // or dashboard
      }
    });

    // Optional: Show location field only for in-person/hybrid
    document.querySelector("select").addEventListener("change", (e) => {
      const locGroup = document.getElementById("locationGroup");
      if (e.target.value === "virtual") {
        locGroup.style.display = "none";
        document.getElementById("location").removeAttribute("required");
      } else {
        locGroup.style.display = "block";
        document.getElementById("location").setAttribute("required", "");
      }
    });
    // Pricing toggle (if on pricing.html)
    if (document.querySelector(".pricing-toggle")) {
      const toggles = document.querySelectorAll(".toggle-btn");
      const prices = document.querySelectorAll(".price");

      toggles.forEach((toggle) => {
        toggle.addEventListener("click", () => {
          toggles.forEach((t) => t.classList.remove("active"));
          toggle.classList.add("active");

          const period = toggle.dataset.period;
          prices.forEach((price) => {
            const amount = price.querySelector(".amount");
            amount.textContent = price.dataset[period];
          });
        });
      });
    }
    // Contact Form + FAQ Accordion
    document.addEventListener("DOMContentLoaded", () => {
      // Form submission (frontend simulation)
      const form = document.getElementById("contactForm");
      const messageEl = document.getElementById("formMessage");

      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();

          const name = document.getElementById("name").value.trim();
          const email = document.getElementById("email").value.trim();
          const subject = document.getElementById("subject").value;
          const msg = document.getElementById("message").value.trim();

          if (!name || !email || !subject || !msg) {
            messageEl.textContent = "Please fill in all required fields.";
            messageEl.className = "form-message error";
            return;
          }

          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            messageEl.textContent = "Please enter a valid email.";
            messageEl.className = "form-message error";
            return;
          }

          // Simulate send
          messageEl.textContent =
            "Thank you! Your message has been sent. We'll reply soon.";
          messageEl.className = "form-message success";
          form.reset();

          setTimeout(() => {
            messageEl.textContent = "";
          }, 5000);
        });
      }

      // FAQ Accordion
      document.querySelectorAll(".faq-question").forEach((btn) => {
        btn.addEventListener("click", () => {
          const answer = btn.nextElementSibling;
          answer.classList.toggle("active");
        });
      });
    });
  });
});
