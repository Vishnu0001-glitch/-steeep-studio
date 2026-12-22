import { cormorant } from "../cormorant";
import Saffron from "@/components/demos/Saffron";
import "./style.css";
export const metadata = {
  alternates: { canonical: "/work/saffron-house" },
  title: "Saffron House · Concept design",
};
export default function Page() {
  return <Saffron fontClass={cormorant.variable} />;
}
