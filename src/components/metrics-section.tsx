"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Gauge, Zap, TrendingDown, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/context/language-context";

interface MetricCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
  accentColor?: "sky" | "emerald" | "indigo";
}

function NumberTicker({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  React.useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1600; // ms
    const stepTime = 25;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export function MetricsSection() {
  const { t } = useI18n();

  const metrics = [
    {
      value: 35,
      prefix: "+",
      suffix: "%",
      title: t("metrics.item1.title"),
      desc: t("metrics.item1.desc"),
      icon: <Gauge className="size-6 text-sky-500" />,
      accentColor: "sky" as const,
      detail: "Optimized SWR & Edge Middleware",
    },
    {
      value: 35,
      prefix: "+",
      suffix: "%",
      title: t("metrics.item2.title"),
      desc: t("metrics.item2.desc"),
      icon: <Zap className="size-6 text-emerald-500" />,
      accentColor: "emerald" as const,
      detail: "Binary WebSockets & State Reconciliation",
    },
    {
      value: 20,
      prefix: "-",
      suffix: "%",
      title: t("metrics.item3.title"),
      desc: t("metrics.item3.desc"),
      icon: <TrendingDown className="size-6 text-rose-500" />,
      accentColor: "indigo" as const,
      detail: "Sub-second LCP & Instant Client Routing",
    },
  ];

  return (
    <section id="metrics" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <CheckCircle2 className="size-3.5" />
            <span>{t("metrics.badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            {t("metrics.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground"
          >
            {t("metrics.subtitle")}
          </motion.p>
        </div>

        {/* 3 Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group relative rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md p-8 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full text-start">
                {/* Icon & Mini Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-background/80 border border-border/80 shadow-xs">
                    {metric.icon}
                  </div>
                  <span className="text-[11px] font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md">
                    Production Verified
                  </span>
                </div>

                {/* Animated Number Ticker */}
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground mb-2 group-hover:text-primary transition-colors">
                  <NumberTicker
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>

                {/* Metric Title */}
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">
                  {metric.title}
                </h3>

                {/* Metric Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                  {metric.desc}
                </p>

                {/* Technical Footnote */}
                <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-2 text-xs font-mono text-muted-foreground/90">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <span>{metric.detail}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
