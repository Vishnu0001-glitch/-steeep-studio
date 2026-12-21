import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/fraunces";
import "@fontsource/anton/latin-400.css";
import "./demos.css";
import { DemoNav } from "@/components/demos/Nav";
export const metadata = { robots: { index: false, follow: true } };
export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DemoNav />
      {children}
    </>
  );
}
