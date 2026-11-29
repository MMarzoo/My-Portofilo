"use client";

import * as React from "react";
import {
  m,
  animate,
  motionValue,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useI18n } from "@/context/language-context";

function NumberTicker({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLSpanElement>(null);
  const numberRef = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-40px" });

  React.useEffect(() => {
    const el = numberRef.current;
    if (!el || !isInView) return;

    if (shouldReduceMotion) {
      el.textContent = String(value);
      return;
    }

    const mv = motionValue(0);
    const unsubscribe = mv.on("change", (latest) => {
      el.textContent = String(Math.round(latest));
    });

    const controls = animate(mv, value, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [isInView, value, shouldReduceMotion]);

  return (
    <span
      ref={containerRef}
      dir="ltr"
      className="inline-block font-display font-bold tracking-[-0.03em] tabular-nums"
    >
      {prefix}
      <span ref={numberRef}>{value}</span>
      {suffix}
    </span>
  );
}

export function MetricsSection() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const chapterNumY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const metrics = [
    {
      index: "01.A",
      value: 35,
      prefix: "+",
      suffix: "%",
      title: t("metrics.item1.title"),
      desc: t("metrics.item1.desc"),
      detail: "SWR & Edge Middleware Pipelines",
    },
    {
      index: "01.B",
      value: 35,
      prefix: "+",
      suffix: "%",
      title: t("metrics.item2.title"),
      desc: t("metrics.item2.desc"),
      detail: "Binary WebSockets & State Reconciliation",
    },
    {
      index: "01.C",
      value: 20,
      prefix: "-",
      suffix: "%",
      title: t("metrics.item3.title"),
      desc: t("metrics.item3.desc"),
      detail: "Fast Initial Rendering & Instant Routing",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-16 sm:py-20 lg:py-24 border-b border-border relative"
    >
      {/* Preserve #metrics jump compatibility */}
      <span id="metrics" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Editorial Chapter Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0 text-start">
            <div className="flex items-baseline gap-4 mb-4">
              <m.span
                dir="ltr"
                style={shouldReduceMotion ? undefined : { y: chapterNumY }}
                className="font-display text-6xl sm:text-7xl font-bold leading-none tracking-[-0.04em] tabular-nums text-primary select-none"
              >
                01
              </m.span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {t("metrics.chapter")}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] rtl:tracking-normal leading-[1.08] rtl:leading-[1.32] text-foreground mb-4">
              {t("metrics.title")}
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed rtl:leading-[1.75] mb-5">
              {t("metrics.subtitle")}
            </p>

            <p className="pt-4 border-t border-border text-xs sm:text-sm text-foreground/85 leading-relaxed rtl:leading-[1.75]">
              {t("metrics.editorialBio")}
            </p>
          </div>

          {/* Right Editorial Metric Rows (no glass cards — pure hairline rows) */}
          <div className="lg:col-span-7 min-w-0">
            <div className="border-t border-border">
              {metrics.map((metric, idx) => (
                <m.article
                  key={metric.index}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 16,
                          clipPath: "inset(0 0 24% 0)",
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0 0 0% 0)",
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-7 sm:py-8 border-b border-border grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline text-start group"
                >
                  <div className="sm:col-span-4 min-w-0">
                    <span
                      dir="ltr"
                      className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-1"
                    >
                      {metric.index}
                    </span>
                    <div className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary">
                      <NumberTicker
                        value={metric.value}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-8 min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.015em] rtl:tracking-normal text-foreground mb-2 group-hover:text-primary transition-colors">
                      {metric.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed rtl:leading-[1.75] mb-3">
                      {metric.desc}
                    </p>
                    <span
                      dir="ltr"
                      className="inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground border-b border-primary/40 pb-0.5"
                    >
                      {metric.detail}
                    </span>
                  </div>
                </m.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
