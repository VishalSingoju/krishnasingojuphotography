// EDIT THESE DETAILS BEFORE PUBLISHING.
const SITE_CONFIG = {
  email: "your-email@example.com",
  whatsapp: "910000000000", // Country code + number, digits only. Example: 919876543210
  instagram: "https://instagram.com/yourusername/"
};

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("emailLink").href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Photography enquiry")}`;
document.getElementById("whatsappLink").href = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent("Hi Krishna, I'd like to enquire about a photography session.")}`;
document.getElementById("instagramLink").href = SITE_CONFIG.instagram;

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Portfolio filters
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.toggle("active", item === button));
  const filter = button.dataset.filter;
  galleryCards.forEach(card => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
}));

// Accessible image lightbox with keyboard navigation
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
let activeImages = [];
let activeIndex = 0;
function visibleImages() {
  return [...document.querySelectorAll(".gallery-card:not([hidden]) .photo-open")];
}
function showImage(index) {
  activeImages = visibleImages();
  if (!activeImages.length) return;
  activeIndex = (index + activeImages.length) % activeImages.length;
  const button = activeImages[activeIndex];
  const img = button.querySelector("img");
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightboxCaption.textContent = img.alt;
}
function openLightbox(button) {
  activeImages = visibleImages();
  activeIndex = activeImages.indexOf(button);
  showImage(activeIndex);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lightboxClose").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll(".photo-open").forEach(button => button.addEventListener("click", () => openLightbox(button)));
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showImage(activeIndex - 1));
document.getElementById("lightboxNext").addEventListener("click", () => showImage(activeIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(activeIndex - 1);
  if (event.key === "ArrowRight") showImage(activeIndex + 1);
});
