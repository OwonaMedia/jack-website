"use client";

import { useState } from "react";
import type { Dict } from "@/content/en";
import { siteConfig, whatsappLink } from "@/config/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; notConfigured: boolean };

const inputCls =
  "mt-1 w-full rounded-xl border-2 border-ink bg-white px-3.5 py-2.5 font-medium text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";
const labelCls = "block text-sm font-medium";

export function QuoteForm({ dict }: { dict: Dict }) {
  const q = dict.quotePage;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const wa = whatsappLink(dict.common.whatsappMessage);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus({ kind: "success" });
        form.reset();
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus({ kind: "error", notConfigured: body.error === "delivery_not_configured" });
    } catch {
      setStatus({ kind: "error", notConfigured: false });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="rounded-3xl border-2 border-ink bg-green-200 p-6 shadow-hard-sm">
        <h2 className="text-xl font-black uppercase text-green-950">{q.successTitle}</h2>
        <p className="mt-2 font-medium text-green-950/80">{q.successText}</p>
        {wa ? (
          <p className="mt-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
              {q.alternativeWhatsApp} →
            </a>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="rounded-3xl border-2 border-ink bg-white p-6 shadow-hard transition duration-300 hover:-translate-y-1">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className={labelCls}>{q.name} *</label>
          <input id="qf-name" name="name" required autoComplete="name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="qf-email" className={labelCls}>{q.email} *</label>
          <input id="qf-email" name="email" type="email" required autoComplete="email" className={inputCls} />
        </div>
        <div>
          <label htmlFor="qf-phone" className={labelCls}>{q.phone}</label>
          <input id="qf-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
        </div>
        <div>
          <label htmlFor="qf-company" className={labelCls}>{q.company}</label>
          <input id="qf-company" name="company" autoComplete="organization" className={inputCls} />
        </div>
        <div>
          <label htmlFor="qf-service" className={labelCls}>{q.service} *</label>
          <select id="qf-service" name="service" required className={inputCls} defaultValue="">
            <option value="" disabled>—</option>
            {q.serviceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qf-budget" className={labelCls}>{q.budget}</label>
          <select id="qf-budget" name="budget" className={inputCls} defaultValue="">
            <option value="">—</option>
            {q.budgetOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="qf-message" className={labelCls}>{q.message} *</label>
          <textarea id="qf-message" name="message" required rows={6} placeholder={q.messagePlaceholder} className={inputCls} />
        </div>
        {/* Honeypot: hidden from people, filled by simple bots. Do not remove. */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm">
            <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0" />
            <span>{q.consent} *</span>
          </label>
        </div>
      </div>

      {status.kind === "error" ? (
        <div role="alert" className="mt-6 rounded-2xl border-2 border-ink bg-red-200 p-4 text-sm font-medium text-red-950">
          <p className="font-semibold">{q.errorTitle}</p>
          <p className="mt-1">{status.notConfigured ? q.notConfiguredText : q.errorText}</p>
          <p className="mt-3 flex flex-wrap gap-4">
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                {q.alternativeWhatsApp}
              </a>
            ) : null}
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-brand hover:underline">
                {q.alternativeEmail}
              </a>
            ) : null}
          </p>
          <p className="mt-2 text-red-950/70">{q.alternativeNote}</p>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="btn-push rounded-full border-2 border-ink bg-brand px-7 py-3.5 font-bold text-white shadow-hard-sm disabled:opacity-60"
        >
          {status.kind === "sending" ? q.sending : q.submit}
        </button>
        <p className="text-sm text-muted">{q.requiredNote}</p>
      </div>
    </form>
  );
}
