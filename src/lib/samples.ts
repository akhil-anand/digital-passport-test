import type { Passport } from "./passport";

export const samples: Passport[] = [
  {
    id: "dpp-1004", sku: "TR-001", name: "Trailweave Daypack", category: "Accessories",
    manufacturer: "Fieldwork Studio", origin: "Vietnam", status: "Published", version: 1,
    description: "A 22-litre daypack with replaceable buckles and a reinforced base, designed for daily travel.",
    materials: "Shell: recycled nylon. Lining: recycled polyester. Buckles: acetal. Zips: nylon and zinc alloy.",
    care: "Spot clean with mild soap and air dry. Replace damaged buckles with matching 25 mm hardware.",
    recycling: "Remove metal hardware for separate recycling. Check whether your local textile collector accepts bags.",
    updatedAt: "2026-05-22T12:00:00.000Z",
  },
  {
    id: "dpp-1003", sku: "HB-024", name: "Stillwater Bottle", category: "Home & living",
    manufacturer: "Stillwater Goods", origin: "India", status: "Published", version: 1,
    description: "A reusable 750 ml, double-wall insulated bottle with a replaceable lid gasket.",
    materials: "Body: stainless steel. Lid: polypropylene. Seal: silicone.",
    care: "Hand wash the bottle and lid. Remove the silicone gasket periodically for cleaning and replace it if worn.",
    recycling: "Separate the lid and gasket from the steel body. Consult local recycling guidance for each component.",
    updatedAt: "2026-05-19T12:00:00.000Z",
  },
  {
    id: "dpp-1002", sku: "EL-017", name: "Northline Headphones", category: "Electronics",
    manufacturer: "Northline Audio", origin: "China", status: "Draft", version: 1,
    description: "Over-ear wireless headphones with replaceable ear cushions.",
    materials: "ABS housing, aluminium headband, foam cushions and a rechargeable battery.",
    care: "", recycling: "", updatedAt: "2026-05-16T12:00:00.000Z",
  },
  {
    id: "dpp-1001", sku: "AP-032", name: "Everyday Crew Tee", category: "Apparel",
    manufacturer: "Everyday Textiles", origin: "Portugal", status: "Published", version: 1,
    description: "A short-sleeve crew-neck jersey with a ribbed collar.",
    materials: "Main fabric: cotton jersey. Collar: cotton and elastane.",
    care: "Machine wash cold with similar colours, reshape while damp and line dry.",
    recycling: "Donate wearable items. Check whether your local textile collection accepts worn garments.",
    updatedAt: "2026-05-10T12:00:00.000Z",
  },
];

export const publishedSamples = samples.filter(({ status }) => status === "Published");
