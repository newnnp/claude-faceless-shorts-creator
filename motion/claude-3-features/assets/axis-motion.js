/* The Axis motion helpers: deterministic, seek-safe, fromTo only. Plotter-style reveals.
 * Loaded by every scene; defines window.AX once. Eases: enter = expo.out (long settle),
 * move = power2.inOut, exit = power3.in. No overshoot except the reticle. */
window.AX = window.AX || (function () {
  const q = (root, sel) => (typeof sel === "string" ? root.querySelectorAll(sel) : sel);
  return {
    /* plotter wipe: reveal left-to-right (x) or top-to-bottom (y) with clip-path */
    wipe(tl, el, at, o = {}) {
      const d = o.dur || 0.6, from = o.dir === "y" ? "inset(0% 0% 100% 0%)" : "inset(0% 100% 0% 0%)";
      tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: d,
        ease: o.ease || "expo.out", stagger: o.stagger || 0, immediateRender: true }, at);
      return at + d;
    },
    /* masked line rise with a lean that straightens */
    rise(tl, el, at, o = {}) {
      const d = o.dur || 0.7;
      tl.fromTo(el, { yPercent: 112, rotation: 3, transformOrigin: "0% 100%" },
        { yPercent: 0, rotation: 0, duration: d, ease: "expo.out", stagger: o.stagger || 0.08 }, at);
      return at + d;
    },
    /* hairline / rule drawing on along its axis */
    draw(tl, el, at, o = {}) {
      const d = o.dur || 0.5, p = o.axis === "y" ? "scaleY" : "scaleX";
      tl.fromTo(el, { [p]: 0 }, { [p]: 1, duration: d, ease: o.ease || "power3.out", stagger: o.stagger || 0 }, at);
      return at + d;
    },
    /* simple fade for crosshairs, arrowheads and secondary marks */
    show(tl, el, at, d = 0.25) {
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d, ease: "power2.out" }, at);
      return at + d;
    },
    /* mono typewriter: text comes from data-text */
    type(tl, el, at, o = {}) {
      const full = el.getAttribute("data-text") || el.textContent;
      const p = { n: 0 }, d = o.dur || Math.max(0.35, full.length * 0.028);
      el.textContent = "";
      tl.fromTo(p, { n: 0 }, { n: full.length, duration: d, ease: "none",
        onUpdate: () => { el.textContent = full.slice(0, Math.round(p.n)); } }, at);
      return at + d;
    },
    /* real-number count-up with tabular figures */
    count(tl, el, at, to, o = {}) {
      const p = { v: 0 }, d = o.dur || 1.4, fmt = o.fmt || ((v) => Math.round(v).toLocaleString("en-US"));
      el.textContent = fmt(0);
      tl.fromTo(p, { v: 0 }, { v: to, duration: d, ease: "expo.out",
        onUpdate: () => { el.textContent = fmt(p.v); } }, at);
      return at + d;
    },
    /* block drops onto its line (timeline events) */
    drop(tl, el, at, o = {}) {
      const d = o.dur || 0.6;
      tl.fromTo(el, { y: o.from || -90, opacity: 0 }, { y: 0, opacity: 1, duration: d, ease: "expo.out",
        stagger: o.stagger || 0 }, at);
      return at + d;
    },
    /* the whole scene arrives behind a plotter line sweeping down a grid line */
    sceneIn(tl, root, at = 0) {
      const stage = root.querySelector(".ax-stage"), line = root.querySelector(".ax-scan");
      tl.fromTo(stage, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.4, ease: "power2.inOut" }, at);
      if (line) tl.fromTo(line, { y: 0, opacity: 1 }, { y: 1920, duration: 0.4, ease: "power2.inOut" }, at)
                  .fromTo(line, { opacity: 1 }, { opacity: 0, duration: 0.05 }, at + 0.4);
      return at + 0.4;
    },
    q,
  };
})();
