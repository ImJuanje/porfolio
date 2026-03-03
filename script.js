// Año dinámico en footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Menú móvil
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("nav__links--open");
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("nav__links--open");
    }
  });
}

// Scroll reveal con IntersectionObserver
const reveals = document.querySelectorAll(".reveal");
if (reveals.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  reveals.forEach((el) => observer.observe(el));
}

// EmailJS + formulario de contacto
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    formStatus.textContent = "";
    formStatus.style.color = "#9ca3af";

    const name = this.user_name.value.trim();
    const email = this.user_email.value.trim();
    const message = this.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Por favor, completa los campos obligatorios.";
      formStatus.style.color = "#f97373";
      return;
    }

    // Reemplaza con tus IDs de EmailJS
    const serviceID = "YOUR_SERVICE_ID";
    const templateID = "YOUR_TEMPLATE_ID";

    formStatus.textContent = "Enviando mensaje...";

    emailjs
      .sendForm(serviceID, templateID, this)
      .then(() => {
        formStatus.textContent = "¡Mensaje enviado! Te responderé lo antes posible.";
        formStatus.style.color = "#4ade80";
        contactForm.reset();
      })
      .catch((err) => {
        console.error(err);
        formStatus.textContent = "Ha ocurrido un error al enviar. Inténtalo de nuevo en unos minutos.";
        formStatus.style.color = "#f97373";
      });
  });
}
