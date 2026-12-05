"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, fields, formatDate, type Passport } from "@/lib/passport";
import { Badge, Brand, Icon, ProductIcon, SelectWrap } from "./ui";
import { Editor, Share } from "./overlays";
import { ProductTour } from "./product-tour";
import { DashboardProgress } from "./dashboard-progress";

const tourKey = "folio.dashboard-tour.v1";

const views = [
  { value: "All", label: "All passports", icon: "passport", color: "mint" },
  { value: "Published", label: "Published", icon: "globe", color: "moss" },
  { value: "Draft", label: "Drafts", icon: "file", color: "sand" },
] as const;

type View = (typeof views)[number]["value"];
type Readiness = "all" | "missing" | "complete";
type Overlay = { type: "edit"; passport?: Passport } | { type: "share" | "practice"; passport: Passport };

export default function Dashboard({ initialPassports, readOnly = false }: {
  initialPassports: Passport[];
  readOnly?: boolean;
}) {
  const [passports, setPassports] = useState(initialPassports);
  const [view, setView] = useState<View>("All");
  const [readiness, setReadiness] = useState<Readiness>("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [newest, setNewest] = useState(true);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [showTour, setShowTour] = useState(false);

  useEffect(() => {
    const start = window.setTimeout(() => {
      try {
        if (localStorage.getItem(tourKey)) return;
      } catch {
        // The tour still works when browser storage is disabled.
      }
      setShowTour(true);
    }, 0);
    return () => window.clearTimeout(start);
  }, []);

  const published = passports.filter((passport) => passport.status === "Published");
  const publishedExample = published[0];
  const drafts = passports.filter((passport) => passport.status === "Draft");
  const missingFields = new Map(drafts.map((passport) => [
    passport.id,
    fields.filter(({ key }) => !passport[key]?.trim()).map(({ label }) => label),
  ]));
  const incompleteCount = drafts.filter(({ id }) => (missingFields.get(id)?.length ?? 0) > 0).length;
  const counts = { All: passports.length, Published: published.length, Draft: drafts.length };
  const keywords = query.trim().toLowerCase().split(/\s+/);
  const results = passports.filter((passport) => {
    const searchable = `${passport.name} ${passport.sku} ${passport.id} ${passport.manufacturer}`.toLowerCase();
    const missing = missingFields.get(passport.id);
    const matchesReadiness = readiness === "all" || (missing && (readiness === "missing" ? missing.length > 0 : missing.length === 0));
    return (view === "All" || passport.status === view) &&
      matchesReadiness &&
      (!category || passport.category === category) &&
      keywords.every((term) => searchable.includes(term));
  }).sort((a, b) => newest ? b.updatedAt.localeCompare(a.updatedAt) : a.updatedAt.localeCompare(b.updatedAt));

  const publishedResult = results.find((passport) => passport.status === "Published");
  const tourSteps = [
    { target: "counts", title: "Check passport status", description: "See how many passports are published or still in draft. Select a count to filter the registry." },
    { target: "readiness", title: "Review draft completeness", description: "Find drafts with missing fields and drafts that have all the fields in the current template." },
    { target: "search", title: "Find a product", description: "Search by product name, SKU or passport ID, or narrow the registry by category." },
    ...(publishedResult ? [{ target: "share", title: "Open and share a published passport", description: "Use the globe to open the customer view. Use the QR button to copy the link or download the label." }] : []),
    { target: "create", title: "Create a passport", description: readOnly
      ? "Try the creation walkthrough with a prefilled example. Practice changes are temporary."
      : "Follow the creation walkthrough to enter product details, then save a draft or publish it." },
  ];
  const createLabel = readOnly ? "Try the walkthrough" : "New passport";

  function closeTour() {
    setShowTour(false);
    try {
      localStorage.setItem(tourKey, "seen");
    } catch {
      // Dismissing the tour does not depend on browser storage.
    }
  }

  function openCreator() {
    if (!readOnly) setOverlay({ type: "edit" });
    else if (publishedExample) setOverlay({ type: "practice", passport: publishedExample });
  }

  function changeView(next: View) {
    setView(next);
    setReadiness("all");
  }

  function reviewDrafts(filter: Readiness) {
    setView("Draft");
    setReadiness(filter);
    setQuery("");
    setCategory("");
    const registry = document.getElementById("registry-title");
    registry?.focus();
  }

  function save(passport: Passport) {
    setPassports((current) => [passport, ...current.filter((item) => item.id !== passport.id)]);
    changeView(passport.status);
    setQuery("");
    setCategory("");
    setNewest(true);
    setOverlay(null);
    setAnnouncement(`Saved ${passport.name} as ${passport.status.toLowerCase()}.`);
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="sidebar-brand"><Link href="/" aria-label="DPP App home"><Brand /></Link><span>Product Passports</span></div>
        <nav aria-label="Workspace" className="workspace-nav">
          <p>Workspace</p>
          {views.map(({ value, label, icon }) => (
            <button key={value} type="button" aria-pressed={view === value} onClick={() => changeView(value)}>
              <Icon name={icon} size={17} /><span>{label}</span><span className="nav-count">{counts[value]}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <Link href="/guide" className="sidebar-link"><Icon name="help" size={18} /> Passport guide</Link>
          <div className="workspace-id"><span className="workspace-avatar"><Icon name="box" size={17} /></span><div>{readOnly ? "Sample workspace" : "Local workspace"}<small>{readOnly ? "Read-only demo" : "SQLite storage"}</small></div></div>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <span>Workspace <span className="breadcrumb-divider">/</span> <strong>Product passports</strong></span>
          <div className="topbar-actions">
            <button type="button" className="button secondary" onClick={() => setShowTour(true)}>Take a tour</button>
            {(!readOnly || publishedExample) && <button type="button" className="button primary" data-tour="create" onClick={openCreator}>
              {!readOnly && <Icon name="plus" size={18} />}{createLabel}
            </button>}
          </div>
        </header>
        <div className="content">
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow"><Icon name="passport" size={17} /> Product registry</span>
              <h1>Digital Product<br /> Passports<span>.</span></h1>
              <p>Document where products come from, what they’re made of, and how to care for them.</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
              <div className="hero-ticket ticket-back" />
              <div className="hero-ticket ticket-front">
                <span className="ticket-top"><Icon name="passport" size={28} /><Icon name="globe" size={19} /></span>
                <span className="ticket-globe"><Icon name="globe" size={78} /></span>
                <span className="ticket-bottom"><span /><span /><span /></span>
              </div>
            </div>
          </section>

          <div className="stats" data-tour="counts" aria-label="Passport counts">
            {views.map(({ value, label, icon, color }) => (
              <button key={value} type="button" className="stat" aria-pressed={view === value} onClick={() => changeView(value)}>
                <span className={`stat-icon ${color}`}><Icon name={icon} size={21} /></span>
                <span><span className="stat-label">{value === "All" ? "Total passports" : label}</span><strong>{counts[value]}</strong></span>
              </button>
            ))}
          </div>

          <div className="dashboard-work">
            <section className="dashboard-card" data-tour="readiness" aria-labelledby="readiness-title">
              <h2 id="readiness-title">Draft readiness</h2>
              <p>Check which fields are filled in the current template. Review evidence and product-specific requirements before publishing.</p>
              <div className="dashboard-card-actions">
                <button type="button" className="button secondary" onClick={() => reviewDrafts("missing")}>
                  Missing fields <strong>{incompleteCount}</strong>
                </button>
                <button type="button" className="button secondary" onClick={() => reviewDrafts("complete")}>
                  Fields complete <strong>{drafts.length - incompleteCount}</strong>
                </button>
              </div>
            </section>
            <section className="dashboard-card" aria-labelledby="delivery-title">
              <h2 id="delivery-title">Customer access</h2>
              {publishedExample ? <>
                <p>Open a published passport as a customer or get its link and printable QR label.</p>
                <strong className="dashboard-product">{publishedExample.name}</strong>
                <div className="dashboard-card-actions">
                  <Link className="button secondary" href={`/passport/${publishedExample.id}`}>Open customer view</Link>
                  <button type="button" className="button secondary" onClick={() => setOverlay({ type: "share", passport: publishedExample })}>
                    <Icon name="qr" size={17} /> Get QR label
                  </button>
                </div>
              </> : <p>Publish a passport to make its customer page, link, and QR label available.</p>}
            </section>
          </div>

          <DashboardProgress passports={passports} publishedCount={counts.Published}
            completeDraftCount={drafts.length - incompleteCount} />

          <section className="registry" aria-labelledby="registry-title">
            <header className="registry-heading">
              <div><h2 id="registry-title" tabIndex={-1}>Passport registry</h2><p>{readOnly ? "Browse sample products and share published passports." : "Find, edit and share your product records."}</p></div>
              <span className="registry-count" aria-live="polite">{results.length} {results.length === 1 ? "passport" : "passports"}</span>
            </header>
            <div className="registry-box">
              <div className="registry-tools" data-tour="search">
                <label className="search">
                  <span className="sr-only">Search passports</span><Icon name="search" size={17} />
                  <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product, SKU or ID…" />
                </label>
                <SelectWrap>
                  <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
                    <option value="">All categories</option>
                    {categories.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </SelectWrap>
                {view === "Draft" && <SelectWrap>
                  <select aria-label="Filter by draft completeness" value={readiness} onChange={(event) => setReadiness(event.target.value as Readiness)}>
                    <option value="all">All drafts</option>
                    <option value="missing">Missing fields</option>
                    <option value="complete">Fields complete</option>
                  </select>
                </SelectWrap>}
              </div>
              {results.length ? (
                <div className="table-scroll">
                  <table>
                    <thead><tr>
                      <th scope="col">Product</th><th scope="col">Category</th><th scope="col">Status</th>
                      <th scope="col" aria-sort={newest ? "descending" : "ascending"}>
                        <button type="button" className="sort" onClick={() => setNewest(!newest)}>Last updated <Icon name="sort" size={13} /></button>
                      </th>
                      <th scope="col"><span className="sr-only">Actions</span></th>
                    </tr></thead>
                    <tbody>{results.map((passport) => {
                      const missing = missingFields.get(passport.id);
                      return (
                        <tr key={passport.id}>
                          <th scope="row">
                            <div className="product"><ProductIcon category={passport.category} /><div>
                              {readOnly ? <strong>{passport.name}</strong> : <button type="button" className="product-name" onClick={() => setOverlay({ type: "edit", passport })}>{passport.name}</button>}
                              <span>{passport.sku}</span>
                            </div></div>
                          </th>
                          <td>{passport.category}</td>
                          <td>
                            <Badge status={passport.status} />
                            {missing && <details className="draft-fields">
                              <summary>{missing.length ? `${missing.length} missing` : "Fields complete"}</summary>
                              {missing.length > 0 && <p><strong>Pending.</strong> {missing.join(", ")}</p>}
                              <p><strong>Filled.</strong> {fields.filter(({ label }) => !missing.includes(label)).map(({ label }) => label).join(", ") || "None yet"}</p>
                            </details>}
                          </td>
                          <td><time dateTime={passport.updatedAt}>{formatDate(passport.updatedAt)}</time></td>
                          <td><div className="row-actions" data-tour={passport.id === publishedResult?.id ? "share" : undefined}>
                            {passport.status === "Published" && <>
                              <Link className="icon-button" href={`/passport/${passport.id}`} prefetch={false} aria-label={`View ${passport.name} passport`} title="View passport"><Icon name="globe" size={17} /></Link>
                              <button className="icon-button" type="button" onClick={() => setOverlay({ type: "share", passport })} aria-label={`Share ${passport.name} passport`} title="Share passport"><Icon name="qr" size={17} /></button>
                            </>}
                            {!readOnly && <button className="icon-button" type="button" onClick={() => setOverlay({ type: "edit", passport })} aria-label={`Edit ${passport.name} passport`} title="Edit passport"><Icon name="edit" size={17} /></button>}
                          </div></td>
                        </tr>
                      );
                    })}</tbody>
                  </table>
                </div>
              ) : (
                <div className="empty">
                  <Icon name="search" size={25} />
                  <h3>No matching passports</h3><p>{readOnly ? "Clear the filters to see more passports." : "Clear the filters or create a new passport."}</p>
                  <button className="button secondary" type="button" onClick={() => { changeView("All"); setCategory(""); setQuery(""); }}>Clear filters</button>
                </div>
              )}
            </div>
          </section>
          <p className="save-notice" role="status">{announcement}</p>
        </div>
      </main>

      {showTour && <ProductTour steps={tourSteps} createLabel={createLabel} onClose={closeTour} onCreate={() => {
        closeTour();
        openCreator();
      }} />}
      {overlay?.type === "edit" && <Editor passport={overlay.passport} onDismiss={() => setOverlay(null)} onSaved={save} />}
      {overlay?.type === "practice" && <Editor practiceSample={overlay.passport} onDismiss={() => setOverlay(null)} onSaved={save} />}
      {overlay?.type === "share" && <Share passport={overlay.passport} onDismiss={() => setOverlay(null)} />}
    </div>
  );
}
