"use client";

import * as React from "react";
import Image from "next/image";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Download, FolderGit2, Sparkles, Zap, Code2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/language-context";

export function HeroSection() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 38]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex items-center justify-center overflow-x-clip py-10 sm:py-14 lg:py-20"
    >
      {/* Background ambient glows (with subtle GPU scroll parallax) */}
      <m.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: orbParallaxY }}
        className="absolute inset-0 pointer-events-none -z-10"
      >
        <div className="absolute top-12 start-[10%] size-56 sm:size-80 bg-sky-500/10 dark:bg-sky-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-8 end-[10%] size-56 sm:size-80 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl" />
      </m.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* Text Column — immediately visible at opacity: 1 for fast LCP */}
          <m.div
            style={shouldReduceMotion ? undefined : { y: textParallaxY }}
            className="lg:col-span-7 min-w-0 flex flex-col items-start text-start"
          >
            {/* Top pill badge */}
            <m.div
              initial={shouldReduceMotion ? false : { opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] sm:text-xs font-semibold tracking-wide uppercase shadow-xs"
            >
              <Sparkles className="size-3.5 text-sky-500 animate-pulse motion-reduce:animate-none" />
              <span>{t("hero.roleBadge")}</span>
            </m.div>

            {/* Headline (renders immediately without opacity:0 for <1.5s LCP) */}
            <m.h1
              initial={shouldReduceMotion ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-[1.875rem] leading-[1.15] sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-extrabold tracking-tight text-foreground mb-4 sm:mb-5"
            >
              {t("hero.headline")}
            </m.h1>

            {/* Sub-headline */}
            <m.p
              initial={shouldReduceMotion ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-7 max-w-xl font-normal"
            >
              {t("hero.subheadline")}
            </m.p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <m.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                className="w-full sm:w-auto"
              >
                <Button
                  asChild
                  size="lg"
                  variant="glow"
                  className="w-full sm:w-auto h-11 sm:h-12 px-6 rounded-xl font-semibold gap-2 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/40"
                >
                  <a
                    href="/MohamedMarzoukHammadResume.pdf"
                    download="MohamedMarzoukHammadResume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="size-4.5" />
                    <span>{t("hero.downloadCv")}</span>
                  </a>
                </Button>
              </m.div>

              <m.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                className="w-full sm:w-auto"
              >
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-11 sm:h-12 px-6 rounded-xl font-semibold gap-2 border-border/80 hover:bg-accent/15"
                >
                  <a href="#projects">
                    <FolderGit2 className="size-4.5 text-primary" />
                    <span>{t("hero.viewProjects")}</span>
                  </a>
                </Button>
              </m.div>
            </div>

            {/* Micro Highlights */}
            <div className="mt-7 sm:mt-8 pt-5 border-t border-border/60 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-muted-foreground w-full">
              <div className="flex items-center gap-2">
                <Terminal className="size-4 text-primary shrink-0" />
                <span>Next.js 16 & React 19</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="size-4 text-emerald-500 shrink-0" />
                <span>WebSockets & Real-Time</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="size-4 text-sky-500 shrink-0" />
                <span>TypeScript & Clean Code</span>
              </div>
            </div>
          </m.div>

          {/* Portrait Column — sized to prevent overflow at 320px */}
          <m.div
            style={shouldReduceMotion ? undefined : { y: portraitParallaxY }}
            className="lg:col-span-5 min-w-0 flex items-center justify-center relative py-2 sm:py-4"
          >
            <div className="relative size-56 sm:size-72 md:size-80 flex items-center justify-center">
              {/* Slow ambient pulse aura */}
              {!shouldReduceMotion && (
                <m.div
                  aria-hidden="true"
                  animate={{
                    scale: [1, 1.07, 1],
                    opacity: [0.25, 0.5, 0.25],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -inset-3 sm:-inset-5 rounded-full bg-gradient-to-tr from-sky-500/25 via-primary/30 to-indigo-500/25 blur-2xl -z-10 pointer-events-none"
                />
              )}

              {/* Orbital Rings (kept cleanly within container padding) */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-sky-500/20 dark:border-sky-400/30 -z-10 animate-[spin_22s_linear_infinite] motion-reduce:animate-none"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full border border-dashed border-border/60 -z-10 hidden sm:block"
              />

              {/* Circular Portrait Frame */}
              <div className="relative size-48 sm:size-64 md:size-72 rounded-full p-1.5 sm:p-2 bg-gradient-to-b from-sky-400/40 via-border/50 to-indigo-500/40 shadow-2xl">
                <div className="relative size-full rounded-full overflow-hidden bg-zinc-900 border-2 border-background/80 shadow-inner">
                  <Image
                    src="/image1.jpg"
                    alt="Mohamed Marzouk"
                    width={400}
                    height={400}
                    preload
                    sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, 288px"
                    className="size-full object-cover rounded-full drop-shadow-md transition-transform duration-500 hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                </div>
              </div>

              {/* Floating Pill Badges */}
              <m.div
                animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }
                className="absolute -top-1 start-0 sm:start-2 px-3 py-1.5 rounded-xl border border-border/80 bg-background/85 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <span className="size-2 rounded-full bg-sky-500 animate-ping motion-reduce:animate-none" />
                <span className="text-[11px] sm:text-xs font-semibold text-foreground whitespace-nowrap">
                  Next.js App Router
                </span>
              </m.div>

              <m.div
                animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.8,
                      }
                }
                className="absolute -bottom-1 end-0 sm:end-2 px-3 py-1.5 rounded-xl border border-border/80 bg-background/85 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <Zap className="size-3.5 text-emerald-500 shrink-0" />
                <span className="text-[11px] sm:text-xs font-semibold text-foreground whitespace-nowrap">
                  WebSocket Real-Time
                </span>
              </m.div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
