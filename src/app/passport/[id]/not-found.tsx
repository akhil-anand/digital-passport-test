import Link from "next/link";

export default function PassportNotFound() {
  return (
    <main className="public-page">
      <section className="empty">
        <h1>Passport unavailable</h1>
        <p>Check the link or ask the product supplier for its current passport.</p>
        <Link href="/dashboard" className="button secondary">Back to workspace</Link>
      </section>
    </main>
  );
}
