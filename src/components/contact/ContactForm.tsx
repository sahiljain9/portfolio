import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, Copy } from "lucide-react";

import { portfolioConfig } from "../../data/portfolioConfig";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const body =
    "Name: " + name + "\n" +
    "Email: " + email + "\n\n" +
    message;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!portfolioConfig.email) {
      setStatus("Email contact is not configured. You can copy your message instead.");
      return;
    }

    window.location.href =
      "mailto:" + portfolioConfig.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    setStatus("Opening your email application. Send the message from there.");
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(
        "Subject: " + subject + "\n\n" + body
      );

      setStatus("Message copied.");
    } catch {
      setStatus("Clipboard unavailable. Please copy the message manually.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <h3>Start a conversation.</h3>

      <p className="career-description">
        Prepare a message about a professional opportunity,
        research discussion or collaboration.
      </p>

      <label className="module-field">
        Your name

        <input
          className="module-input"
          value={name}
          required
          maxLength={100}
          autoComplete="name"
          onChange={(event) => setName(event.target.value)}
        />
      </label>

      <label className="module-field">
        Email address

        <input
          className="module-input"
          type="email"
          value={email}
          required
          maxLength={200}
          autoComplete="email"
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label className="module-field">
        Subject

        <input
          className="module-input"
          value={subject}
          required
          maxLength={150}
          onChange={(event) => setSubject(event.target.value)}
        />
      </label>

      <label className="module-field">
        Message

        <textarea
          className="module-input module-textarea"
          value={message}
          required
          maxLength={3000}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>

      <div className="career-actions">
        {portfolioConfig.email && (
          <button type="submit" className="career-primary-button">
            <Mail size={18} /> Open email draft
          </button>
        )}

        <button
          type="button"
          className="career-secondary-button"
          disabled={!message.trim()}
          onClick={() => void copyMessage()}
        >
          <Copy size={17} /> Copy message
        </button>
      </div>

      <p className="module-count">
        {portfolioConfig.email
          ? "This form opens your email application. It does not send messages automatically."
          : "Direct email contact is not configured yet."}
      </p>

      {status && <p role="status" className="module-notice">{status}</p>}
    </form>
  );
}
