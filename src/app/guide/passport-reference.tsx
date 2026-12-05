import Image from "next/image";
import { RolePreview } from "./role-preview";
import { StorageMap } from "./storage-map";
import styles from "./guide.module.css";

const espr = "https://eur-lex.europa.eu/eli/reg/2024/1781/oj/eng";
const registry = "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R1778";
const batteries = "https://eur-lex.europa.eu/eli/reg/2023/1542/ojn";

const systemSteps = [
  ["1. Collect supplier data and evidence", "Invite raw-material suppliers, component makers and manufacturers to submit structured data and evidence through a supplier portal. Accept spreadsheet uploads or system integrations for larger suppliers. Match each submission to the relevant component, facility, model or batch, and record who supplied it and when."],
  ["2. Review the data with AI assistance", "AI can extract fields from supplier PDFs and spreadsheets, normalize material names and units, and flag incomplete or conflicting evidence. Show the source document and page beside each suggestion. A reviewer resolves discrepancies and approves the data before publication. Use explicit validation rules for mandatory fields, formats and access permissions."],
  ["3. Store, publish and register the passport", "Use a durable database and document store for the company’s records, with published versions, an audit trail, stable URLs and backups. EU registration submits identifiers and the required metadata to an EU index. The business or its provider hosts the full passport. Blockchain is optional and can timestamp a record hash for later verification. Availability still depends on the hosted data and its backups."],
  ["4. Scan the same QR and show the permitted view", "The QR opens a mobile-friendly webpage, so a customer can start in their phone’s browser. A repairer or other eligible user can authenticate to access additional fields where product rules permit. Apply these permissions on the server to both the page and its data endpoints. A native app is optional for workflows such as offline access or scanning many products."],
] as const;

const registration = [
  ["Check scope and responsibility", "Identify the responsible business, applicable product rules and start date. Confirm whether the rules require a passport per model, batch or item."],
  ["Assign identifiers and verify the data", "Assign the persistent product identifier and collect the applicable attributes and evidence. Confirm which audiences can see or update each field."],
  ["Host the passport and arrange backup", "Publish at a persistent address in a readable and machine-readable format. Enforce access rights and, where ESPR applies, arrange a backup through a DPP service provider."],
  ["Verify the business and submit to the EU Registry", "When registration applies, complete business identity verification and submit the product identifier and required metadata through the secure interface or API. Include the commodity code where relevant. Record the returned registration identifier and retain proof of registration."],
  ["Put the QR code or other carrier into use", "Apply the carrier where the product rules specify and make it available before purchase where required, including online. Scan a printed proof from an external device and verify public and restricted access."],
  ["Maintain access and update the record", "Monitor link availability and data accuracy. Keep access for the required period, update the registration when required, and link a replacement passport to the original where applicable."],
] as const;

const lifecycle = [
  ["Design and sourcing", "Potential data includes material and component composition, supplier declarations, substances of concern, recycled content and sourcing evidence."],
  ["Manufacture and assembly", "Potential data includes manufacturer and facility identifiers, production dates, country of origin, batch or serial numbers, environmental footprint and conformity evidence."],
  ["Distribution and sale", "Use product identifiers and the data carrier to make the right passport discoverable. Capture importer details, relevant commodity codes and registration proof where applicable."],
  ["Use, maintenance and repair", "Provide care and safety instructions, expected lifetime, spare parts and repair guidance. Where required, record condition, performance or authorized service events."],
  ["Reuse, refurbishment and remanufacturing", "Record condition or status changes where required. Check whether the next operator must update the passport or create a new one linked to the original."],
  ["Collection, recycling and disposal", "Provide collection options, dismantling and sorting instructions, and safety information. Follow the category rules for updating the waste status and ending or retaining access."],
] as const;

const frameworkAttributes = [
  ["a · Product-specific information", "Data required under ESPR Article 7(2)(b), Article 7(5), or another applicable EU law. Depending on the rules, this can include durability, repairability, environmental footprint, substances of concern and instructions for use and end of life."],
  ["b · Unique product identifier", "Persistent identifier at the required model, batch or item level."],
  ["c · GTIN", "Global Trade Item Number or equivalent for the product or its parts."],
  ["d · Commodity codes", "Applicable customs classification codes, such as TARIC."],
  ["e · Compliance documentation", "Required documentation such as declarations of conformity, technical documentation or conformity certificates."],
  ["f · Instructions and safety", "Required manuals, instructions, warnings or safety information."],
  ["g · Manufacturer details", "Manufacturer information, including its operator identifier and applicable identification and contact details."],
  ["h · Other operator identifiers", "Unique identifiers for the other operators specified by the rules."],
  ["i · Facility identifiers", "Unique identifiers for the relevant facilities."],
  ["j · Importer details", "Applicable importer identification and contact details, including its EORI number."],
  ["k · Responsible operator in the EU", "Name, contact details and operator identifier for the EU-established business responsible for the applicable statutory tasks."],
  ["l · Backup provider reference", "Reference to the DPP service provider hosting the backup copy."],
] as const;

const batteryAttributes = [
  ["Public model data", "Label information under Annex VI Part A, chemistry and material composition, hazardous substances and critical raw materials, carbon footprint, responsible sourcing, recycled and renewable content, capacity, voltage and power limits, expected cycle life and reference test, EV exhaustion threshold, storage temperature and test, calendar-life warranty, round-trip efficiency initially and halfway through cycle life, cell and pack resistance, test C-rate, required markings, EU declaration of conformity, and waste prevention and management information."],
  ["Restricted model data for legitimate-interest users and the Commission", "Detailed cathode, anode and electrolyte composition, component part numbers and spare-parts contacts, safety measures, and dismantling details covering diagrams, cell count and layout, disassembly sequence, fasteners, tools and warnings."],
  ["Model data for notified bodies, market surveillance authorities and the Commission", "Results of test reports that demonstrate regulatory compliance."],
  ["Individual battery data for legitimate-interest users", "Performance and durability values at market placement and status changes, state of health, lifecycle status, charging and discharging cycle counts, adverse events, and periodic readings of operating conditions and state of charge."],
] as const;

function Accordion({ name, entries }: { name: string; entries: readonly (readonly [string, string])[] }) {
  return (
    <div className={styles.accordion}>
      {entries.map(([title, body]) => (
        <details key={title} name={name} className={styles.example}>
          <summary>{title}</summary>
          <p>{body}</p>
        </details>
      ))}
    </div>
  );
}

export function PassportReference() {
  return (
    <div className={styles.resources}>
      <section id="system-flow" aria-labelledby="system-flow-title">
        <h2 id="system-flow-title">How the DPP system works</h2>
        <p>Supplier submissions become reviewed product records. The business publishes a passport at a stable address, and the same QR can serve different audiences according to their access rights.</p>
        <div className={styles.systemOverview}>
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/dpp-impact/supplier-review.webp`} width={960} height={640} unoptimized
            alt="A materials specialist compares fabric samples and a buckle with supplier documents" className={styles.flowImage} />
          <Accordion name="dpp-system-flow" entries={systemSteps} />
        </div>
        <StorageMap />
        <h3>What different people might see</h3>
        <p>Switch roles to preview the same sample backpack. The rules for the product determine the actual fields, access and update rights.</p>
        <RolePreview />
        <p className={styles.reference}><a href={espr}>EU ESPR, Articles 9–13</a> · <a href="https://single-market-economy.ec.europa.eu/news/digital-product-passport-registry-technical-guidance-available-2026-11-16_en">Commission guidance on registry and hosting</a></p>
        <p><strong>In DPP App today.</strong> The workspace supports manual authoring and publishes a customer page, QR and JSON. A supplier portal, AI review, managed production hosting and restricted role-specific views are proposed capabilities.</p>
      </section>
      <section id="registration" aria-labelledby="registration-title">
        <h2 id="registration-title">Publish and register a passport</h2>
        <p>Publishing gives people access to the hosted passport. EU registration records identifiers and required metadata in the Registry. In DPP App, Published makes the passport page, QR and JSON available. EU submissions are handled separately.</p>
        <Accordion name="registration-steps" entries={registration} />
        <details id="backup-provider" className={styles.example}>
          <summary>What to ask a DPP service provider</summary>
          <p>Ask how backup and restore work, how the provider enforces access controls, and how you can export machine-readable records and keep passport links available if you change providers.</p>
        </details>
        <p className={styles.reference}><a href={registry}>EU Registry rules, Articles 8–9</a> · <a href="https://single-market-economy.ec.europa.eu/news/digital-product-passport-registry-technical-guidance-available-2026-11-16_en">Commission integration guidance and test environment</a></p>
      </section>
      <section id="lifecycle" aria-labelledby="lifecycle-title">
        <h2 id="lifecycle-title">Explore the product lifecycle</h2>
        <p>A DPP can carry information from sourcing and manufacture through use, repair, reuse and end of life. Product-specific rules determine which attributes and events to record and who can update them.</p>
        <Accordion name="lifecycle-stages" entries={lifecycle} />
        <p className={styles.reference}><a href={espr}>ESPR, Articles 7 and 9–11</a></p>
      </section>
      <section id="attributes" aria-labelledby="attributes-title">
        <h2 id="attributes-title">What goes in a passport?</h2>
        <p>Use the twelve ESPR Annex III entries as a reference. The rules for each product group determine which entries apply, how detailed they must be, and who can access them. Product rules may also allow voluntary labels such as the EU Ecolabel.</p>
        <Accordion name="framework-attributes" entries={frameworkAttributes} />
        <p className={styles.reference}><a href={espr}>ESPR, Article 7 and Annex III</a></p>
        <h3>Category example · Battery passport</h3>
        <p>From 18 February 2027, covered electric vehicle batteries, light means of transport batteries and industrial batteries above 2 kWh require item-level passports. The field groups below summarize Annex XIII and its access rules.</p>
        <Accordion name="battery-attributes" entries={batteryAttributes} />
        <p className={styles.reference}><a href={batteries}>EU Batteries Regulation, Articles 77–78 and Annexes VI and XIII</a></p>
      </section>
    </div>
  );
}
