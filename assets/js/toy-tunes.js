/* toy-tunes.js: puts the page /tunes/ (NizBot Tunes, a page of its own, also without this frame) into its place on /labs.html.
   A window of its own: its looks and its words can not disturb the others, and theirs not it.
   A tune that starts sends "toy:play" up by itself (tunes-face.js); halt() silences it. */
export function start(stage) {
  const f = document.createElement("iframe"); f.src = "/tunes/"; f.title = "NizBot Tunes: type a wish, get a tune"; f.allow = "autoplay"; f.className = "own"; stage.prepend(f);
  const inside = () => f.contentWindow;
  f.addEventListener("load", () => {
    const d = f.contentDocument; for (const e of [d.documentElement, d.body]) { e.style.overscrollBehavior = "auto"; e.style.background = "#060607"; }          // a finger that scrolls over the toy moves the page on
  });
  return { stop() { const w = inside(); if (w && typeof w.halt === "function") w.halt(); } };
}
