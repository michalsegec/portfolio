"use client";

import { useEffect, useState } from "react";

// Mobile call bar. It shows up only after the hero's own call button has scrolled away,
// so the first screen never has two identical buttons.
export function StickyCall({ href, phone, watchId }: { href: string; phone: string; watchId: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => {
      // Show when the hero button is above the screen (scrolled past), not when it is still below.
      setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(target);
    return () => io.disconnect();
  }, [watchId]);

  return (
    <div
      className={`rh-dark fixed inset-x-0 bottom-0 z-10 bg-[var(--rh-soot)] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden ${
        show ? "" : "invisible"
      }`}
      aria-hidden={!show}
    >
      <a href={href} className="rh-btn rh-btn-brass w-full" tabIndex={show ? 0 : -1}>
        Zavolat {phone}
      </a>
    </div>
  );
}
