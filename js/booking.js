/* Booking page: choose a service, choose a date, save the reservation. */
(() => {
  const $ = (id) => document.getElementById(id);

  const serviceDialog = $("service-dialog");
  const calendarDialog = $("calendar-dialog");
  const serviceBtn = $("service-btn");
  const serviceName = $("service-name");
  const dateBtn = $("date-btn");
  const dateText = $("date-text");
  const grid = $("calendar-grid");
  const monthLabel = $("calendar-month");
  const prevBtn = $("calendar-prev");
  const nextBtn = $("calendar-next");
  const okBtn = $("calendar-ok");
  const errorBox = $("booking-error");
  const submitBtn = $("submit-btn");

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const firstOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);

  const state = { service: "", date: null, pending: null, view: firstOfMonth(today) };

  const toISO = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const sameDay = (a, b) => a && b && toISO(a) === toISO(b);
  const format = (d) =>
    d.toLocaleDateString(undefined, { weekday: "short", year: "numeric", month: "short", day: "numeric" });

  function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.toggle("hidden", !message);
  }

  /* ---------- Service popup ---------- */
  serviceBtn.addEventListener("click", () => serviceDialog.showModal());
  $("service-close").addEventListener("click", () => serviceDialog.close());
  serviceDialog.addEventListener("click", (e) => {
    if (e.target === serviceDialog) return serviceDialog.close(); // click on the dim backdrop
    const option = e.target.closest("[data-service]");
    if (!option) return;
    state.service = option.dataset.service;
    serviceName.textContent = window.ReservationStore.label(state.service);
    serviceName.classList.replace("text-ink-soft", "text-ink");
    showError("");
    serviceDialog.close();
  });

  /* ---------- Calendar popup ---------- */
  const DAY_CELL =
    "mx-auto flex size-10 items-center justify-center rounded-full text-sm transition-colors hover:bg-brass/25 " +
    "disabled:cursor-not-allowed disabled:text-ink/30 disabled:hover:bg-transparent " +
    "aria-pressed:bg-maroon aria-pressed:text-paper aria-pressed:hover:bg-maroon";

  function renderCalendar() {
    const { view, pending } = state;
    monthLabel.textContent = view.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    prevBtn.disabled = view <= firstOfMonth(today); // no past months

    grid.replaceChildren();
    for (const letter of ["S", "M", "T", "W", "T", "F", "S"]) {
      const head = document.createElement("div");
      head.className = "py-2 text-xs font-semibold text-ink-soft";
      head.textContent = letter;
      grid.append(head);
    }

    const leadingBlanks = view.getDay();
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (let i = 0; i < leadingBlanks; i++) grid.append(document.createElement("div"));

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(view.getFullYear(), view.getMonth(), day);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = DAY_CELL;
      cell.textContent = day;
      cell.dataset.iso = toISO(date);
      cell.setAttribute("aria-label", format(date));
      cell.setAttribute("aria-pressed", String(sameDay(date, pending)));
      cell.disabled = date < today; // can't book a day that has already passed
      grid.append(cell);
    }
    okBtn.disabled = !pending;
  }

  function changeMonth(step) {
    // Always move from the 1st so e.g. Jan 31 + 1 month is February, not March.
    state.view = new Date(state.view.getFullYear(), state.view.getMonth() + step, 1);
    renderCalendar();
  }

  dateBtn.addEventListener("click", () => {
    state.pending = state.date;
    state.view = firstOfMonth(state.date || today);
    renderCalendar();
    calendarDialog.showModal();
  });
  prevBtn.addEventListener("click", () => changeMonth(-1));
  nextBtn.addEventListener("click", () => changeMonth(1));

  grid.addEventListener("click", (e) => {
    const cell = e.target.closest("button[data-iso]");
    if (!cell || cell.disabled) return;
    const [y, m, d] = cell.dataset.iso.split("-").map(Number);
    state.pending = new Date(y, m - 1, d);
    renderCalendar(); // popup stays open until OK / Cancel
  });

  $("calendar-cancel").addEventListener("click", () => calendarDialog.close());
  okBtn.addEventListener("click", () => {
    if (!state.pending) return;
    state.date = state.pending;
    dateText.textContent = format(state.date);
    dateText.classList.replace("text-ink-soft", "text-ink");
    showError("");
    calendarDialog.close();
  });
  calendarDialog.addEventListener("click", (e) => { if (e.target === calendarDialog) calendarDialog.close(); });

  /* ---------- Submit ---------- */
  submitBtn.addEventListener("click", () => {
    if (!state.service && !state.date) return showError("Please choose a service and a date.");
    if (!state.service) return showError("Please choose a service.");
    if (!state.date) return showError("Please choose a date.");

    const result = window.ReservationStore.add({
      service: state.service,
      date: format(state.date),
      dateISO: toISO(state.date),
    });
    if (result === "duplicate") return showError("You already have this service reserved for that date.");
    if (result === "error") return showError("Could not save your reservation. Is browser storage disabled?");

    // When this page is shown inside the "Book Now" popup, leave the popup and open the full page.
    const target = new URL("reservation.html", window.location.href).href;
    try { window.top.location.href = target; } catch { window.location.href = target; }
  });

  /* ---------- Standalone vs. popup ---------- */
  // Inside the popup the page is transparent; opened on its own it gets the site background.
  if (window.self === window.top) document.documentElement.classList.add("standalone");
})();
