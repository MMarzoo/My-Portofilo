"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import {
  ExternalLink,
  Radio,
  Layers,
  ShieldCheck,
  Cpu,
  CreditCard,
  Palette,
  Activity,
  ArrowUpRight,
  Database,
  CheckCircle,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/language-context";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function ProjectsBento() {
  const { t } = useI18n();

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Layers className="size-3.5" />
            <span>{t("projects.badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            {t("projects.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground"
          >
            {t("projects.subtitle")}
          </motion.p>
        </div>

        {/* Bento Grid with Staggered Fade-In */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
        >
          {/* Card 1: TelNova B2B SaaS (Spans 7 cols on desktop) */}
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-7 group relative rounded-3xl border border-border/80 bg-card/60 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-sky-500/15 hover:border-sky-500/50 hover:scale-[1.02] transition-all duration-300 ease-out"
          >
            {/* Ambient Background Gradient */}
            <div className="absolute top-0 end-0 size-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-500/20 transition-all duration-500" />

            <div>
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    Live Telemetry Stream
                  </span>
                </div>
                <Badge variant="cyan" className="font-mono text-[11px]">
                  B2B SaaS Platform
                </Badge>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2 group-hover:text-sky-500 transition-colors">
                {t("projects.telnova.title")}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-sky-600 dark:text-sky-400 mb-4">
                {t("projects.telnova.subtitle")}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                {t("projects.telnova.desc")}
              </p>

              {/* Required Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5">
                  <Activity className="size-4 text-sky-500 shrink-0" />
                  <div className="flex flex-col text-start">
                    <span className="text-xs font-semibold text-foreground">
                      {t("projects.telnova.tag1")}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Sub-second telemetry
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5">
                  <Database className="size-4 text-purple-500 shrink-0" />
                  <div className="flex flex-col text-start">
                    <span className="text-xs font-semibold text-foreground">
                      {t("projects.telnova.tag2")}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Decoupled content
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5">
                  <Radio className="size-4 text-emerald-500 shrink-0" />
                  <div className="flex flex-col text-start">
                    <span className="text-xs font-semibold text-foreground">
                      {t("projects.telnova.tag3")}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Bidirectional sync
                    </span>
                  </div>
                </div>
              </div>

              {/* UI Mockup Card: Telemetry Dashboard */}
              <div className="rounded-xl border border-border/70 bg-background/70 p-4 mb-6 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between border-b border-border/60 pb-2 mb-3 text-muted-foreground text-[11px]">
                  <span>fleet-feed.stream // telemetry-channel-04</span>
                  <span className="text-emerald-500">24ms LATENCY</span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-muted-foreground">
                    <span>GPS Coordinates:</span>
                    <span className="text-foreground">30.0444° N, 31.2357° E [Cairo Hub]</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Active Telemetry Nodes:</span>
                    <span className="text-sky-500 font-semibold">1,420 Connected</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Strapi CMS Pipeline:</span>
                    <span className="text-emerald-500">Auto-Synced (100% Health)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags & Action Buttons */}
            <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {["Next.js", "WebSockets", "Strapi CMS", "Tailwind CSS", "Recharts"].map(
                  (tag) => (
                    <Badge key={tag} variant="secondary" className="text-[11px]">
                      {tag}
                    </Badge>
                  )
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="outline" className="gap-1.5 text-xs">
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>{t("projects.sourceCode")}</span>
                  </a>
                </Button>
                <Button asChild size="sm" variant="default" className="gap-1.5 text-xs">
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t("projects.liveDemo")}</span>
                    <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Eshare Books (Spans 5 cols on desktop) */}
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-5 group relative rounded-3xl border border-border/80 bg-card/60 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-emerald-500/15 hover:border-emerald-500/50 hover:scale-[1.02] transition-all duration-300 ease-out"
          >
            {/* Ambient Background Gradient */}
            <div className="absolute top-0 end-0 size-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-all duration-500" />

            <div>
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="size-4" />
                  RBAC Secured
                </span>
                <Badge variant="success" className="font-mono text-[11px]">
                  Community Platform
                </Badge>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2 group-hover:text-emerald-500 transition-colors">
                {t("projects.eshare.title")}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-4">
                {t("projects.eshare.subtitle")}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                {t("projects.eshare.desc")}
              </p>

              {/* Required Highlights */}
              <div className="space-y-2.5 mb-6">
                <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Radio className="size-4 text-emerald-500" />
                    <span className="font-semibold text-foreground">
                      {t("projects.eshare.tag1")}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    Instant P2P Chat
                  </span>
                </div>

                <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-sky-500" />
                    <span className="font-semibold text-foreground">
                      {t("projects.eshare.tag2")}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    Admin / Moderator / User
                  </span>
                </div>

                <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Cpu className="size-4 text-purple-500" />
                    <span className="font-semibold text-foreground">
                      {t("projects.eshare.tag3")}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    Automated Content Filter
                  </span>
                </div>
              </div>
            </div>

            {/* Tags & Action Buttons */}
            <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {["React", "Socket.io", "RBAC", "Node.js", "AI Filter"].map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="outline" className="gap-1.5 text-xs">
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>{t("projects.sourceCode")}</span>
                  </a>
                </Button>
                <Button asChild size="sm" variant="default" className="gap-1.5 text-xs">
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t("projects.liveDemo")}</span>
                    <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Card 3: MERN E-Commerce (Spans 12 cols on desktop) */}
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:col-span-12 group relative rounded-3xl border border-border/80 bg-card/60 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-500/15 hover:border-indigo-500/50 hover:scale-[1.02] transition-all duration-300 ease-out"
          >
            {/* Ambient Background Gradient */}
            <div className="absolute top-0 end-0 size-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-500" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-6">
              <div className="lg:col-span-7">
                {/* Header Badges */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge variant="default" className="font-mono text-[11px]">
                    Full-Stack MERN
                  </Badge>
                  <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <CreditCard className="size-4" />
                    PayPal SDK Integrated
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2 group-hover:text-indigo-500 transition-colors">
                  {t("projects.mern.title")}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-4">
                  {t("projects.mern.subtitle")}
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                  {t("projects.mern.desc")}
                </p>

                {/* Required Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5">
                    <Cpu className="size-4 text-indigo-500 shrink-0" />
                    <div className="flex flex-col text-start">
                      <span className="text-xs font-semibold text-foreground">
                        {t("projects.mern.tag1")}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Slices & Async Thunks
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5">
                    <CreditCard className="size-4 text-emerald-500 shrink-0" />
                    <div className="flex flex-col text-start">
                      <span className="text-xs font-semibold text-foreground">
                        {t("projects.mern.tag2")}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Secure Checkout & Orders
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5">
                    <Palette className="size-4 text-sky-500 shrink-0" />
                    <div className="flex flex-col text-start">
                      <span className="text-xs font-semibold text-foreground">
                        {t("projects.mern.tag3")}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Adaptive Light / Dark
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Interactive Preview of Cart & State Architecture */}
              <div className="lg:col-span-5 rounded-2xl border border-border/70 bg-background/60 p-5 shadow-inner">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60 text-xs">
                  <span className="font-semibold text-foreground flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    Redux Store State
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    dispatch(checkoutSuccess)
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between p-2 rounded-lg bg-card border border-border/50">
                    <span className="text-muted-foreground">cartItems.length:</span>
                    <span className="text-sky-500 font-bold">4 Verified SKUs</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-card border border-border/50">
                    <span className="text-muted-foreground">paymentGateway:</span>
                    <span className="text-emerald-500 font-bold">PayPal SDK v2 (Captured)</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-card border border-border/50">
                    <span className="text-muted-foreground">activeTheme:</span>
                    <span className="text-indigo-400 font-bold">dynamic-dark-contrast</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags & Action Buttons */}
            <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "MongoDB",
                  "Express",
                  "React",
                  "Node.js",
                  "Redux Toolkit",
                  "PayPal SDK",
                  "JWT Auth",
                ].map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="outline" className="gap-1.5 text-xs">
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>{t("projects.sourceCode")}</span>
                  </a>
                </Button>
                <Button asChild size="sm" variant="default" className="gap-1.5 text-xs">
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t("projects.liveDemo")}</span>
                    <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
