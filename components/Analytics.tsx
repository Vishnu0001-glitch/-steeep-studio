"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { analyticsId } from "@/config/studio";
import { projects } from "@/config/projects";

type EventName =
  | "whatsapp_click"
  | "email_enquiry_success"
  | "package_select"
  | "demo_visit"
  | "similar_website"
  | "free_quote"
  | "contact_conversion";
type Meta = {
  project?: string;
  package_name?: string;
  channel?: "whatsapp" | "email" | "email_app";
};
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
const consentKey = "steeep-analytics";
let enabled = false;
export function track(event: EventName, meta: Meta = {}) {
  if (!enabled) return;
  window.gtag?.("event", event, {
    ...meta,
    page_location: location.origin + location.pathname,
    page_referrer: "",
  });
}
function start() {
  if (!analyticsId || enabled) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", analyticsId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: "",
  });
  const script = document.createElement("script");
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + analyticsId;
  script.async = true;
  script.referrerPolicy = "no-referrer";
  document.head.appendChild(script);
  enabled = true;
}
export function Analytics() {
  const path = usePathname();
  useEffect(() => {
    if (!analyticsId) return;
    try {
      if (localStorage.getItem(consentKey) === "allowed") start();
    } catch {}
    const project = projects.find((p) => path === "/work/" + p.slug);
    if (project) track("demo_visit", { project: project.slug });
  }, [path]);
  return null;
}
export function Consent() {
  const [allowed, set] = useState(false);
  useEffect(() => {
    try {
      set(localStorage.getItem(consentKey) === "allowed");
    } catch {}
  }, []);
  if (!analyticsId) return null;
  return (
    <button
      type="button"
      aria-pressed={allowed}
      onClick={() => {
        try {
          localStorage.setItem(consentKey, allowed ? "declined" : "allowed");
        } catch {}
        if (allowed) {
          enabled = false;
          window.gtag?.("consent", "update", { analytics_storage: "denied" });
          location.reload();
        } else {
          start();
          set(true);
        }
      }}
    >
      {allowed
        ? "Turn off Google Analytics"
        : "Allow optional Google Analytics"}
    </button>
  );
}
