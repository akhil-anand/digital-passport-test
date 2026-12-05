export const categories = ["Apparel", "Electronics", "Home & living", "Accessories", "Other"] as const;
export type Category = (typeof categories)[number];
export type Status = "Draft" | "Published";

export type PassportInput = {
  name: string;
  sku: string;
  category: Category;
  manufacturer: string;
  origin: string;
  description: string;
  materials: string;
  care: string;
  recycling: string;
  status: Status;
};

export type Passport = PassportInput & {
  id: string;
  updatedAt: string;
  version: number;
};

export const fields = [
  { key: "name", label: "Product name", max: 90 },
  { key: "sku", label: "SKU", max: 48 },
  { key: "manufacturer", label: "Manufacturer", max: 90 },
  { key: "origin", label: "Country of origin", max: 90 },
  { key: "description", label: "Product description", max: 600 },
  { key: "materials", label: "Materials & composition", max: 1200 },
  { key: "care", label: "Care & repair", max: 1200 },
  { key: "recycling", label: "Recycling & disposal", max: 1200 },
] as const;

export function parsePassport(value: unknown): PassportInput {
  if (!value || typeof value !== "object") throw new Error("Enter valid passport details.");
  const input = value as Record<string, unknown>;
  const text = Object.fromEntries(fields.map(({ key, label, max }) => {
    const entry = input[key];
    if (typeof entry !== "string" || entry.trim().length > max) {
      throw new Error(`${label} must be ${max} characters or fewer.`);
    }
    const cleaned = entry.trim();
    if (!cleaned && (key === "name" || key === "sku" || input.status === "Published")) {
      throw new Error(`Enter ${label.toLowerCase()} before saving.`);
    }
    return [key, cleaned];
  })) as Omit<PassportInput, "category" | "status">;
  const category = categories.find((option) => option === input.category);
  if (!category) throw new Error("Select a product category.");
  if (input.status !== "Draft" && input.status !== "Published") throw new Error("Select a valid status.");
  return { ...text, category, status: input.status };
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
}
