"use client";

import { useEffect, useRef, useState } from "react";

let sharedObserver = null;
const observedCallbacks = new WeakMap();

function getSharedObserver() {
  if (sharedObserver || typeof IntersectionObserver === "undefined") {
    return sharedObserver;
  }

  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          const trigger = observedCallbacks.get(entry.target);
          if (trigger) {
            trigger();
            observedCallbacks.delete(entry.target);
          }
          sharedObserver?.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.01,
      rootMargin: "0px 0px -20px 0px",
    },
  );

  return sharedObserver;
}

/**
 * Viewport-triggered reveal wrapper backed by a single shared IntersectionObserver.
 * Keeps parent sections as Server Components while animating opacity/transform once.
 */
export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  duration,
  className = "",
  style,
  children,
  ...props
}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = getSharedObserver();
    if (!observer) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    observedCallbacks.set(el, () => setRevealed(true));
    observer.observe(el);

    return () => {
      observedCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [revealed]);

  const baseClass =
    variant === "image"
      ? "ms-image-reveal"
      : variant === "frame"
        ? "ms-frame-reveal"
        : "ms-reveal";

  const mergedStyle = {
    ...(delay ? { "--ms-delay": `${delay}ms` } : {}),
    ...(duration ? { "--ms-duration": `${duration}ms` } : {}),
    ...style,
  };

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      data-revealed={revealed ? "true" : "false"}
      className={`${baseClass} ${className}`.trim()}
      style={Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
