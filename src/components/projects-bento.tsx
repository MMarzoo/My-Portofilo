"use client";

import * as React from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  Radio,
  Layers,
  ShieldCheck,
  Cpu,
  CreditCard,
  Palette,
  Activity,
  ArrowUpRight,
  Database,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/language-context";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.04,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: "easeOut",
    },
  },
};

interface TiltProjectCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightClassName: string;
}

function TiltProjectCard({
  children,
  className = "",
  spotlightClassName,
}: TiltProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });
  const springPullX = useSpring(pullX, { stiffness: 260, damping: 24 });
  const springPullY = useSpring(pullY, { stiffness: 260, damping: 24 });
  const springGlowX = useSpring(glowX, { stiffness: 280, damping: 28 });
  const springGlowY = useSpring(glowY, { stiffness: 280, damping: 28 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    rotateX.set(-relY * 6);
    rotateY.set(relX * 6);
    pullX.set(relX * 6);
    pullY.set(relY * 6);
    glowX.set(event.clientX - rect.left - 140);
    glowY.set(event.clientY - rect.top - 140);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    pullX.set(0);
    pullY.set(0);
  };

  return (
    <m.div
      ref={cardRef}
      variants={shouldReduceMotion ? undefined : cardVariants}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.012 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX: springRotateX,
              rotateY: springRotateY,
              x: springPullX,
              y: springPullY,
            }
      }
      className={className}
    >
      {/* Interactive cursor spotlight inside card (pure transform + opacity) */}
      {!shouldReduceMotion && (
        <m.div
          aria-hidden="true"
          style={{ x: springGlowX, y: springGlowY }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`absolute top-0 left-0 size-[280px] rounded-full blur-3xl pointer-events-none ${spotlightClassName}`}
        />
      )}
      {children}
    </m.div>
  );
}

export function ProjectsBento() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-14 sm:py-16 lg:py-22 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Layers className="size-3.5" />
            <span>{t("projects.badge")}</span>
          </m.div>

          <m.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-3"
          >
            {t("projects.title")}
          </m.h2>

          <m.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
            className="text-sm sm:text-base text-muted-foreground"
          >
            {t("projects.subtitle")}
          </m.p>
        </div>

        {/* Bento Grid */}
        <m.div
          variants={shouldReduceMotion ? undefined : containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6"
        >
          {/* Card 1: TelNova B2B SaaS (Spans 7 cols on desktop) */}
          <TiltProjectCard
            spotlightClassName="bg-sky-500/15 dark:bg-sky-400/20"
            className="lg:col-span-7 min-w-0 group relative rounded-3xl border border-border/80 bg-card/65 backdrop-blur-md p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-sky-500/15 hover:border-sky-500/50 transition-[border-color,box-shadow] duration-300"
          >
            <div className="relative z-10">
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2.5">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    Live Telemetry Stream
                  </span>
                </div>
                <Badge variant="cyan" className="font-mono text-[11px]">
                  B2B SaaS Platform
                </Badge>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-foreground mb-1.5 group-hover:text-sky-500 transition-colors">
                {t("projects.telnova.title")}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-sky-600 dark:text-sky-400 mb-3">
                {t("projects.telnova.subtitle")}
              </p>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {t("projects.telnova.desc")}
              </p>

              {/* Required Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5 min-w-0">
                  <Activity className="size-4 text-sky-500 shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span className="text-xs font-semibold text-foreground truncate">
                      {t("projects.telnova.tag1")}
                    </span>
                    <span className="text-[10px] text-muted-foreground truncate">
                      Sub-second telemetry
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5 min-w-0">
                  <Database className="size-4 text-purple-500 shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span className="text-xs font-semibold text-foreground truncate">
                      {t("projects.telnova.tag2")}
                    </span>
                    <span className="text-[10px] text-muted-foreground truncate">
                      Decoupled content
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5 min-w-0">
                  <Radio className="size-4 text-emerald-500 shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span className="text-xs font-semibold text-foreground truncate">
                      {t("projects.telnova.tag3")}
                    </span>
                    <span className="text-[10px] text-muted-foreground truncate">
                      Bidirectional sync
                    </span>
                  </div>
                </div>
              </div>

              {/* UI Mockup Card: Telemetry Dashboard */}
              <div
                dir="ltr"
                className="rounded-xl border border-border/70 bg-background/70 p-3.5 sm:p-4 mb-5 font-mono text-xs shadow-inner text-left"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2 mb-2.5 text-muted-foreground text-[11px]">
                  <span className="truncate">
                    fleet-feed.stream // telemetry-channel-04
                  </span>
                  <span className="text-emerald-500 shrink-0">24ms LATENCY</span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex flex-wrap justify-between gap-2 text-muted-foreground">
                    <span>GPS Coordinates:</span>
                    <span className="text-foreground">
                      30.0444° N, 31.2357° E [Cairo Hub]
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 text-muted-foreground">
                    <span>Active Telemetry Nodes:</span>
                    <span className="text-sky-500 font-semibold">
                      1,420 Connected
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 text-muted-foreground">
                    <span>Strapi CMS Pipeline:</span>
                    <span className="text-emerald-500">
                      Auto-Synced (100% Health)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags & Action Buttons */}
            <div className="relative z-10 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "Next.js",
                  "WebSockets",
                  "Strapi CMS",
                  "Tailwind CSS",
                  "Recharts",
                ].map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>{t("projects.sourceCode")}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="default"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t("projects.liveDemo")}</span>
                    <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </Button>
              </div>
            </div>
          </TiltProjectCard>

          {/* Card 2: Eshare Books (Spans 5 cols on desktop) */}
          <TiltProjectCard
            spotlightClassName="bg-emerald-500/15 dark:bg-emerald-400/20"
            className="lg:col-span-5 min-w-0 group relative rounded-3xl border border-border/80 bg-card/65 backdrop-blur-md p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-emerald-500/15 hover:border-emerald-500/50 transition-[border-color,box-shadow] duration-300"
          >
            <div className="relative z-10">
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
                <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="size-4 shrink-0" />
                  <span>RBAC Secured</span>
                </span>
                <Badge variant="success" className="font-mono text-[11px]">
                  Community Platform
                </Badge>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-foreground mb-1.5 group-hover:text-emerald-500 transition-colors">
                {t("projects.eshare.title")}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-3">
                {t("projects.eshare.subtitle")}
              </p>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {t("projects.eshare.desc")}
              </p>

              {/* Required Highlights */}
              <div className="space-y-2 mb-5">
                <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <Radio className="size-4 text-emerald-500 shrink-0" />
                    <span className="font-semibold text-foreground truncate">
                      {t("projects.eshare.tag1")}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    Instant P2P Chat
                  </span>
                </div>

                <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="size-4 text-sky-500 shrink-0" />
                    <span className="font-semibold text-foreground truncate">
                      {t("projects.eshare.tag2")}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    Admin / Moderator / User
                  </span>
                </div>

                <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <Cpu className="size-4 text-purple-500 shrink-0" />
                    <span className="font-semibold text-foreground truncate">
                      {t("projects.eshare.tag3")}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[11px]">
                    Automated Content Filter
                  </span>
                </div>
              </div>
            </div>

            {/* Tags & Action Buttons */}
            <div className="relative z-10 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {["React", "Socket.io", "RBAC", "Node.js", "AI Filter"].map(
                  (tag) => (
                    <Badge key={tag} variant="secondary" className="text-[11px]">
                      {tag}
                    </Badge>
                  )
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>{t("projects.sourceCode")}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="default"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t("projects.liveDemo")}</span>
                    <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </Button>
              </div>
            </div>
          </TiltProjectCard>

          {/* Card 3: MERN E-Commerce (Spans 12 cols on desktop) */}
          <TiltProjectCard
            spotlightClassName="bg-indigo-500/15 dark:bg-indigo-400/20"
            className="lg:col-span-12 min-w-0 group relative rounded-3xl border border-border/80 bg-card/65 backdrop-blur-md p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-500/15 hover:border-indigo-500/50 transition-[border-color,box-shadow] duration-300"
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-5">
              <div className="lg:col-span-7 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
                  <Badge variant="default" className="font-mono text-[11px]">
                    Full-Stack MERN
                  </Badge>
                  <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <CreditCard className="size-4 shrink-0" />
                    <span>PayPal SDK Integrated</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-foreground mb-1.5 group-hover:text-indigo-500 transition-colors">
                  {t("projects.mern.title")}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-3">
                  {t("projects.mern.subtitle")}
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {t("projects.mern.desc")}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5 min-w-0">
                    <Cpu className="size-4 text-indigo-500 shrink-0" />
                    <div className="flex flex-col text-start min-w-0">
                      <span className="text-xs font-semibold text-foreground truncate">
                        {t("projects.mern.tag1")}
                      </span>
                      <span className="text-[10px] text-muted-foreground truncate">
                        Slices & Async Thunks
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5 min-w-0">
                    <CreditCard className="size-4 text-emerald-500 shrink-0" />
                    <div className="flex flex-col text-start min-w-0">
                      <span className="text-xs font-semibold text-foreground truncate">
                        {t("projects.mern.tag2")}
                      </span>
                      <span className="text-[10px] text-muted-foreground truncate">
                        Secure Checkout & Orders
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl border border-border/60 bg-background/50 flex items-center gap-2.5 min-w-0">
                    <Palette className="size-4 text-sky-500 shrink-0" />
                    <div className="flex flex-col text-start min-w-0">
                      <span className="text-xs font-semibold text-foreground truncate">
                        {t("projects.mern.tag3")}
                      </span>
                      <span className="text-[10px] text-muted-foreground truncate">
                        Adaptive Light / Dark
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Redux Store State Mockup */}
              <div
                dir="ltr"
                className="lg:col-span-5 min-w-0 rounded-2xl border border-border/70 bg-background/60 p-4 sm:p-5 shadow-inner text-left"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-border/60 text-xs">
                  <span className="font-semibold text-foreground flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                    Redux Store State
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground truncate">
                    dispatch(checkoutSuccess)
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex flex-wrap justify-between gap-2 p-2 rounded-lg bg-card border border-border/50">
                    <span className="text-muted-foreground">
                      cartItems.length:
                    </span>
                    <span className="text-sky-500 font-bold">
                      4 Verified SKUs
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 p-2 rounded-lg bg-card border border-border/50">
                    <span className="text-muted-foreground">
                      paymentGateway:
                    </span>
                    <span className="text-emerald-500 font-bold">
                      PayPal SDK v2 (Captured)
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 p-2 rounded-lg bg-card border border-border/50">
                    <span className="text-muted-foreground">activeTheme:</span>
                    <span className="text-indigo-400 font-bold">
                      dynamic-dark-contrast
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags & Action Buttons */}
            <div className="relative z-10 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  "MongoDB",
                  "Express",
                  "React",
                  "Node.js",
                  "Redux Toolkit",
                  "PayPal SDK",
                  "JWT Auth",
                ].map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>{t("projects.sourceCode")}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="default"
                  className="gap-1.5 text-xs"
                >
                  <a
                    href="https://github.com/MMarzoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t("projects.liveDemo")}</span>
                    <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </Button>
              </div>
            </div>
          </TiltProjectCard>
        </m.div>
      </div>
    </section>
  );
}
