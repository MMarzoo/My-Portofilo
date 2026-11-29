"use client";

import * as React from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Magnetic } from "@/components/magnetic";
import { useI18n } from "@/context/language-context";

export function ContactSection() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const chapterNumY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const [formState, setFormState] = React.useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const [copiedPhone, setCopiedPhone] = React.useState(false);

  const emailAddress = "mmarzouk12378@gmail.com";
  const whatsappNumber = "+20 115 578 2493";
  const whatsappUrl = "https://wa.me/201155782493";
  const githubUrl = "https://github.com/MMarzoo";
  const linkedinUrl = "https://linkedin.com/in/mohamed-marzoukk";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(whatsappNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-16 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14 text-start">
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-baseline gap-4 mb-3">
              <m.span
                dir="ltr"
                style={shouldReduceMotion ? undefined : { y: chapterNumY }}
                className="font-display text-6xl sm:text-7xl font-bold leading-none tracking-[-0.04em] tabular-nums text-primary select-none"
              >
                04
              </m.span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {t("contact.chapter")}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] rtl:tracking-normal leading-[1.08] rtl:leading-[1.32] text-foreground">
              {t("contact.title")}
            </h2>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed rtl:leading-[1.75] max-w-xl">
              {t("contact.subtitle")}
            </p>
          </div>
        </div>

        {/* Two-Column Editorial Dispatch Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels Directory */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5 lg:sticky lg:top-24 min-w-0 space-y-6 text-start"
          >
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-primary font-semibold mb-2">
                {t("contact.directHeading")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("contact.directSub")}
              </p>
            </div>

            {/* Hairline Channel Rows */}
            <div className="border-t border-border">
              {/* Email */}
              <div className="py-3.5 border-b border-border flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <Mail className="size-4 text-primary shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span
                      dir="ltr"
                      className="inline-block w-fit font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      Email
                    </span>
                    <a
                      dir="ltr"
                      href={`mailto:${emailAddress}`}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors truncate"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyEmail}
                  className="size-8 text-muted-foreground hover:text-primary shrink-0"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="size-4 text-primary" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
              </div>

              {/* WhatsApp */}
              <div className="py-3.5 border-b border-border flex items-center justify-between gap-2 min-w-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                  aria-label={t("contact.whatsapp")}
                >
                  <WhatsAppIcon className="size-4 text-primary shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {t("contact.whatsapp")}
                    </span>
                    <span
                      dir="ltr"
                      className="text-sm font-mono font-medium text-foreground group-hover:text-primary transition-colors truncate"
                    >
                      {whatsappNumber}
                    </span>
                  </div>
                </a>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyPhone}
                    className="size-8 text-muted-foreground hover:text-primary"
                    title="Copy phone number"
                  >
                    {copiedPhone ? (
                      <Check className="size-4 text-primary" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Open WhatsApp chat"
                  >
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 border-b border-border flex items-center justify-between gap-2 group min-w-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GithubIcon className="size-4 text-foreground group-hover:text-primary transition-colors shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span
                      dir="ltr"
                      className="inline-block w-fit font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      GitHub
                    </span>
                    <span
                      dir="ltr"
                      className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate"
                    >
                      github.com/MMarzoo
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 rtl:-scale-x-100" />
              </a>

              {/* LinkedIn */}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 border-b border-border flex items-center justify-between gap-2 group min-w-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedinIcon className="size-4 text-foreground group-hover:text-primary transition-colors shrink-0" />
                  <div className="flex flex-col text-start min-w-0">
                    <span
                      dir="ltr"
                      className="inline-block w-fit font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                    >
                      LinkedIn
                    </span>
                    <span
                      dir="ltr"
                      className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate"
                    >
                      linkedin.com/in/mohamed-marzoukk
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 rtl:-scale-x-100" />
              </a>
            </div>

            {/* Availability Footnote */}
            <div className="pt-2 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span className="size-2 rounded-full bg-primary shrink-0" />
              <span>{t("contact.availabilityNote")}</span>
            </div>
          </m.div>

          {/* Right Editorial Dispatch Form */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            className="lg:col-span-7 min-w-0 border border-border bg-card p-6 sm:p-8 lg:p-10"
          >
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="size-10 text-primary" />
                <h4 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  {t("contact.thankYou")}
                </h4>
                <p className="text-sm text-muted-foreground max-w-sm">
                  {t("contact.success")}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 font-mono text-xs uppercase tracking-wider"
                >
                  {t("contact.sendAnother")}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-start">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {t("contact.name")}
                  </label>
                  <Input
                    id="name"
                    required
                    placeholder={t("contact.namePlaceholder")}
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {t("contact.email")}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder={t("contact.emailPlaceholder")}
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {t("contact.message")}
                  </label>
                  <Textarea
                    id="message"
                    required
                    rows={4}
                    placeholder={t("contact.messagePlaceholder")}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                  />
                </div>

                <Magnetic strength={0.12} className="w-full">
                  <Button
                    type="submit"
                    size="lg"
                    variant="crimson"
                    disabled={isSubmitting}
                    className="w-full h-12 font-mono text-xs uppercase tracking-[0.14em] gap-2"
                  >
                    {isSubmitting ? (
                      <span>{t("contact.sending")}</span>
                    ) : (
                      <>
                        <Send className="size-4 rtl:-scale-x-100" />
                        <span>{t("contact.send")}</span>
                      </>
                    )}
                  </Button>
                </Magnetic>
              </form>
            )}
          </m.div>
        </div>
      </div>
    </section>
  );
}
