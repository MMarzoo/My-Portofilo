"use client";

import * as React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  Download,
  FolderGit2,
  Sparkles,
  Zap,
  Code2,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/context/language-context";

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden py-12 lg:py-24"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/4 start-1/4 -translate-x-1/2 -translate-y-1/2 size-96 bg-sky-500/10 dark:bg-sky-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 end-1/4 translate-x-1/2 translate-y-1/2 size-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Subheadline, and CTAs */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-start"
          >
            {/* Top pill badge */}
            <motion.div
              variants={heroItemVariants}
              className="mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 text-xs font-semibold tracking-wide uppercase shadow-xs"
            >
              <Sparkles className="size-3.5 text-sky-500 animate-pulse" />
              <span>{t("hero.roleBadge")}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={heroItemVariants}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15] mb-6"
            >
              {t("hero.headline")}
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={heroItemVariants}
              className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl font-normal"
            >
              {t("hero.subheadline")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              {/* Primary: Download CV (using <a> tag with href and download attribute) */}
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="w-full sm:w-auto"
              >
                <Button
                  asChild
                  size="lg"
                  variant="glow"
                  className="w-full sm:w-auto h-12 px-6 rounded-xl font-semibold gap-2 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/40"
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
              </motion.div>

              {/* Secondary: View Projects */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="w-full sm:w-auto"
              >
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-6 rounded-xl font-semibold gap-2 border-border/80 hover:bg-accent/15"
                >
                  <a href="#projects">
                    <FolderGit2 className="size-4.5 text-primary" />
                    <span>{t("hero.viewProjects")}</span>
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Micro Highlights */}
            <motion.div
              variants={heroItemVariants}
              className="mt-10 pt-6 border-t border-border/60 flex flex-wrap items-center gap-6 text-xs text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Terminal className="size-4 text-primary" />
                <span>Next.js 14+ & React 19</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="size-4 text-emerald-500" />
                <span>WebSockets & Real-Time</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="size-4 text-sky-500" />
                <span>TypeScript & Clean Code</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Professional Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            <div className="relative size-64 sm:size-80 md:size-96 flex items-center justify-center">
              {/* Subtle, slow, continuous pulse animation behind circular photo */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.25, 0.55, 0.25],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-4 sm:-inset-6 rounded-full bg-gradient-to-tr from-sky-500/25 via-primary/30 to-indigo-500/25 blur-2xl -z-10 pointer-events-none"
              />

              {/* Glowing Background Rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500/20 via-primary/30 to-indigo-500/20 blur-2xl animate-pulse -z-10" />
              <div className="absolute -inset-3 rounded-full border border-sky-500/20 dark:border-sky-400/30 -z-10 animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-8 rounded-full border border-dashed border-border/60 -z-10" />

              {/* Personal Photo with rounded-full and subtle drop shadow */}
              <div className="relative size-56 sm:size-72 md:size-80 rounded-full p-2 bg-gradient-to-b from-sky-400/40 via-border/50 to-indigo-500/40 shadow-2xl">
                <div className="relative size-full rounded-full overflow-hidden bg-zinc-900 border-2 border-background/80 shadow-inner">
                  <Image
                    src="/image1.jpg"
                    alt="Mohamed Marzouk"
                    width={400}
                    height={400}
                    priority
                    className="size-full object-cover rounded-full drop-shadow-md transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Pill Badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 start-2 sm:start-4 px-3.5 py-2 rounded-xl border border-border/80 bg-background/80 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <span className="size-2 rounded-full bg-sky-500 animate-ping" />
                <span className="text-xs font-semibold text-foreground">
                  Next.js App Router
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-2 end-2 sm:end-4 px-3.5 py-2 rounded-xl border border-border/80 bg-background/80 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <Zap className="size-3.5 text-emerald-500" />
                <span className="text-xs font-semibold text-foreground">
                  WebSocket Real-Time
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
