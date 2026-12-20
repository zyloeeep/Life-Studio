/*
 * Reservation storage (browser localStorage). Shared by Booking and Reservation pages.
 * This is a static website: reservations live only in this browser, there is no server.
 * Each reservation: { id, service, date, dateISO, status }  (status: "pending" | "confirmed")
 */
(() => {
  const KEY = "reservations";

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function read() {
    let raw;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch { raw = null; }
    if (!Array.isArray(raw)) return [];

    let changed = false;
    const list = raw
      .filter((r) => r && typeof r.service === "string" && typeof r.date === "string")
      .map((r) => {
        // Older saved entries only had { service, date }: give them an id and a status.
        if (!r.id || !r.status) { changed = true; return { ...r, id: r.id || newId(), status: r.status || "pending" }; }
        return r;
      });
    if (changed || list.length !== raw.length) write(list);
    return list;
  }

  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
  }

  window.ReservationStore = {
    all: read,

    /** "ID MATERIALS" -> "ID Materials" (services are saved in capitals; this is for display). */
    label(service) {
      return service.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bId\b/g, "ID");
    },

    /** Returns "saved", "duplicate" or "error". */
    add({ service, date, dateISO }) {
      const list = read();
      if (list.some((r) => r.service === service && r.dateISO === dateISO)) return "duplicate";
      list.push({ id: newId(), service, date, dateISO, status: "pending" });
      return write(list) ? "saved" : "error";
    },

    remove(ids) { write(read().filter((r) => !ids.includes(r.id))); },

    confirm(ids) {
      write(read().map((r) => (ids.includes(r.id) ? { ...r, status: "confirmed" } : r)));
    },

    clear() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } },
  };
})();
