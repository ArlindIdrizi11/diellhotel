import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  UsersRound,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  X,
  MessageCircle,
} from "lucide-react";
import { copy, hotel, type Lang } from "./content";

const day = 86400000;
const dateKey = (n: number) => new Date(n).toISOString().slice(0, 10);
const today = () =>
  Date.parse(
    new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Tirane" }).format(
      new Date(),
    ),
  );
const monthStart = (n: number, offset = 0) => {
  const d = new Date(n);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + offset, 1);
};

export default function Booking({
  lang,
  launch,
}: {
  lang: Lang;
  launch: { room: number } | null;
}) {
  const t = copy[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [dates, setDates] = useState([0, 0]);
  const [month, setMonth] = useState(0);
  const [adults, setAdults] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [ages, setAges] = useState<number[]>([]);
  const [room, setRoom] = useState(-1);
  const [start, end] = dates;
  const count = adults + ages.length;
  const party = count + " " + (count === 1 ? t.single : t.guests);
  const locale = lang === "en" ? "en-GB" : lang;
  function format(
    n: number,
    options: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  ) {
    return new Date(n).toLocaleDateString(locale, {
      ...options,
      timeZone: "UTC",
    });
  }
  function open(s: number) {
    if (s === 3 && (!start || start < today())) s = 0;
    if ((s === 3 || s === 1) && !end) s = start ? 1 : 0;
    if (s < 2)
      setMonth(
        monthStart(s ? end || start + day : start >= today() ? start : today()),
      );
    setStep(s);
    if (!dialog.current?.open) dialog.current?.showModal();
  }
  useEffect(() => {
    if (launch) {
      setRoom(launch.room);
      open(3);
    }
  }, [launch]);
  const earliest =
    step === 1 && start ? start + day : today() + (step === 1 ? day : 0);
  const firstGap = (new Date(month).getUTCDay() + 6) % 7;
  function choose(n: number) {
    if (step === 0) {
      setDates([n, end > n ? end : 0]);
      setMonth(monthStart(n + day));
      setStep(1);
    } else {
      setDates([start || n - day, n]);
      setStep(3);
    }
  }
  const params = new URLSearchParams({
    checkin: dateKey(start),
    checkout: dateKey(end),
    group_adults: String(adults),
    group_children: String(ages.length),
    no_rooms: String(rooms),
    lang,
  });
  ages.forEach((a) => params.append("age", String(a)));
  const summary = [
    [t.date[0], format(start)],
    [t.date[1], format(end)],
    [t.night, String((end - start) / day)],
    [t.adults, String(adults)],
    [t.kids, ages.length ? ages.length + " (" + ages.join(", ") + ")" : "0"],
    [t.units, String(rooms)],
  ];
  const message = [
    t.greeting,
    ...summary.map(([k, v]) => k + ": " + v),
    t.preference + ": " + (t.types[room] || t.any),
  ].join("\n");
  const counters: [string, number, number, number, (v: number) => void][] = [
    [t.adults, adults, rooms, 20, setAdults],
    [
      t.kids,
      ages.length,
      0,
      8,
      (v) => setAges(v < ages.length ? ages.slice(0, v) : [...ages, 0]),
    ],
    [t.units, rooms, 1, adults, setRooms],
  ];
  return (
    <>
      <div id="availability" className="booking">
        {[CalendarDays, CalendarDays, UsersRound].map((Icon, i) => (
          <button className="field" key={i} onClick={() => open(i)}>
            <Icon className="fieldIcon" strokeWidth={1.4} />
            <span>
              <b>{i === 2 ? t.guests : t.date[i]}</b>
              <span>
                {i === 2 ? party : dates[i] ? format(dates[i]) : t.select}
              </span>
            </span>
            <ChevronDown size={17} />
          </button>
        ))}
        <button className="solid" onClick={() => open(3)}>
          {t.check}
        </button>
      </div>
      <dialog
        className="picker"
        ref={dialog}
        aria-labelledby="dialogTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="inside">
          <button
            className="close"
            aria-label={t.close}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h3 id="dialogTitle" aria-live="polite">
            {[...t.date, t.guests, t.review][step]}
          </h3>
          {step < 2 && (
            <>
              <div className="tabRow">
                {t.date.map((name, i) => (
                  <button
                    key={i}
                    className={step === i ? "active" : ""}
                    onClick={() => open(i)}
                  >
                    {name}
                    <strong>{dates[i] ? format(dates[i]) : t.select}</strong>
                  </button>
                ))}
              </div>
              <div className="month">
                <button
                  disabled={month <= monthStart(earliest)}
                  aria-label={t.prev}
                  onClick={() => setMonth(monthStart(month, -1))}
                >
                  <ChevronLeft />
                </button>
                {format(month, { month: "long", year: "numeric" })}
                <button
                  aria-label={t.next}
                  onClick={() => setMonth(monthStart(month, 1))}
                >
                  <ChevronRight />
                </button>
              </div>
              <div className="calendar">
                {Array.from({ length: 7 }, (_, i) => (
                  <small key={i}>
                    {format(Date.UTC(2025, 0, 6 + i), { weekday: "short" })}
                  </small>
                ))}
                {Array.from(
                  { length: (monthStart(month, 1) - month) / day },
                  (_, i) => {
                    const n = month + day * i;
                    return (
                      <button
                        key={n}
                        aria-label={format(n)}
                        style={
                          i === 0
                            ? { gridColumnStart: firstGap + 1 }
                            : undefined
                        }
                        disabled={n < earliest}
                        className={
                          dates.includes(n)
                            ? "chosen"
                            : n > start && start && n < end
                              ? "range"
                              : ""
                        }
                        onClick={() => choose(n)}
                      >
                        {i + 1}
                      </button>
                    );
                  },
                )}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              {counters.map(([key, val, min, max, change]) => (
                <div className="counter" key={key}>
                  <span>{key}</span>
                  <button
                    disabled={val <= min}
                    aria-label={"− " + key}
                    onClick={() => change(val - 1)}
                  >
                    <Minus size={17} />
                  </button>
                  <b>{val}</b>
                  <button
                    disabled={val >= max}
                    aria-label={"+ " + key}
                    onClick={() => change(val + 1)}
                  >
                    <Plus size={17} />
                  </button>
                </div>
              ))}
              {ages.length > 0 && (
                <div className="ages">
                  {t.ageHint}
                  <div>
                    {ages.map((age, i) => (
                      <select
                        key={i}
                        aria-label={t.age + " " + (i + 1)}
                        value={age}
                        onChange={(e) =>
                          setAges(
                            ages.map((v, j) =>
                              i === j ? Number(e.target.value) : v,
                            ),
                          )
                        }
                      >
                        {Array.from({ length: 18 }, (_, v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                    ))}
                  </div>
                </div>
              )}
              <button
                className="solid"
                onClick={() =>
                  start && end ? open(3) : dialog.current?.close()
                }
              >
                {t.done}
              </button>
            </>
          )}
          {step === 3 && (
            <>
              <div className="tabRow">
                {t.date.map((name, i) => (
                  <button key={i} onClick={() => open(i)}>
                    {name}
                    <strong>{format(dates[i])}</strong>
                  </button>
                ))}
              </div>
              <button className="party" onClick={() => open(2)}>
                {t.adults} {adults} · {t.kids} {ages.length} · {t.units} {rooms}{" "}
                <ChevronDown size={16} />
              </button>
              <label>
                {t.preference}
                <select
                  value={room}
                  onChange={(e) => setRoom(Number(e.target.value))}
                >
                  {[t.any, ...t.types].map((v, i) => (
                    <option value={i - 1} key={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <p>{t.confirm}</p>
              <a
                className="solid"
                target="_blank"
                rel="noopener noreferrer"
                href={hotel.whatsapp + "?text=" + encodeURIComponent(message)}
              >
                <MessageCircle size={19} />
                {t.wa}
              </a>
              <a
                className="outline"
                target="_blank"
                rel="noopener noreferrer"
                href={hotel.booking + "?" + params}
              >
                {t.ota}
              </a>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
