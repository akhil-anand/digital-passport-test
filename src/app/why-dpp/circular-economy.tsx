"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "../ui";
import styles from "./why-dpp.module.css";

const actions = [
  { label: "Repair", title: "Maintain and repair", icon: "tool", description: "An owner finds care instructions. A repair shop checks compatible parts and service guidance so it can fix the e-bike and return it to use." },
  { label: "Resell", title: "Resell or refurbish", icon: "box", description: "A second owner can still find the model details and care instructions. Where information on battery condition is available, authorized users can use it to assess the e-bike for resale or refurbishment." },
  { label: "Recover", title: "Collect and recover materials", icon: "recycle", description: "When the battery reaches end of life, the owner can find collection guidance. An authorized operator can consult the available battery and safety information to route it for appropriate treatment." },
] as const;

export function CircularEconomy() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = actions[activeIndex];
  return (
    <section className={styles.circular} aria-labelledby="circular-title">
      <h3 id="circular-title">How a passport supports a circular economy</h3>
      <p>Choose a point on the circle to see how an e-bike’s passport can help keep the bike in use or guide battery recovery.</p>
      <div className={styles.circularLayout}>
        <div className={styles.circularWheel} role="group" aria-label="E-bike circular economy stages">
          <div className={styles.wheelCenter} aria-hidden="true"><Icon name="recycle" size={32} /><strong>E-bike lifecycle</strong></div>
          {actions.map(({ label, icon }, index) => (
            <button key={label} type="button" aria-pressed={activeIndex === index} aria-controls="circular-stage"
              onClick={() => setActiveIndex(index)}>
              <Icon name={icon} size={17} />{label}
            </button>
          ))}
        </div>
        <div id="circular-stage" className={styles.circularStage} aria-live="polite" aria-atomic="true">
          <div key={active.label}>
            <h4>{active.title}</h4>
            <p>{active.description}</p>
          </div>
        </div>
      </div>
      <Link href="/guide#attributes">Explore passport attributes and battery access rights</Link>
    </section>
  );
}
