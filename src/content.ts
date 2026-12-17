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
/** `to` = internal route of the case study page (only BikeItaú has one so far). */
export const WORK: { n: string; meta: string; title: string; img: string; to?: "/work-itau" }[] = [
  { n: ".01", meta: "@vicorebr / 2026", title: "Vicore Telemedicine & Weightloss", img: "img/work-vicore.jpg" },
  { n: ".02", meta: "@qitech / 2026", title: "AutoCred, AutoEquity & CarPago AutoBanking", img: "img/work-autobanking.jpg" },
  { n: ".03", meta: "@alelo / 2025", title: "MeuAlelo Platform\n& RangoDS", img: "img/work-alelo.webp" },
  { n: ".04", meta: "@ucondo / 2024", title: "uCondo SaaS Platform", img: "img/work-ucondo.jpg" },
  { n: ".05", meta: "@bikeitau / 2026", title: "BikeItaú bikesharing app", img: "img/work-bikeitau.jpg", to: "/work-itau" },
];

export const FAQ = [
  { q: "What do I do?", a: "I'm a product designer who also builds. I cover discovery, strategy, UX/UI, design systems and design-to-code." },
  { q: "What kinds of roles am I open to?", a: "Lead, Staff or Senior Product Designer roles, especially with design systems or AI products. Remote or hybrid in São Paulo." },
  { q: "Do I take freelance or consulting work?", a: "Focused engagements such as UX audits or advisory, yes. Full product builds go through OMN1 Design." },
  { q: "What is the difference between me and OMN1 Design?", a: "This site is my own work and career. OMN1 is the studio I founded, with its own team and contracts." },
  { q: "Which industries do I know best?", a: "Fintech, mobility, proptech and telecom. I'm open to new ones, and discovery is how I get up to speed." },
  { q: "Do I write code as a developer?", a: "Yes. I work with React, TypeScript and HTML/CSS, using Claude Code and MCP to connect design systems to production." },
  { q: "How do I use AI in my work?", a: "To speed up research synthesis, prototyping and design-to-code. Decisions and quality checks stay with people." },
  { q: "How do I measure success?", a: "With a metric agreed before design starts, such as activation, conversion, time on task or drop-off." },
  { q: "Can I work with international teams?", a: "Yes. I'm fluent in English (C1), native in Portuguese and based in São Paulo (UTC−3)." },
  { q: "How do we get started?", a: "Book a 30-minute call. Tell me the problem, the timeline and who's involved." },
];

/**
 * Case study: BikeItaú & iFood App (Figma 260:1635). Copy comes from the Figma frame.
 * MEDIA: drop the final file paths here (relative to /public, e.g. "media/itau-hero.webm" or "img/itau-01.jpg"); empty = grey placeholder.
 */
export const ITAU_MEDIA: Record<string, { src: string; alt?: string; poster?: string; ar?: string } | undefined> = {
  hero: { src: "media/itau/hero.jpg", ar: "2/1", alt: "Woman holding a smartphone with the BikeItaú app on the handlebars of a BikeItaú Sampa bike in a park" },
  img01: { src: "media/itau/img01.jpg", ar: "1760/800", alt: "Four smartphones showing the redesigned BikeItaú app: sign-in, splash, trip timer and station map" },
  img02: { src: "media/itau/img02.jpg", ar: "656/800", alt: "Front view of a BikeItaú Sampa bike with its orange tembici dashboard panel" },
  img03: { src: "media/itau/img03.jpg", ar: "656/800", alt: "Mão na Roda screens: points level, daily and weekly challenges, and rewards" },
  img04: { src: "media/itau/img04.jpg", ar: "1760/800", alt: "BikeItaú website on a laptop next to the app sign-in screen on a phone" },
  img05: { src: "media/itau/img05.jpg", ar: "2/1", alt: "Cyclist in an orange shirt shielding her eyes from the sun next to a row of tembici bikes" },
  img06: { src: "media/itau/img06.jpg", ar: "1600/1280", alt: "BikeItaú website designs: homepage hero, city cards and app download section" },
  img07: { src: "media/itau/img07.jpg", ar: "816/1280", alt: "BikeItaú website on mobile: hero, app download steps and station finder" },
  img08: { src: "media/itau/img08.jpg", ar: "1128/960", alt: "App redesign screens: sign-in, station details and return-station selection" },
  img09: { src: "media/itau/img09.jpg", ar: "1128/960", alt: "Registration screens: email and password validation and the personal information form" },
  img10: { src: "media/itau/img10.jpg", ar: "1128/960", alt: "Mão na Roda program screens: points level, daily challenge and opt-in dialog" },
  img11: { src: "media/itau/img11.jpg", ar: "1128/960", alt: "App map with a +50 points notification and station availability markers" },
};

export const ITAU = {
  slug: "work-itau",
  likeBase: 247,
  title: "BikeItaú & Ifood App",
  meta: "@Tembici  /  2018",
  subtitle: "How an app redesign, a multi-brand design system, and a gamification program helped scale Tembici’s micromobility services with greater safety and better bike availability.",
  context: [
    "I worked as a Senior Product Designer across multiple squads at tembici, working on the BikeItaú and iFood Pedal products. I led the design work for the app redesign (Android and iOS), helped create the tembici Design System, designed enhanced fraud prevention with MFA authentication, and led the discovery for the Mão na Roda station rebalancing program.",
    "The BikeItaú app served hundreds of thousands of users* across several cities, but it had visual inconsistencies, legacy flows, and a fragmented codebase. At the same time, operations faced two critical issues: an increase in registration fraud and an uneven distribution of bicycles across stations.",
  ],
  scope: [
    ["App redesign (Android and iOS)", "Facelift to align the app with the brand identity, incorporating standards from the design system and the new monolithic development architecture"],
    ["Kickoff of the tembici Design System", "Multi-brand foundation to provide scalability, consistency, and adaptability for new features"],
    ["MFA Authentication (SafetyMails + Truora)", "Enhanced fraud prevention: real-time email validation (blocking temporary, duplicate, and fake email addresses) and a second factor through bureau data checks"],
    ["Rebalancing + Mão na Roda", "Encourage users to return bikes to stations with low availability through gamification (points, challenges, and coupons from benefits partners)"],
  ] as const,
  whatIf: { lead: "Transforming mobility in the country’s busiest city into something ", em: "simple, easy, and enjoyable." },
  challenge: [
    "Map the end-to-end operation using a consumer journey map and service blueprint",
    "Create personas based on quantitative data and interviews",
    "Give the entire application a facelift",
    "Create the multi-brand Design System and shared repositories",
    "Work with engineering to define a monolithic architecture focused on scalability, data analysis, and performance",
    "Increase security and fight fraud without adding friction to registration",
    "Rework the acquisition, onboarding, and recovery journeys",
    "Create the rebalancing program journey",
    "Redesign the unlocking and route UX",
    "Conduct product discovery for Mão na Roda and iFood Pedal",
  ],
  tools: "Figma, Maze, Hotjar, DBeaver, Power BI, Google Analytics, Jira, Asana, Google Meet, Storybook, zeroheight.",
  activities: "Android and iOS apps, Landing Page, Design System, Usability Testing, Personas, Design Studio, Consumer Journey Map, Service Blueprint, Product Discovery, Data Analysis.",
  insights: [
    { icon: "unlock", title: "Unlocking was the biggest pain point", text: "~1 in every 5 rental attempts failed or had to be repeated, and users did not understand what was happening on the screen." },
    { icon: "parking", title: "Availability anxiety drove behavior", text: "Users avoided “risky” stations because they feared they would not find an open dock to return a bike or a bike to rent." },
    { icon: "shield", title: "Fraud was concentrated in registration", text: "A significant share of suspicious new accounts (~9%) used disposable or duplicate email addresses to exploit promotions and free first rides." },
    { icon: "question", title: "Users did not know why they should return bikes to a different station", text: "Without an explanation, the rebalancing request felt like an imposition rather than a benefit." },
    { icon: "gift", title: "Tangible rewards outperformed abstract ones", text: "In testing, coupons from partners generated more interest than points without a clear purpose." },
  ] as const,
  insightsNote: "Combining interviews (n = 18*), data analysis (DBeaver + Power BI), Hotjar recordings, and Maze tests.",
  solutionTitle: "From design to solution",
    kpis: [
    { title: "App redesign and unlocking UX", text: "Unlocking was where most rentals failed. I redesigned the unlock and route flow so people can tell what the app is doing at every step, and tracked how many get a bike on the first attempt.", media: "img08", from: 79, to: 89, unit: "%", label: "Task Success Rate", badge: "+12.7%", caption: "Unlocking on the 1st attempt." },
    { title: "Acquisition, onboarding, and recovery", text: "Registration was rebuilt to fight fraud without adding friction: real-time email validation and a second factor through bureau data checks, inside clearer acquisition, onboarding, and recovery journeys.", media: "img09", from: 31, to: 35, unit: "%", label: "Conversion Rate", badge: "+12.9%", caption: "Acquisition funnel—from the start of registration to successful purchase." },
    { title: "Rebalancing and the Mão na Roda Program", text: "A gamified program with points, challenges, and coupons from benefits partners invites users to return bikes to stations with low availability. The metric shows how many users opted in.", media: "img10", from: 0, to: 11, unit: "%", label: "Opt-in / Adoption Rate", badge: "+11 p.p.", caption: "Users who opted into the program." },
    { title: "Product and operational results", text: "With the new flows and the rebalancing program working together, bikes became easier to find where they are needed most. Availability is measured at critical stations during peak hours.", media: "img11", from: 68, to: 77, unit: "%", label: "Availability", badge: "+13.2%", caption: "Critical stations during peak hours (7:00 to 10:00 and 17:00 to 20:00)." },
  ] as const,
  rating: { title: "Does this work\ndeserve a like?", text: "Let me know if you truly enjoyed my work, and if it makes sense, let’s schedule a quick chat." },
};
