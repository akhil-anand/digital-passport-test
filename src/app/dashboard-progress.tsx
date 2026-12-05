import Link from "next/link";
import { fields, type Passport } from "@/lib/passport";

const rollout = [
  { title: "Supplier evidence", scope: "Supplier submissions, source documents and batch references", href: "/guide#system-flow" },
  { title: "AI-assisted review", scope: "Document extraction, discrepancy checks and human approval", href: "/guide#system-flow" },
  { title: "Category-specific attributes", scope: "Standardized identifiers, conformity documents, and sector fields such as battery health and carbon footprint where applicable", href: "/guide#attributes" },
  { title: "Durable hosting and verified access", scope: "Published versions, backup copies, and restricted views by role", href: "/guide#system-flow" },
  { title: "EU Registry submission", scope: "Submit required metadata and record the registration identifier and proof", href: "/guide#registration" },
] as const;

function ProgressBar({ label, completed, total }: { label: string; completed: number; total: number }) {
  return (
    <div className="progress-metric">
      <div className="progress-metric-heading">
        <h3>{label}</h3>
        <strong>{completed}<span> / {total}</span></strong>
      </div>
      {total > 0 && <progress aria-label={label} value={completed} max={total} />}
      <p>{total - completed} pending</p>
    </div>
  );
}

export function DashboardProgress({ passports, publishedCount, completeDraftCount }: {
  passports: Passport[]; publishedCount: number; completeDraftCount: number;
}) {
  const total = passports.length;
  const completeCount = passports.filter((passport) => fields.every(({ key }) => passport[key]?.trim())).length;

  return (
    <section className="dashboard-card dashboard-progress" aria-labelledby="progress-title">
      <h2 id="progress-title">DPP process progress</h2>
      <p>Counts reflect the current workspace. Field completion shows whether a value was entered in the current template.</p>
      <div className="progress-grid">
        <ProgressBar label="Template fields complete" completed={completeCount} total={total} />
        <ProgressBar label="Passport publication" completed={publishedCount} total={total} />
      </div>
      {total > publishedCount && <p className="publication-scenario">
        <span className="scenario-total" aria-hidden="true">{publishedCount} <span>→</span> {total}</span>
        <span><strong>Publication scenario</strong><br />If all current drafts are completed, reviewed, and published, the total would rise from {publishedCount} to {total}. Of those drafts, {completeDraftCount} already have every template field filled.</span>
      </p>}
      <details className="dashboard-progress-details">
        <summary>Attribute coverage</summary>
        <p>See how many passports have a value for each attribute across drafts and published records.</p>
        <div className="progress-grid">
          {fields.map(({ key, label }) => (
            <ProgressBar key={key} label={label} total={total}
              completed={passports.filter((passport) => passport[key]?.trim()).length} />
          ))}
        </div>
      </details>
      <details className="dashboard-progress-details">
        <summary>Pending rollout</summary>
        <p>These capabilities are planned. The Dashboard has no rollout dates or operational progress to report for them yet.</p>
        <dl className="rollout-list">
          {rollout.map(({ title, scope, href }) => (
            <div key={title}>
              <dt><Link href={href}>{title}</Link></dt>
              <dd>{scope}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
