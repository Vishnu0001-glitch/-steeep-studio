import localFont from "next/font/local";
import Form from "@/components/demos/Form";
import "./style.css";
const anton = localFont({
  src: "../../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  display: "swap",
  weight: "400",
  variable: "--anton",
});
export const metadata = {
  alternates: { canonical: "/work/form-athletics" },
  title: "FORM Athletics · Concept design",
};
export default function Page() {
  return <Form fontClass={anton.variable} />;
}
