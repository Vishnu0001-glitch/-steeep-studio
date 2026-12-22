import { notFound } from "next/navigation";
import { garments } from "@/config/stillform";
import Still from "@/components/demos/Still";
import "../style.css";
export function generateStaticParams() {
  return garments.map((g) => ({ item: g.slug }));
}
type Props = { params: Promise<{ item: string }> };
export async function generateMetadata({ params }: Props) {
  const { item } = await params;
  return {
    alternates: { canonical: "/work/stillform/" + item },
    title: garments.find((g) => g.slug === item)?.name + " · STILLFORM concept",
  };
}
export default async function Page({ params }: Props) {
  const { item } = await params;
  const index = garments.findIndex((g) => g.slug === item);
  if (index < 0) notFound();
  return <Still item={index} />;
}
