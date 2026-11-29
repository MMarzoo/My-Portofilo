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
      className="h-9 px-3 border-border bg-transparent hover:border-primary hover:text-primary gap-1.5 font-mono text-xs uppercase tracking-wider"
      aria-label="Toggle language"
    >
      <Languages className="size-3.5 text-primary shrink-0" />
      <span dir="ltr">{language === "en" ? "AR" : "EN"}</span>
    </Button>
  );
}
