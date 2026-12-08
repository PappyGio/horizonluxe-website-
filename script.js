/* HORIZONS LUXE TRAVELS — shared browser interactions */
"use strict";

const AGENCY_EMAIL = "horizonsluxetravels@gmail.com";

/* Set the footer year. */
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

/* Mobile menu: toggle and close after a link is selected. */
const menuButton = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".main-nav");

if (menuButton && mainNavigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNavigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNavigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

/* Subtle 3D tilt for package cards on desktop hover only. */
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canHover && !prefersReducedMotion) {
  document.querySelectorAll(".package-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 4;
      card.style.transform = `translateY(-6px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* Read a package selection from the query string and prefill the form. */
const bookingSelect = document.querySelector("#booking-package");

if (bookingSelect) {
  const query = new URLSearchParams(window.location.search);
  const requestedPackage = query.get("package");

  if (requestedPackage) {
    const normalized = requestedPackage.toLowerCase();
    const options = Array.from(bookingSelect.options);
    const match = options.find((option) => option.text.toLowerCase() === normalized);

    if (match) {
      bookingSelect.value = match.value;
    } else if (normalized === "cebu") {
      bookingSelect.value = "Cebu Heritage & Coastline";
    } else if (normalized === "bohol") {
      bookingSelect.value = "Chocolate Hills & Panglao";
    } else if (normalized === "palawan") {
      bookingSelect.value = "El Nido Lagoon Escape";
    } else if (normalized === "signature") {
      bookingSelect.value = "Horizons Luxe Signature Journey";
    } else {
      bookingSelect.value = "Custom / Not decided yet";
    }
  }
}

/* Front-end inquiry form. It opens an email draft, but does not send it. */
document.querySelectorAll("[data-inquiry-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const details = [];

    formData.forEach((value, key) => {
      if (String(value).trim()) {
        details.push(`${formatFieldName(key)}: ${value}`);
      }
    });

    const subject = form.classList.contains("booking-form")
      ? "Travel Booking Inquiry - Horizons Luxe Travels"
      : "Travel Services Inquiry - Horizons Luxe Travels";

    const body = [
      "Hello Horizons Luxe Travels,",
      "",
      "I would like to make an inquiry about your travel services.",
      "",
      ...details,
      "",
      "Please contact me regarding availability and a personalized quotation.",
      "",
      "Thank you."
    ].join("\n");

    showInquiryConfirmation(subject, body);
  });
});

function formatFieldName(fieldName) {
  const labels = {
    name: "Full name",
    email: "Email address",
    phone: "Contact number",
    topic: "Service of interest",
    message: "Travel preferences / message",
    package: "Sample package",
    date: "Preferred departure date",
    travelers: "Number of travelers",
    budget: "Estimated budget per person"
  };

  return labels[fieldName] || fieldName;
}

/* Confirmation popup explains exactly what the user must do next. */
function showInquiryConfirmation(subject, body) {
  let dialog = document.querySelector("#inquiry-confirmation");

  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "inquiry-confirmation";
    dialog.className = "confirmation-dialog";
    dialog.innerHTML = `
      <div class="confirmation-inner">
        <span class="confirmation-mark" aria-hidden="true">✓</span>
        <p class="eyebrow">INQUIRY PREPARED</p>
        <h2>Your next step<br><em>is ready.</em></h2>
        <p class="confirmation-message">
          Your inquiry details are ready in an email draft. Press “Open Email
          Draft” and then tap Send in your email app. Horizons Luxe Travels
          must confirm availability, final pricing, and booking terms before
          the trip is reserved.
        </p>
        <div class="confirmation-actions">
          <button class="btn btn-gold" type="button" data-open-email>Open Email Draft ↗</button>
          <button class="btn btn-outline" type="button" data-close-dialog>Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);

    dialog.querySelector("[data-close-dialog]").addEventListener("click", () => {
      dialog.close();
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  dialog.querySelector("[data-open-email]").onclick = () => {
    const mailto = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    alert("Your inquiry is prepared. Your email app will open so you can send it.");
    const mailto = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }
}


/* Scroll-triggered reveals across all pages. Elements remain visible without JS. */
(function initializeScrollMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = document.querySelectorAll(
    ".intro-section, .section-heading, .package-card, .service-detail, " +
    ".destination-photo, .about-layout, .contact-layout, .booking-layout, " +
    ".cta-panel, .signature-band, .gallery-intro, .photo-credits, .vision-mission article"
  );

  if (!revealTargets.length) return;

  revealTargets.forEach((element, index) => {
    element.setAttribute("data-reveal", element.matches(".contact-layout, .booking-layout") ? "zoom" : (index % 3 === 1 ? "left" : index % 3 === 2 ? "right" : "up"));
    element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  revealTargets.forEach((element) => revealObserver.observe(element));
})();
