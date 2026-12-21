import { Hero } from "@/components/studio/Hero";
import { Body } from "@/components/studio/Body";
import "./studio.css";

export default function Home() {
  return (
    <main className="studio">
      <Hero />
      <Body />
    </main>
  );
}
