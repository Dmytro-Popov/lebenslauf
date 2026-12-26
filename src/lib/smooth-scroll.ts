import Lenis from "lenis";

let lenis: Lenis | null = null;
let rafId: number | null = null;
let pauseCount = 0;

function isReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function stopLenis(): void {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}

function startLenis(): void {
  if (lenis || isReducedMotion()) return;

  const instance = new Lenis({
    lerp: 0.11,
    smoothWheel: true,
    syncTouch: false,
  });

  if (pauseCount > 0) {
    instance.stop();
  }

  lenis = instance;

  const onFrame = (time: number) => {
    instance.raf(time);
    rafId = window.requestAnimationFrame(onFrame);
  };

  rafId = window.requestAnimationFrame(onFrame);
}

export function initSmoothScroll(): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const media = window.matchMedia("(prefers-reduced-motion: reduce)");

  const handleChange = () => {
    if (media.matches) {
      stopLenis();
    } else {
      startLenis();
    }
  };

  startLenis();
  media.addEventListener("change", handleChange);

  return () => {
    media.removeEventListener("change", handleChange);
    stopLenis();
  };
}

export function pauseSmoothScroll(): void {
  pauseCount += 1;
  if (pauseCount === 1) {
    lenis?.stop();
  }
}

export function resumeSmoothScroll(): void {
  if (pauseCount === 0) return;
  pauseCount -= 1;
  if (pauseCount === 0) {
    lenis?.start();
  }
}

export function refreshSmoothScroll(): void {
  lenis?.resize();
}

export function scrollToTop(): void {
  if (typeof window === "undefined") return;
  const prefersReduced = isReducedMotion();
  if (lenis && !prefersReduced) {
    lenis.scrollTo(0, { duration: 0.55 });
    return;
  }
  window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
}

export function scrollToElement(
  el: HTMLElement,
  options?: { offset?: number; block?: ScrollLogicalPosition; duration?: number },
): void {
  if (typeof window === "undefined") return;
  const prefersReduced = isReducedMotion();
  if (lenis && !prefersReduced) {
    let offset = options?.offset ?? 0;
    if (options?.block === "center" && options.offset === undefined) {
      const rect = el.getBoundingClientRect();
      offset = Math.min(0, -(window.innerHeight - rect.height) / 2);
    }
    lenis.scrollTo(el, { offset, duration: options?.duration ?? 0.65 });
    return;
  }
  el.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
    block: options?.block ?? "start",
  });
}
