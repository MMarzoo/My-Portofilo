"use client";

import * as React from "react";
import Link from "next/link";
import {
  m,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/context/language-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 20;
    setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  const navLinks = [
    { href: "#metrics", label: t("nav.metrics") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-background/85 backdrop-blur-lg border-b border-border/60 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Start: Logo MM */}
        <Link
          href="#hero"
          className="group flex items-center gap-2.5 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
        >
          <div className="relative shrink-0 flex items-center justify-center size-9 sm:size-10 rounded-xl bg-gradient-to-br from-sky-500 via-sky-600 to-indigo-600 text-white font-mono font-bold text-base sm:text-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200 motion-reduce:transition-none motion-reduce:transform-none">
            <span>MM</span>
            <span className="absolute -bottom-0.5 -end-0.5 size-2.5 bg-emerald-400 rounded-full border-2 border-background" />
          </div>
          <div className="flex flex-col text-start min-w-0">
            <span className="font-semibold text-xs sm:text-sm tracking-tight text-foreground group-hover:text-primary transition-colors truncate">
              Mohamed Marzouk
            </span>
            <span className="hidden min-[360px]:block text-[10px] sm:text-[11px] text-muted-foreground font-mono leading-none truncate">
              Frontend Engineer
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 lg:gap-1.5 px-2.5 py-1 rounded-full border border-border/60 bg-background/60 backdrop-blur-md shadow-xs"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-xs lg:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/15 rounded-full transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* End (Desktop): Available for Work + Language + Theme */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shadow-xs">
            <span className="relative flex size-2">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
            <span>{t("nav.available")}</span>
          </div>

          <div className="h-4 w-px bg-border/60" />

          <LanguageToggle />
          <ThemeToggle />
        </div>

        {/* End (Mobile): Status dot + Theme + Menu */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <div
            className="flex items-center justify-center size-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600"
            title={t("nav.available")}
          >
            <span className="relative flex size-2">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
          </div>

          <ThemeToggle />

          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="size-9 rounded-xl border-border/80 bg-background/50"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="size-5 text-foreground" />
            ) : (
              <Menu className="size-5 text-foreground" />
            )}
          </Button>
        </div>
      </div>

      {/* Scroll-progress indicator (GPU scaleX transform only) */}
      <m.div
        aria-hidden="true"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
        }}
        className="absolute bottom-0 inset-x-0 h-[2px] origin-left rtl:origin-right bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 pointer-events-none"
      />

      {/* Mobile Menu Dropdown (transform + opacity only) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden absolute inset-x-0 top-full border-b border-border/80 bg-background/95 backdrop-blur-xl px-4 py-4 shadow-xl"
          >
            <div className="flex flex-col space-y-2.5">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                <span className="text-xs font-medium">{t("nav.available")}</span>
                <span className="relative flex size-2.5">
                  <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
                </span>
              </div>

              <div className="flex flex-col space-y-1 pt-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg text-foreground hover:bg-accent/20 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="size-4 text-muted-foreground rtl:-scale-x-100" />
                  </Link>
                ))}
              </div>

              <div className="pt-2.5 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Language / اللغة
                </span>
                <LanguageToggle />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
