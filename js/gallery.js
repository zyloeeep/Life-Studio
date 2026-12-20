/*
 * Infinite marquee for the sample-gallery pages.
 * The HTML lists each photo once; this script repeats the set so the loop has no gaps
 * and sets the scroll speed from the strip's width.
 */
(() => {
  const SPEED = 60; // pixels per second
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-marquee]").forEach((track) => {
    if (reduceMotion) return; // stays a plain, scrollable strip
    const viewport = track.parentElement;
    const originals = [...track.children];

    function build() {
      track.querySelectorAll("[data-clone]").forEach((el) => el.remove());

      const setWidth = track.scrollWidth;
      if (!setWidth) return;
      // One "half" must be at least as wide as the screen, then it is repeated twice.
      const repeatsPerHalf = Math.max(1, Math.ceil(viewport.clientWidth / setWidth));
      const totalSets = repeatsPerHalf * 2;

      for (let i = 1; i < totalSets; i++) {
        originals.forEach((img) => {
          const copy = img.cloneNode(true);
          copy.alt = "";
          copy.setAttribute("aria-hidden", "true");
          copy.dataset.clone = "";
          track.append(copy);
        });
      }
      track.style.setProperty("--marquee-duration", `${(setWidth * repeatsPerHalf) / SPEED}s`);
      viewport.dataset.ready = "";
    }

    build();
    window.addEventListener("load", build); // photo widths are final once images have loaded
    let timer;
    window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(build, 200); });
  });
})();
