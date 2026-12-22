"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { onInteraction } from "./onInteraction";
import Lenis from "lenis";

export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    let clean: (() => void) | undefined;
    function sync() {
      clean?.();
      clean = init();
    }
    function init() {
      const lenis = preference.matches
        ? new Lenis({
            stopInertiaOnNavigate: true,
            lerp: 0.115,
            autoRaf: true,
            prevent: (node) => node.closest("dialog") !== null,
          })
        : null;

      function navigate(event: MouseEvent) {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey ||
          !(event.target instanceof Element)
        )
          return;
        const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
        const target = link && document.getElementById(link.hash.slice(1));
        if (!link || !target) return;

        event.preventDefault();
        // Native focus jumps and expanding rows can change the position between frames.
        lenis?.resize();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (lenis) lenis.scrollTo(target, { duration: 0.85 });
        else target.scrollIntoView({ behavior: "instant" });
      }
      document.addEventListener("click", navigate);
      // Preserve the Next route history on fragment changes, including reduced motion.
      if (!lenis) return () => document.removeEventListener("click", navigate);
      const effects = onInteraction(({ gsap, ScrollTrigger }) => {
        const mm = gsap.matchMedia();
        lenis.on("scroll", ScrollTrigger.update);
        if (path === "/")
          mm.add(
            "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
            () => {
              const cursor = document.querySelector("#viewer-cursor")!;
              let button: HTMLElement | null = null;
              function reset() {
                cursor.classList.remove("visible");
                if (button)
                  gsap.to(button, {
                    x: 0,
                    y: 0,
                    duration: 0.35,
                    overwrite: true,
                  });
                button = null;
              }
              function move(e: PointerEvent) {
                if (!(e.target instanceof Element)) return;
                const b = e.target.closest<HTMLElement>("[data-magnetic]");
                if (b !== button) reset();
                button = b;
                if (b) {
                  const box = b.getBoundingClientRect();
                  gsap.to(b, {
                    x: (e.clientX - box.left - box.width / 2) * 0.1,
                    y: (e.clientY - box.top - box.height / 2) * 0.18,
                    duration: 0.25,
                    overwrite: true,
                  });
                }
                const over = !!e.target.closest("[data-preview]");
                cursor.classList.toggle("visible", over);
                if (over) gsap.set(cursor, { x: e.clientX, y: e.clientY });
              }
              window.addEventListener("pointermove", move);
              window.addEventListener("scroll", reset);
              document.documentElement.addEventListener("pointerleave", reset);
              return () => {
                reset();
                window.removeEventListener("pointermove", move);
                window.removeEventListener("scroll", reset);
                document.documentElement.removeEventListener(
                  "pointerleave",
                  reset,
                );
              };
            },
          );
        return () => {
          mm.revert();
          lenis.off("scroll", ScrollTrigger.update);
        };
      });
      return () => {
        document.removeEventListener("click", navigate);
        effects();
        lenis.destroy();
      };
    }
    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      clean?.();
    };
  }, [path]);
  return (
    <span id="viewer-cursor" aria-hidden="true">
      Live demo ↗
    </span>
  );
}
