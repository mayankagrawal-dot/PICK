"use client";

import { useEffect } from "react";

/**
 * Registers the offline service worker in production builds only — and only
 * once the browser is idle after load, so its precache downloads never compete
 * with the page's own first paint.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    let idleId: number | undefined;
    let timer: number | undefined;
    const register = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
    const schedule = () => {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(register, { timeout: 5000 });
        else register();
      }, 4000);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (timer) window.clearTimeout(timer);
      if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    };
  }, []);
  return null;
}
