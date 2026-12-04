"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Applies a subtle 240ms transition on client-side route changes only.
 * Initial SSR load renders immediately with zero opacity/LCP delay.
 */
export default function RouteTransition({ children }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const containerRef = useRef(null);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const el = containerRef.current;
    if (!el || typeof el.animate !== "function") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const animation = el.animate(
      [
        { opacity: 0.78, transform: "translate3d(0, 6px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      {
        duration: 240,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );

    return () => animation.cancel();
  }, [pathname]);

  return (
    <div ref={containerRef} className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
