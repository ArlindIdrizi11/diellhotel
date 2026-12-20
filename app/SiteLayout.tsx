import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "./styles.css";
import { copy, hotel, photos, type Lang } from "./content";
import { alternates, locales, origin, pageUrl } from "./urls";

const search = {
  en: {
    title: "Diell Hotel | Beachfront Hotel in Durrës, Albania",
    description:
      "Stay at Diell Hotel on Durrës Beach. Compare standard doubles and sea-view rooms with balconies, explore the private beach and request a quote on WhatsApp.",
    locale: "en_GB",
  },
  sq: {
    title: "Diell Hotel | Hotel buzë detit në Durrës",
    description:
      "Zgjidh një dhomë dyshe standarde ose me ballkon e pamje nga deti në Diell Hotel në Durrës. Shijo plazhin privat dhe kërko ofertë në WhatsApp.",
    locale: "sq_AL",
  },
  it: {
    title: "Diell Hotel | Hotel sul mare a Durazzo, Albania",
    description:
      "Scopri Diell Hotel a Durazzo, con spiaggia privata e camere matrimoniali standard o con balcone vista mare. Richiedi un preventivo su WhatsApp.",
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
