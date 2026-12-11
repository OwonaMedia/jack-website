import type { Locale } from "@/lib/i18n";

// Provisional starting prices (FCFA). Change numbers here; see docs/operator-guide.md.
export type PricePackage = {
  id: "starter" | "business" | "professional" | "shop";
  monthly: number;
  oneTime: number;
  name: Record<Locale, string>;
  features: Record<Locale, string[]>;
};

export const packages: PricePackage[] = [
  {
    id: "starter",
    monthly: 15000,
    oneTime: 150000,
    name: { en: "Starter Website", fr: "Site Starter" },
    features: {
      en: ["Up to 3 pages", "Mobile-first design", "WhatsApp button and contact form", "Basic SEO setup"],
      fr: ["Jusqu'à 3 pages", "Conception mobile d'abord", "Bouton WhatsApp et formulaire de contact", "Référencement de base"],
    },
  },
  {
    id: "business",
    monthly: 30000,
    oneTime: 300000,
    name: { en: "Business Website", fr: "Site Business" },
    features: {
      en: ["Up to 8 pages", "English and French versions", "Quote request form", "Search-engine optimisation"],
      fr: ["Jusqu'à 8 pages", "Versions anglaise et française", "Formulaire de demande de devis", "Optimisation pour les moteurs de recherche"],
    },
  },
  {
    id: "professional",
    monthly: 50000,
    oneTime: 500000,
    name: { en: "Professional Website", fr: "Site Professionnel" },
    features: {
      en: ["Up to 15 pages", "Blog or portfolio section", "Advanced SEO and analytics", "Priority support"],
      fr: ["Jusqu'à 15 pages", "Blog ou portfolio", "Référencement avancé et statistiques", "Support prioritaire"],
    },
  },
  {
    id: "shop",
    monthly: 65000,
    oneTime: 600000,
    name: { en: "Online Shop", fr: "Boutique en ligne" },
    features: {
      en: ["Product catalogue", "Orders by form or WhatsApp", "Online payment can be added later", "Product updates included in plan limits"],
      fr: ["Catalogue de produits", "Commandes par formulaire ou WhatsApp", "Paiement en ligne ajoutable plus tard", "Mises à jour produits selon les limites du forfait"],
    },
  },
];

export function formatFcfa(amount: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(amount);
  return `${formatted} FCFA`;
}
