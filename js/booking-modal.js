/*
 * "Book Now" popup. Any element with data-booking-open opens Booking.html in a popup.
 * Works on links (<a href="Booking.html" data-booking-open>, which still navigate normally
 * if JavaScript is off) and on buttons. The popup markup is created here on first use.
 */
(() => {
  const triggers = document.querySelectorAll("[data-booking-open]");
  if (!triggers.length) return;

  let dialog;
  let frame;

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "m-auto overflow-visible bg-transparent p-0 backdrop:bg-wine-deep/70";
    dialog.setAttribute("aria-label", "Book a session");
    dialog.innerHTML =
      '<button type="button" data-close aria-label="Close booking" ' +
      'class="absolute -top-3 -right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-brass bg-paper text-xl text-maroon shadow-lg transition-colors hover:bg-maroon hover:text-champagne-soft">&times;</button>' +
      '<iframe title="Booking form" class="block h-[88dvh] max-h-[700px] w-[92vw] max-w-[500px] border-0"></iframe>';
    frame = dialog.querySelector("iframe");

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
    dialog.addEventListener("close", () => { frame.src = "about:blank"; });
    document.body.append(dialog);
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (!dialog) build();
      frame.src = trigger.getAttribute("href") || trigger.dataset.bookingUrl || "Booking.html";
      dialog.showModal();
    });
  });
})();
