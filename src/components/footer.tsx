"use client";

import * as React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { useI18n } from "@/context/language-context";

export function Footer() {
  const { t } = useI18n();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-border bg-background pt-10 pb-24 md:py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Editorial Colophon Monogram */}
          <div className="flex items-baseline gap-2.5">
            <span
              dir="ltr"
              className="font-display text-xl font-bold tracking-tight text-foreground"
            >
              MM<span className="text-primary">.</span>
            </span>
            <span
              dir="ltr"
              className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground"
            >
              Mohamed Marzouk
            </span>
          </div>

          {/* Copyright */}
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground text-center">
            {t("footer.rights")}
          </p>

          {/* Links & Back To Top */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground hover:text-primary"
            >
              <a
                href="https://github.com/MMarzoo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <GithubIcon className="size-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground hover:text-primary"
            >
              <a
                href="https://linkedin.com/in/mohamed-marzoukk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground hover:text-primary"
            >
              <a href="mailto:mmarzouk12378@gmail.com" aria-label="Email">
                <Mail className="size-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground hover:text-primary"
            >
              <a
                href="https://wa.me/201155782493"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="size-4" />
              </a>
            </Button>

            <div className="h-4 w-px bg-border mx-1" />

            <Magnetic strength={0.18}>
              <Button
                variant="outline"
                size="sm"
                onClick={scrollToTop}
                className="h-8 px-3 font-mono text-[11px] uppercase tracking-wider gap-1.5 border-border"
              >
                <span>{t("footer.backToTop")}</span>
                <ArrowUp className="size-3.5" />
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
