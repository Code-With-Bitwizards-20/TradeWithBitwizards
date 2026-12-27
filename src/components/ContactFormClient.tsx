"use client";

import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactFormClient() {
  const formRef = useRef<HTMLFormElement>(null);

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() || "";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() || "";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() || "";
  const isConfigured = Boolean(
    serviceId &&
      templateId &&
      publicKey &&
      !publicKey.includes("YOUR_NEW_PUBLIC_KEY")
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Premium Signals / VIP");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submittedAt, setSubmittedAt] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    // Honeypot bot protection
    if (honeypot.trim().length > 0) {
      setStatus("sent");
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus("error");
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus("error");
      setErrorMsg("Please enter a message of at least 10 characters.");
      return;
    }
    if (trimmedMessage.length > 2000) {
      setStatus("error");
      setErrorMsg("Message is too long (maximum 2,000 characters).");
      return;
    }

    if (!isConfigured || !formRef.current) {
      setStatus("error");
      setErrorMsg(
        `EmailJS Public Key is not configured in this environment. Please email ${siteConfig.contact.email} directly or message us on WhatsApp.`
      );
      return;
    }

    const nowFormatted =
      new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
    setSubmittedAt(nowFormatted);

    // Sync hidden template compatibility fields right before sendForm reads FormData
    const syncField = (fieldName: string, value: string) => {
      const el = formRef.current?.elements.namedItem(
        fieldName
      ) as HTMLInputElement | null;
      if (el) el.value = value;
    };
    syncField("submitted_at", nowFormatted);
    syncField("name", trimmedName);
    syncField("email", trimmedEmail);
    syncField("title", topic);

    setStatus("sending");
    setErrorMsg("");

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      formRef.current.reset();
    } catch {
      setStatus("error");
      setErrorMsg(
        `Unable to deliver via the web form right now. Please email ${siteConfig.contact.email} directly or message us on WhatsApp.`
      );
    }
  };

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="glass-premium glass-specular rounded-3xl p-6 sm:p-8"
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
        <span
          className={`glass-light rounded-full border px-3 py-1 text-xs font-medium ${
            isConfigured
              ? "border-emerald-500/40 text-emerald-500"
              : "border-gold-500/40 text-gold-300"
          }`}
        >
          {isConfigured ? "EmailJS Ready" : "Awaiting EmailJS Public Key"}
        </span>
      </div>

      {status === "sent" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28 }}
          className="mt-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/12 p-6 text-sm text-emerald-400"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-emerald-500"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-base font-semibold text-slate-100">
                Inquiry Sent Successfully
              </p>
              <p className="mt-1 text-slate-300">
                Thank you for contacting Trade With BitWizards. We have received
                your message and will reply to your email shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="glass-light mt-4 rounded-xl px-4 py-2 text-xs font-semibold text-slate-100 hover:border-gold-500/45 hover:text-gold-300"
              >
                Send Another Inquiry
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
          noValidate
        >
          {/* Primary & compatibility template fields */}
          <input type="hidden" name="submitted_at" value={submittedAt} />
          <input type="hidden" name="source_page" value="/contact" />
          <input type="hidden" name="name" value={name} />
          <input type="hidden" name="email" value={email} />
          <input type="hidden" name="title" value={topic} />

          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company_website">Website</label>
            <input
              id="company_website"
              name="company_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="user_name"
                className="block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Your Name
              </label>
              <input
                id="user_name"
                name="user_name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-gold-500/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="user_email"
                className="block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Email Address
              </label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-gold-500/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="topic"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Inquiry Topic
            </label>
            <select
              id="topic"
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="glass-light mt-1.5 min-h-[44px] w-full rounded-xl px-3.5 text-sm text-slate-100 focus:border-gold-500/60 focus:outline-none"
            >
              <option value="Premium Signals / VIP">
                Premium Signals / VIP Group
              </option>
              <option value="Forex Education Course ($20 Lifetime)">
                Forex Education Course ($20 Lifetime)
              </option>
              <option value="Exness / XM Partner Setup">
                Exness / XM Partner &amp; IB Setup
              </option>
              <option value="General Educational Question">
                General Educational Question
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or inquiry (never share broker passwords or private keys)..."
              className="glass-light mt-1.5 w-full rounded-xl p-3.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-gold-500/60 focus:outline-none"
            />
          </div>

          {status === "error" && errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-400/35 bg-red-500/10 p-3.5 text-xs text-red-300"
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <p>{errorMsg}</p>
                <p>
                  Direct email:{" "}
                  <a
                    href={siteConfig.contact.emailHref}
                    className="font-semibold text-gold-300 underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-gold-metallic inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all active:scale-[0.99] disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending Inquiry...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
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
              WhatsApp Support
            </a>

            <a
              href={siteConfig.contact.emailHref}
              className="glass-light inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-300 hover:border-gold-500/45 hover:text-gold-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Direct Email
            </a>
          </div>
        </form>
      )}
    </section>
  );
}
