/* School Ceremonies page: photo carousel with prev/next buttons and a full-size photo viewer. */
(() => {
  const track = document.querySelector("[data-carousel-track]");
  const prev = document.querySelector("[data-carousel-prev]");
  const next = document.querySelector("[data-carousel-next]");
  const viewer = document.getElementById("photo-viewer");
  const viewerImg = document.getElementById("photo-viewer-img");
  if (!track) return;

  function step() {
    const slide = track.querySelector(".carousel-slide");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
  }

  function updateButtons() {
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }

  prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  next.addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  window.addEventListener("load", updateButtons);
  updateButtons();

  // Click a photo to see it large; click anywhere (or press Esc) to close.
  track.addEventListener("click", (e) => {
    const img = e.target.closest(".carousel-slide img");
    if (!img || !viewer) return;
    viewerImg.src = img.currentSrc || img.src;
    viewerImg.alt = img.alt;
    viewer.showModal();
  });
  if (viewer) viewer.addEventListener("click", () => viewer.close());
})();
