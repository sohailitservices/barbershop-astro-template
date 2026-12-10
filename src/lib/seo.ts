import { business } from "../config/business";

export function localBusinessJsonLd(siteUrl: string): string {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: business.name,
  };

  if (business.description) data.description = business.description;
  if (business.contact?.phone) data.telephone = business.contact.phone;
  if (business.contact?.email) data.email = business.contact.email;
  if (business.contact?.address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: business.contact.address,
    };
  }
  if (business.contact?.mapsUrl) data.url = business.contact.mapsUrl;
  else if (siteUrl) data.url = siteUrl;

  if (business.seo?.ogImage) {
    try {
      data.image = new URL(business.seo.ogImage, siteUrl).toString();
    } catch {
      data.image = business.seo.ogImage;
    }
  }

  if (business.hours?.length) {
    data.openingHours = business.hours.map((h) => `${h.day}: ${h.hours}`);
  }

  return JSON.stringify(data);
}