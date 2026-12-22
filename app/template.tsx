"use client";
import { useEffect, useRef } from "react";
let mounted = false;
export default function Template({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mounted) root.current?.classList.add("returning");
    mounted = true;
  }, []);
  return (
    <div className="route" ref={root}>
      {children}
    </div>
  );
}
