import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../site-header";

export const metadata: Metadata = { title: "Vendor guidance in the DPP process" };

export default function VendorsPage() {
  return (
    <main className="site-page">
      <SiteHeader current="/guide" />
      <section className="hero site-hero">
        <h1>Vendor guidance has moved<span>.</span></h1>
        <p>Find supplier, printing and backup guidance alongside the relevant steps in the DPP process.</p>
        <Link href="/guide#collect" className="button primary">Open the DPP process</Link>
      </section>
    </main>
  );
}
