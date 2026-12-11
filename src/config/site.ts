export const siteConfig = {
  name: "JACK Digital Solutions",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jack.owona.de",
  // Digits only, with country code. Empty = WhatsApp button hidden.
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
};

export function whatsappLink(message: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
