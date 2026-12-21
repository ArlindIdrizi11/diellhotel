import { Star } from "lucide-react";
import type { Lang } from "./content";

const labels = {
  en: ["Guest reviews", "What guests loved", "Summaries of four selected five-star reviews on Google."],
  it: ["Recensioni degli ospiti", "Cosa è piaciuto agli ospiti", "Sintesi di quattro recensioni a cinque stelle selezionate su Google."],
  sq: ["Vlerësime nga vizitorët", "Çfarë u pëlqeu vizitorëve", "Përmbledhje të katër vlerësimeve të përzgjedhura me pesë yje në Google."],
};

// Google reviews as listed at https://wanderlog.com/place/details/11729275/diell-hotel
const reviews = [
  {
    name: "Anna B", date: "2025-08-17",
    en: "Anna loved staying right on the beach. The cozy, clean rooms and warm welcome made it easy to relax.",
    it: "Ad Anna è piaciuto soggiornare proprio sulla spiaggia. Le camere pulite e accoglienti e la gentilezza del personale l’hanno fatta sentire subito a suo agio.",
    sq: "Annës i pëlqeu që hoteli ishte buzë plazhit. Dhomat e pastra e të rehatshme dhe pritja e ngrohtë e ndihmuan të çlodhej.",
  },
  {
    name: "Piotr J", date: "2025-10-01",
    en: "Piotr singled out the sea view and breakfast. He also appreciated how friendly and helpful the staff were.",
    it: "Piotr ha apprezzato in particolare la vista sul mare e la colazione. Ha ricordato anche la cordialità e la disponibilità del personale.",
    sq: "Piotrit i pëlqyen sidomos pamja nga deti dhe mëngjesi. Ai vlerësoi edhe stafin e sjellshëm, gjithmonë të gatshëm për ta ndihmuar.",
  },
  {
    name: "Klejdi K", date: "2025-05-30",
    en: "Klejdi especially enjoyed the food and the view over the sea. He said he’d come back.",
    it: "A Klejdi sono piaciute soprattutto la cucina e la vista sul mare. Ha detto che tornerà.",
    sq: "Klejdi veçoi ushqimin e shijshëm dhe pamjen nga deti. Tha se do të kthehet përsëri.",
  },
  {
    name: "Jakub J", date: "2023-09-06",
    en: "Jakub and Vanda remembered the owner’s kindness, the spotless rooms and the view of the beach and sea.",
    it: "Jakub e Vanda hanno apprezzato la gentilezza del proprietario, la pulizia delle camere e la vista sulla spiaggia e sul mare.",
    sq: "Jakub dhe Vanda vlerësuan mikpritjen e pronarit, pastërtinë e dhomave dhe pamjen nga plazhi dhe deti.",
  },
];

export default function Reviews({ lang }: { lang: Lang }) {
  const [label, title, note] = labels[lang];
  const month = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <section id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="over">{label}</div>
        <h2 id="reviews-title">{title}</h2>
        <p>{note}</p>
        <div className="guest-cards">
          {reviews.map(review => (
            <article key={review.name}>
              <div className="guest-stars" aria-hidden="true">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p>{review[lang]}</p>
              <div className="guest-byline">
                <strong>{review.name}</strong>
                <time dateTime={review.date}>{month.format(new Date(review.date))}</time>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
