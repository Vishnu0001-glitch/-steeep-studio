import { cormorant } from "../cormorant";
import Muse from "@/components/demos/Muse";
import "./style.css";
export const metadata = {
  alternates: { canonical: "/work/maison-muse" },
  title: "Maison Muse · Concept design",
};
export default function Page() {
  return <Muse fontClass={cormorant.variable} />;
}
