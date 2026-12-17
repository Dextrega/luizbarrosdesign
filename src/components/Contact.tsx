import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { LINKS } from "../content";
import { sendContact } from "../lib/sendContact";
import { ButtonCTA } from "./ButtonCTA";
import { CodeTypewriter } from "./CodeTypewriter";
import { AlertCircle, Check, CheckCircle, ChevronDown, ChevronUp, XCircle, XMark } from "./Icons";

/** Contact overlay (Figma 213:3213 default · 248:10108 required · 248:11054 filled · 248:10598 comboboxes). */
const TOPICS = [
  "Job opportunity (full-time / contract)",
  "Freelance or project work",
  "Consulting or mentoring",
  "Collaboration or partnership",
  "Just saying hi",
  "Other",
];
const SOURCES = ["Linkedin", "Google", "Dribbble", "Referral (a colleague or friend)", "Instagram", "Event or talk", "Other"];
const MAX = 300;
const CODE_LINES = [
  "// TODO: fix the 1px misalignment nobody else noticed",
  "if (design.isGood()) { nobody.notices(); } // that's the point",
  "const padding = 24; // no, not 23. not 25. twenty-four.",
  'git commit -m "moved it 2px left. worth it."',
  "while (!stakeholder.approved) { iterate(); } // see you in v47",
];
/** International calling codes (ISO 3166 code · name · dial). Default: Brazil. */
const COUNTRIES: { iso: string; name: string; dial: string }[] = [
  { iso: "BR", name: "Brazil", dial: "55" }, { iso: "US", name: "United States", dial: "1" }, { iso: "CA", name: "Canada", dial: "1" },
  { iso: "PT", name: "Portugal", dial: "351" }, { iso: "GB", name: "United Kingdom", dial: "44" }, { iso: "ES", name: "Spain", dial: "34" },
  { iso: "FR", name: "France", dial: "33" }, { iso: "DE", name: "Germany", dial: "49" }, { iso: "IT", name: "Italy", dial: "39" },
  { iso: "NL", name: "Netherlands", dial: "31" }, { iso: "IE", name: "Ireland", dial: "353" }, { iso: "CH", name: "Switzerland", dial: "41" },
  { iso: "SE", name: "Sweden", dial: "46" }, { iso: "AR", name: "Argentina", dial: "54" }, { iso: "CL", name: "Chile", dial: "56" },
  { iso: "CO", name: "Colombia", dial: "57" }, { iso: "MX", name: "Mexico", dial: "52" }, { iso: "PE", name: "Peru", dial: "51" },
  { iso: "UY", name: "Uruguay", dial: "598" }, { iso: "AU", name: "Australia", dial: "61" }, { iso: "JP", name: "Japan", dial: "81" },
  { iso: "KR", name: "South Korea", dial: "82" }, { iso: "CN", name: "China", dial: "86" }, { iso: "IN", name: "India", dial: "91" },
  { iso: "SG", name: "Singapore", dial: "65" }, { iso: "AE", name: "United Arab Emirates", dial: "971" }, { iso: "ZA", name: "South Africa", dial: "27" },
];
const phoneDigits = (n: string) => n.replace(/\D/g, "");
const REQUIRED_MSG = "This field is necessary.";

type Values = { dial: string; first: string; last: string; email: string; phone: string; topic: string; source: string; message: string };
type Key = Exclude<keyof Values, "dial">;
const EMPTY: Values = { dial: "BR", first: "", last: "", email: "", phone: "", topic: "", source: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Help({ id, text }: { id: string; text?: string }) {
  return <span id={id} className="field__help" role={text ? "alert" : undefined}>{text ?? ""}</span>;
}

const DISMISS_MS = 3200;
type Phase = "idle" | "sending" | "success" | "error";
type ToastData = { kind: "success" | "error"; title: string; text: string; action: string };
const TOASTS: Record<"success" | "error", ToastData> = {
  success: { kind: "success", title: "Your message has been sent successfully", text: "If it\u2019s urgent or interesting, please get in touch with me via LinkedIn or WhatsApp.", action: "Dismiss" },
  error: { kind: "error", title: "Hm... it looks like something went wrong here", text: "I\u2019m sorry! That was my mistake. Could you please try sending it again, or maybe try again later?", action: "Alright! I understand." },
};

/** Toast (DS Toast · Success 249:1109 / Danger 249:1273): enters easeout-move-from-topright 300ms. */
function Toast({ data, onDismiss }: { data: ToastData; onDismiss: () => void }) {
  const Icon = data.kind === "success" ? CheckCircle : AlertCircle;
  useEffect(() => {
    if (data.kind !== "success") return; // errors stay until dismissed so they can be read
    const t = setTimeout(onDismiss, DISMISS_MS);
    return () => clearTimeout(t);
  }, [data, onDismiss]);
  return (
    <div className={`toast toast--${data.kind}`} role={data.kind === "error" ? "alert" : "status"} aria-live={data.kind === "error" ? "assertive" : "polite"}>
      <div className="toast__row">
        <Icon width={20} height={20} className="toast__icon" />
        <div className="toast__content"><p className="toast__title">{data.title}</p><p className="toast__text">{data.text}</p></div>
        <button type="button" className="toast__x" aria-label="Dismiss notification" onClick={onDismiss}><XMark width={12} height={12} /></button>
      </div>
      <div className="toast__foot"><button type="button" className="toast__link" onClick={onDismiss}>{data.action}</button></div>
    </div>
  );
}

function TextField({ label, id, value, onChange, placeholder, type = "text", autoComplete, error, inputMode }: {
  label: string; id: string; value: string; onChange: (v: string) => void; placeholder: string;
  type?: string; autoComplete?: string; error?: string; inputMode?: "tel" | "email";
}) {
  return (
    <div className="field" data-invalid={!!error}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <input id={id} className="field__control" type={type} value={value} placeholder={placeholder} autoComplete={autoComplete}
        inputMode={inputMode} aria-invalid={!!error} aria-describedby={`${id}-h`} onChange={(e) => onChange(e.target.value)} />
      <Help id={`${id}-h`} text={error} />
    </div>
  );
}

function PhoneField({ label, id, dial, onDial, value, onChange, error }: {
  label: string; id: string; dial: string; onDial: (iso: string) => void; value: string; onChange: (v: string) => void; error?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const listId = `${id}-list`;
  const cur = COUNTRIES.find((c) => c.iso === dial) ?? COUNTRIES[0];

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  useEffect(() => { if (open) document.getElementById(`${id}-o${active}`)?.scrollIntoView({ block: "nearest" }); }, [open, active, id]);

  const openList = () => { setActive(Math.max(0, COUNTRIES.indexOf(cur))); setOpen(true); };
  const pick = (iso: string) => { onDial(iso); setOpen(false); btn.current?.focus(); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = COUNTRIES.length - 1;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      setActive((i) => (e.key === "ArrowDown" ? Math.min(last, i + 1) : Math.max(0, i - 1)));
    } else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && open) { e.preventDefault(); setActive(last); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); pick(COUNTRIES[active].iso); }
    else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1 && /\S/.test(e.key)) { // type-ahead by country name
      const i = COUNTRIES.findIndex((c) => c.name.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) { if (!open) setOpen(true); setActive(i); }
    }
  };
  const Chevron = open ? ChevronUp : ChevronDown;
  return (
    <div className="field" data-invalid={!!error} ref={wrap}>
      <label className="field__label" htmlFor={`${id}-n`} id={`${id}-l`}>{label}</label>
      <div className="phone" data-open={open}>
        <button ref={btn} id={id} type="button" className="phone__dial" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
          aria-label={`Country calling code, ${cur.name} +${cur.dial}`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
          onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey}>
          <span>{cur.iso} +{cur.dial}</span><Chevron width={16} height={16} />
        </button>
        <input id={`${id}-n`} className="phone__input" type="tel" inputMode="tel" autoComplete="tel-national" value={value} placeholder="(00) 00000-0000"
          aria-invalid={!!error} aria-describedby={`${id}-h`} onChange={(e) => onChange(e.target.value)} />
        {open && (
          <ul id={listId} role="listbox" aria-label="Country calling code" className="combo__list phone__list">
            {COUNTRIES.map((c, i) => (
              <li key={c.iso} id={`${id}-o${i}`} role="option" aria-selected={c.iso === cur.iso} data-active={i === active}
                onPointerDown={(e) => e.preventDefault()} onClick={() => pick(c.iso)} onMouseEnter={() => setActive(i)}>
                <span>{c.name}</span><span className="phone__code">{c.iso} +{c.dial}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Help id={`${id}-h`} text={error} />
    </div>
  );
}

function ComboField({ label, id, options, value, onChange, error }: {
  label: string; id: string; options: string[]; value: string; onChange: (v: string) => void; error?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const listId = `${id}-list`;

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const openList = () => { setActive(Math.max(0, options.indexOf(value))); setOpen(true); };
  const pick = (o: string) => { onChange(o); setOpen(false); btn.current?.focus(); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      setActive((i) => (e.key === "ArrowDown" ? Math.min(options.length - 1, i + 1) : Math.max(0, i - 1)));
    } else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && open) { e.preventDefault(); setActive(options.length - 1); }
    else if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); pick(options[active]); }
    else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1 && /\S/.test(e.key)) { // type-ahead
      const i = options.findIndex((o) => o.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) { if (!open) setOpen(true); setActive(i); }
    }
  };
  const Chevron = open ? ChevronUp : ChevronDown;
  return (
    <div className="field" data-invalid={!!error} ref={wrap}>
      <span className="field__label" id={`${id}-l`}>{label}</span>
      <div className="combo" data-open={open} data-filled={!!value}>
        <button ref={btn} id={id} type="button" className="field__control combo__btn" role="combobox" aria-haspopup="listbox"
          aria-expanded={open} aria-controls={listId} aria-labelledby={`${id}-l ${id}`} aria-invalid={!!error}
          aria-describedby={`${id}-h`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
          onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey}>
          <span className={value ? "" : "combo__ph"}>{value || "Select"}</span>
          {!value && <Chevron width={20} height={20} />}
        </button>
        {value && (
          <button type="button" className="combo__clear" aria-label={`Clear ${label}`} onClick={() => { onChange(""); setOpen(false); btn.current?.focus(); }}>
            <XCircle width={20} height={20} />
          </button>
        )}
        {open && (
          <ul id={listId} role="listbox" aria-labelledby={`${id}-l`} className="combo__list">
            {options.map((o, i) => (
              <li key={o} id={`${id}-o${i}`} role="option" aria-selected={o === value} data-active={i === active}
                onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)} onMouseEnter={() => setActive(i)}>{o}</li>
            ))}
          </ul>
        )}
      </div>
      <Help id={`${id}-h`} text={error} />
    </div>
  );
}

export function Contact({ onClose, openerRef }: { onClose: () => void; openerRef: React.RefObject<HTMLElement | null> }) {
  const uid = useId().replace(/:/g, "");
  const [v, setV] = useState<Values>(EMPTY);
  const [tried, setTried] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [toast, setToast] = useState<ToastData | null>(null);
  const phaseRef = useRef<Phase>("idle"); // synchronous guard against double submits
  const keyRef = useRef({ key: "", hash: "" }); // idempotency key: the same payload always reuses the same key
  const root = useRef<HTMLDivElement>(null);
  const set = (k: Key) => (val: string) => setV((s) => ({ ...s, [k]: val }));

  const errors: Partial<Record<Key, string>> = {};
  if (tried) {
    (["first", "last", "email", "phone", "topic", "source", "message"] as Key[]).forEach((k) => { if (!v[k].trim()) errors[k] = REQUIRED_MSG; });
    if (!errors.email && !EMAIL_RE.test(v.email.trim())) errors.email = "Enter a valid e-mail.";
    if (!errors.phone && (phoneDigits(v.phone).length < 6 || phoneDigits(v.phone).length > 14)) errors.phone = "Enter a valid phone number.";
  }
  const hasErrors = Object.keys(errors).length > 0;

  // scroll lock, focus in / restore, Esc, focus trap
  useEffect(() => {
    const opener = openerRef.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.current?.querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        if (root.current?.querySelector('[aria-expanded="true"]')) return; // the combobox closes itself first
        e.preventDefault(); onClose(); return;
      }
      if (e.key !== "Tab" || !root.current) return;
      const f = [...root.current.querySelectorAll<HTMLElement>("button:not([disabled]), input, textarea, a[href]")].filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; opener?.focus?.({ preventScroll: true }); };
  }, [onClose, openerRef]);

  const dismissToast = useCallback(() => setToast(null), []);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (phaseRef.current === "sending" || phaseRef.current === "success") return; // idempotent submit
    setTried(true);
    const bad = (["first", "last", "email", "phone", "topic", "source", "message"] as Key[]).some((k) => !v[k].trim()) || !EMAIL_RE.test(v.email.trim())
      || phoneDigits(v.phone).length < 6 || phoneDigits(v.phone).length > 14;
    if (bad) {
      requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    const country = COUNTRIES.find((c) => c.iso === v.dial) ?? COUNTRIES[0];
    const { dial: _d, ...rest } = v; void _d;
    const payload = { ...Object.fromEntries(Object.entries(rest).map(([k, val]) => [k, val.trim()])), phone: `+${country.dial} ${v.phone.trim()}` };
    const hash = JSON.stringify(payload);
    if (keyRef.current.hash !== hash) keyRef.current = { hash, key: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}` };
    phaseRef.current = "sending"; setPhase("sending"); setToast(null);
    try {
      await sendContact(payload, keyRef.current.key);
      phaseRef.current = "success"; setPhase("success"); setToast(TOASTS.success);
      closeTimer.current = setTimeout(onClose, DISMISS_MS); // overlay closes 3200ms after success
    } catch {
      phaseRef.current = "error"; setPhase("error"); setToast(TOASTS.error);
    }
  };

  return (
    <div className="contact dark" role="dialog" aria-modal="true" aria-labelledby={`${uid}t`} ref={root}>
      <div className="contact__inner">
        <div className="contact__head">
          <div className="contact__headtext">
            <h2 id={`${uid}t`} className="title contact__title">Have a product problem<br />worth solving?</h2>
            <p className="contact__lead">Whether you're hiring or need a second pair of eyes on your product, let's talk for 30 minutes.</p>
          </div>
          <ButtonCTA className="contact__close" appearance="outlined" onClick={onClose}>CLOSE</ButtonCTA>
        </div>
        <div className="contact__body">
          <aside className="contact__aside" aria-hidden="false">
            <div className="contact__photo"><video src="media/contact-video-loop.webm" poster="img/contact.jpg" autoPlay loop muted playsInline preload="auto" aria-hidden="true" /></div>
            <CodeTypewriter lines={CODE_LINES} />
          </aside>
          <form className="contact__form" onSubmit={submit} noValidate aria-busy={phase === "sending"}>
            <fieldset className="contact__fields" disabled={phase === "sending" || phase === "success"}>
            <TextField label="First name" id={`${uid}f`} value={v.first} onChange={set("first")} placeholder="John" autoComplete="given-name" error={errors.first} />
            <TextField label="Last name" id={`${uid}l`} value={v.last} onChange={set("last")} placeholder="Doe" autoComplete="family-name" error={errors.last} />
            <TextField label="Your best e-mail" id={`${uid}e`} type="email" inputMode="email" value={v.email} onChange={set("email")} placeholder="user@mail.com" autoComplete="email" error={errors.email} />
            <PhoneField label="Contact number" id={`${uid}p`} dial={v.dial} onDial={(iso) => setV((s) => ({ ...s, dial: iso }))} value={v.phone} onChange={set("phone")} error={errors.phone} />
            <ComboField label="What is it about?" id={`${uid}t1`} options={TOPICS} value={v.topic} onChange={set("topic")} error={errors.topic} />
            <ComboField label="How did you find me?" id={`${uid}s1`} options={SOURCES} value={v.source} onChange={set("source")} error={errors.source} />
            <div className="field field--wide" data-invalid={!!errors.message}>
              <label className="field__label" htmlFor={`${uid}m`}>Now tell me everything</label>
              <textarea id={`${uid}m`} className="field__control field__area" rows={3} maxLength={MAX} value={v.message} placeholder="Describe"
                aria-invalid={!!errors.message} aria-describedby={`${uid}m-h`} onChange={(e) => set("message")(e.target.value)} />
              <div className="field__foot">
                {errors.message ? <Help id={`${uid}m-h`} text={errors.message} /> : <span id={`${uid}m-h`} />}
                <span className="field__count" aria-live="off">{v.message.length}/{MAX}</span>
              </div>
            </div>
            </fieldset>
            <div className="contact__actions">
              {phase === "sending" || phase === "success" ? (
                <button type="button" className="cta cta--md cta--neutral cta--outlined" data-ds="ButtonCTA" disabled><span>BOOK A 30 MIN CALL</span></button>
              ) : (
                <ButtonCTA appearance="outlined" href={LINKS.bookCall} target="_blank" rel="noopener noreferrer">BOOK A 30 MIN CALL</ButtonCTA>
              )}
              <button type="submit" className={`cta cta--md cta--neutral cta--solid${phase === "success" ? " cta--success" : ""}`} data-ds="ButtonCTA"
                data-pressed={hasErrors && phase === "idle"} disabled={phase === "sending" || phase === "success"} aria-label={phase === "success" ? "Message sent" : undefined}>
                {phase === "success" ? <Check width={20} height={20} /> : <span>{phase === "sending" ? "SENDING..." : "SEND MESSAGE"}</span>}
              </button>
            </div>
                      </form>
        </div>
      </div>
      {toast && <Toast data={toast} onDismiss={dismissToast} />}
    </div>
  );
}
