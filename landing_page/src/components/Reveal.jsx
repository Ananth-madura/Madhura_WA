import React, { useEffect, useRef, useState } from "react";

/* Scroll-reveal wrapper ------------------------------------------------
   One IntersectionObserver per instance, disconnected after the first
   intersection (reveal once, never re-hide on scroll back up).
   Variants map to CSS in index.css: up (default), left, right, scale, blur.
   `delay` sets a stagger in milliseconds.                                */

export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      style={{ "--reveal-delay": `${delay}ms` }}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
