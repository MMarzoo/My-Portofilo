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
import { Magnetic } from "@/components/magnetic";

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
    const nextScrolled = latest > 16;
    setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  const navLinks = [
    { href: "#about", label: t("nav.about") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-background border-border"
          : "bg-background/95 border-border/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Masthead Monogram */}
        <Magnetic strength={0.18}>
          <Link
            href="#hero"
            className="group flex items-baseline gap-2.5 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              dir="ltr"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-none"
            >
              MM<span className="text-primary">.</span>
            </span>
            <span
              dir="ltr"
              className="hidden min-[380px]:inline font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground group-hover:text-foreground transition-colors truncate"
            >
              Mohamed Marzouk
            </span>
          </Link>
        </Magnetic>

        {/* Desktop Editorial Chapter Index */}
        <nav
          aria-label="Chapter navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left rtl:origin-right transition-transform duration-200 motion-reduce:transition-none" />
            </Link>
          ))}
        </nav>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-border font-mono text-[10px] uppercase tracking-[0.14em] text-foreground">
            <span className="relative flex size-1.5">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full size-1.5 bg-primary" />
            </span>
            <span>{t("nav.available")}</span>
          </div>

          <LanguageToggle />
          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <ThemeToggle />

          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="size-9 border-border bg-transparent"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="size-4 text-foreground" />
            ) : (
              <Menu className="size-4 text-foreground" />
            )}
          </Button>
        </div>
      </div>

      {/* Red Editorial Scroll-Progress Bar (scaleX GPU transform only) */}
      <m.div
        aria-hidden="true"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
        }}
        className="absolute bottom-0 inset-x-0 h-[2px] origin-left rtl:origin-right bg-primary pointer-events-none"
      />

      {/* Mobile Navigation Drawer (strictly transform + opacity) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
            }
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="md:hidden absolute inset-x-0 top-full border-b border-border bg-background px-4 py-4 shadow-lg"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 px-2 border-b border-border/60 font-mono text-xs uppercase tracking-[0.12em] text-foreground hover:text-primary transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="size-3.5 text-primary rtl:-scale-x-100" />
                </Link>
              ))}

              <div className="pt-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span className="size-2 rounded-full bg-primary inline-block" />
                  <span>{t("nav.available")}</span>
                </div>
                <LanguageToggle />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
