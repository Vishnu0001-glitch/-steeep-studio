type Engine = typeof import("./scrollEngine");
let loaded: Engine | undefined;

// Keep the scroll engine off the first paint. Native scrolling and anchor
// navigation still work while the optional animation chunk is loading.
export function onInteraction(mount: (engine: Engine) => () => void) {
  const events = [
    "pointermove",
    "pointerdown",
    "keydown",
    "scroll",
    "touchstart",
    "focusin",
  ];
  let disposed = false;
  let cleanup: (() => void) | undefined;
  function stop() {
    for (const event of events) window.removeEventListener(event, start);
  }
  function start() {
    stop();
    if (loaded) {
      cleanup = mount(loaded);
      return;
    }
    import("./scrollEngine").then(
      (engine) => {
        loaded = engine;
        if (!disposed) cleanup = mount(engine);
      },
      () => {
        /* Native interaction remains available offline. */
      },
    );
  }
  if (loaded || scrollY > 0 || location.hash) start();
  else
    for (const event of events)
      window.addEventListener(event, start, { passive: true });
  return () => {
    disposed = true;
    stop();
    cleanup?.();
  };
}
export function refreshScroll() {
  loaded?.ScrollTrigger.refresh();
}
