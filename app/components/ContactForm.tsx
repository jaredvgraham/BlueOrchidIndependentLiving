"use client";

import { useState, type FormEvent } from "react";
import { site } from "../lib/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      interest: String(data.get("interest") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(
          result?.error ||
            "We couldn’t send your inquiry. Please call or email us directly.",
        );
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "We couldn’t send your inquiry. Please call or email us directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="border border-sky bg-mist p-6 md:p-8">
        <p className="font-display text-2xl text-navy">Inquiry sent</p>
        <p className="mt-3 leading-relaxed text-muted">
          Thanks. Your message was delivered to Blue Orchid. If you need a
          faster response, call{" "}
          <a
            href={site.phoneHref}
            className="text-orchid underline-offset-2 hover:underline"
          >
            {site.phone}
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-6 text-sm tracking-wide text-orchid underline-offset-2 hover:underline"
          onClick={() => setStatus("idle")}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-muted">Your name</span>
          <input
            name="name"
            required
            autoComplete="name"
            disabled={status === "submitting"}
            className="mt-2 w-full border border-sky bg-white px-4 py-3 text-navy outline-none transition-colors focus:border-orchid disabled:opacity-60"
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Phone</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            disabled={status === "submitting"}
            className="mt-2 w-full border border-sky bg-white px-4 py-3 text-navy outline-none transition-colors focus:border-orchid disabled:opacity-60"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm text-muted">Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          disabled={status === "submitting"}
          className="mt-2 w-full border border-sky bg-white px-4 py-3 text-navy outline-none transition-colors focus:border-orchid disabled:opacity-60"
        />
      </label>

      <label className="block">
        <span className="text-sm text-muted">I’m interested in</span>
        <select
          name="interest"
          disabled={status === "submitting"}
          className="mt-2 w-full border border-sky bg-white px-4 py-3 text-navy outline-none transition-colors focus:border-orchid disabled:opacity-60"
          defaultValue="Learning more"
        >
          <option>Learning more</option>
          <option>A private room</option>
          <option>A shared room</option>
          <option>Scheduling a visit</option>
          <option>Availability for a family member</option>
        </select>
      </label>

      <label className="block">
        <span className="text-sm text-muted">Message</span>
        <textarea
          name="message"
          rows={5}
          disabled={status === "submitting"}
          className="mt-2 w-full resize-y border border-sky bg-white px-4 py-3 text-navy outline-none transition-colors focus:border-orchid disabled:opacity-60"
          placeholder="Who you’re asking for, timing, and any questions…"
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="bg-navy px-7 py-3.5 text-sm tracking-wide text-white transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send inquiry"}
      </button>

      {status === "error" ? (
        <p className="text-sm leading-relaxed text-red-700" role="alert">
          {error}{" "}
          <a
            href={site.phoneHref}
            className="underline-offset-2 hover:underline"
          >
            Call {site.phone}
          </a>{" "}
          or email{" "}
          <a
            href={site.emailHref}
            className="underline-offset-2 hover:underline"
          >
            {site.email}
          </a>
          .
        </p>
      ) : (
        <p className="text-sm leading-relaxed text-muted">
          Prefer to talk now?{" "}
          <a
            href={site.phoneHref}
            className="text-orchid underline-offset-2 hover:underline"
          >
            Call {site.phone}
          </a>
          .
        </p>
      )}
    </form>
  );
}
