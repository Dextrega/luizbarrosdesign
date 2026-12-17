/** All site copy (en-US). Figma is the source of truth; FAQ answers come from the content doc (answers 2 and 3 are still unconfirmed). */

export const SPLASH_MS = 2000; // total splash time
export const SPLASH_FADE_MS = 300; // ease-out dissolve, included in SPLASH_MS
export const SCROLL_MS = 600;

/**
 * TODO(Luiz): contact links will be supplied later. Values below are taken from the labels shown in Figma
 * and the CV link from the brief; confirm or replace them.
 */
/** Build-time contact address: run the build with VITE_CONTACT_EMAIL=<address>. Empty -> placeholder. */
const CONTACT: string = (import.meta.env?.VITE_CONTACT_EMAIL as string | undefined) ?? "";

export const LINKS = {
  cv: "https://docs.google.com/document/d/11AhyhoU7gAiNdE0H6hRfZu4Og_mCjFr-64izDZrxLC4/edit?usp=drive_link",
  vicore: "https://vicore.com.br/",
  bookCall: "https://calendar.app.google/9DsTAfi87chX7Wcq9", // Google Calendar booking page
  linkedin: "https://linkedin.com/in/luizbarrosdesign",
  email: CONTACT ? `mailto:${CONTACT}` : "#", // set VITE_CONTACT_EMAIL at build time (or edit CONTACT below)
  whatsapp: "https://wa.me/5511945835876",
  instagram: "https://www.instagram.com/omnidsgn.agency/",
} as const;

export const TYPEWRITER_WORDS = ["meaningful", "hand-crafted", "awesome", "impactfull", "profitable", "lovable"];

export const NAV = [
  { label: "HOME", target: "home" },
  { label: "ABOUT", target: "about" },
  { label: "WORK", target: "work" },
  { label: "FAQ", target: "faq" },
] as const;

export const FOOTER_NAV = [
  { label: "HOME", target: "home" },
  { label: "ABOUT", target: "about" },
  { label: "WORK", target: "work" },
  { label: "CONTACT", target: "footer" },
] as const;

export const INDICATORS = [
  { value: 12, suffix: "+", caption: ["years designing", "digital products."] },
  { value: 100, suffix: "%", caption: ["go-to-market projects", "from design to code"] },
  { value: 20, suffix: "+", caption: ["companies and clients", "of different industries"] },
  { value: 9, suffix: "/10", caption: ["clients satisfaction (1 is me", "always aiming to improve)"] },
];

export const PARTNERS = [
  ["Qi Tech", "qitech"], ["Alelo", "alelo"], ["Ília", "ilia"], ["Ipiranga", "ipiranga"], ["Itaú", "itau"], ["Cielo", "cielo"],
  ["Oi", "oi"], ["MJV", "mjv"], ["Tembici", "tembici"], ["uCondo", "ucondo"], ["Hurb", "hurb"], ["Orizon", "orizon"],
].map(([name, file]) => ({ name, src: `logos/${file}.svg` }));

export const PRINCIPLES = [
  { n: ".01", title: ["Discovery", "before build"], text: ["I validate the problem before anyone pays for code."] },
  { n: ".02", title: ["Every release", "has a metric"], text: ["Activation, conversion", "or time on task."] },
  { n: ".03", title: ["Accessible and", "AI-ready from day one"], text: ["Not patched in at the end."] },
  { n: ".04", title: ["Clear scope,", "closed phases"], text: ["You know what you get", "and when."] },
  { n: ".05", title: ["Depth over", "breadth"], text: ["Complex operations reward people who learn the domain."] },
  { n: ".06", title: ["Reuse", "on purpose"], text: ["Design systems make the next release faster."] },
];

export const MARQUEE_ROWS = [
  ["DISCOVERY", "RESEARCH", "STRATEGY", "UX", "UI", "INTERACTION", "PROTOTYPING", "USABILITY", "ACCESSIBILITY", "JOURNEY"],
  ["TOKENS", "COMPONENTS", "FIGMA", "FRONT-END", "HANDOFF", "REACT", "TYPESCRIPT", "TAILWIND", "STORYBOOK"],
  ["AI-FIRST", "AGENTS", "PROMPTING", "GENERATIVE", "METRICS", "LEADERSHIP", "FINTECH", "SAAS", "B2B", "MOBILE", "HEALTHTECH"],
  ["CLOUD", "QUANTUM", "AR", "NEURO", "IOT", "AUTONOMOUS", "BIOTECH", "SYNTHETIC", "NANOTECH", "SUSTAINABILITY", "VR"],
];

/** Labels from Figma Block07 (hidden Label frames 207:3179 / 180:496 / 207:3185 / 207:3191 / 207:3199). */
export const WORK = [
  { n: ".01", meta: "@vicorebr / 2026", title: "Vicore Telemedicine & Weightloss", img: "img/work-vicore.jpg" },
  { n: ".02", meta: "@qitech / 2026", title: "AutoCred, AutoEquity & CarPago AutoBanking", img: "img/work-autobanking.jpg" },
  { n: ".03", meta: "@alelo / 2025", title: "MeuAlelo Platform\n& RangoDS", img: "img/work-alelo.webp" },
  { n: ".04", meta: "@ucondo / 2024", title: "uCondo SaaS Platform", img: "img/work-ucondo.jpg" },
  { n: ".05", meta: "@bikeitau / 2026", title: "BikeItaú bikesharing app", img: "img/work-bikeitau.jpg" },
];

export const FAQ = [
  { q: "What do I do?", a: "I'm a product designer who also builds. I cover discovery, strategy, UX/UI, design systems and design-to-code." },
  { q: "What kinds of roles I’m open to?", a: "Lead, Staff or Senior Product Designer roles, especially with design systems or AI products. Remote or hybrid in São Paulo." },
  { q: "Do I take freelance or consulting work?", a: "Focused engagements such as UX audits or advisory, yes. Full product builds go through OMN1 Design." },
  { q: "What is the difference between me and OMN1 Design?", a: "This site is my own work and career. OMN1 is the studio I founded, with its own team and contracts." },
  { q: "Which industries I know best?", a: "Fintech, mobility, proptech and telecom. I'm open to new ones, and discovery is how I get up to speed." },
  { q: "Do I write code as a developer?", a: "Yes. I work with React, TypeScript and HTML/CSS, using Claude Code and MCP to connect design systems to production." },
  { q: "How do I use AI in my work?", a: "To speed up research synthesis, prototyping and design-to-code. Decisions and quality checks stay with people." },
  { q: "How do I measure success?", a: "With a metric agreed before design starts, such as activation, conversion, time on task or drop-off." },
  { q: "Can I work with international teams?", a: "Yes. I'm fluent in English (C1), native in Portuguese and based in São Paulo (UTC−3)." },
  { q: "How do we get started?", a: "Book a 30-minute call. Tell me the problem, the timeline and who's involved." },
];
