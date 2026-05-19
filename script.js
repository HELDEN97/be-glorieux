const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

function sendWhatsApp(event) {
  event.preventDefault();

  const phoneNumber = "33647821390";

  const name = document.getElementById("name").value;
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value;

  const text = `Bonjour Be Glorieux, je souhaite prendre rendez-vous.

Prénom : ${name}
Prestation : ${service}
Message : ${message}`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");
}

/* Animation au scroll */
const animatedElements = document.querySelectorAll(
  ".feature-card, .service-card, .price-card, .gallery-item, .review-card, .appointment, .contact-card"
);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15
  }
);

animatedElements.forEach(element => {
  observer.observe(element);
});