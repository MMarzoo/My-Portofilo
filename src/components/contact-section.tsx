"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MessageSquare,
  CheckCircle2,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/context/language-context";

export function ContactSection() {
  const { t } = useI18n();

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
    // Simulate high-speed form submission
    await new Promise((resolve) => setTimeout(resolve, 800));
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
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <MessageSquare className="size-3.5" />
            <span>{t("contact.badge")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            {t("contact.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground"
          >
            {t("contact.subtitle")}
          </motion.p>
        </div>

        {/* Two-Column Grid: Left Contact Info & Socials, Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 max-w-6xl mx-auto">
          {/* Left Column: Direct Contacts & Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                Get in Direct Contact
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Whether you have an upcoming project, are looking to hire a
                Junior frontend specialist, or simply want to exchange ideas on
                real-time architecture, feel free to reach out.
              </p>
            </div>

            {/* Contact Channels */}
            <div className="space-y-3">
              {/* Email Card with Copy button */}
              <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md p-4 flex items-center justify-between group hover:border-sky-500/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500">
                    <Mail className="size-5" />
                  </div>
                  <div className="flex flex-col text-start">
                    <span className="text-xs text-muted-foreground">Email</span>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-sm font-semibold text-foreground hover:text-sky-500 transition-colors"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyEmail}
                  className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <Check className="size-4 text-emerald-500" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
              </div>

              {/* WhatsApp Card */}
              <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md p-4 flex items-center justify-between group hover:border-[#25D366]/50 transition-colors">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 flex-1 min-w-0"
                  aria-label={t("contact.whatsapp")}
                >
                  <div className="p-2.5 rounded-xl bg-[#25D366]/10 text-[#25D366] group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="size-5" />
                  </div>
                  <div className="flex flex-col text-start min-w-0">
                    <span className="text-xs text-muted-foreground">{t("contact.whatsapp")}</span>
                    <span className="text-sm font-semibold text-foreground group-hover:text-[#25D366] transition-colors font-mono">
                      {whatsappNumber}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyPhone}
                    className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
                    title="Copy phone number"
                  >
                    {copiedPhone ? (
                      <Check className="size-4 text-emerald-500" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-[#25D366] transition-colors"
                    aria-label="Open WhatsApp chat"
                  >
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>

              {/* GitHub Link */}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md p-4 flex items-center justify-between group hover:border-foreground/50 transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-foreground/10 text-foreground">
                    <GithubIcon className="size-5" />
                  </div>
                  <div className="flex flex-col text-start">
                    <span className="text-xs text-muted-foreground">GitHub</span>
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      github.com/MMarzoo
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground transition-colors rtl:-scale-x-100" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md p-4 flex items-center justify-between group hover:border-[#0a66c2]/50 transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#0a66c2]/10 text-[#0a66c2]">
                    <LinkedinIcon className="size-5" />
                  </div>
                  <div className="flex flex-col text-start">
                    <span className="text-xs text-muted-foreground">LinkedIn</span>
                    <span className="text-sm font-semibold text-foreground group-hover:text-[#0a66c2] transition-colors">
                      linkedin.com/in/mohamed-marzoukk
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-[#0a66c2] transition-colors rtl:-scale-x-100" />
              </a>
            </div>

            {/* Availability Notice */}
            <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-3">
              <span className="relative flex size-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
              </span>
              <span>
                Available for worldwide remote contracts and full-time Junior engineering opportunities.
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-md p-6 sm:p-8 shadow-xl"
          >
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500">
                  <CheckCircle2 className="size-10" />
                </div>
                <h4 className="text-2xl font-bold text-foreground">
                  Thank You!
                </h4>
                <p className="text-sm text-muted-foreground max-w-sm">
                  {t("contact.success")}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-start">
                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold text-foreground uppercase tracking-wider"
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

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-foreground uppercase tracking-wider"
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

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold text-foreground uppercase tracking-wider"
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

                {/* Submit Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="w-full"
                >
                  <Button
                    type="submit"
                    size="lg"
                    variant="glow"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-xl font-semibold gap-2 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/40"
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
                </motion.div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
