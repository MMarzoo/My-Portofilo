"use client";

import * as React from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const GLOW_HALF_SIZE = 280;

export function BackgroundGrid() {
  const shouldReduceMotion = useReducedMotion();
  const [isPointerVisible, setIsPointerVisible] = React.useState(false);

  const cursorX = useMotionValue(-GLOW_HALF_SIZE);
  const cursorY = useMotionValue(-GLOW_HALF_SIZE);

  const smoothX = useSpring(cursorX, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });
  const smoothY = useSpring(cursorY, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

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
      cursorX.set(event.clientX - GLOW_HALF_SIZE);
      cursorY.set(event.clientY - GLOW_HALF_SIZE);
      setIsPointerVisible((prev) => (prev ? prev : true));
    };

    const handlePointerLeave = () => {
      setIsPointerVisible(false);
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
  }, [cursorX, cursorY, shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-50 overflow-hidden"
    >
      {/* Subtle Dot/Grid Matrix */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Cursor-reactive GPU-composited radial spotlight */}
      {!shouldReduceMotion && (
        <m.div
          style={{
            x: smoothX,
            y: smoothY,
            willChange: "transform, opacity",
          }}
          animate={{ opacity: isPointerVisible ? 1 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="absolute top-0 left-0 size-[560px] rounded-full bg-gradient-radial from-sky-500/15 via-sky-400/5 to-transparent bg-sky-500/[0.08] dark:bg-sky-400/[0.11] blur-3xl pointer-events-none"
        />
      )}

      {/* Top subtle ambient glow */}
      <div className="absolute top-0 inset-x-0 mx-auto w-full max-w-6xl h-80 bg-gradient-to-b from-sky-500/10 via-primary/5 to-transparent blur-3xl pointer-events-none" />
    </div>
  );
}
