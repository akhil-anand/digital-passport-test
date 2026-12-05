"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./guide.module.css";

const views = [
  {
    label: "Customer",
    access: "Public view",
    fields: [
      ["Product", "Trailweave Daypack"],
      ["Materials", "Recycled nylon shell and polyester lining"],
      ["Care", "Spot clean with mild soap and air dry"],
    ],
  },
  {
    label: "Repair technician",
    access: "Example of a verified view",
    fields: [
      ["Replacement part", "25 mm side-release buckle"],
      ["Service guidance", "Check the strap width and match the buckle hardware"],
      ["Updates", "Record a service event where permissions allow"],
    ],
  },
  {
    label: "Recycler",
    access: "Example of a verified view",
    fields: [
      ["Material breakdown", "Nylon shell, polyester lining, and zinc alloy hardware"],
      ["Disassembly", "Remove the metal hardware for separate sorting"],
      ["Collection", "Check which local collection streams accept bags"],
    ],
  },
] as const;

export function RolePreview() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className={styles.rolePreview}>
      <Image src={`${basePath}/dpp-impact/scan.webp`} width={960} height={640} unoptimized
        alt="A customer scans the product tag on a green backpack" className={styles.flowImage} />
      <div>
        <div className={styles.roleButtons} role="group" aria-label="Choose a passport view">
          {views.map(({ label }, index) => (
            <button key={label} type="button" className="button secondary" aria-pressed={selected === index}
              aria-controls="preview-fields" onClick={() => setSelected(index)}>{label}</button>
          ))}
        </div>
        <div id="preview-fields" className={styles.roleRecord} aria-live="polite" aria-atomic="true">
          <h4>{view.label} · {view.access}</h4>
          <dl>
            {view.fields.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
