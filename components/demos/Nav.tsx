"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { track } from "../Analytics";
export function DemoNav() {
  const slug = usePathname().split("/")[2];
  return (
    <nav className="demo-bar" aria-label="Concept navigation">
      <Link href="/#work">
        <ArrowLeft size={15} />
        Steeep Studio
      </Link>
      <span>
        Concept <b>design</b>
      </span>
      <Link
        href={"/?project=" + slug + "#contact"}
        onClick={() => track("similar_website", { project: slug })}
      >
        <b>Enquire about a similar website</b>
        <i>Enquire</i>
        <ArrowUpRight size={14} />
      </Link>
    </nav>
  );
}
