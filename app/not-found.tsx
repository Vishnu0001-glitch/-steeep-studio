import Link from "next/link";
export default function Missing() {
  return (
    <main className="notice">
      <h1>404 / Page not found</h1>
      <Link href="/">Return to Steeep Studio ↗</Link>
    </main>
  );
}
