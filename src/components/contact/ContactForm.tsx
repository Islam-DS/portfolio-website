"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

const ACCENT = "#E3B566";

type Status = "idle" | "sending" | "sent" | "error";

const FIELD =
  "w-full rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 text-[19px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-[#E3B566] focus:bg-white/[0.09]";
const LABEL = "mb-2 block text-[17px] font-medium text-white/75";

/**
 * Message form that delivers to my inbox through Web3Forms (no database or
 * server of our own). The access key only allows sending to my address, so it
 * is safe to ship in the page.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam bots fill hidden fields

    setStatus("sending");
    try {
      // Sent as plain form data (no custom headers), so the browser makes a
      // simple request with no CORS preflight.
      data.delete("botcheck");
      data.append("access_key", siteConfig.web3formsKey);
      data.append("subject", `Website message from ${data.get("name")}`);
      data.append("from_name", "Portfolio website");
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-7" role="status">
        <p className="flex items-center gap-3 font-display text-[24px] font-semibold text-white">
          <Check className="h-6 w-6" style={{ color: ACCENT }} />
          Thank you! Your message has been sent.
        </p>
        <p className="mt-2 text-[18px] text-white/70">I&apos;ll reply to the email address you gave.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-[17px] font-medium text-white/80 underline underline-offset-4 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={LABEL}>Your name</span>
          <input name="name" required autoComplete="name" className={FIELD} placeholder="Dr. Jane Smith" />
        </label>
        <label className="block">
          <span className={LABEL}>Your email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={FIELD}
            placeholder="you@university.edu"
          />
        </label>
      </div>
      <label className="block">
        <span className={LABEL}>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${FIELD} resize-y`}
          placeholder="A few lines about the position or project…"
        />
      </label>
      {/* Hidden from people; bots fill it in. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          data-cursor
          className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[19px] font-semibold text-cinema-ink transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ background: ACCENT }}
        >
          {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p className="text-[17px] text-[#F2A38F]" role="alert">
            Sorry, it didn&apos;t send. Please email me directly at {siteConfig.email}.
          </p>
        )}
      </div>
    </form>
  );
}
