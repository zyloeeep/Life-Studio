/* Reservation page: list saved bookings, select, confirm, cancel, clear. */
(() => {
  const store = window.ReservationStore;
  const list = document.getElementById("reservation-list");
  const status = document.getElementById("status");
  const actions = document.getElementById("actions");

  const say = (message) => { status.textContent = message; };
  const checks = () => [...list.querySelectorAll("input[type=checkbox]")];
  const selectedIds = () => checks().filter((c) => c.checked).map((c) => c.value);

  function render() {
    const items = store.all();
    list.replaceChildren();
    actions.classList.toggle("hidden", items.length === 0);

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "border-y border-brass/35 py-12 text-center text-ink-soft";
      empty.textContent = "You have no reservations yet.";
      list.append(empty);
      return;
    }

    for (const item of items) {
      const row = document.createElement("label");
      row.className = "flex cursor-pointer items-start gap-5 border-b border-brass/35 px-3 py-6 transition-colors hover:bg-paper/60 first:border-t";

      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = item.id;
      box.className = "mt-2 size-5 shrink-0 accent-maroon";

      const body = document.createElement("div");
      body.className = "min-w-0 flex-1";
      body.append(
        line(store.label(item.service), "font-display text-3xl leading-tight font-medium break-words"),
        line(item.date, "mt-1 text-[15px] text-ink-soft")
      );

      const confirmed = item.status === "confirmed";
      const state = line(confirmed ? "Confirmed" : "Pending", "shrink-0 pt-1.5 text-sm font-semibold " + (confirmed ? "text-maroon" : "text-ink-soft"));

      row.append(box, body, state);
      list.append(row);
    }
  }

  function line(text, className) {
    const p = document.createElement("p");
    p.className = className;
    p.textContent = text; // textContent keeps saved text from being treated as HTML
    return p;
  }

  document.getElementById("select-all").addEventListener("click", () => checks().forEach((c) => (c.checked = true)));
  document.getElementById("unselect-all").addEventListener("click", () => checks().forEach((c) => (c.checked = false)));

  document.getElementById("confirm-selected").addEventListener("click", () => {
    const ids = selectedIds();
    if (!ids.length) return say("Please select at least one reservation first.");
    store.confirm(ids);
    render();
    say(ids.length === 1 ? "1 reservation confirmed." : `${ids.length} reservations confirmed.`);
  });

  document.getElementById("cancel-selected").addEventListener("click", () => {
    const ids = selectedIds();
    if (!ids.length) return say("Please select at least one reservation first.");
    store.remove(ids);
    render();
    say(ids.length === 1 ? "1 reservation cancelled." : `${ids.length} reservations cancelled.`);
  });

  document.getElementById("clear-all").addEventListener("click", () => {
    if (!store.all().length) return say("There are no reservations to clear.");
    if (!window.confirm("Clear all reservations?")) return;
    store.clear();
    render();
    say("All reservations cleared.");
  });

  render();
})();
