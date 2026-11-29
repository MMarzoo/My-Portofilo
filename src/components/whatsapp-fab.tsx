"use client";

import * as React from "react";
import { m, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons";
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
        {/* Desktop Tooltip (transforms & opacity only, clipped clean) */}
        <div
          role="tooltip"
          className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-950/90 text-zinc-100 dark:bg-zinc-900/95 dark:text-zinc-100 text-xs font-medium shadow-xl backdrop-blur-md border border-white/15 whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 -translate-x-2 rtl:translate-x-2 group-hover:translate-x-0 rtl:group-hover:translate-x-0 transition-[transform,opacity] duration-200 pointer-events-none absolute end-full top-1/2 -translate-y-1/2 me-3 select-none motion-reduce:transition-none"
        >
          <span className="size-2 rounded-full bg-[#25D366] animate-pulse motion-reduce:animate-none" />
          <span>{t("fab.whatsapp")}</span>
        </div>

        {/* Pulsating background radar ring (transform + opacity only) */}
        {!shouldReduceMotion && (
          <m.span
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full bg-[#25D366]/40 blur-xs -z-10"
            animate={{
              scale: [1, 1.35, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Ambient soft glow */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/35 blur-md -z-20"
        />

        {/* Main Floating Action Button */}
        <m.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("fab.whatsapp")}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 16 }}
          className="relative flex items-center justify-center size-13 sm:size-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/35 hover:shadow-2xl hover:shadow-[#25D366]/50 hover:bg-[#20bd5a] active:bg-[#1da850] transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 cursor-pointer"
        >
          <WhatsAppIcon className="size-7 text-white drop-shadow-sm" />

          {/* Active status dot */}
          <span
            aria-hidden="true"
            className="absolute top-0.5 end-0.5 flex size-3.5"
          >
            <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
            <span className="relative inline-flex rounded-full size-3.5 bg-emerald-400 border-2 border-white dark:border-zinc-950" />
          </span>
        </m.a>
      </div>
    </aside>
  );
}
