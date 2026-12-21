import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "./styles.css";
import { copy, hotel, photos, type Lang } from "./content";
import { alternates, locales, origin, pageUrl } from "./urls";

const search = {
  en: {
    title: "Diell Hotel Durrës – Official Website | Beachfront Hotel",
    description:
      "Enjoy a beachfront stay at Diell Hotel in Durrës, Albania. Private beach, sea-view rooms, breakfast, sunbeds and umbrellas. Contact us to book directly.",
    locale: "en_GB",
  },
  sq: {
    title: "Diell Hotel Durrës – Faqja zyrtare | Hotel buzë detit",
    description:
      "Rezervo direkt në Diell Hotel në Durrës. Zgjidh një dhomë me pamje nga deti dhe shijo mëngjesin bufe e plazhin privat me shezlongë dhe çadër gjatë sezonit.",
    locale: "sq_AL",
  },
  it: {
    title: "Diell Hotel Durazzo – Sito ufficiale | Hotel sul mare",
    description:
      "Prenota direttamente al Diell Hotel di Durazzo, in Albania. Camere vista mare, colazione a buffet e spiaggia privata con lettini e ombrellone in stagione.",
    locale: "it_IT",
  },
};

export function metadataFor(lang: Lang): Metadata {
  const { title, description, locale } = search[lang];
  const url = pageUrl(lang);
  const image = {
    url: origin + "/room.webp",
    alt: copy[lang].captions[0],
    width: 1448,
    height: 1086,
  };
  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: { canonical: url, languages: alternates },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Diell Hotel",
      locale,
      alternateLocale: locales
        .filter((l) => l !== lang)
        .map((l) => search[l].locale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

function structuredData(lang: Lang) {
  const t = copy[lang];
  const { title, description } = search[lang];
  const url = pageUrl(lang);
  const siteId = origin + "/#website";
  const hotelId = origin + "/#hotel";
  const amenity = (name: string) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteId,
        url: pageUrl("en"),
        name: "Diell Hotel",
        inLanguage: locales,
        publisher: { "@id": hotelId },
      },
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { "@id": siteId },
        mainEntity: { "@id": hotelId },
      },
      {
        "@type": "Hotel",
        "@id": hotelId,
        name: "Diell Hotel",
        alternateName: "Hotel Diell",
        url: pageUrl("en"),
        description,
        image: photos.map((photo) => origin + "/" + photo + ".webp"),
        telephone: hotel.phone.replaceAll(" ", ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Durrës",
          addressCountry: "AL",
        },
        hasMap: hotel.map,
        sameAs: [hotel.booking],
        amenityFeature: t.benefits.map(amenity),
        containsPlace: t.types.map((name, i) => ({
          "@type": "HotelRoom",
          name,
          description: t.desc[i],
          amenityFeature: t.features.map(amenity),
        })),
      },
    ],
  };
}

export default function SiteLayout({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(lang)).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        {children}
      </body>
    </html>
  );
}
