import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "@/components/Icons";
import { pauseSmoothScroll, resumeSmoothScroll } from "@/lib/smooth-scroll";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FALLBACK_ORIGIN_TRANSFORM = "translate3d(0, 12px, 0) scale(0.92)";

function computeOriginTransform(
  dialogEl: HTMLElement,
  triggerEl: HTMLElement | null | undefined,
): string {
  if (!triggerEl) return FALLBACK_ORIGIN_TRANSFORM;
  const triggerRect = triggerEl.getBoundingClientRect();
  if (triggerRect.width === 0 || triggerRect.height === 0) {
    return FALLBACK_ORIGIN_TRANSFORM;
  }

  const dx = triggerRect.left + triggerRect.width / 2 - window.innerWidth / 2;
  const dy = triggerRect.top + triggerRect.height / 2 - window.innerHeight / 2;
  const dialogWidth = dialogEl.offsetWidth;
  const rawScale = dialogWidth > 0 ? triggerRect.width / dialogWidth : 0.25;
  const scale = Math.min(Math.max(rawScale, 0.2), 0.45);

  return `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
}

interface PortraitModalProps {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  name: string;
  location: string;
  returnFocusTo?: RefObject<HTMLElement | null>;
}

export function PortraitModal({
  open,
  onClose,
  src,
  alt,
  name,
  location,
  returnFocusTo,
}: PortraitModalProps) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) {
    setMounted(true);
  }

  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);
  const openRafRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const closeCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pauseSmoothScroll();

    return () => {
      document.body.style.overflow = prevOverflow;
      resumeSmoothScroll();
    };
  }, [mounted]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  useIsomorphicLayoutEffect(() => {
    if (!mounted) return;

    const backdropEl = backdropRef.current;
    const dialogEl = dialogRef.current;
    if (!backdropEl || !dialogEl) return;

    const cancelPendingClose = () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (closeCleanupRef.current) {
        closeCleanupRef.current();
        closeCleanupRef.current = null;
      }
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      cancelPendingClose();

      if (!hasOpenedRef.current) {
        const origin = computeOriginTransform(dialogEl, returnFocusTo?.current);
        backdropEl.dataset.state = "opening";
        dialogEl.dataset.state = "opening";
        dialogEl.style.transition = "none";
        dialogEl.style.transform = prefersReduced ? "none" : origin;
        dialogEl.style.opacity = "0";
        void dialogEl.offsetWidth;

        openRafRef.current = window.requestAnimationFrame(() => {
          openRafRef.current = null;
          hasOpenedRef.current = true;
          dialogEl.style.transition = "";
          backdropEl.dataset.state = "open";
          dialogEl.dataset.state = "open";
          dialogEl.style.transform = prefersReduced ? "none" : "translate3d(0, 0, 0) scale(1)";
          dialogEl.style.opacity = "1";
          closeBtnRef.current?.focus({ preventScroll: true });
        });
      } else {
        dialogEl.style.transition = "";
        backdropEl.dataset.state = "open";
        dialogEl.dataset.state = "open";
        dialogEl.style.transform = prefersReduced ? "none" : "translate3d(0, 0, 0) scale(1)";
        dialogEl.style.opacity = "1";
        closeBtnRef.current?.focus({ preventScroll: true });
      }

      return () => {
        if (openRafRef.current !== null) {
          window.cancelAnimationFrame(openRafRef.current);
          openRafRef.current = null;
        }
      };
    }

    if (openRafRef.current !== null) {
      window.cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }

    if (!hasOpenedRef.current) {
      setMounted(false);
      returnFocusTo?.current?.focus({ preventScroll: true });
      return;
    }

    const origin = computeOriginTransform(dialogEl, returnFocusTo?.current);
    backdropEl.dataset.state = "closing";
    dialogEl.dataset.state = "closing";
    dialogEl.style.transition = "";
    dialogEl.style.transform = prefersReduced ? "none" : origin;
    dialogEl.style.opacity = "0";

    const expectedProperty = prefersReduced ? "opacity" : "transform";

    const finishClose = () => {
      cancelPendingClose();
      hasOpenedRef.current = false;
      setMounted(false);
      returnFocusTo?.current?.focus({ preventScroll: true });
    };

    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === dialogEl && event.propertyName === expectedProperty) {
        finishClose();
      }
    };

    dialogEl.addEventListener("transitionend", handleTransitionEnd);
    closeCleanupRef.current = () => {
      dialogEl.removeEventListener("transitionend", handleTransitionEnd);
    };
    closeTimerRef.current = window.setTimeout(finishClose, prefersReduced ? 220 : 340);

    return () => {
      cancelPendingClose();
    };
  }, [open, mounted, returnFocusTo]);

  if (!mounted || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      data-lenis-prevent
      onClick={(event) => {
        if (open && event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="no-print portrait-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
    >
      <div
        ref={dialogRef}
        className="surface-raised portrait-dialog relative w-full max-w-[360px] overflow-hidden rounded-3xl p-3 sm:max-w-[400px]"
      >
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-recessed">
          <img
            src={src}
            alt={alt}
            width={768}
            height={960}
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Porträtfoto schließen"
            className="portrait-meta portrait-close-btn absolute top-2.5 right-2.5 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/90 backdrop-blur-md hover:bg-black/65 hover:text-white active:scale-95"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="portrait-meta mt-3 px-1.5 pb-0.5">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{location}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
