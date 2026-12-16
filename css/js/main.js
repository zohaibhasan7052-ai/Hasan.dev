document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = data.get("name").trim();
      const email = data.get("email").trim();
      const service = data.get("service");
      const message = data.get("message").trim();
      // IMPORTANT: Replace this placeholder with your real business email before publishing.
      const recipient = "zohaibhasan7052@gmail.com";
      const subject = encodeURIComponent(`Project enquiry — ${service}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject details:\n${message}`);
      document.getElementById("formNote").textContent = "Your email app should open with the enquiry prepared. Review it and press Send there.";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
});
