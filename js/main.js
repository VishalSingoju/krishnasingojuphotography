/* ==========================================================================
   Krishna Singoju Photography — Main Script
   ========================================================================== */

// Verified studio contact details
const SITE_CONFIG = {
  phoneDisplay: "+91 94403 21842",
  phoneHref: "tel:+919440321842",
  whatsappNumber: "919440321842",
  email: "krishnasingoju@gmail.com",
  emailDisplay: "krishnasingoju@gmail.com",
  instagramHandle: "@krishnasingoju_photography",
  instagramUrl: "https://www.instagram.com/krishnasingoju_photography/"
};

// Single source of truth for portfolio photographs across index.html and genre pages.
// Replace `src` (and optionally add `avifSrcset` / `webpSrcset`) with real photographs.
const PORTFOLIO_ITEMS = [
  {
    category: "family",
    categoryLabel: "Family & Portraits",
    title: "Generational Family Portrait",
    note: "Three-generation portrait in soft golden-hour light",
    src: "assets/images/placeholders/portfolio-family-01.svg",
    alt: "Generational family portrait placeholder in 4:5 vertical framing",
    width: 1000,
    height: 1250
  },
  {
    category: "weddings",
    categoryLabel: "Weddings & Engagements",
    title: "Ceremony & Vows",
    note: "Traditional Telugu wedding ritual photographed without intrusion",
    src: "assets/images/placeholders/portfolio-wedding-01.svg",
    alt: "Wedding ceremony placeholder in 3:2 landscape framing",
    width: 1500,
    height: 1000
  },
  {
    category: "maternity",
    categoryLabel: "Maternity & Newborn",
    title: "Maternity in Soft Light",
    note: "Unhurried maternity portrait in warm afternoon window light",
    src: "assets/images/placeholders/portfolio-maternity-01.svg",
    alt: "Maternity portrait placeholder in 4:5 vertical framing",
    width: 1000,
    height: 1250
  },
  {
    category: "family",
    categoryLabel: "Family & Portraits",
    title: "Outdoor Evening Gathering",
    note: "Candid family portrait during an outdoor evening session",
    src: "assets/images/placeholders/portfolio-family-02.svg",
    alt: "Outdoor family gathering placeholder in 3:2 landscape framing",
    width: 1500,
    height: 1000
  },
  {
    category: "events",
    categoryLabel: "Events & Celebrations",
    title: "Naming Ceremony",
    note: "Family blessings and traditional details from a home celebration",
    src: "assets/images/placeholders/portfolio-events-01.svg",
    alt: "Naming ceremony placeholder in 3:2 landscape framing",
    width: 1500,
    height: 1000
  },
  {
    category: "weddings",
    categoryLabel: "Weddings & Engagements",
    title: "Bridal Portrait",
    note: "Quiet portrait before the ceremony begins",
    src: "assets/images/placeholders/portfolio-wedding-02.svg",
    alt: "Bridal portrait placeholder in 4:5 vertical framing",
    width: 1000,
    height: 1250
  },
  {
    category: "maternity",
    categoryLabel: "Maternity & Newborn",
    title: "First-Chapter Newborn",
    note: "Calm newborn portrait session at Sreeram Portrait Studio",
    src: "assets/images/placeholders/portfolio-maternity-02.svg",
    alt: "Newborn portrait placeholder in 4:3 landscape framing",
    width: 1400,
    height: 1050
  },
  {
    category: "family",
    categoryLabel: "Family & Portraits",
    title: "Seated Studio Portrait",
    note: "Classic studio portrait framed for archival print",
    src: "assets/images/placeholders/portfolio-family-03.svg",
    alt: "Seated studio portrait placeholder in 3:4 vertical framing",
    width: 1000,
    height: 1333
  },
  {
    category: "weddings",
    categoryLabel: "Weddings & Engagements",
    title: "Haldi Celebration",
    note: "Morning colour, turmeric, and family laughter",
    src: "assets/images/placeholders/portfolio-wedding-03.svg",
    alt: "Haldi celebration placeholder in 3:2 wide landscape framing",
    width: 1600,
    height: 1067
  },
  {
    category: "events",
    categoryLabel: "Events & Celebrations",
    title: "Family Milestone Gathering",
    note: "Evening celebration with extended family and elders",
    src: "assets/images/placeholders/portfolio-events-02.svg",
    alt: "Family milestone celebration placeholder in 4:5 vertical framing",
    width: 1000,
    height: 1250
  }
];

(function initSite() {
  document.documentElement.classList.add("js-ready");

  // 1. Populate contact links & footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const defaultWaUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Krishna, I would like to enquire about a photography session at Sreeram Portrait Studio."
  )}`;

  const setLink = (id, href, text) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = href;
    if (text) {
      const span = el.querySelector("span:last-child");
      if (span && el.classList.contains("inline-icon-link")) {
        span.textContent = text;
      } else if (!el.querySelector("svg")) {
        el.textContent = text;
      }
    }
  };

  setLink("contactPhoneLink", SITE_CONFIG.phoneHref, SITE_CONFIG.phoneDisplay);
  setLink("footerPhoneLink", SITE_CONFIG.phoneHref, SITE_CONFIG.phoneDisplay);
  setLink("contactEmailLink", `mailto:${SITE_CONFIG.email}`, SITE_CONFIG.emailDisplay);
  setLink("footerEmailLink", `mailto:${SITE_CONFIG.email}`, SITE_CONFIG.emailDisplay);
  setLink("contactInstagramLink", SITE_CONFIG.instagramUrl, SITE_CONFIG.instagramHandle);
  setLink("footerInstagramLink", SITE_CONFIG.instagramUrl, SITE_CONFIG.instagramHandle);
  setLink("contactWhatsappBtn", defaultWaUrl);
  setLink("footerWhatsappLink", defaultWaUrl);
  setLink("floatingWhatsapp", defaultWaUrl);

  // 2. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const next = !primaryNav.classList.contains("is-open");
      setMenuOpen(next);
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // 3. Active Navigation Highlight on Scroll (for single-page sections)
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      return href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // 4. Render Portfolio Grid (All Work on index.html, single genre on genre pages)
  const portfolioGrid = document.getElementById("portfolioGrid");
  const galleryCount = document.getElementById("galleryCount");

  const createGalleryElement = (item) => {
    const article = document.createElement("article");
    article.className = "gallery-item";
    article.dataset.category = item.category;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-trigger";
    button.dataset.title = item.title;
    button.dataset.categoryLabel = item.categoryLabel;
    button.dataset.note = item.note;

    const picture = document.createElement("picture");
    const sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw";
    if (item.avifSrcset) {
      const avif = document.createElement("source");
      avif.type = "image/avif";
      avif.srcset = item.avifSrcset;
      avif.sizes = sizes;
      picture.appendChild(avif);
    }
    if (item.webpSrcset) {
      const webp = document.createElement("source");
      webp.type = "image/webp";
      webp.srcset = item.webpSrcset;
      webp.sizes = sizes;
      picture.appendChild(webp);
    }

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.sizes = sizes;
    img.loading = "lazy";
    img.decoding = "async";
    picture.appendChild(img);

    const meta = document.createElement("span");
    meta.className = "gallery-meta";

    const titleSpan = document.createElement("span");
    titleSpan.className = "gallery-title";
    titleSpan.textContent = item.title;

    const tagSpan = document.createElement("span");
    tagSpan.className = "gallery-tag";
    tagSpan.textContent = item.categoryLabel;

    meta.append(titleSpan, tagSpan);
    button.append(picture, meta);
    article.appendChild(button);
    return article;
  };

  if (portfolioGrid) {
    const targetGenre = portfolioGrid.dataset.genre || "all";
    const items =
      targetGenre === "all"
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === targetGenre);

    portfolioGrid.dataset.count = String(items.length);
    const fragment = document.createDocumentFragment();
    items.forEach((item) => fragment.appendChild(createGalleryElement(item)));
    portfolioGrid.replaceChildren(fragment);

    if (galleryCount) {
      galleryCount.textContent = `Showing ${items.length} ${items.length === 1 ? "photograph" : "photographs"}`;
    }
  }

  // 5. Accessible Full-Screen Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxNote = document.getElementById("lightboxNote");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let activeTriggers = [];
  let activeIndex = 0;
  let lastFocusedTrigger = null;

  const getVisibleTriggers = () =>
    Array.from(document.querySelectorAll(".gallery-item:not([hidden]) .gallery-trigger"));

  const renderLightboxSlide = (index) => {
    activeTriggers = getVisibleTriggers();
    if (!activeTriggers.length || !lightboxImg) return;
    activeIndex = (index + activeTriggers.length) % activeTriggers.length;
    const trigger = activeTriggers[activeIndex];
    const img = trigger.querySelector("img");
    if (!img) return;

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxImg.width = img.naturalWidth || Number(img.getAttribute("width")) || 1200;
    lightboxImg.height = img.naturalHeight || Number(img.getAttribute("height")) || 900;

    if (lightboxTitle) lightboxTitle.textContent = trigger.dataset.title || "";
    if (lightboxCat) lightboxCat.textContent = trigger.dataset.categoryLabel || "";
    if (lightboxNote) lightboxNote.textContent = trigger.dataset.note || "";
    if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${activeTriggers.length}`;
  };

  const openLightbox = (trigger) => {
    if (!lightbox) return;
    activeTriggers = getVisibleTriggers();
    const index = activeTriggers.indexOf(trigger);
    lastFocusedTrigger = trigger;
    renderLightboxSlide(index >= 0 ? index : 0);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  };

  if (portfolioGrid) {
    portfolioGrid.addEventListener("click", (event) => {
      const trigger = event.target.closest(".gallery-trigger");
      if (trigger) openLightbox(trigger);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightboxSlide(activeIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightboxSlide(activeIndex + 1));

  document.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderLightboxSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderLightboxSlide(activeIndex + 1);
    } else if (event.key === "Tab") {
      const focusables = [lightboxClose, lightboxPrev, lightboxNext].filter(Boolean);
      const currentIdx = focusables.indexOf(document.activeElement);
      if (event.shiftKey) {
        if (currentIdx <= 0) {
          event.preventDefault();
          focusables[focusables.length - 1].focus();
        }
      } else if (currentIdx === focusables.length - 1) {
        event.preventDefault();
        focusables[0].focus();
      }
    }
  });

  // 6. Booking Form Validation & WhatsApp / Email Handoff
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");
  const sendEmailBtn = document.getElementById("sendEmailEnquiry");

  const readFormValues = () => {
    if (!bookingForm) return null;
    const name = bookingForm.elements.name.value.trim();
    const phone = bookingForm.elements.phone.value.trim();
    const email = bookingForm.elements.email.value.trim();
    const category = bookingForm.elements.category.value.trim();
    const date = bookingForm.elements.date.value.trim();
    const message = bookingForm.elements.message.value.trim();

    if (!name) return { error: "Please enter your name.", field: bookingForm.elements.name };
    if (!phone) return { error: "Please enter a phone number so we can reach you.", field: bookingForm.elements.phone };
    if (!category) return { error: "Please choose a photography category.", field: bookingForm.elements.category };
    if (!message) return { error: "Please share a short note about your session or event.", field: bookingForm.elements.message };

    return { name, phone, email, category, date, message };
  };

  const formatEnquiryText = (data) => {
    const lines = [
      "Hello Krishna Singoju Photography,",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`
    ];
    if (data.email) lines.push(`Email: ${data.email}`);
    lines.push(`Category: ${data.category}`);
    if (data.date) lines.push(`Preferred Date: ${data.date}`);
    lines.push(`Details: ${data.message}`);
    return lines.join("\n");
  };

  const showFeedback = (text, isError) => {
    if (!formFeedback) return;
    formFeedback.textContent = text;
    formFeedback.className = `form-feedback ${isError ? "is-error" : "is-success"}`;
  };

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = readFormValues();
      if (!result) return;
      if (result.error) {
        showFeedback(result.error, true);
        result.field.focus();
        return;
      }

      const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        formatEnquiryText(result)
      )}`;
      showFeedback(
        "Your enquiry message is ready. Opening WhatsApp now — if it does not open automatically, please use the Book on WhatsApp button.",
        false
      );
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", () => {
      const result = readFormValues();
      if (!result) return;
      if (result.error) {
        showFeedback(result.error, true);
        result.field.focus();
        return;
      }

      const subject = `Session Enquiry — ${result.category} (${result.name})`;
      const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(formatEnquiryText(result))}`;
      showFeedback("Opening your email client with the session enquiry details.", false);
      window.location.href = mailtoUrl;
    });
  }

  // 7. Subtle Scroll Reveals
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }
})();
