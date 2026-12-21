"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { pricing, owner, rupees } from "@/config/studio";
import { projects } from "@/config/projects";
import { Dialog } from "../Dialog";

const features = [
  "Menu",
  "Booking",
  "Online store",
  "Gallery",
  "WhatsApp",
  "Other",
];
export function Contact({
  plan,
  choose,
}: {
  plan: string;
  choose: (p: string) => void;
}) {
  const [project, setProject] = useState("");
  const [category, select] = useState("");
  const [channel, setChannel] = useState<"WhatsApp" | "Email" | null>(null);
  const [brief, setBrief] = useState("");
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("project");
    const item = projects.find((p) => p.slug === slug);
    if (item) {
      setProject(item.name);
      select(item.kind);
    }
  }, []);
  const id = channel === "Email" ? owner.email : owner.whatsapp;
  const url =
    channel === "Email"
      ? "mailto:" +
        id +
        "?subject=Website%20enquiry&body=" +
        encodeURIComponent(brief)
      : "https://wa.me/" + id + "?text=" + encodeURIComponent(brief);
  function prepare(form: FormData, target: "Email" | "WhatsApp") {
    const budget = pricing.find((p) => p.name === plan);
    setBrief(
      [
        "Hello Steeep Studio, I’d like to discuss a website.",
        project && "Inspired by " + project + ".",
        form.get("name") && "Business: " + form.get("name"),
        category && "Category: " + category,
        form.has("features") &&
          "Features: " + form.getAll("features").join(", "),
        budget
          ? "Budget: " +
            budget.name +
            " (" +
            rupees(budget.amount) +
            " onwards)"
          : "Budget: Open to advice",
        form.get("note") && "Project: " + form.get("note"),
      ]
        .filter(Boolean)
        .join("\n"),
    );
    setFeedback("");
    setChannel(target);
  }
  return (
    <section className="contact" id="contact">
      <div className="kicker">06 / Contact</div>
      <h2>
        Have a business?
        <br />
        Let’s give it a <em>home online.</em>
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          prepare(
            new FormData(e.currentTarget),
            (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ===
              "email"
              ? "Email"
              : "WhatsApp",
          );
        }}
      >
        <div>
          {project && (
            <p className="inspired">
              Inspired by {project}{" "}
              <button type="button" onClick={() => setProject("")}>
                Remove
              </button>
            </p>
          )}
          <label>
            Business name
            <input name="name" placeholder="Your business" maxLength={100} />
          </label>
          <label>
            Business category
            <select value={category} onChange={(e) => select(e.target.value)}>
              <option value="">Select a category</option>
              {projects.map((p) => (
                <option key={p.kind}>{p.kind}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label>
            Estimated budget
            <select value={plan} onChange={(e) => choose(e.target.value)}>
              <option value="">I’d like advice</option>
              {pricing.map((p) => (
                <option value={p.name} key={p.name}>
                  {rupees(p.amount)} onwards · {p.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div>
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
              maxLength={750}
              placeholder="What would you like your website to do?"
            />
          </label>
          <div className="send-options">
            <button className="pill hot" value="whatsapp">
              <MessageCircle size={18} />
              WhatsApp enquiry
            </button>
            <button className="text-link" value="email">
              <Mail size={17} />
              {owner.email || "Email"}
            </button>
          </div>
          {(!owner.email || !owner.whatsapp) && (
            <small>
              Preview and copy your brief here.{" "}
              {!owner.email && !owner.whatsapp
                ? "Direct enquiries are"
                : !owner.email
                  ? "Email is"
                  : "WhatsApp is"}{" "}
              currently unavailable.
            </small>
          )}
        </div>
      </form>
      {channel && (
        <Dialog title={channel + " enquiry"} onClose={() => setChannel(null)}>
          <p>
            {id
              ? "Review your message before opening " + channel + "."
              : "Direct " +
                channel +
                " enquiries are unavailable. You can copy your brief for later."}
          </p>
          <textarea
            aria-label="Your message"
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            rows={8}
          />
          <div className="flex items-center gap-6 flex-wrap">
            {id && (
              <a
                className="pill hot"
                href={url}
                rel="noopener noreferrer"
                target="_blank"
              >
                Open {channel}
                <ArrowUpRight size={16} />
              </a>
            )}
            <button
              className="text-link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(brief);
                  setFeedback("Copied");
                } catch {
                  setFeedback("Select the message to copy it manually.");
                }
              }}
            >
              Copy brief
            </button>
            <span role="status">{feedback}</span>
          </div>
        </Dialog>
      )}
    </section>
  );
}
