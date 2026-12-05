import Link from "next/link";
import { publishedSamples } from "@/lib/samples";
import { SiteHeader, sections } from "./site-header";
import { Icon } from "./ui";

export default function HomePage() {
  const sample = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true" ? publishedSamples[0] : undefined;
  return (
    <main className="site-page">
      <SiteHeader current="/" />
      <section className="hero site-hero">
        <h1>Digital Product Passports<span>.</span></h1>
        <p>Turn product specifications, supplier records, and care instructions into a digital passport people can open from a QR label.</p>
        <div className="site-hero-actions">
          <Link href="/dashboard" className="button primary">Open dashboard</Link>
          <Link href={sample ? `/passport/${sample.id}` : "/guide"} className="button secondary">
            {sample ? "View a sample passport" : "Explore the process"}
          </Link>
        </div>
      </section>
      <nav className="site-cards home-cards" aria-label="Explore DPP App">
        {sections.map(({ href, title, icon, summary }) => (
          <Link href={href} key={href} className="site-card">
            <span className="site-card-icon"><Icon name={icon} size={23} /></span>
            <h2>{title}</h2>
            <p>{summary}</p>
          </Link>
        ))}
      </nav>
      <section className="site-positioning" aria-labelledby="positioning-title">
        <h2 id="positioning-title">Where DPP App fits</h2>
        <p>Your team and your suppliers know what goes into the product. DPP App is the workspace where you turn that information into a passport and give customers, repairers, and recyclers a way to find it.</p>
        <div className="site-cards home-cards">
          <section className="site-card">
            <h3>Bring your product data</h3>
            <p>Start with a SKU and the information you already have about its origin, materials, care, and recycling. Your team verifies the information before publishing.</p>
          </section>
          <section className="site-card">
            <h3>Publish and share</h3>
            <p>Draft and publish in the workspace, then share the passport page, QR label, or machine-readable JSON. Correct the record later while keeping the same link. If EU registration applies, the responsible business completes that submission separately.</p>
          </section>
          <section className="site-card">
            <h3>Pilot with one product</h3>
            <p>Pick one SKU. Walk through its data, open the customer view, and check what evidence is still missing. In the hosted demo, you can view a published sample and practice with prefilled data.</p>
          </section>
        </div>
      </section>
      <section className="site-positioning client-demo" aria-labelledby="client-demo-title">
        <h2 id="client-demo-title">What to show a client</h2>
        <p>Start with one product the client sells. Ask for its SKU, a specification sheet, and the care instructions they already give customers.</p>
        <ol>
          <li>
            <h3>Create the passport</h3>
            <p>Enter the product details in the guided editor. Show which information DPP App organizes and which facts the client still needs to confirm with a supplier.</p>
          </li>
          <li>
            <h3>Publish it and scan the QR</h3>
            <p>Publish the draft in the local workspace and open the customer view. Use the hosted sample if the client wants to scan a QR on their own phone.</p>
          </li>
          <li>
            <h3>Correct a detail and reopen the same link</h3>
            <p>Update a care instruction, save, and reopen the original link. Show the corrected record and how the same printed label can still reach it.</p>
          </li>
        </ol>
        <Link href="/dashboard" className="button primary">Open dashboard</Link>
      </section>
    </main>
  );
}
