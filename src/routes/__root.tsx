import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { initSmoothScroll } from "@/lib/smooth-scroll";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="surface-raised max-w-md rounded-2xl p-8 text-center">
        <h1 className="font-mono text-6xl font-semibold text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Seite nicht gefunden</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="btn-accent inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold"
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="surface-raised max-w-md rounded-2xl p-8 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Seite konnte nicht geladen werden
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Es ist ein unerwarteter Fehler aufgetreten. Bitte versuchen Sie es erneut oder kehren Sie
          zur Startseite zurück.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-accent inline-flex cursor-pointer items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Erneut versuchen
          </button>
          <a
            href="/"
            className="btn-tactile inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium"
          >
            Zur Startseite
          </a>
        </div>
      </div>
    </div>
  );
}

const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&!window.matchMedia("(prefers-color-scheme: light)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}`;
const INTRO_INIT_SCRIPT = `try{var isHome=window.location.pathname==="/";var hasTab=new URLSearchParams(window.location.search).has("tab");var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var isDesktop=window.matchMedia("(min-width: 1024px)").matches;if(isHome&&!hasTab&&!reduced&&isDesktop){document.documentElement.dataset.intro="pending";}}catch(e){}`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Dmytro Popov – Lebenslauf" },
      { name: "author", content: "Dmytro Popov" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png?v=2", type: "image/png", sizes: "180x180" },
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "any" },
      { rel: "apple-touch-icon", href: "/favicon.png?v=2" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useEffect(() => initSmoothScroll(), []);
  return <Outlet />;
}
