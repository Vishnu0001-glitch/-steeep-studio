import localFont from "next/font/local";
import Bloom from "@/components/demos/Bloom";
import "./style.css";
const fraunces = localFont({
  src: "../../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--fraunces",
});
export const metadata = {
  alternates: { canonical: "/work/butter-and-bloom" },
  title: "Butter & Bloom · Concept design",
};
export default function Page() {
  return <Bloom fontClass={fraunces.variable} />;
}
