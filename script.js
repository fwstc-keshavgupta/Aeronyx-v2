document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Accessible dropdown toggles for mobile/click
  document.querySelectorAll(".dropdown-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = trigger.closest(".nav-dropdown");
      const isOpen = parent.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-dropdown.open").forEach((dd) => {
      dd.classList.remove("open");
      const btn = dd.querySelector(".dropdown-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });

  // Hawker 800XP poster view switcher (Day / Sunset)
  const posterImg = document.getElementById("charterPosterImg");
  const switchBtns = document.querySelectorAll(".switch-btn");

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSrc = btn.getAttribute("data-poster");
      if (posterImg && nextSrc) {
        posterImg.src = nextSrc;
      }
      switchBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Preselect division in contact form when clicking division CTAs
  const divisionSelect = document.getElementById("division");
  document.querySelectorAll("[data-preselect]").forEach((el) => {
    el.addEventListener("click", () => {
      const val = el.getAttribute("data-preselect");
      if (divisionSelect && val) {
        divisionSelect.value = val;
      }
    });
  });

  // Solar Estimator Calculator
  const calcBtn = document.getElementById("calcSolarBtn");
  const billInput = document.getElementById("monthlyBill");
  const tariffInput = document.getElementById("tariffRate");
  const dailyGenInput = document.getElementById("dailyGen");
  const costInput = document.getElementById("installedCost");

  const resCapacity = document.getElementById("resCapacity");
  const resSavings = document.getElementById("resSavings");
  const resInvestment = document.getElementById("resInvestment");
  const resPayback = document.getElementById("resPayback");

  function calculateSolarEstimate() {
    if (!billInput || !tariffInput || !dailyGenInput || !costInput) return;

    const monthlyBill = Math.max(0, parseFloat(billInput.value) || 0);
    const tariff = Math.max(0.1, parseFloat(tariffInput.value) || 8);
    const dailyGen = Math.max(0.1, parseFloat(dailyGenInput.value) || 4);
    const costPerKw = Math.max(0, parseFloat(costInput.value) || 55000);

    const annualSavings = monthlyBill * 12;
    const annualKwh = annualSavings / tariff;
    const capacityKw = annualKwh / (365 * dailyGen);
    const investment = capacityKw * costPerKw;
    const paybackYears = annualSavings > 0 ? investment / annualSavings : 0;

    const inrFormat = new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    });

    if (resCapacity) resCapacity.textContent = `${capacityKw.toFixed(2)} kWp`;
    if (resSavings) resSavings.textContent = `₹${inrFormat.format(Math.round(annualSavings))}`;
    if (resInvestment) resInvestment.textContent = `₹${inrFormat.format(Math.round(investment))}`;
    if (resPayback) resPayback.textContent = `${paybackYears.toFixed(1)} years`;
  }

  if (calcBtn) {
    calcBtn.addEventListener("click", calculateSolarEstimate);
    [billInput, tariffInput, dailyGenInput, costInput].forEach((input) => {
      if (input) input.addEventListener("input", calculateSolarEstimate);
    });
    calculateSolarEstimate();
  }

  // Aero Defence 3-Tab Capability Switcher
  const capTabs = document.querySelectorAll(".cap-tab");
  const capPanels = document.querySelectorAll(".cap-panel");

  capTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = `cap-${tab.getAttribute("data-cap")}`;
      capTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      capPanels.forEach((p) => p.classList.remove("active"));

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  // Defence Small Arms Platform Filter
  const filterBtns = document.querySelectorAll(".d-filter-btn");
  const platformCards = document.querySelectorAll(".platform-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cat");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      platformCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (cat === "all" || cardCat === cat) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Contact form handling
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const division = contactForm.division.value;
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = "Please fill in all required fields.";
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent = `Thank you, ${name}. Your inquiry for ${division} has been received.`;
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    });
  }
});
