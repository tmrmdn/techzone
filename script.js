const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi");
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      primaryNav.classList.remove("is-open");
    });
  });
}

const newsFilters = document.querySelector(".news-filters");
const newsCards = document.querySelectorAll(".news-card");

if (newsFilters) {
  newsFilters.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement) || !target.matches("[data-filter]")) {
      return;
    }

    const category = target.dataset.filter;
    newsFilters.querySelectorAll(".news-filter").forEach((filter) => {
      const isActive = filter === target;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });

    newsCards.forEach((card) => {
      const matchesCategory = category === "all" || card.dataset.category === category;
      card.hidden = !matchesCategory;
    });
  });
}

const newsletterForm = document.querySelector(".newsletter-form");
const formFeedback = document.querySelector(".form-feedback");

if (newsletterForm && formFeedback) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!newsletterForm.reportValidity()) {
      formFeedback.textContent = "Masukkan alamat email yang valid terlebih dahulu.";
      formFeedback.classList.add("error");
      return;
    }

    const emailInput = newsletterForm.querySelector('input[type="email"]');
    if (!emailInput) {
      throw new Error("Kolom email tidak ditemukan pada formulir newsletter.");
    }

    formFeedback.textContent = `Email ${emailInput.value.trim()} valid. Ini demo—data belum dikirim ke server.`;
    formFeedback.classList.remove("error");
    newsletterForm.reset();
  });
}

const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
