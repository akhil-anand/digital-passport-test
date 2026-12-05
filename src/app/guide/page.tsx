import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../ui";
import { SiteHeader } from "../site-header";
import { PassportReference } from "./passport-reference";
import styles from "./guide.module.css";

export const metadata: Metadata = {
  title: "Digital Product Passport guide",
  description: "Learn how to prepare product data, build a passport in DPP App, and share it with customers.",
};

const steps = [
  {
    id: "scope",
    title: "Define the scope",
    instruction: "Choose the product and market, then check which requirements apply. For products covered by the EU Ecodesign for Sustainable Products Regulation (ESPR), the applicable delegated act determines what data to include, who can access it, and whether the passport covers a model, batch or individual item.",
    folio: "Use the registry to organize records by product and SKU. Check any required identifiers, data fields and access rules separately before using a record for compliance.",
  },
  {
    id: "collect",
    title: "Gather and verify product data",
    instruction: "Gather the product name, unique SKU, category, manufacturer, country of origin and description. Use supplier specifications and product documentation to verify the materials and composition, care and repair instructions, and recycling or disposal guidance. Keep the source records so you can check the claims again when a product changes.",
    folio: "DPP App has fields for identity, origin, materials, care and end-of-life instructions. Keep supporting evidence with your source documents.",
  },
  {
    id: "draft",
    title: "Create a draft",
    instruction: "In the Dashboard, choose New passport. Enter the product name and SKU, select the category, and follow the walkthrough to Save or publish. Choose Draft and save. Reopen the record to fill in details as they become available.",
    folio: "The registry lets you filter to Drafts and find a record by name, SKU, manufacturer or passport ID. Draft records stay out of the customer-facing view.",
  },
  {
    id: "publish",
    title: "Review and publish",
    instruction: "Compare the completed record against your source documents and applicable requirements. Check that care and disposal instructions are clear and that every field is suitable for customer access. Change the status to Published, save, then open the customer view with the globe icon.",
    folio: "DPP App checks that the required form fields are filled in. It gives the published passport a customer page and a JSON view. Your team reviews the accuracy and completeness of the information.",
  },
  {
    id: "share",
    title: "Share and verify the QR code",
    instruction: "Open the QR action on the published record to copy the passport link or download the QR as an SVG. Before printing a label, open the link from a customer device and scan a proof at the planned size and placement.",
    folio: "DPP App generates the QR from the passport’s URL. This local workspace uses a machine-local address. Use a stable, customer-accessible deployment before distributing labels.",
  },
  {
    id: "maintain",
    title: "Keep the passport current",
    instruction: "Assign someone to review the passport when suppliers, materials or instructions change. Before editing, check whether the change belongs on the existing passport or needs a new record for a different model, batch or item.",
    folio: "Edit the existing record to keep its passport ID and link. Set its status back to Draft if you need to withdraw it from the customer view while you correct the information.",
  },
] as const;

function TimelineStep({ step, number, children }: {
  step: (typeof steps)[number];
  number: number;
  children?: ReactNode;
}) {
  return (
    <li id={step.id} className={styles.step}>
      <span className={styles.marker} aria-hidden="true">{number}</span>
      <article className={styles.card} aria-labelledby={`${step.id}-title`}>
        <h3 id={`${step.id}-title`}>{step.title}</h3>
        <p>{step.instruction}</p>
        {children}
        <div className={styles.folio}>
          <Icon name="passport" size={19} />
          <div><h4>How DPP App helps</h4><p>{step.folio}</p></div>
        </div>
      </article>
    </li>
  );
}

export default function GuidePage() {
  return (
    <main className={styles.page}>
      <SiteHeader current="/guide" />

      <section className={`hero ${styles.hero}`} aria-labelledby="guide-title">
        <div className={styles.heroCopy}>
          <span className="eyebrow"><Icon name="passport" size={17} /> Passport guide</span>
          <h1 id="guide-title">How to create a Digital Product Passport<span>.</span></h1>
          <p>A Digital Product Passport is a digital record of where a product comes from, what it contains, and how people can care for, repair or recycle it. Follow the steps below to prepare yours in DPP App.</p>
        </div>
      </section>

      <div className={styles.layout}>
        <nav className={styles.contents} aria-labelledby="contents-title">
          <h2 id="contents-title">On this page</h2>
          <ol>
            {steps.map((step) => <li key={step.id}><a href={`#${step.id}`}>{step.title}</a></li>)}
          </ol>
          <ul className={styles.resourceLinks}>
            <li><a href="#system-flow">How the DPP system works</a></li>
            <li><a href="#registration">Publish and register</a></li>
            <li><a href="#lifecycle">Product lifecycle</a></li>
            <li><a href="#attributes">Passport attributes</a></li>
          </ul>
        </nav>
        <section className={styles.workflow} aria-labelledby="workflow-title">
          <h2 id="workflow-title">From product data to a published passport</h2>
          <ol className={styles.timeline}>
            {steps.map((step, index) => (
              <TimelineStep key={step.id} step={step} number={index + 1}>
                {step.id === "scope" && (
                  <p className={styles.reference}><a href="https://eur-lex.europa.eu/eli/reg/2024/1781/oj/eng">EU ESPR, Articles 9–11 and Annex III</a></p>
                )}
                {step.id === "collect" && (
                  <details className={styles.example}>
                    <summary>What to ask suppliers and manufacturers</summary>
                    <p>Request supplier part numbers, material composition, origin, and dated specifications or declarations. Ask which models or batches each document covers.</p>
                    <p>Confirm where the product was made, who approves changes, and how manufacturing partners will notify you when materials or production details change.</p>
                  </details>
                )}
                {step.id === "share" && (
                  <details className={styles.example}>
                    <summary>What to send your label printer</summary>
                    <p>Provide the final passport URL or QR artwork. Test a printed proof at its actual size on the intended packaging.</p>
                  </details>
                )}
                {step.id === "collect" && (
                  <details className={styles.example}>
                    <summary>See an example of product data</summary>
                    <dl>
                      <div><dt>Product and SKU</dt><dd>Stillwater Bottle · HB-024</dd></div>
                      <div><dt>Category</dt><dd>Home &amp; living</dd></div>
                      <div><dt>Manufacturer and origin</dt><dd>Stillwater Goods · India</dd></div>
                      <div><dt>Description</dt><dd>750 ml insulated bottle with a replaceable seal.</dd></div>
                      <div><dt>Materials</dt><dd>Stainless steel body, polypropylene lid and silicone seal.</dd></div>
                      <div><dt>Care and repair</dt><dd>Hand wash and replace the seal if worn.</dd></div>
                      <div><dt>Recycling</dt><dd>Separate the lid and seal from the steel body. Check local collection rules for each part.</dd></div>
                    </dl>
                  </details>
                )}
              </TimelineStep>
            ))}
          </ol>
          <div className={styles.next}>
            <p>To start your first draft, open the workspace and choose <strong>New passport</strong>.</p>
            <Link href="/dashboard" className="button primary">Open passport workspace</Link>
          </div>
          <PassportReference />
        </section>
      </div>
    </main>
  );
}
