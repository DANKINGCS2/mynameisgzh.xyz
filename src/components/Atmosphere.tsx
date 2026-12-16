import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);
export default function Atmosphere({ page }: { page?: string }) {
  const cursor = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion:no-preference)", () => {
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.16,
        prevent: (node) => !!node.closest("dialog,.rail,.roster,.mix-list"),
      });
      lenis.on("scroll", ScrollTrigger.update);
      const refresh = () => ScrollTrigger.refresh();
      const observer = new ResizeObserver(refresh);
      observer.observe(document.body);
      return () => {
        observer.disconnect();
        lenis.destroy();
      };
    });
    mm.add("(pointer:fine) and (prefers-reduced-motion:no-preference)", () => {
      const el = cursor.current!;
      const x = gsap.quickTo(el, "x", { duration: 0.23, ease: "power3" }),
        y = gsap.quickTo(el, "y", { duration: 0.23, ease: "power3" });
      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        el.style.opacity = document.querySelector("dialog[open]") ? "0" : "1";
        el.classList.toggle(
          "aim",
          !!(e.target as Element).closest("button,a,input,summary"),
        );
      };
      const hide = () => (el.style.opacity = "0");
      window.addEventListener("pointermove", move);
      document.addEventListener("pointerleave", hide);
      return () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", hide);
      };
    });
    return () => mm.revert();
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  return <div className="orbit-cursor" aria-hidden ref={cursor} />;
}
export function useReveal(key: number | string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion:no-preference)", () => {
        document
          .querySelectorAll(
            ".liner,.notes p,.letter-copy,.shelf,.jacket,.contacts details",
          )
          .forEach((el) => {
            gsap.from(el, {
              scrollTrigger: { trigger: el, start: "top 98%", once: true },
              opacity: 0,
              y: 25,
              duration: 0.6,
              clearProps: "opacity,transform",
            });
          });
      });
      return () => mm.revert();
    },
    { dependencies: [key], revertOnUpdate: true },
  );
}
