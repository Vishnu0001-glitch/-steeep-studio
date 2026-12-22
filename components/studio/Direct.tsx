"use client";
import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { owner } from "@/config/studio";
import { whatsappUrl } from "@/lib/enquiry";
import { track } from "../Analytics";

const chat = whatsappUrl(
  owner.whatsapp,
  "Hello Steeep Studio! I am interested in getting a website for my business.",
);
export function Direct() {
  return (
    <address className="direct">
      {chat && (
        <a
          href={chat}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click")}
        >
          WhatsApp +{owner.whatsapp.replace(/^(91)(\d{5})(\d{5})$/, "$1 $2 $3")}
        </a>
      )}
      {owner.email && <a href={"mailto:" + owner.email}>{owner.email}</a>}
      {owner.instagram && (
        <a href={owner.instagram} target="_blank" rel="noopener noreferrer">
          Instagram ↗
        </a>
      )}
      {owner.linkedin && (
        <a href={owner.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      )}
      <a
        href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20India"
        target="_blank"
        rel="noopener noreferrer"
      >
        {owner.location} ↗
      </a>
    </address>
  );
}

export function QuickChat() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    function update() {
      frame = 0;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const blocked = [
        rect.left,
        rect.left + rect.width / 2,
        rect.right - 1,
      ].some((x) =>
        [rect.top, rect.top + rect.height / 2, rect.bottom - 1].some((y) =>
          document
            .elementsFromPoint(x, y)
            .some(
              (el) =>
                el !== node &&
                !node.contains(el) &&
                el.matches(
                  "a,button,label,summary,input,textarea,select,p,li,h1,h2,h3,.showcase,#contact,footer,dialog",
                ),
            ),
        ),
      );
      node.style.visibility = blocked ? "hidden" : "visible";
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return chat ? (
    <a
      ref={ref}
      href={chat}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="quick-chat"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click")}
    >
      <MessageCircle size={22} />
    </a>
  ) : null;
}
