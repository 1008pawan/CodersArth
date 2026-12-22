import { useEffect, useRef, useState } from "react";
export function useReveal(pageKey) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) =>
            e.isIntersecting &&
            (e.target.classList.add("in"), io.unobserve(e.target)),
        ),
      { threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pageKey]);
}
export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (n) => {
        const p = Math.min(1, (n - start) / 1600);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}
export function GlobalCursor() {
  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "global-cursor-dot";
    ring.className = "global-cursor-ring";
    document.body.append(dot, ring);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let visible = false;
    let frame = 0;

    const updateDot = () => {
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(animateRing);
    };

    const moveCursor = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }
      updateDot();
    };

    const hideCursor = () => {
      visible = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    };

    const updateHoverState = (event) => {
      const element = event.target instanceof Element ? event.target : null;
      const target = element?.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor='pointer']",
      );
      ring.classList.toggle("is-hovering", Boolean(target));
      dot.classList.toggle("is-hovering", Boolean(target));
    };

    const handleMouseOut = (event) => {
      if (!event.relatedTarget) hideCursor();
    };

    const pressCursor = () => {
      ring.classList.add("is-pressed");
      dot.classList.add("is-pressed");
    };

    const releaseCursor = () => {
      ring.classList.remove("is-pressed");
      dot.classList.remove("is-pressed");
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mouseover", updateHoverState, { passive: true });
    window.addEventListener("mousedown", pressCursor);
    window.addEventListener("mouseup", releaseCursor);
    window.addEventListener("mouseleave", hideCursor);
    frame = requestAnimationFrame(animateRing);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mouseover", updateHoverState);
      window.removeEventListener("mousedown", pressCursor);
      window.removeEventListener("mouseup", releaseCursor);
      window.removeEventListener("mouseleave", hideCursor);
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
export function Spot({ children, className = "", href }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return href ? (
    <a href={href} onMouseMove={move} className={`spot ${className}`}>
      {children}
    </a>
  ) : (
    <div onMouseMove={move} className={`spot ${className}`}>
      {children}
    </div>
  );
}
