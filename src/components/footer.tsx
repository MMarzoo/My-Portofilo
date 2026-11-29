"use client";

import * as React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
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
    <footer className="border-t border-border/60 bg-background/80 backdrop-blur-md pt-10 pb-24 md:py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Logo & Info */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white font-mono font-bold text-sm shadow-sm shrink-0">
              MM
            </div>
            <div className="flex flex-col text-start">
              <span className="font-semibold text-sm text-foreground">
                Mohamed Marzouk
              </span>
              <span className="text-xs text-muted-foreground">
                Junior Frontend Engineer
              </span>
            </div>
          </div>

          {/* Copyright notice */}
          <p className="text-xs text-muted-foreground text-center">
            {t("footer.rights")}
          </p>

          {/* Socials & Back To Top */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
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
              className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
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
              className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
            >
              <a href="mailto:mmarzouk12378@gmail.com" aria-label="Email">
                <Mail className="size-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="size-8 rounded-lg text-muted-foreground hover:text-[#25D366]"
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

            <div className="h-4 w-px bg-border/60 mx-1" />

            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="h-8 px-3 rounded-lg text-xs gap-1.5 border-border/80"
            >
              <span>{t("footer.backToTop")}</span>
              <ArrowUp className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
