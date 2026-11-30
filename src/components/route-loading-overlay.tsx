"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Loading } from "animal-island-ui";

const ENTER_EVENT = "portfolio-enter-start";

export function startEnterTransition() {
  window.dispatchEvent(new Event(ENTER_EVENT));
}

export function RouteLoadingOverlay() {
  const pathname = usePathname();
  const transitioningRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  const isHomePath = (currentPath: string) => {
    const normalized = currentPath.replace(/\/+$/, "") || "/";
    return normalized === "/home" || normalized.endsWith("/home");
  };

  useEffect(() => {
    const onStart = () => {
      transitioningRef.current = true;
      setMounted(true);
      setActive(true);

      fallbackTimerRef.current = window.setTimeout(() => {
        transitioningRef.current = false;
        setMounted(false);
      }, 3200);
    };

    window.addEventListener(ENTER_EVENT, onStart);
    return () => {
      window.removeEventListener(ENTER_EVENT, onStart);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!transitioningRef.current || !isHomePath(pathname)) return;

    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    const reveal = window.setTimeout(() => {
      setActive(false);
    }, 80);
    const cleanup = window.setTimeout(() => {
      transitioningRef.current = false;
      setMounted(false);
    }, 1600);

    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(cleanup);
    };
  }, [pathname]);

  if (!mounted) return null;

  return (
    <div className="route-loading-overlay">
      <Loading active={active} />
    </div>
  );
}
