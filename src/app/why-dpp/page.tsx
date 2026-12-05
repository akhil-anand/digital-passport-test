import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../site-header";
import { TopicTabs } from "../topic-tabs";
import { Icon } from "../ui";
import { CircularEconomy } from "./circular-economy";
import styles from "./why-dpp.module.css";

export const metadata: Metadata = {
  title: "Why you need a Digital Product Passport",
  description: "Follow a product from sourcing to recycling and see how a Digital Product Passport helps at each stage.",
};

const imageBase = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/dpp-impact`;
const stages = [
  {
    title: "Design and sourcing",
    audience: "Product teams and suppliers",
    description: "Gather material composition, component specifications and supplier declarations while the details are still easy to verify.",
    example: "The backpack team records what the canvas, lining and buckles are made from and asks its suppliers which batches each specification covers.",
  },
  {
    title: "Manufacturing and sale",
    audience: "Manufacturers, importers and customers",
    description: "Connect the right model, batch or item to its passport so shoppers and business partners can find the information for that product.",
    example: "A customer scans the backpack’s label to check the materials and care instructions before buying it.",
  },
  {
    title: "Use and repair",
    audience: "Owners and repairers",
    description: "Keep care instructions, spare-part references and repair guidance accessible after the original packaging is gone.",
    example: "When a buckle breaks, the owner can look up its size and send the repair shop the exact part reference.",
  },
  {
    title: "Resale and reuse",
    audience: "Resellers and second owners",
    description: "Make the same product information available to the next owner. Where applicable, authorized people can record a change in condition or status.",
    example: "A second owner can still look up how to clean the backpack or find a compatible buckle.",
  },
  {
    title: "Collection and recycling",
    audience: "Owners, collectors and recyclers",
    description: "Share material information and guidance on disassembly, sorting, take-back or disposal where applicable.",
    example: "Someone retiring the backpack can check which hardware to remove and whether their local textile collector accepts the fabric.",
  },
] as const;

const euExamples = [
  {
    title: "USB-C charging",
    timing: "28 December 2024 · Laptops followed on 28 April 2026",
    description: "The EU common charger rules require USB-C for covered wired-chargeable devices. Apple introduced USB-C on the iPhone 15 in 2023 and announced the new model for more than 40 markets at launch. That shows how a design that meets an EU rule can also reach buyers elsewhere.",
    sources: [
      ["European Commission common charger rules", "https://commission.europa.eu/news-and-media/news/eu-common-charger-rules-power-all-your-devices-single-charger-2024-12-28_en"],
      ["Apple’s iPhone 15 announcement", "https://www.apple.com/newsroom/2023/09/apple-debuts-iphone-15-and-iphone-15-plus/"],
    ],
  },
  {
    title: "Repairability labels and spare parts",
    timing: "20 June 2025",
    description: "Covered smartphones and slate tablets carry a repairability class on their EU energy label. Related ecodesign rules require covered manufacturers and importers to make certain spare parts available. The rules change both what buyers can compare and what repairers can obtain.",
    sources: [["European Commission smartphone and tablet rules", "https://energy-efficient-products.ec.europa.eu/product-list/smartphones-and-tablets_en"]],
  },
  {
    title: "Removable and replaceable batteries",
    timing: "18 February 2027",
    description: "The EU Batteries Regulation generally requires portable batteries built into covered products to be removable and replaceable by the end user. Some products qualify for exceptions, and light means of transport batteries follow a professional replacement rule. Designing for replacement can influence the hardware a manufacturer chooses to sell in multiple markets.",
    sources: [["EU Batteries Regulation, Article 11", "https://eur-lex.europa.eu/eli/reg/2023/1542/ojn"]],
  },
] as const;

const impactTabs = [
  { id: "product-journey", label: "Product lifecycle", anchors: ["impact-title"] },
  { id: "eu-regulations", label: "EU rules", anchors: ["unsold-title"] },
  { id: "examples-in-use", label: "Real product examples" },
];

export default function WhyDppPage() {
  return (
    <main className="site-page">
      <SiteHeader current="/why-dpp" />
      <section className={`hero ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <h1>Why you need a DPP<span>.</span></h1>
          <p>A Digital Product Passport gives people a way to find the product information they need, from checking materials before purchase to finding a spare part years later.</p>
          <a href="#product-journey" className="button secondary">Explore the product lifecycle</a>
        </div>
        <Image src={`${imageBase}/scan.webp`} width={960} height={640} unoptimized
          className={styles.heroImage} alt="A person holds a phone near the product tag on a green backpack" />
      </section>

      <TopicTabs tabs={impactTabs} label="Why you need a DPP topics" className={styles.impactTabs} panels={[
        <div key="lifecycle">
          <section id="product-journey" className={styles.section} aria-labelledby="journey-title">
            <div className={styles.intro}>
              <h2 id="journey-title">Follow one backpack through its lifecycle</h2>
              <p>Open a stage to see who uses the passport and what they can do with the information. The backpack is an illustrative example.</p>
            </div>
            <ol className={styles.timeline}>
              {stages.map((stage, index) => (
                <li key={stage.title}>
                  <span className={styles.marker} aria-hidden="true">{index + 1}</span>
                  <details name="product-lifecycle-impact" open={index === 0}>
                    <summary>
                      <span><strong>{stage.title}</strong><small>{stage.audience}</small></span>
                      <Icon name="chevron" size={20} />
                    </summary>
                    <div className={styles.stageBody}>
                      <p>{stage.description}</p>
                      <p className={styles.example}>{stage.example}</p>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </section>
          <section className={styles.feature} aria-labelledby="impact-title">
            <Image src={`${imageBase}/repair.webp`} width={960} height={640} unoptimized
              className={styles.featureImage} alt="A repair technician works on a backpack strap and its replaceable buckle" />
            <div>
              <h2 id="impact-title">A broken buckle needn’t end a backpack’s life</h2>
              <p>A repairer can look up the original part dimensions before ordering a replacement. The owner can pass along the same passport when the backpack changes hands.</p>
            </div>
          </section>
        </div>,
        <div key="regulations">
          <section id="eu-regulations" className={styles.section} aria-labelledby="rules-title">
            <div className={styles.intro}>
              <h2 id="rules-title">EU DPP rules and why they could shape global practice</h2>
              <p>The EU’s Ecodesign for Sustainable Products Regulation sets the DPP framework. Product-specific rules determine when a passport is required, which fields it contains, who may access them, and whether it covers a model, batch or item. From 18 February 2027, separate EU battery rules require item-level passports for electric vehicle batteries, light means of transport batteries, and industrial batteries above 2 kWh.</p>
              <p className={styles.policySource}><a href="https://eur-lex.europa.eu/eli/reg/2024/1781/oj/eng">EU ESPR, Articles 9–11</a> · <a href="https://eur-lex.europa.eu/eli/reg/2023/1542/ojn">EU Batteries Regulation, Article 77</a></p>
            </div>
            <p className={styles.example}><strong>Why it can spread.</strong> Exporters of covered products may have to collect passport data from suppliers across borders. Once that work is done, brands may find it easier to reuse one product record and QR system in several markets. Other countries may adopt compatible rules on their own schedules. Worldwide adoption depends on those choices.</p>
            <div className={styles.intro}>
              <h3 className={styles.examplesTitle}>How other EU product rules changed the market</h3>
              <p>Open an example to see what changed and when.</p>
            </div>
            <ol className={styles.timeline}>
              {euExamples.map((example, index) => (
                <li key={example.title}>
                  <span className={styles.marker} aria-hidden="true">{index + 1}</span>
                  <details name="eu-product-rules">
                    <summary>
                      <span><strong>{example.title}</strong><small>{example.timing}</small></span>
                      <Icon name="chevron" size={20} />
                    </summary>
                    <div className={styles.stageBody}>
                      <p>{example.description}</p>
                      <ul className={styles.exampleSources}>
                        {example.sources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
                      </ul>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
            <CircularEconomy />
          </section>
          <section className={styles.section} aria-labelledby="unsold-title">
            <div className={styles.intro}>
              <h2 id="unsold-title">Why the EU restricts destruction of unsold stock</h2>
              <p>The EU aims to prevent usable goods from becoming waste before anyone uses them. Its ecodesign rules restrict destruction, including incineration, of covered unsold apparel, clothing accessories and footwear. The rule covers those goods regardless of where they were made.</p>
            </div>
            <ol className={styles.policyDates}>
              <li><time dateTime="2026-07-19">19 July 2026</time><span>The EU-wide ban begins for large companies.</span></li>
              <li><time dateTime="2030-07-19">19 July 2030</time><span>The EU-wide ban extends to medium-sized companies.</span></li>
            </ol>
            <p className={styles.example}>A DPP can help teams find the material and care information needed to assess resale, repair or donation. The unsold-stock rule and DPP requirements are separate obligations. Limited exceptions to the destruction ban apply, including specified safety or damage cases.</p>
            <p className={styles.policySource}><a href="https://environment.ec.europa.eu/news/new-eu-rules-stop-destruction-unsold-clothes-and-shoes-2026-02-09_en">European Commission guidance on unsold clothes and shoes</a></p>
          </section>
        </div>,
        <div key="examples">
          <section className={styles.section} aria-labelledby="examples-in-use">
            <div className={styles.intro}>
              <h2 id="examples-in-use">Digital passports in use and in development</h2>
              <p>Explore company-documented passports customers can access and industry trials preparing for broader adoption.</p>
            </div>
            <h3>Customer-facing passports</h3>
            <div className="site-cards">
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>Volvo Cars · EX90</h4>
                <p>Volvo’s EX90 battery passport provides battery information such as state of health, material traceability, carbon footprint and recycled content. Volvo documents access through its app and a QR code on the door frame.</p>
                <a href="https://www.volvocars.com/us/cars/electrification/battery/">See Volvo’s battery passport example</a>
              </article>
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>Chloé · Nama sneakers</h4>
                <p>Chloé’s Digital ID is available on the Nama sneaker line. Shoppers can tap their phone against the NFC chip on equipped shoes to access features such as care instructions and resale options.</p>
                <a href="https://www.chloe.com/en-sa/digital-id.html">See Chloé’s Digital ID example</a>
              </article>
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>Coach · Coachtopia Ergo Bag</h4>
                <p>Owners can use the NFC chip or QR code to open a passport with materials and design details. Coach says lifecycle events such as repairs and trade-ins can be recorded.</p>
                <a href="https://www.coach.com/products/coachtopia/ergo-shoulder-bag-in-coachtopia-leather/CK112-BLK.html">View the Ergo Bag product details</a>
              </article>
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>Nobody’s Child · Sunira Maxi Dress</h4>
                <p>A QR code lets shoppers follow the garment’s supply chain from fabric to factory. The dress is part of the brand’s collaboration with cotton supplier Materra.</p>
                <a href="https://www.nobodyschild.com/products/sunira-maxi-dress-2616093001?variant=55756436275585">View the dress and its passport QR code</a>
              </article>
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>XD Design · Soft Tote Backpack</h4>
                <p>The backpack comes with an Aware digital passport that provides traceability information for the product’s sustainability claims.</p>
                <a href="https://media.xdconnects.com/Downloads/Flyers/2025/Soft-Tote-Backpack_120x297mm_EN.pdf#page=2">See the backpack’s product flyer</a>
              </article>
            </div>
            <h3>Industry pilots and announced trials</h3>
            <div className="site-cards">
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>BYD · FinDreams Battery</h4>
                <p>BYD reports that its battery subsidiary participated in the Global Battery Alliance’s second battery passport pilot. The trial explored how battery supply chains collect and report sustainability data.</p>
                <a href="https://www.bydglobal.com/material/__CN/group-official-website/file/en/esg/report/2025-byd-sustainability-report-en.pdf#page=49">Read BYD’s sustainability report</a>
              </article>
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>CATL and BMW Group · EV batteries</h4>
                <p>In 2026, the two companies announced pilot projects on cross-border battery passport data exchange and methods for calculating battery carbon footprints.</p>
                <a href="https://www.catl.com/en/news/6754.html">Read CATL’s announcement</a>
              </article>
              <article className="site-card">
                <h4 className={styles.productExampleTitle}>Michelin · Tyres</h4>
                <p>Michelin leads a CIRPASS-2 pilot that uses electronic tyre identifiers to test how passport data can support retreading, recycling and material recovery.</p>
                <a href="https://cirpass2.eu/pc1-michelin/">Explore the tyre passport pilot</a>
              </article>
            </div>
          </section>
        </div>,
      ]} />

      <section className={styles.regulatory} aria-labelledby="process-title">
        <div>
          <h2 id="process-title">Prepare a passport for your product</h2>
          <p>See how to check the applicable rules, gather the required data, and get the passport ready to publish and register.</p>
        </div>
        <Link href="/guide" className="button primary">See the DPP process</Link>
      </section>
    </main>
  );
}
