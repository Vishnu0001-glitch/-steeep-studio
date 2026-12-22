"use client";

import { useState } from "react";

// The two static WebPs per photo are already sized and compressed at source.
export function Photo({
  name,
  alt = "",
  className = "",
  eager = false,
  sizes = "(max-width: 720px) 100vw, 50vw",
}: {
  name: string;
  alt?: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState("");
  const path = "/images/" + name;
  if (failed === name)
    return (
      <span
        className={"missing " + className}
        role="img"
        aria-label={alt || "Image unavailable"}
      >
        Image unavailable
      </span>
    );
  return (
    <img
      className={"photo " + className}
      width={name === "coffee" ? 1254 : 617}
      height={name === "coffee" ? 1254 : 617}
      alt={alt}
      src={path + ".webp"}
      srcSet={
        path +
        "-sm.webp " +
        (name === "coffee" ? "750" : "360") +
        "w, " +
        path +
        ".webp " +
        (name === "coffee" ? "1254" : "617") +
        "w"
      }
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "low"}
      decoding={eager ? "sync" : "async"}
      onError={() => setFailed(name)}
      onLoad={(e) => e.currentTarget.classList.add("developed")}
    />
  );
}
