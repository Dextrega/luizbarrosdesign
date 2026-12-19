import { createContext, useContext, useEffect, useState, type CSSProperties } from "react";
import { AUTOBANKING, AUTOBANKING_MEDIA, ITAU, ITAU_MEDIA, VICORE, VICORE_MEDIA, type CaseStudy } from "../content";
import { readLiked, writeLiked } from "../lib/likes";
import { navigate, type Route } from "../lib/route";
import { useInView } from "../lib/useInView";
import { ArrowLeft, Car, CircleParkingOff, FileChartColumnIncreasing, Gift, Heart, LetterText, LockOpen, MessageCircleQuestion, MessageSquareX, MessagesSquare, PencilRuler, ShieldAlert, TextSearch, Users, Whatsapp } from "./Icons";
import { ButtonCTA } from "./ButtonCTA";
import { Label, Work } from "./Sections";

type Ctx = { data: CaseStudy; media: typeof ITAU_MEDIA };
const CaseCtx = createContext<Ctx>({ data: ITAU, media: ITAU_MEDIA });

/** Image / video slot. Grey placeholder until ITAU_MEDIA[id] is filled in content.ts. The inner layer carries the parallax. */
function Media({ id, className = "" }: { id: string; className?: string }) {
  const m = useContext(CaseCtx).media[id];
  const video = m && /\.(webm|mp4)$/i.test(m.src);
  return (
    <div className={`media ${className}`} data-media={id} data-parallax-host style={m?.ar ? ({ "--ar": m.ar } as CSSProperties) : undefined}>
      <div className="media__inner" data-parallax="0.08" data-parallax-max="14">
        {!m && <span className="media__ph mono">{id}</span>}
        {m && video && <video src={m.src} poster={m.poster} autoPlay loop muted playsInline preload="metadata" aria-hidden="true" />}
        {m && !video && <img src={m.src} alt={m.alt ?? ""} loading={id === "hero" ? "eager" : "lazy"} decoding="async" fetchPriority={id === "hero" ? "high" : undefined} />}
      </div>
    </div>
  );
}

const INSIGHT_ICONS = { unlock: LockOpen, parking: CircleParkingOff, shield: ShieldAlert, question: MessageCircleQuestion, gift: Gift, users: Users, messages: MessagesSquare, search: TextSearch, whatsapp: Whatsapp, messageX: MessageSquareX, letterText: LetterText, fileChart: FileChartColumnIncreasing, car: Car, pencilRuler: PencilRuler } as const;

/** Eased count from 0 to `to` (rounded to `dec` decimals) once `run` is true. */
function useCount(to: number, run: boolean, dec = 0, ms = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0; const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const f = Math.pow(10, dec); setV(Math.round(to * f * (1 - Math.pow(1 - p, 3))) / f);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, dec, ms]);
  return v;
}

type Kpi = CaseStudy["kpis"][number];
function KpiCard({ k }: { k: Kpi }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.5);
  const d = k.dec ?? 0, from = useCount(k.from, seen, d), to = useCount(k.to, seen, d);
  return (
    <div className="kpi" ref={ref} role="group" aria-label={`${k.label}: ${k.from}${k.unit} to ${k.to}${k.unit}`}>
      <div className="kpi__row" aria-hidden="true">
        <span className="kpi__v kpi__v--from mono">{from.toFixed(d)}{k.unit}</span>
        <span className="kpi__arrow" />
        <span className="kpi__v kpi__v--to mono">{to.toFixed(d)}{k.unit}</span>
      </div>
      <div className="kpi__meta">
        <div className="kpi__lead"><span>{k.label}</span><span className="badge badge--success">{k.badge}</span></div>
        <p className="kpi__cap">{k.caption}</p>
      </div>
    </div>
  );
}

/** ButtonLike: outline heart → filled #C43146 heart. First click +1 (kept in localStorage), second click −1 and back to the initial state. */
function LikeButton() {
  const ITAU = useContext(CaseCtx).data;
  const [liked, setLiked] = useState(() => readLiked(ITAU.slug));
  const [taps, setTaps] = useState(0);
  const toggle = () => { const n = !liked; setLiked(n); writeLiked(ITAU.slug, n); setTaps((t) => t + 1); };
  const count = ITAU.likeBase + (liked ? 1 : 0);
  return (
    <button type="button" className="cta cta--md cta--neutral cta--outlined w-x20 like" data-liked={liked} aria-pressed={liked} onClick={toggle}
      aria-label={`${liked ? "Unlike" : "Like"} this project. ${count} likes`}>
      <Heart key={liked ? `on-${taps}` : "off"} className="like__icon" filled={liked} width={20} height={20} />
      <span className="like__count" key={count} aria-hidden="true">{count}</span>
    </button>
  );
}

function Case({ onContact, route }: { onContact: () => void; route: Route }) {
  const ITAU = useContext(CaseCtx).data;
  const [hlRef, hl] = useInView<HTMLHeadingElement>(0.35);
  return (
    <main className="itau">
      {/* Block01 */}
      <section className="b1 dark" aria-label={ITAU.title}>
        <Media id="hero" className="media--hero" />
        <div className="b1__card light">
          <ButtonCTA appearance="solid" size="md" className="b1__back" data-theme="dark" onClick={() => navigate("/")}>
            <ArrowLeft width={20} height={20} aria-hidden="true" />
            <span>BACK</span>
          </ButtonCTA>
          <div className="b1__head">
            <h1 className="b1__title">{ITAU.title}</h1>
            <p className="b1__meta mono">{ITAU.meta}</p>
            <p className="b1__sub">{ITAU.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Block02 */}
      <section className="b2 light" aria-label="Context">
        <div className="container b2__inner">
          <Label name="context" />
          <div className="b2__row">
            <div className="b2__box">{ITAU.context.map((t) => typeof t === "string"
              ? <p key={t.slice(0, 24)}>{t}</p>
              : <p key={t.label}><strong>{t.label}:</strong> {t.text}</p>)}</div>
            <dl className="b2__list">
              {ITAU.scope.map(([t, d]) => (
                <div className="b2__item" key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Block03 */}
      <section className="b3 light" aria-label="Gallery">
        <div className="container b3__inner">
          <div className="b3__row b3__row--a"><Media id="img01" /><Media id="img02" /></div>
          <div className="b3__row b3__row--b"><Media id="img03" /><Media id="img04" /></div>
          {ITAU.extra && <div className="b3__row b3__row--wide"><Media id={ITAU.extra.wide} /></div>}
        </div>
      </section>

      {/* Block04 */}
      <section className="b4 dark" aria-label="What if">
        <div className="container b4__inner">
          <Label name="what-if" light />
          <h2 className={`title${hl ? " is-in" : ""}`} ref={hlRef}>
            {ITAU.whatIf.lead}<em className="serif serif--hl">{ITAU.whatIf.em}</em>{ITAU.whatIf.tail}
          </h2>
        </div>
      </section>

      {/* Block05 */}
      <section className="b5 dark" aria-label="Image"><div className="container b5__inner"><Media id={ITAU.extra?.block05 ?? "img05"} /></div></section>

      {/* Block06 */}
      <section className="b6 dark" aria-label="Challenge and research">
        <div className="container b6__inner">
          <div className="b6__left">
            <div className="b6__row">
              <h3>Challenge</h3>
              <ol className="b6__ol">{ITAU.challenge.map((c) => <li key={c}>{c}</li>)}</ol>
            </div>
            <div className="b6__row"><h3>Tools</h3><p>{ITAU.tools}</p></div>
            <div className="b6__row"><h3>Activities</h3><p>{ITAU.activities}</p></div>
          </div>
          <div className="b6__right">
            <div className="b6__cards">
              {ITAU.insights.map((c, i) => {
                const Icon = INSIGHT_ICONS[c.icon];
                return (
                  <div className="insight" key={i}>
                    <Icon width={24} height={24} />
                    <p className="insight__t">{c.title}</p>
                    <p className="insight__d">{c.text}</p>
                  </div>
                );
              })}
            </div>
            <p className="b6__note">{ITAU.insightsNote}</p>
          </div>
        </div>
      </section>

      {/* Block07 */}
      {ITAU.extra ? (
        <section className="b7x dark" aria-label="Product screens">
          <div className="container b7x__inner">
            <div className="b7x__grid">{ITAU.extra.grid.map((id) => <Media key={id} id={id} />)}</div>
            <div className="b7x__strip">
              <div className="b3__row b3__row--b"><Media id={ITAU.extra.strip[0]} /><Media id={ITAU.extra.strip[1]} /></div>
              <div className="b3__row b3__row--a"><Media id={ITAU.extra.strip[2]} /><Media id={ITAU.extra.strip[3]} /></div>
            </div>
          </div>
        </section>
      ) : (
        <section className="b7 dark" aria-label="Research images">
          <div className="container b7__inner"><Media id="img06" /><Media id="img07" /></div>
        </section>
      )}

      {/* Block03 (second gallery, Vicore) */}
      {ITAU.gallery2 && (
        <section className="b3b dark" aria-label="Journey gallery">
          <div className="container b3b__inner">
            <div className="b3b__head">
              <h2 className="title">{ITAU.gallery2.title}</h2>
              <div className="b3b__lines">{ITAU.gallery2.lines.map((l) => <p key={l}>{l}</p>)}</div>
            </div>
            <div className="b3b__gallery">
              <Media id="img08" />
              <div className="b3b__row"><Media id="img09" /><Media id="img10" /></div>
              <Media id="img11" />
            </div>
          </div>
        </section>
      )}

      {/* Block08 */}
      <section className="b8 dark" aria-label="Outcomes">
        <div className="container b8__inner">
          <Label name="outcomes" light />
          <h2 className="title">{ITAU.solutionTitle}</h2>
        </div>
      </section>

      {/* Block09 */}
      <section className="b9 dark" aria-label="Results">
        <div className="container b9__inner">
          {ITAU.kpis.map((k, i) => (
            <div className={`b9__row${i % 2 ? " b9__row--flip" : ""}`} key={k.title}>
              <div className="b9__text">
                <div className="b9__copy"><h3>{k.title}</h3><p>{k.text}</p></div>
                <KpiCard k={k} />
              </div>
              <Media id={k.media} />
            </div>
          ))}
        </div>
      </section>

      {/* Rating */}
      <section id="rating" className="rate dark" aria-label="Rating">
        <div className="container rate__inner" data-parallax="0.05" data-parallax-max="40">
          <div className="rate__head">
            <h2 className="rate__title">{ITAU.rating.title.split("\n").map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}</h2>
            <p className="rate__text">{ITAU.rating.text}</p>
          </div>
          <div className="rate__actions">
            <LikeButton />
            <ButtonCTA className="w-x20" appearance="solid" onClick={onContact}>LET’S TALK</ButtonCTA>
          </div>
        </div>
      </section>

      {/* Works — the project's own card is left out */}
      <Work excludeTo={route} bordered />
    </main>
  );
}

export function WorkItau({ onContact }: { onContact: () => void }) {
  return <CaseCtx.Provider value={{ data: ITAU, media: ITAU_MEDIA }}><Case onContact={onContact} route="/work-itau" /></CaseCtx.Provider>;
}
export function WorkVicore({ onContact }: { onContact: () => void }) {
  return <CaseCtx.Provider value={{ data: VICORE, media: VICORE_MEDIA }}><Case onContact={onContact} route="/work-vicore" /></CaseCtx.Provider>;
}
export function WorkAutobanking({ onContact }: { onContact: () => void }) {
  return <CaseCtx.Provider value={{ data: AUTOBANKING, media: AUTOBANKING_MEDIA }}><Case onContact={onContact} route="/work-autobanking" /></CaseCtx.Provider>;
}
