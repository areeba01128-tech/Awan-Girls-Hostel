

/* AWAN GIRLS HOSTEL WEBSITE */

// IMPORTANT: Add your actual WhatsApp number below.
// Pakistan format: 92 followed by your number.
// Example format: 923001234567

const WHATSAPP_NUMBER = "923349532792";


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("open");

    menuBtn.textContent =
        navbar.classList.contains("open") ? "×" : "☰";

});

navbar.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {
        navbar.classList.remove("open");
        menuBtn.textContent = "☰";
    });

});


// SCROLL ANIMATIONS

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(function (element) {
    observer.observe(element);
});


// GALLERY IMAGE VIEWER

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".gallery-item").forEach(function (item) {

    item.addEventListener("click", function () {

        lightboxImage.src = item.dataset.image;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";

    });

});

function closeImageViewer() {
    lightbox.classList.remove("open");
    lightboxImage.src = "";
    document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", closeImageViewer);

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        closeImageViewer();
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeImageViewer();
    }

});


// WHATSAPP ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const formData = new FormData(enquiryForm);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const room = formData.get("room");
    const message = formData.get("message");

    const whatsappMessage = `
Assalam-o-Alaikum!

I am interested in Awan Girls Hostel.

Name: ${name}
Phone: ${phone}
Room Preference: ${room}

Message: ${message}

Please share further details about availability.
    `;

    if (WHATSAPP_NUMBER.includes("X")) {
        alert("Please add your actual WhatsApp number in script.js first.");
        return;
    }

    const whatsappURL =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
