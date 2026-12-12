import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const Fx = () => {
  const { pathname } = useLocation();

  // reveal + magnetic + tilt, re-armed per route
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const enablePlayfulMotion = pathname === "/";
    const cleanups = [];
    const timer = window.setTimeout(() => {
      const reveals = Array.from(document.querySelectorAll(".reveal"));
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      const arm = (elements) => {
        if (reduce) elements.forEach((el) => el.classList.add("in"));
        else elements.forEach((el) => io.observe(el));
      };
      arm(reveals);
      // Pages load lazily, so on a direct visit or refresh their .reveal
      // elements can arrive after this runs. Arm those as they appear.
      const mo = new MutationObserver(() => {
        arm(document.querySelectorAll(".reveal:not(.in)"));
      });
      mo.observe(document.body, { childList: true, subtree: true });
      cleanups.push(() => {
        io.disconnect();
        mo.disconnect();
      });

      if (enablePlayfulMotion && fine && !reduce) document.querySelectorAll(".magnetic").forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          const shiftX = Math.max(-3, Math.min(3, x * 0.1));
          const shiftY = Math.max(-2, Math.min(2, y * 0.12));
          el.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
        };
        const leave = () => {
          el.style.transform = "";
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
      });

      if (enablePlayfulMotion && fine && !reduce) {
        document.querySelectorAll(".tilt").forEach((el) => {
          const move = (e) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 10}deg) translateY(-4px)`;
          };
          const leave = () => {
            el.style.transform = "";
          };
          el.addEventListener("mousemove", move);
          el.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", move);
            el.removeEventListener("mouseleave", leave);
          });
        });
      }
    }, 0);

    return () => {
      window.clearTimeout(timer);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
};

export default Fx;
