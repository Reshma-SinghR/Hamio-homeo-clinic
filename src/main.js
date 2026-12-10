import "./style.css";
import { createIcons, icons } from "lucide";
import confetti from "canvas-confetti";
import { init3DScene } from "./threeScene.js";
import {
  CLINIC_INFO,
  HERO_FLOATING_CARDS,
  TREATMENTS,
  WHY_CHOOSE_US,
  TESTIMONIALS,
  BLOGS,
  FAQS,
} from "./data.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize 3D Canvas Background
  init3DScene("bg-3d-canvas");

  // 2. Render Lucide Icons
  createIcons({ icons });

  // 3. Populate Hero Floating Specialty Cards
  renderHeroSpecialties();

  // 4. Populate Treatments Filter & Grid
  renderTreatmentsFilter();
  renderTreatmentsGrid("all");

  // 5. Populate Why Choose Us Section
  renderWhyChooseUs();

  // 6. Populate Testimonials Section
  renderTestimonials();

  // 7. Populate Blogs Section
  renderBlogs();

  // 8. Populate Location Details Initializer
  renderLocationDetails("puthenchira");

  // 9. Setup Event Listeners & Modals
  setupEventListeners();
  setupAppointmentForm();
});

// HERO FLOATING CARDS
function renderHeroSpecialties() {
  const container = document.getElementById("hero-specialties-grid");
  if (!container) return;

  container.innerHTML = HERO_FLOATING_CARDS.map(
    (card) => `
    <div class="glass-card floating-card-item" data-treatment-id="${card.id}">
      <div class="floating-card-icon">
        <i data-lucide="${card.icon}"></i>
      </div>
      <div class="floating-card-text">
        <span class="floating-card-title">${card.title}</span>
        <span class="floating-card-tag">${card.tag}</span>
      </div>
    </div>
  `,
  ).join("");

  createIcons({ icons });
}

// TREATMENTS FILTER & GRID
function renderTreatmentsFilter() {
  const container = document.getElementById("treatments-filter-container");
  if (!container) return;

  const categories = [
    { id: "all", label: "All Specialties" },
    { id: "chronic", label: "Chronic Diseases" },
    { id: "skin", label: "Skin & Hair Care" },
    { id: "women", label: "Women's Health" },
    { id: "pediatrics", label: "Child Care" },
    { id: "respiratory", label: "Allergies & Asthma" },
    { id: "gastro", label: "Digestive Health" },
  ];

  container.innerHTML = categories
    .map(
      (cat, idx) => `
    <button class="filter-btn ${idx === 0 ? "active" : ""}" data-category="${cat.id}">
      ${cat.label}
    </button>
  `,
    )
    .join("");

  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      container
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      e.target.classList.add("active");
      const category = e.target.getAttribute("data-category");
      renderTreatmentsGrid(category);
    });
  });
}

function renderTreatmentsGrid(categoryFilter) {
  const container = document.getElementById("treatments-grid");
  if (!container) return;

  const filtered =
    categoryFilter === "all"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === categoryFilter);

  container.innerHTML = filtered
    .map(
      (t) => `
    <div class="glass-card treatment-card">
      <div class="treatment-card-header">
        <div class="treatment-icon-box">
          <i data-lucide="${t.icon}"></i>
        </div>
        <span class="treatment-badge">${t.badge}</span>
      </div>

      <h3 class="treatment-title">${t.title}</h3>
      <p class="treatment-desc">${t.shortDesc}</p>

      <!-- <div class="treatment-footer">
        <span style="font-size: 0.82rem; color: var(--text-muted); font-weight: 600;">
          <i data-lucide="clock" style="width: 14px; display: inline;"></i> ${t.duration}
        </span>
      </div> -->
      
    </div>
  `,
    )
    .join("");

  createIcons({ icons });
}

// WHY CHOOSE US
function renderWhyChooseUs() {
  const container = document.getElementById("why-grid-container");
  if (!container) return;

  container.innerHTML = WHY_CHOOSE_US.map(
    (item) => `
    <div class="why-card">
      <div class="why-icon">
        <i data-lucide="${item.icon}"></i>
      </div>
      <h3 class="why-title">${item.title}</h3>
      <p class="why-desc">${item.desc}</p>
    </div>
  `,
  ).join("");

  createIcons({ icons });
}

// TESTIMONIALS
function renderTestimonials() {
  const container = document.getElementById("testimonials-grid-container");
  if (!container) return;

  container.innerHTML = TESTIMONIALS.map(
    (item) => `
    <div class="glass-card testimonial-card">
      <div>
        <div class="testimonial-stars">
          ${Array(item.rating).fill('<i data-lucide="star" style="fill: #F59E0B; width: 18px;"></i>').join("")}
        </div>
        <p class="testimonial-quote">"${item.quote}"</p>
      </div>

      <div class="testimonial-author">
        <img src="${item.avatar}" alt="${item.name}" class="testimonial-avatar" />
        <div>
          <div class="testimonial-name">${item.name}</div>
          <div class="testimonial-condition">${item.condition} • ${item.location}</div>
        </div>
      </div>
    </div>
  `,
  ).join("");

  createIcons({ icons });
}

// BLOGS
function renderBlogs() {
  const container = document.getElementById("blogs-grid-container");
  if (!container) return;

  container.innerHTML = BLOGS.map(
    (blog) => `
    <div class="glass-card blog-card">
      <div class="blog-img-wrapper">
        <img src="${blog.image}" alt="${blog.title}" class="blog-img" />
      </div>
      <div class="blog-content">
        <div class="blog-meta">
          <span><i data-lucide="tag" style="width: 14px; display: inline;"></i> ${blog.category}</span>
          <span><i data-lucide="clock" style="width: 14px; display: inline;"></i> ${blog.readTime}</span>
        </div>
        <h3 class="blog-title">${blog.title}</h3>
        <p class="blog-summary">${blog.summary}</p>
        <button class="treatment-link-btn view-blog-btn" data-id="${blog.id}">
          Read Full Article <i data-lucide="arrow-right" style="width: 16px;"></i>
        </button>
      </div>
    </div>
  `,
  ).join("");

  createIcons({ icons });

  container.querySelectorAll(".view-blog-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const blogId = btn.getAttribute("data-id");
      openBlogModal(blogId);
    });
  });
}

// LOCATION SWITCHER
function renderLocationDetails(locationId) {
  const loc = CLINIC_INFO.locations.find((l) => l.id === locationId);
  const card = document.getElementById("location-details-card");
  const iframe = document.getElementById("map-iframe");

  if (card && loc) {
    card.innerHTML = `
      <h3 style="margin-bottom: 0.8rem; color: var(--forest-dark);">${loc.name}</h3>
      <p style="margin-bottom: 1rem; color: var(--text-secondary);">
        <i data-lucide="map-pin" style="color: var(--teal-accent); width: 18px; display: inline;"></i> ${loc.address}
      </p>
      <p style="margin-bottom: 0.8rem; font-weight: 600; color: var(--forest-mid);">
        <i data-lucide="phone" style="color: var(--teal-accent); width: 18px; display: inline;"></i> Phone: ${loc.phone}
      </p>
      <p style="color: var(--text-muted); font-size: 0.9rem;">
        <i data-lucide="clock" style="color: var(--teal-accent); width: 18px; display: inline;"></i> ${loc.hours}
      </p>
      <div style="margin-top: 1.5rem;">
        <a href="tel:${CLINIC_INFO.phone}" class="btn-primary" style="padding: 0.6rem 1.4rem; font-size: 0.88rem;">
          <i data-lucide="phone-call"></i> Call Clinic Now
        </a>
      </div>
    `;
    createIcons({ icons });
  }

  if (iframe && loc) {
    iframe.src = loc.mapEmbedUrl;
  }
}

// EVENT LISTENERS & MODALS SETUP
function setupEventListeners() {
  // Location tabs switcher
  document.querySelectorAll(".location-tab-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      document
        .querySelectorAll(".location-tab-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const locId = btn.getAttribute("data-loc");
      renderLocationDetails(locId);
    });
  });

  // Time slot buttons inside booking form
  document.querySelectorAll(".time-slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".time-slot-btn")
        .forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  // Doctor Modal Button
  const doctorBtn = document.getElementById("open-doctor-modal-btn");
  if (doctorBtn) {
    doctorBtn.addEventListener("click", openDoctorModal);
  }

  // Modal Close Button
  const closeBtn = document.getElementById("modal-close-btn");
  const overlay = document.getElementById("modal-overlay");
  if (closeBtn && overlay) {
    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
  }
}

// MODAL CONTROLLERS
function openModal(contentHtml) {
  const overlay = document.getElementById("modal-overlay");
  const bodyContent = document.getElementById("modal-body-content");
  if (overlay && bodyContent) {
    bodyContent.innerHTML = contentHtml;
    overlay.classList.add("active");
    createIcons({ icons });
  }
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) {
    overlay.classList.remove("active");
  }
}

function openDoctorModal() {
  const doc = CLINIC_INFO.doctor;
  const content = `
    <div style="text-align: center; margin-bottom: 2rem;">
      <h2>${doc.name}, ${doc.qualification}</h2>
      <p style="color: var(--sage-dark); font-weight: 600;">${doc.title} • ${doc.regNo}</p>
    </div>

    <p style="line-height: 1.7; margin-bottom: 1.5rem; color: var(--text-secondary);">
      ${doc.bio}
    </p>

    <h4 style="margin-bottom: 0.8rem;">Key Clinical Specialties:</h4>
    <div style="display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 2rem;">
      ${doc.specialties
        .map(
          (spec) => `
        <span style="padding: 0.4rem 1rem; border-radius: var(--radius-pill); background: rgba(108,142,116,0.15); color: var(--forest-dark); font-weight: 600; font-size: 0.88rem;">
          ✓ ${spec}
        </span>
      `,
        )
        .join("")}
    </div>

    <div style="text-align: center;">
      <a href="tel:${CLINIC_INFO.phone}" class="btn-primary">
        <i data-lucide="phone"></i> Call Doctor(${CLINIC_INFO.phoneFormatted})
      </a>
    </div>
  `;

  openModal(content);
}

function openBlogModal(blogId) {
  const b = BLOGS.find((item) => item.id === blogId);
  if (!b) return;

  const content = `
    <span style="font-size: 0.85rem; color: var(--teal-accent); font-weight: 700;">${b.category} • ${b.date}</span>
    <h2 style="margin: 0.5rem 0 1.5rem 0; line-height: 1.3;">${b.title}</h2>

    <img src="${b.image}" alt="${b.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-md); margin-bottom: 1.5rem;" />

    <div style="line-height: 1.8; color: var(--text-secondary);">
      ${b.content}
    </div>

    <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center;">
      <span style="font-size: 0.85rem; color: var(--text-muted);">Author: Dr. Nila K J</span>
      <button class="btn-glass" onclick="document.getElementById('modal-overlay').classList.remove('active')">
        Close Article
      </button>
    </div>
  `;

  openModal(content);
}

// APPOINTMENT BOOKING FORM LOGIC
function setupAppointmentForm() {
  const form = document.getElementById("appointment-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("book-name").value;
    const phone = document.getElementById("book-phone").value;
    const locationKey = document.getElementById("book-location").value;
    const treatment = document.getElementById("book-treatment").value;
    const date = document.getElementById("book-date").value;
    const selectedSlotBtn = document.querySelector(".time-slot-btn.selected");
    const slot = selectedSlotBtn
      ? selectedSlotBtn.getAttribute("data-slot")
      : "09:30 AM";

    const locationName =
      locationKey === "puthenchira"
        ? "Puthenchira Main Clinic"
        : "Azhikode Branch Clinic";

    // Trigger celebratory confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });

    const confirmationHtml = `
      <div style="text-align: center;">
        <div style="width: 68px; height: 68px; border-radius: 50%; background: var(--emerald-accent); color: white; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto; box-shadow: 0 10px 25px rgba(16, 185, 129, 0.4);">
          <i data-lucide="check" style="width: 36px; stroke-width: 3;"></i>
        </div>
        <h2 style="margin-bottom: 0.5rem;" class="text-gradient">Appointment Confirmed!</h2>
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">
          Thank you <strong>${name}</strong>. Your appointment request has been logged successfully.
        </p>

        <div style="background: rgba(244, 247, 243, 0.9); padding: 1.5rem; border-radius: var(--radius-md); text-align: left; margin-bottom: 1.8rem; border: 1px solid rgba(108,142,116,0.3);">
          <div style="margin-bottom: 0.6rem;"><strong>Doctor:</strong> Dr. Nila K J </div>
          <div style="margin-bottom: 0.6rem;"><strong>Location:</strong> ${locationName}</div>
          <div style="margin-bottom: 0.6rem;"><strong>Date & Time:</strong> ${date} at ${slot}</div>
          <div style="margin-bottom: 0.6rem;"><strong>Health Concern:</strong> ${treatment}</div>
          <div><strong>Contact Phone:</strong> ${phone}</div>
        </div>

        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.5rem;">
          Our clinic receptionist will call you shortly at <strong>${phone}</strong> to confirm final token sequence.
        </p>

        <button class="btn-primary" onclick="document.getElementById('modal-overlay').classList.remove('active')">
          <i data-lucide="heart"></i> Done
        </button>
      </div>
    `;

    openModal(confirmationHtml);
    form.reset();
  });
}

const timeButtons = document.querySelectorAll(".time-slot-btn");
const selectedTime = document.getElementById("selected-time");

timeButtons.forEach((button) => {
  button.addEventListener("click", function () {
    timeButtons.forEach((btn) => btn.classList.remove("selected"));
    this.classList.add("selected");
    selectedTime.value = this.dataset.slot;
  });
});
