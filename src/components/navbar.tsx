"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/context/language-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { t } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#metrics", label: t("nav.metrics") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border/60 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Logo MM */}
        <Link
          href="#hero"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="relative flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-sky-500 via-sky-600 to-indigo-600 text-white font-mono font-bold text-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200">
            <span>MM</span>
            <span className="absolute -bottom-0.5 -right-0.5 size-2.5 bg-emerald-400 rounded-full border-2 border-background" />
          </div>
          <div className="flex flex-col text-start">
            <span className="font-semibold text-sm tracking-tight text-foreground group-hover:text-primary transition-colors">
              Mohamed Marzouk
            </span>
            <span className="text-[11px] text-muted-foreground font-mono leading-none">
              Frontend Engineer
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-background/60 backdrop-blur-md shadow-xs">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 text-xs lg:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/15 rounded-full transition-all duration-150"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right (Desktop): Available for Work + Language + Theme */}
        <div className="hidden md:flex items-center gap-3">
          {/* Pulsating green dot with "Available for Work" */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shadow-xs">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
            <span>{t("nav.available")}</span>
          </div>

          <div className="h-4 w-[1px] bg-border/60" />

          {/* Language Toggle (EN/AR) */}
          <LanguageToggle />

          {/* Theme Toggle (Dark/Light) */}
          <ThemeToggle />
        </div>

        {/* Right (Mobile): Hamburger button */}
        <div className="flex md:hidden items-center gap-2">
          {/* Pulsating dot status indicator icon for mobile */}
          <div
            className="flex items-center justify-center size-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600"
            title={t("nav.available")}
          >
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
          </div>

          <ThemeToggle />

          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="size-9 rounded-xl border-border/80 bg-background/50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="size-5 text-foreground" />
            ) : (
              <Menu className="size-5 text-foreground" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-border/80 bg-background/95 backdrop-blur-xl px-4 py-5 shadow-xl"
          >
            <div className="flex flex-col space-y-3">
              {/* Pulsating badge */}
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                <span className="text-xs font-medium">{t("nav.available")}</span>
                <span className="relative flex size-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
                </span>
              </div>

              {/* Navigation links */}
              <div className="flex flex-col space-y-1 pt-2">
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

              {/* Toggles bar */}
              <div className="pt-3 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Language / اللغة</span>
                <div className="flex items-center gap-2">
                  <LanguageToggle />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
