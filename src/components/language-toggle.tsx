"use client";

import * as React from "react";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/language-context";

export function LanguageToggle() {
  const { language, toggleLanguage } = useI18n();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="h-9 px-3 rounded-full border-border/80 bg-background/50 hover:bg-accent/20 gap-1.5 font-medium text-xs transition-all active:scale-95"
      aria-label="Toggle language"
    >
      <Languages className="size-3.5 text-primary" />
      <span>{language === "en" ? "العربية" : "EN"}</span>
    </Button>
  );
}
