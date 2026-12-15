import type { MetadataRoute } from "next";
import { site } from "@/constants/site";
import { guidePath, guides } from "@/constants/guides";
import { cities, cityPath } from "@/constants/cities";

export const dynamic = "force-static";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" },
  { path: "/become-a-kitchen", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/delete-account", priority: 0.4, changeFrequency: "yearly" },
  { path: "/waitlist", priority: 0.8, changeFrequency: "monthly" },
  { path: "/business", priority: 0.8, changeFrequency: "monthly" },
  { path: "/help", priority: 0.5, changeFrequency: "monthly" },
  { path: "/nigerian-food", priority: 0.8, changeFrequency: "monthly" },
  { path: "/nigerian-party-food", priority: 0.8, changeFrequency: "monthly" },
  ...cities.map((c) => ({ path: cityPath(c.slug), priority: 0.8, changeFrequency: "monthly" as const })),
  ...guides.map((g) => ({ path: guidePath(g.slug), priority: 0.5, changeFrequency: "monthly" as const })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
