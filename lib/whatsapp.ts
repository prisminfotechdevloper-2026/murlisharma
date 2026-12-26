import { COMMON_INFO } from "@/data/siteData";

/**
 * Builds a WhatsApp deep link prefilled with a UTF-8 encoded message.
 */
export function buildWhatsAppUrl(message: string): string {
  const phone = COMMON_INFO.whatsapp || "919993438840";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
