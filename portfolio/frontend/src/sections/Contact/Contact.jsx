import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

// Credentials live in .env (see .env.example). They are NOT hard-coded here.
const {
  VITE_EMAILJS_SERVICE_ID: SERVICE,
  VITE_EMAILJS_TEMPLATE_ID: TEMPLATE,
  VITE_EMAILJS_PUBLIC_KEY: KEY,
  VITE_CONTACT_TO: TO,
} = import.meta.env;

const configured = [SERVICE, TEMPLATE, KEY].every((v) => v && !String(v).startsWith("YOUR_"));
const COOLDOWN_MS = 20000;

export default function Contact() {
  const formRef = useRef(null);
  const lastSent = useRef(0);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | setup
  const [hint, setHint] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(formRef.current);
    if (fd.get("website")) return; // hidden field: only bots fill it

    const email = String(fd.get("from_email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!email && !message) {
      setHint("Please add a message or your email.");
      return;
    }
    setHint("");

    if (!configured) { setStatus("setup"); return; }
    if (Date.now() - lastSent.current < COOLDOWN_MS) {
      setHint("Message already sent. Please wait a few seconds before sending another.");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE,
        TEMPLATE,
        {
          to_email: TO ,
          from_email: email || "not provided",
          reply_to: email,
          message: message || "(no message)",
        },
        { publicKey: KEY }
      );
      lastSent.current = Date.now();
      formRef.current.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <p className="eyebrow">Contact</p>
        <h2 className="contact-title">Reach Out</h2>
        <p className="contact-sub">
          Have a project, a role or a question? 
        </p>

        <form className="contact-card" ref={formRef} onSubmit={onSubmit} noValidate={false}>
          <label className="field">
            <span className="field-label">Email (Optional)</span>
            <input type="email" name="from_email" placeholder="you@example.com" autoComplete="email" maxLength={160} />
          </label>

          <label className="field">
            <span className="field-label">Message</span>
            <textarea name="message" rows={5} placeholder="Hi there!" maxLength={2000} />
          </label>

          {/* honeypot: hidden from people, bots tend to fill it */}
          <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="contact-actions">
            <button className="send" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p className={`form-msg ${status}`} role="status" aria-live="polite">
              {hint ||
                (status === "sent" && "Thank you, I will get back to you soon.") ||
                (status === "error" && "Something went wrong. Please try again in a moment.") ||
                (status === "setup" && "The form isn’t connected yet: add your EmailJS keys to .env.")}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
