
// ADD YOUR REAL WHATSAPP NUMBER HERE.
// Pakistan format: 923001234567
// Do not include the first 0 or the + sign.

const HOSTEL_WHATSAPP_NUMBER = "923349532792";


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// AUTOMATIC FOOTER YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();


// SCROLL REVEAL ANIMATION
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }

    });

  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));

} else {

  revealItems.forEach(item => item.classList.add("visible"));

}


// GALLERY IMAGE POPUP
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-item").forEach(item => {

  item.addEventListener("click", () => {

    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector("img").alt;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

  });

});


// CLOSE IMAGE POPUP
function closeLightbox() {

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";

}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {
    closeLightbox();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeLightbox();
  }

});


// WHATSAPP ENQUIRY FORM
document.getElementById("enquiryForm").addEventListener("submit", event => {

  event.preventDefault();

  if (HOSTEL_WHATSAPP_NUMBER === "923XXXXXXXXX") {

    alert("Please add your hostel WhatsApp number in script.js first.");
    return;

  }

  const form = new FormData(event.currentTarget);

  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const room = form.get("room");
  const message = form.get("message").trim();

  const text = [

    "Assalam-o-Alaikum, I would like to enquire about Awan Girls Hostel.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Room preference: ${room}`,
    `Message: ${message || "Please share availability and booking details."}`

  ].join("\n");

  const url =
    `https://wa.me/${HOSTEL_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank", "noopener");

});


// FLOATING CONTACT BUTTON
document.getElementById("floatingWhatsApp").addEventListener("click", event => {

  if (HOSTEL_WHATSAPP_NUMBER === "923349532792") {

    event.preventDefault();

    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });

  }

});
