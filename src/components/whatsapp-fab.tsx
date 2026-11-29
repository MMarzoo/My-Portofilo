"use client";

import * as React from "react";
import { m, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons";
import { Magnetic } from "@/components/magnetic";
import { useI18n } from "@/context/language-context";

interface WhatsAppFabProps {
  phoneNumber?: string;
}

export function WhatsAppFab({ phoneNumber = "201155782493" }: WhatsAppFabProps) {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}`;

  return (
    <aside
      aria-label="WhatsApp Contact"
      className="fixed bottom-5 end-5 sm:bottom-6 sm:end-6 z-50 flex items-center print:hidden"
    >
      <div className="relative group">
        {/* Desktop Editorial Tooltip */}
        <div
          role="tooltip"
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-foreground text-background font-mono text-[11px] uppercase tracking-wider border border-border whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 -translate-x-2 rtl:translate-x-2 group-hover:translate-x-0 rtl:group-hover:translate-x-0 transition-[transform,opacity] duration-200 pointer-events-none absolute end-full top-1/2 -translate-y-1/2 me-3 select-none motion-reduce:transition-none"
        >
          <span className="size-1.5 rounded-full bg-primary inline-block" />
          <span>{t("fab.whatsapp")}</span>
        </div>

        {/* Subtle Crimson Ring */}
        {!shouldReduceMotion && (
          <m.span
            aria-hidden="true"
            className="absolute -inset-1 border border-primary/50 pointer-events-none"
            animate={{
              scale: [1, 1.22, 1],
              opacity: [0.65, 0, 0.65],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        <Magnetic strength={0.2}>
          <m.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("fab.whatsapp")}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
            className="relative flex items-center justify-center size-12 sm:size-13 bg-foreground text-background border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <WhatsAppIcon className="size-6" />

            <span
              aria-hidden="true"
              className="absolute -top-1 -end-1 flex size-2.5"
            >
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full size-2.5 bg-primary" />
            </span>
          </m.a>
        </Magnetic>
      </div>
    </aside>
  );
}
