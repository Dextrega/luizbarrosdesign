// After `vite build`: prerender "/", "/work-itau", "/work-vicore" and "/work-autobanking" into static HTML (crawlers / LLMs without JS) and write SEO files.
// SITE_URL (env) is the canonical origin; switch it when the custom domain is live.
// VITE_CONTACT_EMAIL (env, optional) is added to the structured data / llms.txt when set.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { createServer } from "vite";

const SITE = (process.env.SITE_URL || "https://luizbarrosdesign.vercel.app").replace(/\/$/, "");
const MAIL = process.env.VITE_CONTACT_EMAIL || "";
const today = new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  const { render } = await vite.ssrLoadModule("/src/prerender.tsx");
  const content = await vite.ssrLoadModule("/src/content.ts");
  const template = readFileSync("dist/index.html", "utf8");
  // Preload the above-the-fold webfonts (hashed names, so discovered here): Geist (sans) and Source Serif 4 italic (typewriter word).
  const fonts = readdirSync("dist/assets").filter((f) => /^(geist-latin-wght-normal|source-serif-4-latin-400-italic)-.*\.woff2$/.test(f));
  if (fonts.length !== 2) throw new Error("expected 2 font files to preload, found " + fonts.length);
  const preloads = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`).join("\n    ");

  const person = {
    "@type": "Person", "@id": `${SITE}/#person`, name: "Luiz Barros", url: SITE,
    jobTitle: "Lead Product Designer & AI Engineer",
    description: "Brazilian product designer and AI design engineer with 12+ years in fintech, mobility, proptech and telecom. Founder of OMN1 Design.",
    image: `${SITE}/img/og.jpg`, ...(MAIL ? { email: `mailto:${MAIL}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
    sameAs: [content.LINKS.linkedin, content.LINKS.instagram],
    knowsAbout: ["Product design", "Design systems", "UX/UI design", "AI-assisted design", "Design-to-code", "Fintech", "Mobility", "Proptech"],
    knowsLanguage: ["en", "pt"],
    worksFor: { "@type": "Organization", name: "OMN1 Design" },
  };
  const pages = [
    {
      route: "/", file: "dist/index.html", path: "/",
      title: "Luiz Barros - Lead Product Designer & AI Engineer",
      desc: "Luiz Barros is a Lead Product Designer & AI Engineer in São Paulo. 12+ years turning complex journeys in fintech, mobility and proptech into simple, measurable products, from discovery to front-end.",
      ld: [
        { "@context": "https://schema.org", "@graph": [person, { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Luiz Barros", inLanguage: "en-US", publisher: { "@id": `${SITE}/#person` } }] },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: content.FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    },
    {
      route: "/work-itau", file: "dist/work-itau.html", path: "/work-itau",
      title: "BikeItaú & Ifood App - Luiz Barros",
      desc: content.ITAU.subtitle,
      ld: [{
        "@context": "https://schema.org", "@type": "CreativeWork", name: content.ITAU.title, url: `${SITE}/work-itau`, description: content.ITAU.subtitle,
        creator: { "@id": `${SITE}/#person` }, about: "Product design case study: app redesign, multi-brand design system, MFA fraud prevention and a gamified rebalancing program for Tembici's BikeItaú and iFood Pedal.",
        inLanguage: "en-US", isPartOf: { "@id": `${SITE}/#website` },
      }],
    },
    {
      route: "/work-vicore", file: "dist/work-vicore.html", path: "/work-vicore",
      title: "Vicore Telemedicine - Luiz Barros",
      desc: content.VICORE.subtitle,
      ld: [{
        "@context": "https://schema.org", "@type": "CreativeWork", name: content.VICORE.title, url: `${SITE}/work-vicore`, description: content.VICORE.subtitle,
        creator: { "@id": `${SITE}/#person` }, about: "Product design case study: B2C and B2B landing pages, a telemedicine and weight-loss app, a lean design system and growth design for Vicore.",
        inLanguage: "en-US", isPartOf: { "@id": `${SITE}/#website` },
      }],
    },
    {
      route: "/work-autobanking", file: "dist/work-autobanking.html", path: "/work-autobanking",
      title: "AutoBanking CaaS - Luiz Barros",
      desc: content.AUTOBANKING.subtitle,
      ld: [{
        "@context": "https://schema.org", "@type": "CreativeWork", name: content.AUTOBANKING.title, url: `${SITE}/work-autobanking`, description: content.AUTOBANKING.subtitle,
        creator: { "@id": `${SITE}/#person` }, about: "Product design case study: a multi-brand React design system, a phased credit simulation and automated KYC onboarding for AutoBanking's automotive Credit-as-a-Service platforms (AutoCred, CarPago and Floor Plan).",
        inLanguage: "en-US", isPartOf: { "@id": `${SITE}/#website` },
      }],
    },
  ];

  for (const pg of pages) {
    const url = SITE + (pg.path === "/" ? "/" : pg.path);
    const head = [
      `<meta name="description" content="${esc(pg.desc)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="${pg.route === "/" ? "website" : "article"}" />`,
      `<meta property="og:site_name" content="Luiz Barros" />`,
      `<meta property="og:title" content="${esc(pg.title)}" />`,
      `<meta property="og:description" content="${esc(pg.desc)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE}/img/og.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="640" />`,
      `<meta property="og:image:alt" content="Luiz Barros — Lead Product Designer & AI Engineer" />`,
      `<meta property="og:locale" content="en_US" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(pg.title)}" />`,
      `<meta name="twitter:description" content="${esc(pg.desc)}" />`,
      `<meta name="twitter:image" content="${SITE}/img/og.jpg" />`,
      ...pg.ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`),
    ].join("\n    ");
    const html = render(pg.route);
    const out = template
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(pg.title)}</title>`)
      .replace(/<meta name="description"[^>]*>\s*/, "")
      .replace("</head>", () => `  ${preloads}\n    ${head}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
    if (!out.includes(html.slice(0, 40))) throw new Error("prerender injection failed for " + pg.route);
    writeFileSync(pg.file, out);
    console.log(`prerendered ${pg.route} → ${pg.file} (${(html.length / 1024).toFixed(0)} kB)`);
  }

  writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
  writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((p) => `  <url><loc>${SITE}${p.path === "/" ? "/" : p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n") + `\n</urlset>\n`);
  const faq = content.FAQ.map((f) => `- ${f.q} ${f.a}`).join("\n");
  writeFileSync("dist/llms.txt", `# Luiz Barros\n\n> Lead Product Designer & AI Engineer based in São Paulo, Brazil (UTC-3). 12+ years designing digital products in fintech, mobility, proptech and telecom, with a focus on design systems and design-to-code. Founder of OMN1 Design, a design-led product and engineering studio.\n\n## Pages\n- [Portfolio](${SITE}/): intro, selected work, principles and FAQ\n- [BikeItaú & Ifood App case study](${SITE}/work-itau): app redesign, multi-brand design system, MFA fraud prevention and a gamified bike rebalancing program at Tembici\n- [Vicore Telemedicine case study](${SITE}/work-vicore): landing pages, telemedicine and weight-loss app, design system and growth design for a B2B2C healthtech\n- [AutoBanking CaaS case study](${SITE}/work-autobanking): multi-brand React design system, phased credit simulation and KYC onboarding for automotive Credit-as-a-Service (Qi Tech)\n\n## Contact\n${MAIL ? `- Email: ${MAIL}\n` : ""}- LinkedIn: ${content.LINKS.linkedin}\n- Book a 30-minute call: ${content.LINKS.bookCall}\n\n## FAQ\n${faq}\n`);
  for (const f of ["dist/work-itau.html", "dist/work-vicore.html", "dist/work-autobanking.html"]) if (!existsSync(f)) throw new Error("missing " + f);
} finally {
  await vite.close();
}
