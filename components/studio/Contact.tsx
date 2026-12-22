"use client";
import { useState, useRef, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { pricing, owner, rupees } from "@/config/studio";
import { projects } from "@/config/projects";
import {
  categories,
  features,
  message,
  limits,
  validate,
  mailtoUrl,
  whatsappUrl,
  type Enquiry,
} from "@/lib/enquiry";
import { Dialog } from "../Dialog";
import { track } from "../Analytics";
import { Direct, QuickChat } from "./Direct";
import { selectReference, useReference } from "./Reference";

type Channel = "WhatsApp" | "Email";
type Status = "ready" | "sending" | "sent" | "error";
export function Contact({
  plan,
  choose,
  canSend,
}: {
  plan: string;
  choose: (v: string) => void;
  canSend: boolean;
}) {
  const project = useReference();
  const [manual, select] = useState<string | null>(null);
  const [channel, setChannel] = useState<Channel | null>(null);
  const [draft, setDraft] = useState<Enquiry>();
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("ready");
  const [copy, setCopy] = useState("");
  const busy = useRef(false);
  const lastSent = useRef("");
  const brief = draft ? message(draft) : "";
  const emailLink = mailtoUrl(owner.email, brief);
  const chat = whatsappUrl(owner.whatsapp, brief);
  const missing =
    !owner.whatsapp && !owner.email
      ? "Direct enquiries are"
      : !owner.whatsapp
        ? "WhatsApp is"
        : !owner.email
          ? "Email is"
          : "";

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const target =
      (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ===
      "email"
        ? "Email"
        : "WhatsApp";
    const fields = new FormData(form);
    if (fields.get("website")) {
      setError("Unable to process this enquiry.");
      return;
    }
    const checked = validate(
      {
        ...Object.fromEntries(fields),
        features: fields.getAll("features"),
        project: project?.slug || "",
      },
      target === "Email" && canSend,
    );
    if (!checked.ok) {
      setError(checked.error);
      if (checked.field)
        form
          .querySelector<HTMLElement>('[name="' + checked.field + '"]')
          ?.focus();
      return;
    }
    setError("");
    setDraft(checked.data);
    setCopy("");
    setStatus(
      lastSent.current === message(checked.data) && target === "Email"
        ? "sent"
        : "ready",
    );
    setChannel(target);
  }
  async function send() {
    if (busy.current || !canSend || !draft || lastSent.current === brief)
      return;
    busy.current = true;
    setStatus("sending");
    try {
      const result = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
        signal: AbortSignal.timeout(15000),
      });
      const reply = await result.json();
      if (!result.ok || reply.accepted !== true) {
        setError(
          reply.error ||
            "We couldn’t confirm delivery. Please try your email app.",
        );
        setStatus("error");
        return;
      }
      lastSent.current = brief;
      setStatus("sent");
      track("email_enquiry_success");
      track("contact_conversion", { channel: "email" });
    } catch {
      setStatus("error");
      setError(
        "We couldn’t confirm delivery. Check your connection or open your email app.",
      );
    } finally {
      busy.current = false;
    }
  }
  function close() {
    if (!busy.current) {
      setChannel(null);
      setError("");
    }
  }
  return (
    <section className="contact" id="contact">
      <div className="kicker">07 / Contact</div>
      <h2>
        Have a business?
        <br />
        Let’s give it a <em>home online.</em>
      </h2>
      <Direct />
      <form
        method="post"
        action="/api/enquiry"
        onSubmit={prepare}
        onChange={() => setError("")}
      >
        <div>
          <label>
            Your name
            <input
              name="name"
              required
              autoComplete="name"
              maxLength={limits.name}
              placeholder="Full name"
            />
          </label>
          <label>
            Business name
            <input
              name="business"
              required
              autoComplete="organization"
              maxLength={limits.business}
              placeholder="Your business"
            />
          </label>
          <label>
            Business category
            <select
              required
              name="category"
              value={manual ?? project?.kind ?? ""}
              onChange={(e) => select(e.target.value)}
            >
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Email {canSend ? "(required for email enquiries)" : "(optional)"}
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={limits.email}
              placeholder="Your email address"
            />
          </label>
          <label>
            Phone number (optional)
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={limits.phone}
              placeholder="Include country code"
            />
          </label>
          <label className="website-trap" aria-hidden="true">
            Leave empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div>
          <label>
            Estimated budget
            <select
              name="plan"
              value={plan}
              onChange={(e) => choose(e.target.value)}
            >
              <option value="">I’d like advice</option>
              {pricing.map((p) => (
                <option value={p.name} key={p.name}>
                  {p.name} · {rupees(p.amount)} onwards
                </option>
              ))}
            </select>
          </label>
          <div className="reference">
            <label>
              Design reference
              <select
                name="project"
                value={project?.slug || ""}
                onChange={(e) => selectReference(e.target.value)}
              >
                <option value="">No preference</option>
                {projects.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            {project && (
              <button type="button" onClick={() => selectReference("")}>
                Remove
              </button>
            )}
          </div>
          <fieldset>
            <legend>Required website features</legend>
            {features.map((f) => (
              <label key={f}>
                <input type="checkbox" name="features" value={f} />
                <span>{f}</span>
              </label>
            ))}
          </fieldset>
          <label>
            Project description
            <textarea
              name="note"
              rows={3}
              maxLength={limits.note}
              placeholder="What would you like your website to do?"
            />
          </label>
          {!channel && error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <div className="send-options">
            <button type="submit" className="pill hot" value="whatsapp">
              <MessageCircle size={18} />
              WhatsApp enquiry
            </button>
            <button type="submit" className="text-link" value="email">
              <Mail size={17} />
              Email enquiry
            </button>
          </div>
          <small>
            {owner.whatsapp && owner.email && !canSend
              ? "Review your message here, then send it in WhatsApp or your email app."
              : "Review your message before sending."}{" "}
            {missing && (
              <>
                {missing} currently unavailable. You can still copy your brief.
              </>
            )}{" "}
            {owner.email &&
              !owner.whatsapp &&
              !canSend &&
              "Use your email app to send your enquiry."}
          </small>
        </div>
      </form>
      {channel && (
        <Dialog title={channel + " enquiry"} onClose={close}>
          {status === "sent" ? (
            <p role="status">
              Your enquiry was accepted for email delivery. Thank you.
            </p>
          ) : (
            <>
              <p>
                {(channel === "WhatsApp" && !chat) ||
                (channel === "Email" && !emailLink)
                  ? "Direct " +
                    channel +
                    " enquiries are unavailable. Copy your brief for later."
                  : channel === "Email" && !canSend
                    ? "Open your email app and tap Send. If it doesn’t open, copy your brief and email it to " +
                      owner.email +
                      "."
                    : channel === "WhatsApp"
                      ? "Open WhatsApp and tap Send to share your enquiry."
                      : "Review the details below. Close this window to make changes."}
              </p>
              <textarea
                readOnly
                aria-label="Your message"
                value={brief}
                rows={9}
              />
              {status === "error" && (
                <p role="alert" className="mb-4">
                  {error}
                </p>
              )}
              <div
                className="flex flex-wrap items-center gap-5"
                aria-busy={status === "sending"}
              >
                {channel === "WhatsApp" && chat && (
                  <button
                    type="button"
                    className="pill hot"
                    onClick={() => {
                      track("whatsapp_click");
                      track("contact_conversion", { channel: "whatsapp" });
                      window.location.assign(chat);
                    }}
                  >
                    Open WhatsApp <ArrowUpRight size={16} />
                  </button>
                )}
                {channel === "Email" && canSend && (
                  <button
                    type="button"
                    className="pill hot"
                    onClick={send}
                    disabled={status === "sending"}
                  >
                    {status === "sending"
                      ? "Sending…"
                      : status === "error"
                        ? "Retry email"
                        : "Send email"}
                  </button>
                )}
                {channel === "Email" && emailLink && status !== "sending" && (
                  <button
                    type="button"
                    className={canSend ? "text-link" : "pill hot"}
                    onClick={() => {
                      track("contact_conversion", { channel: "email_app" });
                      window.location.assign(emailLink);
                    }}
                  >
                    Open email app
                  </button>
                )}
                <button
                  type="button"
                  className="text-link"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(brief);
                      setCopy("Copied");
                    } catch {
                      setCopy("Select the text to copy it manually.");
                    }
                  }}
                >
                  Copy brief
                </button>
                <span role="status">{copy}</span>
              </div>
            </>
          )}
        </Dialog>
      )}
      <QuickChat />
    </section>
  );
}
