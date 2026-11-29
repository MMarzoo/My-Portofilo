"use client";

import * as React from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const CURSOR_GLOW_HALF = 220;
const CURSOR_RING_HALF = 14;

export function BackgroundGrid() {
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = React.useState(false);

  const rawX = useMotionValue(-CURSOR_GLOW_HALF);
  const rawY = useMotionValue(-CURSOR_GLOW_HALF);
  const ringRawX = useMotionValue(-CURSOR_RING_HALF);
  const ringRawY = useMotionValue(-CURSOR_RING_HALF);

  const glowX = useSpring(rawX, { stiffness: 160, damping: 28, mass: 0.45 });
  const glowY = useSpring(rawY, { stiffness: 160, damping: 28, mass: 0.45 });
  const ringX = useSpring(ringRawX, { stiffness: 420, damping: 32, mass: 0.25 });
  const ringY = useSpring(ringRawY, { stiffness: 420, damping: 32, mass: 0.25 });

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      rawX.set(event.clientX - CURSOR_GLOW_HALF);
      rawY.set(event.clientY - CURSOR_GLOW_HALF);
      ringRawX.set(event.clientX - CURSOR_RING_HALF);
      ringRawY.set(event.clientY - CURSOR_RING_HALF);
      setIsVisible((prev) => (prev ? prev : true));
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
    };
  }, [rawX, rawY, ringRawX, ringRawY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-50 overflow-hidden"
    >
      {/* Subtle architectural magazine grid lines */}
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 grid grid-cols-4 lg:grid-cols-12 gap-0 opacity-40">
        <div className="border-s border-border/35 h-full" />
        <div className="hidden lg:block lg:col-span-3" />
        <div className="hidden lg:block border-s border-border/25 h-full lg:col-span-3" />
        <div className="hidden lg:block border-s border-border/25 h-full lg:col-span-4" />
        <div className="col-span-3 lg:col-span-1 border-e border-border/35 h-full" />
      </div>

      {/* Desktop-only red cursor-follow glow & crisp crosshair ring */}
      {!shouldReduceMotion && (
        <>
          <m.div
            style={{
              x: glowX,
              y: glowY,
              willChange: "transform, opacity",
            }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-0 left-0 size-[440px] rounded-full bg-primary/[0.06] dark:bg-primary/[0.08] blur-3xl pointer-events-none"
          />
          <m.div
            style={{
              x: ringX,
              y: ringY,
              willChange: "transform, opacity",
            }}
            animate={{ opacity: isVisible ? 0.65 : 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center fixed top-0 left-0 size-7 rounded-full border border-primary/50 pointer-events-none"
          >
            <span className="size-1 rounded-full bg-primary" />
          </m.div>
        </>
      )}
    </div>
  );
}
