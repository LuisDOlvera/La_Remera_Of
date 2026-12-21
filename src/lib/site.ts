export const site = {
  name: "La Remera",
  description:
    "Playeras, sudaderas, tazas, gorras y bolsas personalizadas con estampado DTF.",
  locale: "es-MX",
} as const;

/** El sitio solo se indexa cuando se activa de forma explícita al lanzarlo. */
export function isIndexable(value = process.env.SITE_INDEXABLE): boolean {
  return value === "true";
}
