import { useLayoutEffect } from "react";
import { flushSync } from "react-dom";

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
let activeTransition;

export function changePreference(update, origin, unchanged = false) {
  if (unchanged && !activeTransition) {
    update();
    return;
  }
  activeTransition?.skipTransition();
  if (!motion.matches || !document.startViewTransition) {
    update();
    return;
  }

  const root = document.documentElement;
  root.dataset.transition = origin ? "theme" : "language";
  if (origin) {
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    root.style.setProperty("--origin", x + "px " + y + "px");
    root.style.setProperty("--radius", radius + "px");
  }
  const transition = document.startViewTransition(() => flushSync(update));
  // Skipping a transition rejects ready, but its DOM update still runs.
  transition.ready.catch((error) => {
    if (error.name !== "AbortError") console.warn(error);
  });
  activeTransition = transition;
  transition.finished.finally(() => {
    if (activeTransition !== transition) return;
    activeTransition = null;
    delete root.dataset.transition;
    root.style.removeProperty("--origin");
    root.style.removeProperty("--radius");
  });
}

export function useReveals(showAll) {
  useLayoutEffect(() => {
    if (!motion.matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.replace("pending-reveal", "revealed");
      }
    });
    document
      .querySelectorAll(
        "#gallery article, #skills, footer, .toolbar, #education",
      )
      .forEach((el) => {
        if (el.classList.contains("revealed")) return;
        el.classList.add("pending-reveal");
        observer.observe(el);
      });
    return () => observer.disconnect();
  }, [showAll]);
}

export function moveGlow(event) {
  if (event.pointerType !== "mouse" || !motion.matches) return;
  const { style, clientWidth, clientHeight } = event.currentTarget;
  const { offsetX: x, offsetY: y } = event.nativeEvent;
  style.setProperty("--x", x + "px");
  style.setProperty("--y", y + "px");
  style.setProperty("--dx", x / clientWidth - 0.5);
  style.setProperty("--dy", y / clientHeight - 0.5);
}
