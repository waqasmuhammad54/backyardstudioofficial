import { useEffect } from "react";

/**
 * While the full-screen menu is open: stop the page scrolling, keep the
 * keyboard and screen reader out of the page behind it, close on Escape.
 */
export function useMobileMenu(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer, .action-bar");
    document.body.style.overflow = "hidden";
    behind.forEach((element) => { element.inert = true; });
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((element) => { element.inert = false; });
      window.removeEventListener("keydown", onKey);
    };
    // `close` only sets state, so a new identity per render does not matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}
