"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactFormClient() {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() || "";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() || "";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() || "";
  const isConfigured = Boolean(serviceId && templateId && publicKey);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Premium Signals / VIP");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email address, and message.");
      return;
    }

    if (!isConfigured) {
      // Open pre-filled mailto as an honest fallback when EmailJS keys are not yet set
      const subject = encodeURIComponent(`[TWB] ${topic} — ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: name.trim(),
            from_email: email.trim(),
            topic,
            message: message.trim(),
            to_email: siteConfig.contact.email,
          },
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message via EmailJS.");
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg(
        "Unable to send right now. Please contact us directly on WhatsApp or email."
      );
    }
  };

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="card-obsidian rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-gold-300">
            EmailJS Contact Form
          </p>
          <h2
            id="contact-form-heading"
            className="mt-1 font-display text-2xl font-bold text-slate-100"
          >
            Send Us a Message
          </h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">
          {isConfigured ? "EmailJS Active" : "Direct Mail / EmailJS Ready"}
        </span>
      </div>

      {status === "sent" ? (
        <div className="mt-6 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 text-sm text-emerald-400">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-100">Message Sent</p>
              <p className="mt-1 text-slate-300">
                Thank you for reaching out. We will reply to your email shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-gold-500/40"
              >
                Send another message
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-navy-950 px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-navy-950 px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-topic"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-navy-950 px-3.5 text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none"
            >
              <option value="Premium Signals / VIP">Premium Signals / VIP Group</option>
              <option value="Forex Master Course ($20)">Forex Master Course ($20 Lifetime)</option>
              <option value="Exness / XM Partner Setup">Exness / XM Partner &amp; IB Setup</option>
              <option value="General Question">General Educational Question</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or include your Exness/XM account ID or payment inquiry..."
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-navy-950 p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500/60 focus:outline-none"
            />
          </div>

          {status === "error" && errorMsg && (
            <p className="text-xs text-red-400" role="alert">
              {errorMsg}
            </p>
          )}

          {!isConfigured && (
            <p className="text-xs text-slate-400">
              EmailJS keys are not set in environment variables yet—submitting will
              open your default email client addressed to{" "}
              <span className="text-gold-300">{siteConfig.contact.email}</span>.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-gold-metallic inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  {isConfigured ? (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isConfigured ? "Send Message" : "Open Email Draft"}
                </>
              )}
            </button>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-500 hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Instant WhatsApp Reply
            </a>
          </div>
        </form>
      )}
    </section>
  );
}
