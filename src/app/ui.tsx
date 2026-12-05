import type { ReactNode } from "react";
import type { Category, Status } from "@/lib/passport";

const strokes = {
  passport: "M6 3h12a1 1 0 0 1 1 1v16H6a2 2 0 0 1 0-4h13M4 18V5a2 2 0 0 1 2-2m6 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-3 3h6m-3-3a9 9 0 0 1 0 6",
  plus: "M12 5v14M5 12h14",
  search: "m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  box: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5m8 4.5v9M8 5.25l8 4.5",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z",
  file: "M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9Zm0 0v7h7M8 14h8m-8 3h6",
  edit: "m15 5 4 4M4 20l4.5-.8L20 7.7a2.8 2.8 0 0 0-4-4L4.8 15 4 20Z",
  qr: "M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h3v3m3-3v6h-6v-3M3 12h3m3 0h3V6m0 15v-6m3-3h6",
  x: "m6 6 12 12M18 6 6 18",
  chevron: "m6 9 6 6 6-6",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-13-3a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.1-1.5 2.4m0 3h.01",
  bag: "M6 7h12l2 14H4L6 7Zm3 0V5a3 3 0 0 1 6 0v2",
  bottle: "M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3Zm0 4h6m-8 6h10",
  headphones: "M3 14v-2a9 9 0 0 1 18 0v2M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-5Z",
  shirt: "m8 4-6 4 3 5 3-2v9h8v-9l3 2 3-5-6-4a4 4 0 0 1-8 0Z",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5",
  tool: "M15 4a5 5 0 0 0-6 6L3.5 15.5a2.8 2.8 0 0 0 4 4L13 14a5 5 0 0 0 6-6l-3 3-3-3 2-4Z",
  recycle: "M10 4h4l3 5m-4-1 4 1 1-4m2 8 2 3-2 3h-6m3-3-3 3 3 3M9 19H5l-3-4 3-5m1 4-1-4-4 1",
  sort: "M8 4v16m-4-4 4 4 4-4m4-12v16m-4-12 4-4 4 4",
} as const;

export function Icon({ name, size = 20 }: { name: keyof typeof strokes; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={strokes[name]} />
    </svg>
  );
}

export function Brand() {
  return <span className="brand"><span className="brand-mark"><Icon name="passport" size={22} /></span> DPP App<span>.</span></span>;
}

export function Badge({ status }: { status: Status }) {
  return <span className={`badge ${status.toLowerCase()}`}><span />{status}</span>;
}

const categories: Record<Category, [keyof typeof strokes, string]> = {
  Accessories: ["bag", "sand"],
  "Home & living": ["bottle", "moss"],
  Electronics: ["headphones", "lilac"],
  Apparel: ["shirt", "clay"],
  Other: ["box", "moss"],
};

export function ProductIcon({ category }: { category: Category }) {
  const [name, color] = categories[category];
  return <span className={`product-icon ${color}`}><Icon name={name} /></span>;
}

export function SelectWrap({ children }: { children: ReactNode }) {
  return <span className="select-wrap">{children}<Icon name="chevron" size={15} /></span>;
}
