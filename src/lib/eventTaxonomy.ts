import { TAXONOMY } from "@/lib/categoryTaxonomy";

export type TaxItem = { id: string; name: string; detail?: string };
export type TaxFormat = { id: string; name: string; variants: string[]; moreVariants?: string[] };
export type TaxCategory = {
  id: string; slug: string; name: string; shortName: string; leadTime: string;
  formats: TaxFormat[]; functions: TaxItem[]; services: TaxItem[];
};

const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const splitLabel = (s: string) => {
  const match = s.match(/^(.*?)\s*\((.*)\)\s*$/);
  return match ? { name: match[1].trim(), variants: match[2].split(/[,;]\s*/).map((v) => v.trim()).filter(Boolean) } : { name: s, variants: [] as string[] };
};

export const CATEGORIES: TaxCategory[] = TAXONOMY.map((source) => ({
  ...source,
  slug: source.id === "CAT-01" ? "weddings-pre-wedding-ceremonies" : source.slug,
  formats: source.formats.map((label) => {
    const parsed = splitLabel(label);
    // Tier 3 from the Excel sheet wins; otherwise use variants from the Tier 2 label.
    const tier3 = source.subSubcategories?.[label];
    const fromSheet = !!tier3?.length;
    return { id: slug(parsed.name), name: parsed.name, variants: fromSheet ? tier3! : parsed.variants,
      ...(!fromSheet && source.id === "CAT-01" && slug(parsed.name) === "theme-based-weddings" ? { moreVariants: ["Modern Minimalist", "Forest", "Rooftop"] } : {}) };
  }),
  functions: source.subEvents.map((label, i) => {
    const parsed = splitLabel(label);
    return { id: `${source.id}-F${i + 1}`, name: parsed.name, detail: parsed.variants.join(", ") || undefined };
  }),
  services: source.services.map((label, i) => {
    const parsed = splitLabel(label);
    return { id: source.id === "CAT-01" ? String(i + 1) : `${source.id}-S${i + 1}`, name: parsed.name, detail: parsed.variants.join(", ") || undefined };
  }),
}));

export function getCategory(idOrSlug: string): TaxCategory | undefined {
  return CATEGORIES.find((category) => category.id === idOrSlug || category.slug === idOrSlug);
}
