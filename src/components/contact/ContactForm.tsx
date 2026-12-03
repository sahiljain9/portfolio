import { useState, useRef } from "react";
import type { FormEvent } from "react";
import {
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

const FORM_ENDPOINT = "https://formspree.io/f/xjyrbbvk";

export default function ContactForm() {
  const [sending, setSending] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const [feedback, setFeedback] = useState("");
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    submitting.current = true;
    setSending(true);
    setStatus("idle");
    setFeedback("");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setFeedback(
        "Thank you for reaching out. Your message has been submitted successfully."
      );

      form.reset();

    } catch {
      setStatus("error");
      setFeedback(
        "Your message could not be submitted. Please try again or contact me directly by email."
      );

    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <p className="career-eyebrow">
        PROFESSIONAL CONNECTIONS
      </p>

      <h3>Start a conversation.</h3>

      <p className="career-description">
        Have a job opportunity, research discussion,
        project idea or collaboration in mind?
        I would be happy to hear from you.
      </p>

      <fieldset disabled={sending}>
        <label className="module-field">
          Your name

          <input
            className="module-input"
            name="name"
            placeholder="Enter your full name"
            autoComplete="name"
            required
            maxLength={100}
          />
        </label>

        <label className="module-field">
          Email address

          <input
            className="module-input"
            type="email"
            name="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            maxLength={200}
          />
        </label>

        <label className="module-field">
          Subject

          <input
            className="module-input"
            name="subject"
            placeholder="Job opportunity or collaboration"
            required
            maxLength={150}
          />
        </label>

        <label className="module-field">
          Message

          <textarea
            className="module-input module-textarea"
            name="message"
            placeholder="Tell me about your opportunity..."
            required
            maxLength={3000}
            minLength={10}
          />
        </label>

        {/* Honeypot spam protection */}
        <input
          type="text"
          name="_gotcha"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <button
          type="submit"
          className="career-primary-button contact-send-button"
          disabled={sending}
        >
          {sending ? (
            <>
              <Loader2
                size={19}
                className="contact-spinner"
              />
              Sending message...
            </>
          ) : (
            <>
              <Send size={18} />
              Send Message
            </>
          )}
        </button>
      </fieldset>

      {status !== "idle" && (
        <div
          role={status === "error" ? "alert" : "status"}
          className={"contact-feedback " + status}
        >
          {status === "success" ? (
            <CheckCircle size={23} />
          ) : (
            <AlertCircle size={23} />
          )}

          <div>
            <strong>
              {status === "success"
                ? "Message submitted!"
                : "Submission failed"}
            </strong>

            <p>{feedback}</p>
          </div>
        </div>
      )}

      <div className="contact-privacy">
        <ShieldCheck size={17} />

        <span>
          Your details are processed through Formspree
          to deliver your message by email.
        </span>
      </div>
    </form>
  );
}\n