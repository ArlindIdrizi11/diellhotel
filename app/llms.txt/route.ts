import { copy, hotel, languages } from "../content";
import { locales, pageUrl } from "../urls";

export const dynamic = "force-static";

// A compact, optional text view for clients that request it. Keep facts in
// the same source as the pages guests read.
export function GET() {
  const t = copy.en;
  const home = pageUrl("en");
  const lines = [
    "# Diell Hotel",
    "",
    "> Beachfront hotel in Plazh, Durrës, Albania. " + t.confirm,
    "",
    "## Official website",
    "",
    ...locales.map(
      (lang) => "- [" + languages[lang] + "](" + pageUrl(lang) + ")",
    ),
    "",
    "## Guest information",
    "",
    "- [Rooms](" + home + "#rooms) " + t.questions[0][1],
    "- [Beach and dining](" + home + "#experience) " + t.sand + " " + t.food,
    "- [Request a quote](" + home + "#availability) " + t.questions[2][1],
    "- [Contact Diell Hotel](" +
      home +
      "#contact) Phone and WhatsApp " +
      hotel.phone,
    "- [Rates and availability on Booking.com](" + hotel.booking + ")",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
