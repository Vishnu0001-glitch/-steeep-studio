import { notFound } from "next/navigation";
import { estates } from "@/config/northline";
import North from "@/components/demos/North";
import "../style.css";
export function generateStaticParams() {
  return estates.map((e) => ({ home: e.slug }));
}
type Props = { params: Promise<{ home: string }> };
export async function generateMetadata({ params }: Props) {
  const { home } = await params;
  return {
    alternates: { canonical: "/work/northline-estates/" + home },
    title:
      estates.find((e) => e.slug === home)?.name +
      " · Northline Estates concept",
  };
}
export default async function Page({ params }: Props) {
  const { home } = await params;
  const index = estates.findIndex((e) => e.slug === home);
  if (index < 0) notFound();
  return <North item={index} />;
}
