"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Copy, Check, Send } from "lucide-react";
import { toast } from "sonner";
import { PERSONAL_INFO } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

export function ContactSection() {
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    toast.success(t.contact.copied);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Validation failed");

      toast.success(t.contact.form.successTitle, {
        description: t.contact.form.successText,
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error(t.contact.form.errorText);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide mb-12">
        {t.contact.titleMain}{" "}
        <span className="text-accent dark:text-accent-bright">
          {t.contact.titleAccent}
        </span>
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-5"
      >
        {/* Левая колонка — растягивается строго по высоте блока с полями ввода */}
        <div className="flex flex-col justify-between gap-6">
          <p className="text-lg font-normal leading-relaxed opacity-85">
            {t.contact.subtitle}
          </p>

          <div className="space-y-4">
            <a
              href={PERSONAL_INFO.phoneHref}
              className="flex items-center gap-4 p-4 rounded-xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 hover:text-accent transition-colors"
            >
              <Phone className="w-5 h-5 text-accent" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>

            <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 hover:text-accent transition-colors truncate"
              >
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <button
                onClick={handleCopyEmail}
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-bg-light dark:bg-bg-dark hover:text-accent shrink-0"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
              </button>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5">
              <MapPin className="w-5 h-5 text-accent" />
              <span>{PERSONAL_INFO.location[locale]}</span>
            </div>
          </div>
        </div>

        {/* Правая колонка — шаблоны и поля ввода (низ заканчивается на «Ваше повідомлення*») */}
        <div className="space-y-5">
          <div>
            <div className="text-xs opacity-60 mb-2">
              {t.contact.quickTemplatesLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {t.contact.templates.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() => setMessage(tpl.text)}
                  className="px-3 py-1.5 rounded-lg text-xs bg-surface-light/70 dark:bg-surface-dark/70 hover:border-accent border border-black/5 dark:border-white/5 transition-all"
                >
                  + {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.form.namePlaceholder}
            className="w-full px-4 py-3.5 rounded-xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 outline-none focus:ring-2 focus:ring-accent"
          />

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.contact.form.emailPlaceholder}
            className="w-full px-4 py-3.5 rounded-xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 outline-none focus:ring-2 focus:ring-accent"
          />

          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.contact.form.messagePlaceholder}
            className="w-full px-4 py-3.5 rounded-xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 outline-none focus:ring-2 focus:ring-accent resize-none block"
          />
        </div>

        {/* Кнопка отправки — всегда по центру под полями ввода */}
        <div className="lg:col-start-2 flex justify-center">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-50 text-white font-medium uppercase text-sm tracking-wider transition-colors"
          >
            <Send className="w-4 h-4" />
            {loading ? t.contact.form.sending : t.contact.form.submit}
          </button>
        </div>
      </form>
    </section>
  );
}
