import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { LINKS } from "../content";
import { ButtonCTA } from "./ButtonCTA";
import { ChevronDown, ChevronUp, XCircle } from "./Icons";
import { go } from "./Header";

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
const REQUIRED_MSG = "This field is necessary.";

type Values = { first: string; last: string; email: string; phone: string; topic: string; source: string; message: string };
type Key = keyof Values;
const EMPTY: Values = { first: "", last: "", email: "", phone: "", topic: "", source: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Help({ id, text }: { id: string; text?: string }) {
  return <span id={id} className="field__help" role={text ? "alert" : undefined}>{text ?? ""}</span>;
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
      {error && <Help id={`${id}-h`} text={error} />}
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
      {error && <Help id={`${id}-h`} text={error} />}
    </div>
  );
}

export function Contact({ onClose, openerRef }: { onClose: () => void; openerRef: React.RefObject<HTMLElement | null> }) {
  const uid = useId().replace(/:/g, "");
  const [v, setV] = useState<Values>(EMPTY);
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const set = (k: Key) => (val: string) => setV((s) => ({ ...s, [k]: val }));

  const errors: Partial<Record<Key, string>> = {};
  if (tried) {
    (["first", "last", "email", "phone", "topic", "source", "message"] as Key[]).forEach((k) => { if (!v[k].trim()) errors[k] = REQUIRED_MSG; });
    if (!errors.email && !EMAIL_RE.test(v.email.trim())) errors.email = "Enter a valid e-mail.";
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

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const bad = (["first", "last", "email", "phone", "topic", "source", "message"] as Key[]).some((k) => !v[k].trim()) || !EMAIL_RE.test(v.email.trim());
    if (bad) {
      setStatus("");
      requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    if (LINKS.email.startsWith("mailto:")) {
      const body = `${v.message}\n\n— ${v.first} ${v.last}\n${v.email} · ${v.phone}\nAbout: ${v.topic}\nFound me via: ${v.source}`;
      window.location.href = `${LINKS.email}?subject=${encodeURIComponent(`[Portfolio] ${v.topic}`)}&body=${encodeURIComponent(body)}`;
      setStatus("Opening your e-mail app with the message ready to send.");
    } else {
      setStatus("The contact form is not connected to an inbox yet. Please use \"Book a 30 min call\" for now.");
    }
  };

  const onBook = (e: React.MouseEvent) => {
    if (LINKS.bookCall.startsWith("#")) { onClose(); setTimeout(() => go(LINKS.bookCall.slice(1))(e), 0); }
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
            <div className="contact__photo"><img src="img/contact.jpg" alt="" /></div>
            <figure className="contact__quote"><blockquote>Design is intelligence made visible.</blockquote></figure>
          </aside>
          <form className="contact__form" onSubmit={submit} noValidate>
            <TextField label="First name" id={`${uid}f`} value={v.first} onChange={set("first")} placeholder="John" autoComplete="given-name" error={errors.first} />
            <TextField label="Last name" id={`${uid}l`} value={v.last} onChange={set("last")} placeholder="Doe" autoComplete="family-name" error={errors.last} />
            <TextField label="Your best e-mail" id={`${uid}e`} type="email" inputMode="email" value={v.email} onChange={set("email")} placeholder="user@mail.com" autoComplete="email" error={errors.email} />
            <TextField label="Contact number" id={`${uid}p`} type="tel" inputMode="tel" value={v.phone} onChange={set("phone")} placeholder="+55 (00) 0000-0000" autoComplete="tel" error={errors.phone} />
            <ComboField label="What is it about?" id={`${uid}t1`} options={TOPICS} value={v.topic} onChange={set("topic")} error={errors.topic} />
            <ComboField label="How did you find me?" id={`${uid}s1`} options={SOURCES} value={v.source} onChange={set("source")} error={errors.source} />
            <div className="field field--wide" data-invalid={!!errors.message}>
              <label className="field__label" htmlFor={`${uid}m`}>Now tell me everything</label>
              <textarea id={`${uid}m`} className="field__control field__area" rows={5} maxLength={MAX} value={v.message} placeholder="Describe"
                aria-invalid={!!errors.message} aria-describedby={`${uid}m-h`} onChange={(e) => set("message")(e.target.value)} />
              <div className="field__foot">
                {errors.message ? <Help id={`${uid}m-h`} text={errors.message} /> : <span id={`${uid}m-h`} />}
                <span className="field__count" aria-live="off">{v.message.length}/{MAX}</span>
              </div>
            </div>
            <div className="contact__actions">
              <ButtonCTA appearance="outlined" href={LINKS.bookCall} onClick={onBook}>BOOK A 30 MIN CALL</ButtonCTA>
              <button type="submit" className="cta cta--md cta--neutral cta--solid" data-ds="ButtonCTA" data-pressed={hasErrors}><span>SEND MESSAGE</span></button>
            </div>
            <p className="contact__status" role="status" aria-live="polite">{status}</p>
          </form>
        </div>
      </div>
    </div>
  );
}
