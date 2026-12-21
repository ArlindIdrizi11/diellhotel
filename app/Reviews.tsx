import { useEffect, useRef, useState } from "react";
import type { Lang } from "./content";

const labels = {
  en: ["Guest reviews", "Read more", "Write a review", "reviews",
    "Selected 4- and 5-star reviews, ordered by Google Maps relevance.", "View original", "Terms", "Privacy"],
  sq: ["Përshtypjet e vizitorëve", "Lexo më shumë", "Shkruaj një vlerësim", "vlerësime",
    "Vlerësime të përzgjedhura me 4 dhe 5 yje, sipas renditjes së Google Maps për rëndësinë.", "Shiko origjinalin", "Kushtet", "Privatësia"],
  it: ["Recensioni degli ospiti", "Leggi di più", "Scrivi una recensione", "recensioni",
    "Recensioni selezionate a 4 e 5 stelle, ordinate per pertinenza da Google Maps.", "Vedi originale", "Termini", "Privacy"],
};
type Ratings = {
  total: number;
  rating: number;
  write?: string;
  providers: { name: string; url?: string }[];
  reviews: {
    author: string; avatar?: string; profile?: string; stars: number;
    date?: string; text: string; language?: string; source: string;
  }[];
};
const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Reviews({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<Ratings>();
  const [title, read, write, count, notice, original, terms, privacy] = labels[lang];
  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) return;
    const controller = new AbortController();
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      fetch("/api/reviews?lang=" + lang, { signal: controller.signal, cache: "no-store" })
        .then(r => r.status === 200 ? r.json() : null)
        .then(result => { if (result?.reviews?.length) setData(result); })
        .catch(() => { /* Keep the section hidden if reviews are unavailable. */ });
    }, { rootMargin: "180px" });
    watcher.observe(ref.current);
    return () => { watcher.disconnect(); controller.abort(); };
  }, [lang]);
  if (!data) return <div ref={ref} aria-hidden="true" />;
  return (
    <section id="reviews" aria-labelledby="review-title">
      <div className="wrap">
        <div className="reviewHeading">
          <h2 id="review-title">{title}</h2>
          <p className="reviewScore">
            <strong>Google Maps</strong> · ★ {data.rating.toLocaleString(lang)} / 5 · {data.total.toLocaleString(lang)} {count}
          </p>
        </div>
        <p className="reviewNotice">{notice}</p>
          <div className="reviewCards" tabIndex={0} role="region" aria-label={title}>
            {data.reviews.map(r => (
              <article key={r.source}>
                <a href={r.profile ?? r.source} {...external}>
                  {r.avatar && <img src={r.avatar} loading="lazy" referrerPolicy="no-referrer" alt="" width={38} height={38} />}
                  <strong>{r.author}</strong>
                </a>
                <p><span className="reviewStars" aria-label={r.stars + "/5"}>{"★".repeat(r.stars)}</span> {r.date}</p>
                {r.text.length > 300 ? (
                  <details>
                    <summary>
                      <span lang={r.language} dir="auto">{r.text.slice(0, 280).replace(/\s+\S*$/, "")}…</span>
                      <span>{read}</span>
                      <span>{{ en: "Show less", it: "Mostra meno", sq: "Shfaq më pak" }[lang]}</span>
                    </summary>
                    <blockquote dir="auto" lang={r.language}>{r.text}</blockquote>
                  </details>
                ) : <blockquote dir="auto" lang={r.language}>{r.text}</blockquote>}
                <a href={r.source} {...external}>{original} ↗</a>
              </article>
            ))}
          </div>
          <div className="reviewFoot">
            {data.write && <a href={data.write} {...external}>{write} ↗</a>}
            <span>Google Maps</span>
            {data.providers.map(p => <a key={p.name} href={p.url} {...external}>{p.name}</a>)}
            <a href="https://maps.google.com/help/terms_maps/" {...external}>{terms}</a>
            <a href="https://policies.google.com/privacy" {...external}>{privacy}</a>
          </div>
      </div>
    </section>
  );
}
