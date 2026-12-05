# DPP App · Digital Product Passports

DPP App is a local workspace for documenting product identity, origin, materials, care and end-of-life instructions. It comes with four fictional sample products.

## Run locally

Use Node.js 24 or newer with built-in SQLite support.

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) and choose **Open dashboard**. SQLite stores records in `.data/passports.sqlite`. To use a different file, set the `PASSPORT_DB_PATH` environment variable before starting the app.

## GitHub Pages

The Pages build uses bundled sample records. It includes the guide, registry search and filters, and public pages, JSON and QR labels for published samples. **Try the walkthrough** opens a prefilled practice editor that does not save changes. Use the local SQLite workspace to save and publish real records.

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. The deployment workflow runs on pushes to `main` and can also be run manually from the Actions tab. The default URL is https://akhil-anand.github.io/digital-passport-test/.

To generate the Pages artifact locally, set `GITHUB_PAGES=true` in your shell and run `npm run build`. The export is written to `out/`. Serve it under `/digital-passport-test` to match the deployed URL.

## MVP plan

| Step | Delivered workflow |
| --- | --- |
| Registry | Browse passports, search by product or identifier, filter by category and publication status, and sort by update date. |
| Authoring | Create and edit a draft, validate the full product record on publication, and return a passport to draft when it needs to be withdrawn. |
| Customer access | Open a published passport by its stable ID, download a QR label, and view machine-readable JSON. |
| Local verification | Exercise the draft, publish, share and withdraw flow against the running Next.js app. |

## Client demo

1. On the hosted homepage, choose **View a sample passport** to show what a customer sees after scanning a QR label.
2. Open the **Dashboard** and show the sample registry. Use the QR action on a published passport to show how a client can download the label or copy the link.
3. Choose **Try the walkthrough** in the hosted demo to show the creation steps with sample data. To demonstrate saving a draft and publishing it, use **New passport** in the local workspace.
4. Open **The DPP process** to show the lifecycle, attributes, and EU registration guide. DPP App's publication workflow gives the record a page, QR and JSON. EU Registry submission is a separate step.

Use a published sample on the hosted site when the client needs to scan a QR code on their own phone. The default local server listens on the demo computer only.

## Try a passport

1. Choose **New passport**. Enter a product name and unique SKU, choose a category, and save the draft.
2. Open the draft. Complete the manufacturer, origin, description, materials, care and recycling fields. Choose **Published** and save.
3. Use the globe action to open the customer view, or the QR action to copy the link or download the label. Saving the passport as **Draft** hides it again while preserving its ID.

The workspace and API are designed for a single local user. The development and production scripts bind to loopback. Links and QR labels generated there resolve on that computer. A shared deployment would need authenticated authoring, a durable database volume and a public base URL for labels. Product category-specific regulatory requirements are outside this prototype.
