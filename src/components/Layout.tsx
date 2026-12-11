import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import { useSettings } from "../context/SettingsContext";
import { Header } from "./Header";
import { LoadingState } from "./StatusMessage";

export function Layout() {
  const { t } = useSettings();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  // A client-side transition does not move focus by itself, so screen readers would miss it.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t("skipLink")}
      </a>
      <Header />
      <main id="main" className="container" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<LoadingState />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="footer">
        <p className="container">{t("footer")}</p>
      </footer>
    </>
  );
}
