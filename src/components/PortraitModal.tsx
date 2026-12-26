import { type RefObject, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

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
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusTo?.current?.focus();
    }
  }, [open, onClose, returnFocusTo]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="no-print portrait-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
    >
      <div className="surface-raised portrait-dialog relative w-full max-w-[360px] overflow-hidden rounded-3xl p-3 sm:max-w-[400px]">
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
            className="absolute top-2.5 right-2.5 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/90 backdrop-blur-md transition-colors hover:bg-black/65 hover:text-white active:scale-95"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-3 px-1.5 pb-0.5">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{location}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
