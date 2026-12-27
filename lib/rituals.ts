import { HAVAN_PUJA_DATA, type RitualCatalogItem } from "@/data/havanPujaContent";
import { COMMON_INFO } from "@/data/siteData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export type RitualCategory = "all" | "havan" | "victory" | "prosperity";

const RITUAL_CATEGORY_INDEX: Record<
  string,
  Exclude<RitualCategory, "all">
> = {
  "vishesh-havan": "havan",
  "mahavishesh-havan": "havan",
  "sarva-badha-nivaran": "havan",
  "shatru-badha-nivaran": "victory",
  "court-kachahari-vijay": "victory",
  "rajneetik-vijay": "victory",
  padonnati: "victory",
  "karj-mukti": "prosperity",
  "lakshmi-prapti": "prosperity",
  "nazar-dosh": "prosperity",
  "kundli-dosh": "prosperity",
  "santan-prapti": "prosperity",
};

export function getRitualsByCategory(
  lang: "hi" | "en",
  category: RitualCategory
): RitualCatalogItem[] {
  const list = HAVAN_PUJA_DATA[lang].rituals;
  if (category === "all") return list;
  return list.filter((item) => RITUAL_CATEGORY_INDEX[item.id] === category);
}

export function buildBookingHref(ritualId?: string): string {
  if (!ritualId) return "/contact";
  return `/contact?puja=${encodeURIComponent(ritualId)}`;
}

export function buildDirectCallHref(): string {
  return `tel:+91${COMMON_INFO.phone}`;
}

export function buildRitualWhatsAppHref(
  lang: "hi" | "en",
  title: string,
  price?: string
): string {
  const priceText = price ? ` (${price})` : "";
  const msg =
    lang === "hi"
      ? `जय माँ बगलामुखी! मुझे "${title}"${priceText} के संबंध में विधि व बुकिंग की जानकारी चाहिए।`
      : `Jai Maa Baglamukhi! I would like details and booking availability for "${title}"${priceText}.`;
  return buildWhatsAppUrl(msg);
}
