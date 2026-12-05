"use client";

import { useState } from "react";
import { Icon } from "../ui";
import styles from "./guide.module.css";

const locations = [
  {
    id: "host",
    title: "Passport host",
    label: "Full passport and record history",
    icon: "passport",
    contents: "The responsible business or its DPP service provider hosts the full published passport. The host serves the public fields and checks permissions before returning any restricted data.",
    example: "The backpack’s material composition, care instructions and authorized service data can all come from the same passport record.",
  },
  {
    id: "scan",
    title: "QR scan",
    label: "Opens the hosted passport",
    icon: "qr",
    contents: "The QR code carries a stable link or identifier. Scanning it opens the hosted record in a browser, where the user can view public information or authenticate for eligible access.",
    example: "A customer sees care instructions. A verified repair technician can request the service information their role is allowed to see.",
  },
  {
    id: "backup",
    title: "Backup provider",
    label: "Keeps a copy available",
    icon: "layers",
    contents: "Where ESPR applies, the responsible business makes a backup copy available through a DPP service provider. The copy supports continued access if the primary host or business stops operating.",
    example: "If the primary service goes offline, a recovery plan makes the passport available from the backup with its access protections in place.",
  },
  {
    id: "registry",
    title: "EU DPP Registry",
    label: "Indexes required identifiers",
    icon: "globe",
    contents: "When registration applies, the business submits identifiers and the required registration metadata to the EU Registry. It receives a registration identifier. Detailed passport data stays with the host.",
    example: "A registration record may include a unique product identifier and an applicable commodity code.",
  },
] as const;

export function StorageMap() {
  const [activeId, setActiveId] = useState<(typeof locations)[number]["id"]>("host");
  const active = locations.find(({ id }) => id === activeId) ?? locations[0];

  return (
    <div className={styles.storageMap}>
      <h3>Where the passport data lives</h3>
      <p>Select a point on the diagram to see what it stores or how it connects to the passport.</p>
      <div className={styles.storageNodes} role="group" aria-label="Passport hosting and access diagram">
        {locations.map(({ id, title, label, icon }) => (
          <button key={id} type="button" className={styles.storageNode} data-node={id}
            aria-controls="storage-details" aria-pressed={activeId === id} onClick={() => setActiveId(id)}>
            <Icon name={icon} size={21} />
            <strong>{title}</strong>
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div id="storage-details" className={styles.roleRecord} aria-live="polite" aria-atomic="true">
        <h4>{active.title}</h4>
        <p>{active.contents}</p>
        <p>{active.example}</p>
      </div>
    </div>
  );
}
