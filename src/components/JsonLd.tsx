import { site, isTodo } from "@/config/site";
import { services } from "@/data/services";

/**
 * HouseCleaning JSON-LD built from the single source of truth (site.ts).
 * Placeholder (TODO) values are omitted so we never ship fake structured data.
 */
export function JsonLd() {
  const areas = site.serviceAreas.filter((a) => !isTodo(a));

  // Best-effort parse of the map query ("316 Poinciana Cir, Kissimmee, FL 34744")
  // into street + postal code for a richer PostalAddress.
  const street = site.mapQuery ? site.mapQuery.split(",")[0]?.trim() : "";
  const postal = site.mapQuery.match(/\b\d{5}(?:-\d{4})?\b/)?.[0];

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HouseCleaningService",
    "@id": `${site.url}#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    mainEntityOfPage: site.url,
    image: `${site.url}/images/logos/spotlyn-logo-4000.png`,
    logo: `${site.url}/images/logos/spotlyn-logo.svg`,
    slogan: site.tagline,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      addressRegion: site.state,
      addressCountry: "US",
      ...(isTodo(site.city) ? {} : { addressLocality: site.city }),
      ...(street ? { streetAddress: street } : {}),
      ...(postal ? { postalCode: postal } : {}),
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
          url: `${site.url}/services#${s.slug}`,
        },
      })),
    },
  };

  if (!isTodo(site.phone)) data.telephone = site.phone;
  if (!isTodo(site.email)) data.email = site.email;
  if (site.mapLinkUrl) data.hasMap = site.mapLinkUrl;
  if (areas.length > 0) {
    data.areaServed = areas.map((a) => ({ "@type": "City", name: a }));
  }
  if (!isTodo(site.businessHours)) data.openingHours = site.businessHours;

  const social = [site.social.facebook, site.social.instagram].filter((u) => !isTodo(u));
  if (social.length > 0) data.sameAs = social;

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
