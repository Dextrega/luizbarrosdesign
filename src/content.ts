/** All site copy (en-US). Figma is the source of truth; FAQ answers come from the content doc (answers 2 and 3 are still unconfirmed). */

export const SPLASH_MS = 1200; // total splash time (first visit of a session only)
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
export const WORK: { n: string; meta: string; title: string; img: string; to?: "/work-itau" | "/work-vicore" | "/work-autobanking" }[] = [
  { n: ".01", meta: "@vicorebr / 2026", title: "Vicore Telemedicine & Weightloss", img: "img/work-vicore.jpg", to: "/work-vicore" },
  { n: ".02", meta: "@qitech / 2026", title: "AutoCred, AutoEquity & CarPago AutoBanking", img: "img/work-autobanking.webp", to: "/work-autobanking" },
  { n: ".03", meta: "@alelo / 2025", title: "MeuAlelo Platform\n& RangoDS", img: "img/work-alelo.webp" },
  { n: ".04", meta: "@ucondo / 2024", title: "uCondo SaaS Platform", img: "img/work-ucondo.webp" },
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

export type InsightIcon = "unlock" | "parking" | "shield" | "question" | "gift" | "users" | "messages" | "search" | "whatsapp" | "messageX" | "letterText" | "fileChart" | "car" | "pencilRuler";
/** Context paragraph: plain text, or a bold-labelled line ("AutoCred: …"). */
export type ContextItem = string | { label: string; text: string };
export interface CaseStudy {
  slug: string; likeBase: number; title: string; meta: string; subtitle: string;
  context: readonly ContextItem[]; scope: readonly (readonly [string, string])[];
  whatIf: { lead: string; em: string; tail?: string };
  challenge: readonly string[]; tools: string; activities: string;
  insights: readonly { icon: InsightIcon; title: string; text: string }[]; insightsNote: string;
  /** Optional second gallery (Block03 of the Vicore frame): headline, supporting lines and the img08–img11 slots. */
  gallery2?: { title: string; lines: readonly string[] };
  solutionTitle: string;
  kpis: readonly { title: string; text: string; media: string; from: number; to: number; unit: string; dec?: number; label: string; badge: string; caption: string }[];
  rating: { title: string; text: string };
  /** AutoBanking layout (Figma 309:1482): `wide` = third gallery row, `block05` = the centred image, `grid` = 2×2 block, `strip` = 328/880 rows (560 high). */
  extra?: { wide: string; block05: string; grid: readonly string[]; strip: readonly string[] };
}

export const ITAU: CaseStudy = {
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
  ],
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
  ],
  insightsNote: "Combining interviews (n = 18*), data analysis (DBeaver + Power BI), Hotjar recordings, and Maze tests.",
  solutionTitle: "From design to solution",
    kpis: [
    { title: "App redesign and unlocking UX", text: "Unlocking was where most rentals failed. I redesigned the unlock and route flow so people can tell what the app is doing at every step, and tracked how many get a bike on the first attempt.", media: "img08", from: 79, to: 89, unit: "%", label: "Task Success Rate", badge: "+12.7%", caption: "Unlocking on the 1st attempt." },
    { title: "Acquisition, onboarding, and recovery", text: "Registration was rebuilt to fight fraud without adding friction: real-time email validation and a second factor through bureau data checks, inside clearer acquisition, onboarding, and recovery journeys.", media: "img09", from: 31, to: 35, unit: "%", label: "Conversion Rate", badge: "+12.9%", caption: "Acquisition funnel—from the start of registration to successful purchase." },
    { title: "Rebalancing and the Mão na Roda Program", text: "A gamified program with points, challenges, and coupons from benefits partners invites users to return bikes to stations with low availability. The metric shows how many users opted in.", media: "img10", from: 0, to: 11, unit: "%", label: "Opt-in / Adoption Rate", badge: "+11 p.p.", caption: "Users who opted into the program." },
    { title: "Product and operational results", text: "With the new flows and the rebalancing program working together, bikes became easier to find where they are needed most. Availability is measured at critical stations during peak hours.", media: "img11", from: 68, to: 77, unit: "%", label: "Availability", badge: "+13.2%", caption: "Critical stations during peak hours (7:00 to 10:00 and 17:00 to 20:00)." },
  ],
  rating: { title: "Does this work\ndeserve a like?", text: "Let me know if you truly enjoyed my work, and if it makes sense, let’s schedule a quick chat." },
};

/** Case study: Vicore Telemedicine (Figma 299:1039). Copy follows the Figma frame; KPI paragraphs are written for the page. */
export const VICORE_MEDIA: typeof ITAU_MEDIA = {
  hero: { src: "media/vicore/hero.jpg", ar: "2/1", alt: "Man in a green T-shirt sitting in a gym holding a smartphone, wearing wireless earbuds" },
  img01: { src: "media/vicore/img01.jpg", ar: "1760/800", alt: "Vicore screening questionnaire and patient dashboard floating above a laptop showing the sign-in screen" },
  img02: { src: "media/vicore/img02.jpg", ar: "656/800", alt: "Woman laughing while looking at her phone, sitting on stone steps in a sunlit square" },
  img03: { src: "media/vicore/img03.jpg", ar: "656/800", alt: "Vicore app dashboard on a phone showing the patient profile, weight chart and treatment journey" },
  img04: { src: "media/vicore/img04.jpg", ar: "1808/856", alt: "Vicore dashboard with the appointment scheduling dialog open on a day and time grid" },
  img05: { src: "media/vicore/img05.jpg", ar: "2/1", alt: "Woman taking notes on a sofa next to a laptop showing the Vicore dashboard" },
  img06: { src: "media/vicore/img06.jpg", ar: "1600/1280", alt: "Vicore landing pages: telemedicine for companies, hero with a doctor on a call and benefits section" },
  img07: { src: "media/vicore/img07.jpg", ar: "816/1280", alt: "WhatsApp conversation with Vivian, Vicore’s virtual assistant, asking the patient to accept the terms" },
  img08: { src: "media/vicore/img08.jpg", ar: "2448/1120", alt: "Three phones on a wooden table showing Vicore sign-up, dashboard and medication preference screens" },
  img09: { src: "media/vicore/img09.jpg", ar: "1208/960", alt: "Screening question about previous surgeries with a checked “none of the options” answer" },
  img10: { src: "media/vicore/img10.jpg", ar: "1208/960", alt: "Vicore onboarding screens: eligibility check, personal details and medication preference" },
  img11: { src: "media/vicore/img11.jpg", ar: "2448/1120", alt: "Vicore nutrition area with recipe cards, meal tabs and a panel about common eating mistakes" },
  img12: { src: "media/vicore/img12.jpg", ar: "1128/960", alt: "Vicore B2B landing page with the headline “Telemedicine for your company”" },
  img13: { src: "media/vicore/img13.jpg", ar: "1128/960", alt: "Vicore patient dashboard with active treatment, responsible doctor, treatment journey and lab exams" },
  img14: { src: "media/vicore/img14.jpg", ar: "1128/960", alt: "WhatsApp rating flow and in-app appointment rating sheet" },
  img15: { src: "media/vicore/img15.jpg", ar: "1128/960", alt: "Scheduling dialog with appointment notifications and a link to join the teleconsultation" },
};

export const VICORE: CaseStudy = {
  slug: "work-vicore",
  likeBase: 247,
  title: "Vicore Telemedicine",
  meta: "@Vicorebr  /  2026",
  subtitle: "How lean landing pages, apps, and a tightly integrated design system helped Vicore scale access to telemedicine for companies and patients, with higher screening conversion and stronger follow-up adherence.",
  context: [
    "I worked as Lead Product Designer across Vicore’s products and subproducts. Vicore is a telemedicine company that offers a complete journey encompassing screening, specialized care, prescriptions, and medical follow-up. Its initial focus is on weight-loss services (Weightloss) and teleconsultations, with growing integration with other services.",
    "The business model is B2B2C: Vicore sells to companies, which provide access to beneficiaries, while also serving patients directly. This required designing for three audiences simultaneously: decision-makers (HR/finance), beneficiaries, and patients. My role covered craft (building), design ops (maintenance), and growth (optimization), in direct collaboration with engineering, operations, and business.",
  ],
  scope: [
    ["Vicore B2C and B2B landing pages", "Separate pages for each audience, with trust signals above the fold, tailored language and CTAs, focused on screening conversion and lead generation."],
    ["Vicore Weightloss and Telemedicine App", "Android apps with step-by-step screening, scheduling, prescriptions, and a timeline of next steps for patients and beneficiaries."],
    ["Vicore Design System", "A lean, token-driven foundation versioned alongside the code to provide consistency and speed with a team of only four people."],
    ["Data Analysis and Growth Design", "Cross-referencing interviews, usability tests, funnels, and replays to identify drop-off points and prioritize improvements. A recurring cycle of hypotheses, experiments, and analysis focused on screening, activation, and retention, aligned with business OKRs and KPIs."],
  ],
  whatIf: { lead: "What if I told you that you no longer have to go through the weight-loss process alone? ", em: "And it’s all 100% online." },
  challenge: [
    "Take direct responsibility for digital product development",
    "Define and track key performance indicators (OKRs & KPIs)",
    "Test the experience and identify improvements to the user journey",
    "Reduce drop-off during clinical screening without compromising the quality of the information collected",
    "Build trust in a sensitive healthcare service before payment",
    "Make complex UI decisions to improve usability, interface design, and accessibility",
    "Implement the Design System in a repository shared with engineering",
    "Support strategic planning and product team management",
    "Align deliverables with engineering, operations, and business",
  ],
  tools: "Figma, PostHog, Google Analytics, Jira, Notion, Google Meet, Slack, Claude Design, ChatGPT, WhatsApp Flow.",
  activities: "Android App, Landing Pages, Design System, user interviews, usability testing, personas, Design Studio, Consumer Journey Map, Service Blueprint, Product Discovery, Data Analysis, OKRs & KPI Review.",
  insights: [
    { icon: "users", title: "The lengthy screening process was the biggest drop-off point", text: "~4 out of 10* users dropped off during the clinical questions without understanding why each piece of information was needed." },
    { icon: "messages", title: "Trust came before conversion", text: "Skepticism was high for Weightloss. Users wanted to see who the doctor was, how prescriptions worked, and how much it cost before getting started." },
    { icon: "search", title: "B2B decision-makers and beneficiaries had different questions", text: "HR wanted clarity on cost and adoption. Beneficiaries simply wanted to know whether they were eligible and how to use the service." },
    { icon: "whatsapp", title: "WhatsApp was the natural follow-up channel", text: "Patients responded faster there than in the app. App login and notifications created friction when they returned." },
  ],
  insightsNote: "Combining interviews (n = 14*), funnels and session replays in PostHog, Google Analytics data, and usability testing.",
  gallery2: {
    title: "From initial screening to the specialist. From check-in to dietary routine. From weight loss to a dream fulfilled.",
    lines: ["You have the same doctor throughout your journey, with an individualized care plan and ongoing monitoring,", "tailored to your progress."],
  },
  solutionTitle: "From design to solution",
  kpis: [
    { title: "Landing pages (Weightloss and Business)", text: "Separate pages for companies and patients put trust signals above the fold and speak each audience’s language. The metric shows how many visitors start the screening.", media: "img12", from: 6.2, to: 8.1, unit: "%", dec: 1, label: "Conversion Rate", badge: "+30.6%", caption: "Visit → screening started." },
    { title: "Screening and app", text: "A step-by-step screening explains why each question is asked, and the app brings scheduling, prescriptions, and next steps into one timeline. No-show tracks appointments that were booked but never took place.", media: "img13", from: 22, to: 13, unit: "%", label: "No-show", badge: "-41%", caption: "Scheduled appointments not completed." },
    { title: "Retention and satisfaction", text: "WhatsApp follow-ups and a clearer care timeline keep patients engaged after the first consultation. Retention at day 30 shows how many are still receiving ongoing care.", media: "img14", from: 52, to: 64, unit: "%", label: "Retention D30", badge: "+23%", caption: "Patients receiving ongoing care." },
    { title: "Design System and Operations", text: "A lean, token-driven Design System versioned alongside the code cut visual rework between design and engineering. Defect density counts the interface bugs reported in each sprint.", media: "img15", from: 22, to: 7, unit: "", label: "UI Defect Density", badge: "-68%", caption: "Interface bugs reported per sprint." },
  ],
  rating: { title: "Does this work\ndeserve a like?", text: "Let me know if you truly enjoyed my work, and if it makes sense, let’s schedule a quick chat." },
};

/** Case study: AutoBanking CaaS (Figma 309:1482). Copy follows the Figma frame; KPI paragraphs are written for the page. */
export const AUTOBANKING_MEDIA: typeof ITAU_MEDIA = {
  hero: { src: "media/autobanking/hero.jpg", ar: "2/1", alt: "Dealership meeting: a salesperson takes notes next to a laptop showing the purple AutoBanking dashboard while two customers listen" },
  img01: { src: "media/autobanking/img01.jpg", ar: "1760/800", alt: "Three phones showing the AutoBanking collections app: installment list, payment details and PIX payment code" },
  img02: { src: "media/autobanking/img02.jpg", ar: "656/800", alt: "AutoBanking credit simulation on a laptop: step list and installment options with a Select button" },
  img03: { src: "media/autobanking/img03.jpg", ar: "656/800", alt: "SmartPOS payment terminal showing the simulator with a sale value keypad" },
  img04: { src: "media/autobanking/img04.jpg", ar: "1808/856", alt: "AutoBanking new simulation screen with vehicle value, down payment slider and simulation summary" },
  img05: { src: "media/autobanking/img05.jpg", ar: "2448/800", alt: "Tilted grid of AutoBanking and CarPago screens: financing data form, summary dashboard and contracts list" },
  img06: { src: "media/autobanking/img06.jpg", ar: "1600/800", alt: "Man typing on a laptop inside a car, with the AutoBanking dashboard showing contract distribution and portfolio behavior" },
  img07: { src: "media/autobanking/img07.jpg", ar: "1208/960", alt: "AutoBanking collections portal with an installment list and a payment slip dialog with QR code" },
  img08: { src: "media/autobanking/img08.jpg", ar: "1208/960", alt: "AutoBanking simulations list with the “How do you want to simulate?” dialog and a proposal summary" },
  img09: { src: "media/autobanking/img09.jpg", ar: "1208/960", alt: "CarPago white-label portal: new collateral screen and summary dashboard in the brown brand theme" },
  img10: { src: "media/autobanking/img10.jpg", ar: "1208/960", alt: "White-label sign-in and dashboard themed for a partner, built on the same codebase" },
  img11: { src: "media/autobanking/img11.jpg", ar: "656/1120", alt: "Appraiser side panel with name, ID, birth date, email, mobile and politically exposed person fields" },
  img12: { src: "media/autobanking/img12.jpg", ar: "1760/1120", alt: "Simulation summary panel with identification and vehicle cards" },
  img13: { src: "media/autobanking/img13.jpg", ar: "1760/1120", alt: "New simulation settings menu with toggles for values, return, autofill and created simulations" },
  img14: { src: "media/autobanking/img14.jpg", ar: "656/1120", alt: "Appraisers card with the appraiser’s details and an “Add new” dashed button" },
  img15: { src: "media/autobanking/img15.jpg", ar: "1128/960", alt: "Vehicle data step of the simulation with plate, brand, model and year fields, some autofilled" },
  img16: { src: "media/autobanking/img16.jpg", ar: "1128/960", alt: "CarPago company registration with a step list and the bank details form" },
  img17: { src: "media/autobanking/img17.jpg", ar: "1128/960", alt: "Design system components in context: vehicle form, simulation summary and down payment slider" },
  img18: { src: "media/autobanking/img18.jpg", ar: "1128/960", alt: "Experience rating dialog with five stars, a comment field and Rate button over the installment options" },
};

export const AUTOBANKING: CaseStudy = {
  slug: "work-autobanking",
  likeBase: 247,
  title: "AutoBanking CaaS",
  meta: "@qitech  /  2025",
  subtitle: "How consolidating platforms into a multi-brand React design system, implementing a phased credit simulation, and automating KYC onboarding accelerated AutoBanking’s automotive lending operations (CaaS) for dealers and white-label partners.",
  context: [
    "I worked as Lead Product Designer at AutoBanking, a B2B Credit-as-a-Service (CaaS) fintech for the automotive industry. I led the design of three product areas:",
    { label: "AutoCred", text: "Automotive financing for customers looking to purchase a vehicle." },
    { label: "CarPago", text: "Credit secured by a vehicle, designed for customers who already own a vehicle outright and wish to obtain credit by using that asset as collateral." },
    { label: "FloorPlan", text: "Floor plan financing for pre-owned vehicles, designed for dealers who need to acquire inventory." },
    "The operation serves dealerships and dealers that offer credit to their customers. The core journey covers dealer onboarding, financing option simulation, proposal execution, and real-time disbursement tracking.",
  ],
  scope: [
    ["Platforms\nWeb CaaS", "AutoCred and CarPago: credit simulation, proposal creation, and tracking for dealers at partner companies."],
    ["App\nSmartPOS", "SmartPOS merchant acquiring app for dealership merchants."],
    ["Design System\nmulti-brand", "A single library serving all products and white-label partners."],
    ["Enhancement\nSimulation 2.0", "Phased walkthrough + checkout preview of credit terms."],
    ["Product\nDiscovery", "Product Discovery for Floor Plan and Auto Equity, including operational workflow mapping."],
  ],
  whatIf: { lead: "", em: "The entire credit infrastructure", tail: ", from origination and disbursement to the assignment of credit rights." },
  challenge: [
    "Migrate and consolidate the Angular platform into the React-based AutoBanking Design System, serving all products consistently.",
    "Work as the sole Product Designer, with autonomy and a steady cadence, on a team composed primarily of Engineering, Sales, and Finance.",
    "Acquisition by Qi Tech: integrate infrastructure and API requirements without losing the AutoBanking brand identity.",
    "Implement security and architecture with KYC validation and bureau checks for real-time autofill and credential validation.",
    "Reduce friction in the credit simulation without sacrificing the data required for analysis.",
    "Support multiple white-label partners from a single codebase.",
    "Map the end-to-end operational workflow (retailer, Sales, Finance) to make disbursements traceable.",
    "Conduct discovery for Floor Plan and Auto Equity, credit products with rules and target audiences distinct from CDC.",
  ],
  tools: "Figma, PostHog, Jira, Notion, Google Meet, Slack, Claude Design.",
  activities: "Android Apps, Landing Page, Design System, interviews and usability testing, Personas, Design Studio, Consumer Journey Map, Service Blueprint, Product Discovery, Data Analysis, OKRs & KPI Review.",
  insights: [
    { icon: "messages", title: "The simulation happens at the sales counter, not at the underwriting desk", text: "Retailers simulate with the customer present; dense, jargon-heavy screens caused abandonment." },
    { icon: "messageX", title: "Rejection without an explanation creates distrust", text: "Unexplained denials sent retailers to competitors; knowing what to adjust mattered more than approval." },
    { icon: "letterText", title: "Data entry rework was the biggest hidden cost", text: "Data already in bureaus was retyped by hand, causing errors and rework across teams." },
    { icon: "fileChart", title: "Finance tracks disbursements but lacked visibility into operations", text: "About 4 in 10* support inquiries asked for application status." },
    { icon: "car", title: "Floor Plan requires an inventory view, not an application view", text: "Managers think in vehicles, due dates and available credit." },
    { icon: "pencilRuler", title: "White-label solutions cannot look like a “third-party product”", text: "Partners accepted the standard flow but needed their own visual identity at no extra cost." },
  ],
  insightsNote: "Combining interviews (n = 14*), funnels and session replays in PostHog, Google Analytics data, and usability testing.",
  solutionTitle: "From design to solution",
  kpis: [
    { title: "AutoCred Simulation (walkthrough + checkout preview)", text: "The simulation became a phased walkthrough with a checkout preview of the credit terms, asking only for the data the analysis needs at each step. The metric shows how many people abandon the form before reaching the conditions.", media: "img15", from: 41, to: 26, unit: "%", label: "Drop-off Rate", badge: "-37%", caption: "Abandonment in the simulation form." },
    { title: "Retailer onboarding and security", text: "KYC validation and bureau checks autofill data and validate credentials in real time, replacing manual typing. The metric tracks registrations flagged for inconsistencies or suspected fraud.", media: "img16", from: 3.4, to: 0.9, unit: "%", dec: 1, label: "Fraud / Inconsistency Rate", badge: "-74%", caption: "Registrations with inconsistencies or suspected fraud." },
    { title: "Design System Design-to-Code", text: "Migrating the Angular platform to a multi-brand React design system lets every product and white-label partner ship from the same components. Adoption counts the screens built with them.", media: "img17", from: 0, to: 78, unit: "%", label: "DS Adoption Rate", badge: "+78 p.p.", caption: "Screens built with design system components." },
    { title: "Operations and Satisfaction", text: "Mapping the operational workflow made disbursements traceable, so retailers can follow each proposal without contacting Support. The index tracks status inquiries against a baseline of 100.", media: "img18", from: 100, to: 55, unit: "", label: "Support Contact Rate", badge: "-45%", caption: "Support contacts about proposal status (base 100)." },
  ],
  rating: { title: "Does this work\ndeserve a like?", text: "Let me know if you truly enjoyed my work, and if it makes sense, let’s schedule a quick chat." },
  extra: { wide: "img05", block05: "img06", grid: ["img07", "img08", "img09", "img10"], strip: ["img11", "img12", "img13", "img14"] },
};
