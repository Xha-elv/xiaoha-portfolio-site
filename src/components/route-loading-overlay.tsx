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
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onStart = () => {
      transitioningRef.current = true;
      setMounted(true);
      setActive(true);
    };

    window.addEventListener(ENTER_EVENT, onStart);
    return () => window.removeEventListener(ENTER_EVENT, onStart);
  }, []);

  useEffect(() => {
    if (!transitioningRef.current || pathname !== "/home") return;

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
