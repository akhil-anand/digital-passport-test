"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { categories, fields, parsePassport, type Passport } from "@/lib/passport";
import { Icon, SelectWrap } from "./ui";

const creationSteps = [
  { title: "Product identity", hint: "Enter the product name and a unique SKU, then choose its category." },
  { title: "Origin and description", hint: "Identify who made the product, where it was made, and what it is." },
  { title: "Materials, care and recycling", hint: "Describe what the product contains, how to care for or repair it, and how to dispose of it." },
  { title: "Save or publish", hint: "Save a draft to finish later. To make the passport public, complete every field and save it as Published. Then use the QR action in the registry to share it." },
];

export function Modal({ title, children, onDismiss, busy = false }: {
  title: string; children: ReactNode; onDismiss: () => void; busy?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog ref={dialog} className="modal" aria-labelledby="dialog-title" onCancel={(event) => {
      event.preventDefault();
      if (!busy) onDismiss();
    }}>
      <header className="modal-heading">
        <h2 id="dialog-title">{title}</h2>
        <button type="button" className="icon-button" aria-label="Close dialog" disabled={busy} onClick={onDismiss}>
          <Icon name="x" />
        </button>
      </header>
      {children}
    </dialog>
  );
}

export function Editor({ passport, practiceSample, onDismiss, onSaved }: {
  passport?: Passport; practiceSample?: Passport; onDismiss: () => void; onSaved: (value: Passport) => void;
}) {
  const [status, setStatus] = useState(passport?.status ?? "Draft");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<number | null>(passport ? null : 0);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const guideButton = useRef<HTMLButtonElement>(null);
  const mustComplete = status === "Published";
  const initialValues = passport ?? practiceSample;

  useEffect(() => {
    if (step !== null) stepHeading.current?.focus();
  }, [step]);

  function exitWalkthrough() {
    setStep(null);
    requestAnimationFrame(() => guideButton.current?.focus());
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (practiceSample) return;
    setError("");
    setBusy(true);
    try {
      const value = parsePassport(Object.fromEntries(new FormData(event.currentTarget)));
      const result = await fetch("/api/passports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passport: value, id: passport?.id, version: passport?.version }),
      });
      const data = await result.json();
      if (!result.ok) throw new Error(data.error ?? "Could not save the passport.");
      onSaved(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the passport.");
    } finally {
      setBusy(false);
    }
  }

  function input(field: (typeof fields)[number]) {
    const { key, label, max } = field;
    const required = mustComplete || key === "name" || key === "sku";
    const props = { name: key, defaultValue: initialValues?.[key], maxLength: max, required };
    return (
      <label key={key} className={max > 100 ? "wide" : undefined}>
        {label}{required && <span aria-hidden="true" className="required"> *</span>}
        {max > 100 ? <textarea rows={3} {...props} /> : <input {...props} />}
      </label>
    );
  }

  function section(index: number, children: ReactNode) {
    const active = step === index;
    const { title, hint } = creationSteps[index];
    return (
      <section className={active ? "editor-section spotlight" : "editor-section"}
        hidden={step !== null && !active} aria-labelledby={`editor-step-${index}`}>
        {active && <p className="step-count">Step {index + 1} of {creationSteps.length}</p>}
        <h3 id={`editor-step-${index}`} ref={active ? stepHeading : undefined}
          tabIndex={active ? -1 : undefined}>{title}</h3>
        {active && <p className="step-hint">{practiceSample && index === 3
          ? "A live workspace can save this as a draft or publish it. Open the published sample to see the customer view."
          : hint}</p>}
        <div className="form-grid">{children}</div>
      </section>
    );
  }

  return (
    <Modal title={practiceSample ? "Practice creating a passport" : passport ? "Edit passport" : "New passport"} onDismiss={onDismiss} busy={busy}>
      <form onSubmit={save} className="editor" onInvalid={(event) => {
        if (step === null) return;
        event.preventDefault();
        const form = event.currentTarget;
        if (form.querySelector(":invalid") !== event.target) return;
        setStep(null);
        requestAnimationFrame(() => form.reportValidity());
      }}>
        {practiceSample && <p className="muted">Explore the steps with sample data. Practice changes are temporary.</p>}
        {step === null && <>
          {!practiceSample && <p className="muted">Save an unfinished passport as a draft. Complete all fields to publish it.</p>}
          {!passport && <button type="button" className="button secondary walkthrough-start"
            ref={guideButton} disabled={busy} onClick={() => setStep(0)}>Start walkthrough</button>}
        </>}
        {section(0, <>
          {fields.slice(0, 2).map(input)}
          <label>Category
            <SelectWrap>
              <select name="category" defaultValue={initialValues?.category ?? "Other"}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </SelectWrap>
          </label>
        </>)}
        {section(1, fields.slice(2, 5).map(input))}
        {section(2, fields.slice(5).map(input))}
        {section(3,
          <label>Status
            <SelectWrap>
              <select name="status" value={status} onChange={(event) => setStatus(event.target.value === "Published" ? "Published" : "Draft")}>
                <option>Draft</option><option>Published</option>
              </select>
            </SelectWrap>
          </label>
        )}
        {status === "Draft" && passport?.status === "Published" &&
          <p className="field-note">Saving as a draft will make the current passport link and QR code unavailable.</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <footer className="modal-actions editor-actions">
          {step === null ? (
            <button type="button" className="button secondary" onClick={onDismiss} disabled={busy}>Cancel</button>
          ) : <>
            <button type="button" className="button secondary walkthrough-exit" onClick={exitWalkthrough} disabled={busy}>Show full form</button>
            {step > 0 && <button type="button" className="button secondary" disabled={busy} onClick={() => setStep(step - 1)}>Back</button>}
          </>}
          {step !== null && step < creationSteps.length - 1 ? (
            <button key="next" type="button" className="button primary" onClick={() => setStep(step + 1)}>Next</button>
          ) : practiceSample ? (
            <Link className="button primary" href={`/passport/${practiceSample.id}`}>View published sample</Link>
          ) : (
            <button key="save" className="button primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save passport"}</button>
          )}
        </footer>
      </form>
    </Modal>
  );
}

export function Share({ passport, onDismiss }: { passport: Passport; onDismiss: () => void }) {
  const pages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";
  const path = `${process.env.NEXT_PUBLIC_BASE_PATH}/passport/${passport.id}`;
  const qr = `${path}/${pages ? "qr.svg" : "qr"}`;
  const url = new URL(pages ? `${path}/` : path, window.location.href).href;
  const [feedback, setFeedback] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("Link copied.");
    } catch {
      setFeedback("Select and copy the link from the field below.");
    }
  }

  return (
    <Modal title="Share passport" onDismiss={onDismiss}>
      <div className="share-body">
        <p>{passport.name}</p>
        <Image src={qr} width={200} height={200} unoptimized alt={`QR code for ${passport.name}`} />
        <label>Passport link<input readOnly value={url} onFocus={(event) => event.target.select()} /></label>
        <p className="feedback" role="status">{feedback}</p>
        <footer className="modal-actions">
          <a href={qr} download={`${passport.id}-qr.svg`} className="button secondary">Download QR</a>
          <button className="button primary" type="button" onClick={copy}>Copy link</button>
        </footer>
      </div>
    </Modal>
  );
}
