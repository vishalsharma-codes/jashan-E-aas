import { CATEGORIES } from "@/lib/eventTaxonomy";

/** Same photos used by the former Select Event Type overlay. */
const files = import.meta.glob("/src/components/outerCategory/categoryImages/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const imageById: Record<string, string> = {
  "CAT-01": "weddings", "CAT-02": "corporate-events", "CAT-03": "social-parties", "CAT-04": "educational-events",
  "CAT-05": "concerts-shows", "CAT-06": "religious-spiritual", "CAT-07": "exhibitions-expos", "CAT-08": "sports-events",
  "CAT-09": "government-events", "CAT-10": "charity-ngo-events", "CAT-11": "fashion-lifestyle", "CAT-12": "virtual-hybrid-events",
  "CAT-13": "festivals-melas", "CAT-14": "hospitality-fnb", "CAT-15": "film-media-events", "CAT-16": "tech-innovation",
  "CAT-17": "health-wellness", "CAT-18": "community-events", "CAT-19": "agricultural-rural-events", "CAT-20": "automotive-events",
};

/** Category slug to image URL; an empty string means use the screen's fallback. */
export const categoryImages: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((category) => {
    const file = imageById[category.id];
    const key = Object.keys(files).find((path) => path.toLowerCase().includes(`/${file}.`));
    return [category.slug, key ? files[key] : ""];
  }),
);
