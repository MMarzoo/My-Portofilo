"use client";

import * as React from "react";
import {
  m,
  animate,
  motionValue,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Gauge, Zap, TrendingDown, CheckCircle2 } from "lucide-react";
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
      className="inline-block font-mono tabular-nums"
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

  const metrics = [
    {
      value: 35,
      prefix: "+",
      suffix: "%",
      title: t("metrics.item1.title"),
      desc: t("metrics.item1.desc"),
      icon: <Gauge className="size-5 sm:size-6 text-sky-500" />,
      detail: "Optimized SWR & Edge Middleware",
    },
    {
      value: 35,
      prefix: "+",
      suffix: "%",
      title: t("metrics.item2.title"),
      desc: t("metrics.item2.desc"),
      icon: <Zap className="size-5 sm:size-6 text-emerald-500" />,
      detail: "Binary WebSockets & State Reconciliation",
    },
    {
      value: 20,
      prefix: "-",
      suffix: "%",
      title: t("metrics.item3.title"),
      desc: t("metrics.item3.desc"),
      icon: <TrendingDown className="size-5 sm:size-6 text-rose-500" />,
      detail: "Sub-second LCP & Instant Client Routing",
    },
  ];

  return (
    <section id="metrics" className="py-14 sm:py-16 lg:py-22 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <CheckCircle2 className="size-3.5" />
            <span>{t("metrics.badge")}</span>
          </m.div>

          <m.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-3"
          >
            {t("metrics.title")}
          </m.h2>

          <m.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
            className="text-sm sm:text-base text-muted-foreground"
          >
            {t("metrics.subtitle")}
          </m.p>
        </div>

        {/* 3 Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {metrics.map((metric, idx) => (
            <m.div
              key={metric.detail}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.1,
                ease: "easeOut",
              }}
              className="group relative min-w-0 rounded-2xl border border-border/80 bg-card/65 backdrop-blur-md p-6 sm:p-7 hover:border-primary/50 shadow-sm hover:shadow-xl transition-[border-color,box-shadow] duration-300"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full text-start">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="p-2.5 rounded-xl bg-background/80 border border-border/80 shadow-xs">
                    {metric.icon}
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md">
                    Production Verified
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground mb-1.5 group-hover:text-primary transition-colors">
                  <NumberTicker
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                  {metric.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-grow">
                  {metric.desc}
                </p>

                <div className="mt-5 pt-3.5 border-t border-border/60 flex items-center gap-2 text-xs font-mono text-muted-foreground/90">
                  <span className="size-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">{metric.detail}</span>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
