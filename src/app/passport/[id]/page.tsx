import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Brand, Icon } from "@/app/ui";
import { formatDate } from "@/lib/passport";
import { findPublishedPassport } from "@/lib/passport-store";
import { publishedSamples } from "@/lib/samples";

export const metadata = { title: "Product passport" };

const pages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

export function generateStaticParams() {
  return pages ? publishedSamples.map(({ id }) => ({ id })) : [];
}

export default async function PassportPage({ params }: PageProps<"/passport/[id]">) {
  if (!pages) await connection();
  const { id } = await params;
  const passport = pages
    ? publishedSamples.find((sample) => sample.id === id)
    : findPublishedPassport(id);
  if (!passport) notFound();

  return (
    <main className="public-page">
      <header className="public-header"><Brand /><Link href="/dashboard">Workspace</Link></header>
      <section className="hero public-hero">
        <div className="hero-copy">
          <div className="eyebrow"><Icon name="passport" size={16} /> Digital product passport</div>
          <h1>{passport.name}</h1>
          <p>{passport.description}</p>
        </div>
      </section>
      <dl className="public-facts">
        <div><dt>Passport ID</dt><dd>{passport.id.toUpperCase()}</dd></div>
        <div><dt>SKU</dt><dd>{passport.sku}</dd></div>
        <div><dt>Category</dt><dd>{passport.category}</dd></div>
        <div><dt>Manufacturer</dt><dd>{passport.manufacturer}</dd></div>
        <div><dt>Country of origin</dt><dd>{passport.origin}</dd></div>
        <div><dt>Last updated</dt><dd>{formatDate(passport.updatedAt)}</dd></div>
      </dl>
      <div className="lifecycle">
        <section><Icon name="layers" /><h2>Materials &amp; composition</h2><p>{passport.materials}</p></section>
        <section><Icon name="tool" /><h2>Care &amp; repair</h2><p>{passport.care}</p></section>
        <section><Icon name="recycle" /><h2>Recycling &amp; disposal</h2><p>{passport.recycling}</p></section>
      </div>
      <a className="button secondary" href={`${process.env.NEXT_PUBLIC_BASE_PATH}/passport/${passport.id}/${pages ? "data.json" : "data"}`}>View JSON data</a>
    </main>
  );
}
