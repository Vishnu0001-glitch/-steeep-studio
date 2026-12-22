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
