"use client";
import { useEffect, useRef, useState } from "react";
import {
  Globe2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Umbrella,
  Coffee,
  Wifi,
  CarFront,
  BedDouble,
  Snowflake,
  ShowerHead,
  MessageCircle,
  Phone,
  MapPin,
  Expand,
} from "lucide-react";
import Booking from "./Booking";
import Reviews from "./Reviews";
import { paths } from "./urls";
import { copy, hotel, languages, photos, type Lang } from "./content";

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Diell Hotel">
      <svg
        width="58"
        height="46"
        viewBox="-32 -30 64 51"
        stroke="currentColor"
        strokeWidth="1.45"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 17 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + (i * 10 - 80) + ")"}
            d={i % 2 ? "M0 -15V-22" : "M0 -15V-28"}
          />
        ))}
        <path d="M-12 0a12 12 0 0 1 24 0M-30 0H30M-26 6q6-3 13 0t13 0t13 0t13 0M-19 12q6 3 12 0t13 0t13 0M-8 17q8-2 16 0" />
      </svg>
      <span>
        DIELL<small>HOTEL</small>
      </span>
    </a>
  );
}
const links = ["home", "rooms", "experience", "gallery", "contact"];
const slides = [0, 1, 2, 3];
const roomPhotos = [photos.indexOf("room"), photos.indexOf("standard-double")];
const gallery = [1, 0, 5, 6, 2, 3, 4];
export default function Home({ lang }: { lang: Lang }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [slide, setSlide] = useState(0);
  const [type, setType] = useState(0);
  const [photo, setPhoto] = useState(0);
  const [launch, setLaunch] = useState<{ room: number } | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const t = copy[lang];
  useEffect(() => {
    function track() {
      setScrolled(window.scrollY > 45);
      const last = links
        .filter(
          (k) =>
            (document.getElementById(k)?.getBoundingClientRect().top ??
              Infinity) <
            window.innerHeight * 0.4,
        )
        .pop();
      setActive(
        window.scrollY + window.innerHeight >= document.body.scrollHeight - 4
          ? "contact"
          : last || "home",
      );
    }
    track();
    const quit = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("scroll", track);
    window.addEventListener("keydown", quit);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("keydown", quit);
    };
  }, []);
  function show(i: number) {
    setPhoto(i);
    viewer.current?.showModal();
  }
  function cycle(n: number) {
    setPhoto((p) => gallery[(gallery.indexOf(p) + n + gallery.length) % gallery.length]);
  }
  function reserve(room = -1) {
    setMenu(false);
    setLaunch({ room });
  }
  const roomPhoto = roomPhotos[type];
  return (
    <>
      <header className={scrolled || menu ? "dark" : ""}>
        <div className="wrap bar">
          <div onClick={() => setMenu(false)}>
            <Brand />
          </div>
          <nav className={menu ? "expanded" : ""} id="nav">
            {links.map((key, i) => (
              <a
                key={key}
                aria-current={active === key ? "location" : undefined}
                onClick={() => setMenu(false)}
                href={"#" + key}
              >
                {t.nav[i]}
              </a>
            ))}
          </nav>
          <div className="actions">
            <label className="language">
              <Globe2 size={18} strokeWidth={1.6} />
              {lang.toUpperCase()}
              <ChevronDown size={14} />
              <select
                value={lang}
                aria-label={t.language}
                onChange={(e) => {
                  window.location.assign(
                    paths[e.target.value as Lang] +
                      window.location.search +
                      window.location.hash,
                  );
                }}
              >
                {Object.entries(languages).map(([l, name]) => (
                  <option key={l} value={l}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <button className="reserve" onClick={() => reserve()}>
              {t.book}
            </button>
            <button
              aria-label="Menu"
              aria-expanded={menu}
              aria-controls="nav"
              className="burger"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onClick={() => menu && setMenu(false)}>
        <section className="hero" id="home">
          {slides.map((p, i) => (
            <img
              key={p}
              fetchPriority={i === 0 ? "high" : "low"}
              src={"/" + photos[p] + ".webp"}
              className={"scene scene" + i + (slide === i ? " visible" : "")}
              alt={t.captions[p]}
              aria-hidden={slide !== i}
            />
          ))}
          <div className="wrap heroContent">
            <div>
              <div className="over">{t.place}</div>
              <p className="slogan">
                {t.title}
                <br />
                <em>{t.italic}</em>
              </p>
              <h1>{t.heading}</h1>
            </div>
            <div className="slides">
              <div className="progress" aria-live="polite">
                0{slide + 1}
                <span>
                  <i style={{ width: (slide + 1) * 25 + "%" }} />
                </span>
                04
              </div>
              <button
                aria-label={t.prev}
                onClick={() => setSlide((slide + 3) % 4)}
              >
                <ChevronLeft />
              </button>
              <button
                aria-label={t.next}
                onClick={() => setSlide((slide + 1) % 4)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </section>
        <div className="wrap stay">
          <Booking lang={lang} launch={launch} />
        </div>
        <div className="wrap benefits">
          {[Umbrella, Coffee, Wifi, CarFront].map((Icon, i) => (
            <div key={i}>
              <Icon strokeWidth={1.4} />
              {t.benefits[i]}
            </div>
          ))}
        </div>
        <section className="wrap feature" id="rooms">
          <button className="photo" onClick={() => show(roomPhoto)}>
            <img
              loading="lazy"
              className={photos[roomPhoto]}
              src={"/" + photos[roomPhoto] + ".webp"}
              alt={t.captions[roomPhoto]}
            />
            <span>
              <Expand size={20} />
            </span>
          </button>
          <article>
            <div className="over">{t.stay}</div>
            <h2>{t.rooms}</h2>
            <div className="tabRow">
              {t.types.map((name, i) => (
                <button
                  key={name}
                  aria-pressed={i === type}
                  className={type === i ? "active" : ""}
                  onClick={() => setType(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            {t.desc.map((text, i) => (
              <p key={i} hidden={i !== type}>
                {text}
              </p>
            ))}
            <div className="amen">
              {[BedDouble, Snowflake, ShowerHead].map((Icon, i) => (
                <span key={i}>
                  <Icon size={19} />
                  {t.features[i]}
                </span>
              ))}
            </div>
            <button className="solid" onClick={() => reserve(type)}>
              {t.ask}
            </button>
          </article>
        </section>
        <section id="experience">
          <div className="wrap feature">
            <article>
              <div className="over">{t.experience}</div>
              <h2>{t.day}</h2>
              <h3>{t.breakfast}</h3>
              <p>{t.food}</p>
              <h3>{t.beach}</h3>
              <p>{t.sand}</p>
            </article>
            <button className="photo" onClick={() => show(2)}>
              <img loading="lazy" src="/breakfast.webp" alt={t.captions[2]} />
              <span>
                <Expand size={20} />
              </span>
            </button>
          </div>
        </section>
        <section id="gallery" className="wrap">
          <div className="over">{t.nav[3]}</div>
          <h2>{t.gallery}</h2>
          <div className="grid">
            {gallery.map((p) => (
              <button key={p} onClick={() => show(p)} className="photo">
                <img
                  loading="lazy"
                  className={photos[p]}
                  src={"/" + photos[p] + ".webp"}
                  alt={t.captions[p]}
                />
                <span>
                  <Expand size={20} />
                </span>
              </button>
            ))}
          </div>
        </section>
        <Reviews lang={lang} />
        <section className="wrap questions" id="questions">
          <h2>{t.planning}</h2>
          <div>
            {t.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <a href="#availability">{t.check}</a>
            <a href={hotel.booking} target="_blank" rel="noreferrer">
              {t.ota}
            </a>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="reach">
            <div>
              <div className="over">{t.contact}</div>
              <h2>{t.reach}</h2>
              <address>Diell Hotel · Plazh, {t.place}</address>
              <a target="_blank" rel="noreferrer" href={hotel.map}>
                <MapPin size={20} /> {t.directions}
              </a>
            </div>
            <div>
              <a href={"tel:" + hotel.phone.replaceAll(" ", "")}>
                <Phone size={20} />
                {hotel.phone}
              </a>
              <a
                className="reserve"
                target="_blank"
                rel="noreferrer"
                href={hotel.whatsapp}
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="foot">
            <Brand />
            <div className="translations">
              {Object.entries(languages).map(([code, label]) => (
                <a
                  key={code}
                  href={paths[code as Lang]}
                  hrefLang={code}
                  lang={code}
                  aria-current={code === lang ? "page" : undefined}
                >
                  {label}
                </a>
              ))}
            </div>
            <span>© {new Date().getFullYear()} Diell Hotel</span>
          </div>
        </div>
      </footer>
      <dialog
        ref={viewer}
        className="lightbox"
        aria-label={t.nav[3]}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") cycle(1);
          if (e.key === "ArrowLeft") cycle(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
      >
        <button
          className="close"
          aria-label={t.close}
          onClick={() => viewer.current?.close()}
        >
          <X />
        </button>
        <img src={"/" + photos[photo] + ".webp"} alt={t.captions[photo]} />
        <div>
          <button aria-label={t.prev} onClick={() => cycle(-1)}>
            <ChevronLeft />
          </button>
          <span aria-live="polite">{t.captions[photo]}</span>
          <button aria-label={t.next} onClick={() => cycle(1)}>
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
