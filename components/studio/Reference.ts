import { useSyncExternalStore } from "react";
import { projects } from "@/config/projects";

function listen(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("studio:reference", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("studio:reference", notify);
  };
}
export function useReference() {
  const search = useSyncExternalStore(
    listen,
    () => location.search,
    () => "",
  );
  const slug = new URLSearchParams(search).get("project");
  return projects.find((p) => p.slug === slug);
}
export function selectReference(slug: string) {
  const url = new URL(location.href);
  const replace = !slug || url.searchParams.has("project");
  if (slug) url.searchParams.set("project", slug);
  else url.searchParams.delete("project");
  url.hash = "contact";
  // Replace a removed choice in this history entry. Keep other search parameters intact.
  if (replace) history.replaceState(null, "", url);
  else history.pushState(null, "", url);
  window.dispatchEvent(new Event("studio:reference"));
}
