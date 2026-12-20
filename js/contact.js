/*
 * Contact form. This is a static site with no server, so the form cannot send email yet.
 * Instead of silently doing nothing, it tells the visitor how else to reach the studio.
 * TO MAKE IT REAL: connect a form service (e.g. Formspree, EmailJS) and replace the
 * message below with a fetch() call to it.
 */
(() => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent =
      "Thanks for your message! Online messaging isn't set up yet, so please reach us on Facebook (LifeStudio Lucena) or call 710-8871.";
    status.classList.remove("hidden");
  });
})();
