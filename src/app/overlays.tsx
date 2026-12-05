"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { categories, fields, parsePassport, type Passport } from "@/lib/passport";
import { Icon, SelectWrap } from "./ui";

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

export function Editor({ passport, onDismiss, onSaved }: {
  passport?: Passport; onDismiss: () => void; onSaved: (value: Passport) => void;
}) {
  const [status, setStatus] = useState(passport?.status ?? "Draft");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const mustComplete = status === "Published";

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    const props = { name: key, defaultValue: passport?.[key], maxLength: max, required };
    return (
      <label key={key} className={max > 100 ? "wide" : undefined}>
        {label}{required && <span aria-hidden="true" className="required"> *</span>}
        {max > 100 ? <textarea rows={3} {...props} /> : <input {...props} />}
      </label>
    );
  }

  return (
    <Modal title={passport ? "Edit passport" : "New passport"} onDismiss={onDismiss} busy={busy}>
      <form onSubmit={save} className="editor">
        <p className="muted">Save an unfinished passport as a draft. Complete all fields to publish it.</p>
        <div className="form-grid">
          {fields.slice(0, 2).map(input)}
          <label>Category
            <SelectWrap>
              <select name="category" defaultValue={passport?.category ?? "Other"}>
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>
            </SelectWrap>
          </label>
          <label>Status
            <SelectWrap>
              <select name="status" value={status} onChange={(event) => setStatus(event.target.value === "Published" ? "Published" : "Draft")}>
                <option>Draft</option><option>Published</option>
              </select>
            </SelectWrap>
          </label>
          {fields.slice(2).map(input)}
        </div>
        {status === "Draft" && passport?.status === "Published" &&
          <p className="field-note">Saving as a draft will make the current passport link and QR code unavailable.</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <footer className="modal-actions">
          <button type="button" className="button secondary" onClick={onDismiss} disabled={busy}>Cancel</button>
          <button className="button primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save passport"}</button>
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
