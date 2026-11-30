"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";

type FormStatus = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(typeof result.error === "string" ? result.error : "Your message could not be sent. Please try again.");
      }

      form.reset();
      setStatus("sent");
      setFeedback("Thanks for reaching out. Your message has been sent.");
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Your message could not be sent. Please try again.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required placeholder="Jane Smith" />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="jane@example.com" />
      </div>
      <div className="form-field form-field--full">
        <label htmlFor="contact-message">How can I help?</label>
        <textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={4000} required placeholder="Tell me a little about what you have in mind…" />
      </div>
      <div className="form-submit-row form-field--full">
        <button className="button button--primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
          {status === "sending" ? null : <Icon name="arrow-right" />}
        </button>
        <p className={`form-feedback form-feedback--${status}`} role={status === "error" ? "alert" : "status"} aria-live="polite" aria-atomic="true">
          {feedback}
        </p>
      </div>
    </form>
  );
}
