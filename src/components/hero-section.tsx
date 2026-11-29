"use client";

import * as React from "react";
import Image from "next/image";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { useI18n } from "@/context/language-context";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#";
const LATENCY_SAMPLES = [18, 21, 19, 23, 17, 20, 22, 19];

function formatCairoTime(now: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
}

/**
 * Isolated 1-second leaf widget so live latency and Cairo clock ticks
 * do not re-render the hero headline or portrait Image.
 */
function HeroLiveTelemetry() {
  const { t } = useI18n();
  const [tick, setTick] = React.useState<number | null>(null);

  React.useEffect(() => {
    const updateTick = () => setTick(Date.now());
    const initialTimer = window.setTimeout(updateTick, 0);
    const interval = window.setInterval(updateTick, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const latency =
    tick === null ? 18 : LATENCY_SAMPLES[Math.floor(tick / 1000) % LATENCY_SAMPLES.length];
  const cairoTime =
    tick === null ? "--:--:--" : formatCairoTime(new Date(tick));

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-4 border-b border-border font-mono text-[11px] uppercase tracking-[0.14em]">
      {/* Pulsing red live status dot + OPEN TO WORK - LIVE */}
      <div className="flex items-center gap-2.5 text-foreground font-semibold">
        <span className="relative flex size-2.5 shrink-0">
          <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full size-2.5 bg-primary" />
        </span>
        <span>{t("hero.liveStatus")}</span>
      </div>

      {/* Live edge latency + Cairo local clock */}
      <div
        dir="ltr"
        className="flex flex-wrap items-center gap-4 sm:gap-6 text-muted-foreground"
      >
        <div className="flex items-center gap-1.5">
          <span>{t("hero.latencyLabel")}:</span>
          <span className="text-primary font-semibold tabular-nums">
            {latency}ms
          </span>
        </div>
        <span aria-hidden="true" className="text-border">
          /
        </span>
        <div className="flex items-center gap-1.5">
          <span>{t("hero.cairoTimeLabel")}:</span>
          <span className="text-foreground font-semibold tabular-nums">
            {cairoTime} EET
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Isolated role rotator with crisp scramble effect that falls back to static
 * text rotation or immediate display under prefers-reduced-motion.
 */
function RoleRotator() {
  const { t, language } = useI18n();
  const shouldReduceMotion = useReducedMotion();

  const roles = React.useMemo(() => t("hero.roles").split("|"), [t]);
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [scrambledText, setScrambledText] = React.useState(
    () => roles[0] ?? ""
  );

  React.useEffect(() => {
    const cycleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(cycleTimer);
  }, [roles.length]);

  React.useEffect(() => {
    const target = roles[roleIndex] ?? "";
    if (shouldReduceMotion || language === "ar") {
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(8, target.length);
    const scrambleInterval = window.setInterval(() => {
      frame += 1;
      if (frame >= totalFrames) {
        setScrambledText(target);
        window.clearInterval(scrambleInterval);
        return;
      }

      const scrambled = target
        .split("")
        .map((char, idx) => {
          if (char === " " || idx < frame) return char;
          return SCRAMBLE_CHARS[(idx + frame * 3) % SCRAMBLE_CHARS.length];
        })
        .join("");
      setScrambledText(scrambled);
    }, 34);

    return () => window.clearInterval(scrambleInterval);
  }, [roleIndex, roles, shouldReduceMotion, language]);

  const targetRole = roles[roleIndex] ?? "";
  const displayText =
    shouldReduceMotion || language === "ar" ? targetRole : scrambledText;

  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-primary">
      <span aria-hidden="true" className="font-bold">
        [
      </span>
      <span className="min-w-[14ch] tabular-nums">{displayText}</span>
      <span aria-hidden="true" className="font-bold">
        ]
      </span>
    </div>
  );
}

export function HeroSection() {
  const { t, language } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-x-clip pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-24 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 sm:space-y-10">
        {/* Top Live Telemetry Bar */}
        <HeroLiveTelemetry />

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-end">
          {/* Primary Copy Column (renders immediately at opacity: 1 for <1.5s LCP) */}
          <m.div
            style={shouldReduceMotion ? undefined : { y: textY }}
            className="lg:col-span-8 min-w-0 flex flex-col items-start text-start"
          >
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                00 / {t("hero.roleBadge")}
              </span>
              <span aria-hidden="true" className="text-border">
                —
              </span>
              <RoleRotator key={language} />
            </div>

            {/* Oversized Editorial Display Headline */}
            <h1 className="font-display font-semibold text-[clamp(2.1rem,5.2vw,4.45rem)] leading-[1.03] tracking-[-0.025em] text-foreground mb-5 sm:mb-6">
              {t("hero.headline")}
            </h1>

            {/* Editorial Deck Subheadline */}
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-7 sm:mb-8">
              {t("hero.subheadline")}
            </p>

            {/* Magnetic Action Links */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Magnetic strength={0.18} className="w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  variant="crimson"
                  className="w-full sm:w-auto h-12 px-7 font-mono text-xs uppercase tracking-[0.14em]"
                >
                  <a
                    href="/MohamedMarzoukHammadResume.pdf"
                    download="MohamedMarzoukHammadResume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="size-4" />
                    <span>{t("hero.downloadCv")}</span>
                  </a>
                </Button>
              </Magnetic>

              <Magnetic strength={0.18} className="w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-7 font-mono text-xs uppercase tracking-[0.14em]"
                >
                  <a href="#projects">
                    <span>{t("hero.viewProjects")}</span>
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </a>
                </Button>
              </Magnetic>
            </div>

            {/* Editorial Metadata Strip */}
            <div className="mt-8 sm:mt-10 pt-5 border-t border-border w-full flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              <span>{t("hero.location")}</span>
              <span>{t("hero.experienceBadge")}</span>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4"
              >
                <span>{t("hero.scrollCue")}</span>
                <ArrowDown className="size-3.5" />
              </a>
            </div>
          </m.div>

          {/* Architectural Rectangular Portrait Column (NO circular crop or rings) */}
          <m.div
            style={shouldReduceMotion ? undefined : { y: portraitY }}
            className="lg:col-span-4 min-w-0"
          >
            <figure className="relative border border-border bg-card p-2 sm:p-2.5">
              {/* Crimson Corner Registration Marks */}
              <span
                aria-hidden="true"
                className="absolute -top-px -start-px w-3 h-3 border-t-2 border-s-2 border-primary pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute -top-px -end-px w-3 h-3 border-t-2 border-e-2 border-primary pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -start-px w-3 h-3 border-b-2 border-s-2 border-primary pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -end-px w-3 h-3 border-b-2 border-e-2 border-primary pointer-events-none"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                <Image
                  src="/image1.jpg"
                  alt="Mohamed Marzouk"
                  width={480}
                  height={600}
                  preload
                  sizes="(max-width: 1024px) 92vw, 380px"
                  className="size-full object-cover grayscale-[12%] contrast-[1.04] transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>

              <figcaption className="pt-2.5 pb-0.5 px-1 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="truncate">{t("hero.figCaption")}</span>
                <span className="text-primary font-semibold shrink-0">
                  PORTRAIT
                </span>
              </figcaption>
            </figure>
          </m.div>
        </div>
      </div>
    </section>
  );
}
