// Generates every page. Run: node tools/build.mjs   (output goes next to this tools folder)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://mahfoudhconsult.netlify.app";
const EMAIL = "mahfoudhdigital006@gmail.com";
const WA = "https://wa.me/qr/I7T7C37PKJVEA1";
const GITHUB = "https://github.com/mahfoudhconsult09-ship-it";
const SUBSTACK = "https://amordelectus.substack.com";
const X = "https://x.com/mahfdh210087/";
const stores = JSON.parse(fs.readFileSync(path.join(ROOT, "data/stores.json"), "utf8"));
const testi = JSON.parse(fs.readFileSync(path.join(ROOT, "data/testimonials.json"), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const logo = `<svg viewBox="0 0 34 34" aria-hidden="true" focusable="false"><path d="M17 3l14 6-14 6L3 9z" fill="#3358FF"/><path d="M3 15l14 6 14-6" fill="none" stroke="#0A0F1C" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 21l14 6 14-6" fill="none" stroke="#F85902" stroke-width="2.4" stroke-linejoin="round"/></svg>`;

/* plate artwork: simple line drawings, one per layer */
const art = {
  interface: `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#3358FF" stroke-width="1.8"><rect x="10" y="16" width="80" height="62" rx="6"/><path d="M10 30h80"/><circle cx="19" cy="23" r="2"/><circle cx="27" cy="23" r="2"/><rect x="18" y="38" width="36" height="8" rx="2"/><rect x="18" y="52" width="24" height="18" rx="2"/><rect x="48" y="52" width="34" height="18" rx="2"/></g></svg>`,
  products: `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#3358FF" stroke-width="1.8"><rect x="12" y="14" width="34" height="34" rx="5"/><rect x="54" y="14" width="34" height="34" rx="5"/><rect x="12" y="54" width="34" height="34" rx="5"/><rect x="54" y="54" width="34" height="34" rx="5"/></g><path d="M62 70l8 8 12-16" fill="none" stroke="#F85902" stroke-width="3" stroke-linecap="round"/></svg>`,
  agents: `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#3358FF" stroke-width="1.8"><path d="M20 50L50 22L80 50L50 78Z"/><path d="M20 50h60M50 22v56"/></g><g fill="#fff" stroke="#3358FF" stroke-width="1.8"><circle cx="20" cy="50" r="6"/><circle cx="80" cy="50" r="6"/><circle cx="50" cy="22" r="6"/><circle cx="50" cy="78" r="6"/></g><circle cx="50" cy="50" r="8" fill="#F85902"/></svg>`,
  growth: `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#3358FF" stroke-width="1.8"><rect x="14" y="56" width="14" height="28" rx="2"/><rect x="36" y="44" width="14" height="40" rx="2"/><rect x="58" y="30" width="14" height="54" rx="2"/></g><path d="M12 48L40 34 62 20 88 12" fill="none" stroke="#F85902" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
const LAYERS = [
  ["interface", "Interface", "the interface people see first", ["Fast, responsive websites and stores on Shopify, WordPress, or hand-coded HTML, CSS and JavaScript", "Scroll-based 3D sections, including this site, built without a framework", "Accessible by default, with a reduced-motion version for visitors who prefer less movement"]],
  ["products", "Products", "focused tools that solve one problem", ["Six built to date, five live, from order tracking to a Qur'an reading application", "Each shipped end to end: data model, sign-in, publishing, then refined after real use", "Every product has a working link you can open today"]],
  ["agents", "Agents and AI", "AI tools that complete a defined task", ["A chat assistant on this site answers questions about my work", "PolyLean turns market odds into a Yes, No or Skip recommendation. The audit tool scores a website", "Currently studying machine learning alongside my degree"]],
  ["growth", "Growth", "search and marketing that connect products to buyers", ["Pinterest catalog and tag setup. Google Merchant Center feeds with complete product identifiers", "Search Console reviews, technical SEO, and Klaviyo email flows", "Tracking set up first, so every channel can be measured from the start"]]
];
function stackHtml(n = 4, chips = false) {
  const keys = ["interface", "products", "agents", "growth"], tags = ["Interface", "Products", "Agents", "Growth"];
  let h = `<div class="stack"><i class="beam b1"></i><i class="beam b2"></i><i class="beam b3"></i><i class="beam b4"></i>`;
  for (let i = 0; i < n; i++) h += `<div class="plate${i === n - 1 ? " hot" : ""}" style="--i:${i}"><span class="drop"></span>${art[keys[i % 4]]}<span class="tag">${tags[i % 4]}</span></div>`;
  h += `</div>`;
  if (chips) h += ["Pinterest feed", "Merchant Center", "Voice agent", "Search Console", "Klaviyo flow"].map((c, i) => `<span class="chip3d c${i + 1}"><i></i>${c}</span>`).join("");
  return h;
}
const NAV = [["index.html", "Home"], ["work.html", "Work"], ["services.html", "Services"], ["about.html", "About"], ["audit.html", "Free Audit"], ["contact.html", "Contact"]];
// desktop navigation: Work and Services open dropdowns that jump to sections on those pages
const DD = [
  ["index.html", "Home", null],
  ["work.html", "Work", [["work.html#products", "Projects"], ["work.html#stores", "Client stores"]]],
  ["services.html", "Services", [["services.html#s0", "Website development"], ["services.html#s1", "E-commerce"], ["services.html#s2", "SEO and search"], ["services.html#s3", "Google Merchant Center"], ["services.html#s4", "Pinterest marketing"], ["services.html#s5", "Email with Klaviyo"], ["services.html#agents", "AI tools and automation"], ["services.html#s7", "Graphic design and video"]]],
  ["about.html", "About", null], ["audit.html", "Free Audit", null], ["contact.html", "Contact", null]
];

function head(file, title, desc, extra = "") {
  const url = SITE + "/" + (file === "index.html" ? "" : file);
  // a title starting with "!" is used exactly as written
  const full = title.startsWith("!") ? title.slice(1) : title + " | Mahfoudh Musa";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Mahfoudh Musa">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#EDF0F6">
<link rel="icon" type="image/png" sizes="32x32" href="assets/logo/favicon-32.png">
<link rel="apple-touch-icon" href="assets/logo/apple-touch-icon.png">
<link rel="preload" href="fonts/bricolage-grotesque-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>(function(){var d=document.documentElement;d.classList.add("js");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("motion")})()</script>
<link rel="stylesheet" href="css/site.css">
${extra}</head>`;
}
function header(file) {
  const links = DD.map(([h, t, sub]) => {
    const cur = h === file ? ' aria-current="page"' : "";
    if (!sub) return `<a href="${h}"${cur}>${t}</a>`;
    return `<div class="dd"><a href="${h}"${cur} aria-haspopup="true">${t}</a><div class="dd-menu">${sub.map(([u, s]) => `<a href="${u}">${s}</a>`).join("")}</div></div>`;
  }).join("");
  const mlinks = NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("");
  return `<body>
<a class="skip" href="#main">Skip to content</a>
<div class="floor" aria-hidden="true"></div>
<header class="top">
  <div class="wrap row">
    <a class="brand" href="index.html" aria-label="Mahfoudh Musa, home">${logo}<span>Mahfoudh Musa</span></a>
    <nav class="nav" aria-label="Main">${links}</nav>
    <a class="btn sm" href="contact.html">Let's Talk</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mpanel">Menu</button>
  </div>
  <div class="wrap"><nav class="mpanel" id="mpanel" aria-label="Mobile">${mlinks}<a href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp</a></nav></div>
  <div class="progress" aria-hidden="true"><i id="progress-bar"></i></div>
</header>
<main id="main">`;
}
function footer(scripts = "") {
  return `</main>
<footer><div class="wrap">
  <div class="fcols">
    <div><a class="brand" href="index.html">${logo}<span>Mahfoudh Musa</span></a><p style="margin-top:12px;color:var(--mute);max-width:36ch">Computer Science · Digital Products · Creative Technology. Building, learning and creating across technology and design.</p></div>
    <div><h2>Explore</h2><ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
    <div><h2>Connect</h2><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li><li><a href="${GITHUB}" target="_blank" rel="noopener noreferrer">GitHub</a></li><li><a href="${SUBSTACK}" target="_blank" rel="noopener noreferrer">Substack</a></li><li><a href="${X}" target="_blank" rel="noopener noreferrer">X</a></li></ul></div>
    <div><h2>Location</h2><ul><li>Abuja, Nigeria.</li><li>Available for remote collaborations.</li></ul></div>
  </div>
  <div class="fbot"><span>&copy; 2026 Mahfoudh Musa. All rights reserved.</span><span><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a></span></div>
</div></footer>
<button id="to-top" class="to-top" type="button" aria-label="Back to top"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
<script src="js/site.js" defer></script>
<button id="chat-open" class="chat-open" type="button" aria-expanded="false" aria-controls="chat-panel">Chat with me</button>
<section id="chat-panel" class="chat-panel" aria-label="Site chat" hidden>
  <header class="chat-head"><b>Ask about my work</b><button id="chat-close" type="button" aria-label="Close chat">&times;</button></header>
  <div id="chat-log" class="chat-log" aria-live="polite"></div>
  <form id="chat-form" class="chat-form"><label class="sr" for="chat-input">Your question</label><input id="chat-input" type="text" maxlength="600" autocomplete="off" placeholder="Type your question"><button id="chat-send" type="submit">Send</button></form>
</section>
<script src="js/chat.js" defer></script>

<script src="js/lenis.min.js" defer></script>
<script src="js/fx.js" defer></script>
${scripts}
</body>
</html>
`;
}
const phead = (kick, h1, lead) => `<section class="phead"><div class="wrap">
  <div class="hero-copy"><span class="mono">${kick}</span><h1 style="font-size:clamp(2.2rem,6vw,4.2rem)">${h1}</h1><p class="lead" style="color:var(--mute);font-size:1.15rem;max-width:56ch">${lead}</p></div>
  <div class="scene" data-stack aria-hidden="true">${stackHtml(4)}</div>
</div></section>`;
const cta = (h, p) => `<section class="blk"><div class="wrap plane"><div class="cta-band"><h2>${h}</h2><p>${p}</p><div class="cta-row"><a class="btn" href="contact.html">Discuss a project</a><a class="btn ghost" style="color:#fff;box-shadow:inset 0 0 0 1.5px #fff" href="${WA}" target="_blank" rel="noopener noreferrer">Contact me</a></div></div></div></section>`;

/* ---------- projects (copy from the portfolio copy document) ---------- */
const NSTORES = stores.stores.length, NPLAT = stores.platforms.length;
const PRODUCTS = [
  { n: "SEOM", s: "LIVE", c: "E-commerce Discovery & SEO", u: "https://mseom.netlify.app", btn: "Explore SEOM",
    h: "Making online stores and products easier to discover.",
    d: "SEOM is an e-commerce discovery platform that helps shoppers explore products across different countries while helping store owners identify opportunities to improve their online visibility.",
    x: ["Product discovery across multiple countries.", "Public store and product page discovery.", "Country-based filtering.", "E-commerce and SEO auditing.", "Reviews of discoverability, trust signals and mobile experience."],
    m: "Good products deserve to be discovered. SEOM explores how product discovery and website analysis can make the online shopping experience more accessible." },
  { n: "TrackFlow", s: "LIVE", c: "Software Development · Order Management", u: "https://mtrackflow.netlify.app", btn: "Explore TrackFlow",
    h: "Bringing clarity to order tracking.",
    d: "TrackFlow is an order-tracking tool designed for small online businesses that need a simpler way to manage customer orders and delivery updates.",
    x: ["Order creation and management.", "Individual customer tracking links.", "WhatsApp sharing.", "Delivery status updates.", "Centralised order visibility."],
    m: "When orders are managed through scattered conversations, keeping customers informed becomes difficult. TrackFlow brings important order information into one place." },
  { n: "PhotoFlow", s: "LIVE", c: "Software Development · Lead Management", u: "https://mphotoflow.netlify.app", btn: "Explore PhotoFlow",
    h: "Helping photographers keep track of opportunities.",
    d: "PhotoFlow is a lead-management application designed to help photographers organise enquiries, manage potential bookings and keep track of important conversations.",
    x: ["Lead management pipeline.", "Enquiry and booking stages.", "Event dates and session information.", "Estimated booking values.", "Daily follow-up reminders."],
    m: "A missed enquiry can become a missed opportunity. PhotoFlow provides a structured way to keep potential bookings organised." },
  { n: "PolyLean", s: "LIVE", c: "Prediction Markets · Data Analysis", u: "https://polyleanc.netlify.app", btn: "Explore PolyLean",
    h: "Exploring a more structured approach to prediction markets.",
    d: "PolyLean combines live Polymarket market prices with independent forecasts to help users examine prediction-market opportunities.",
    x: ["Live market odds.", "Independent forecast comparisons.", "Yes, No or Skip suggestions.", "Configurable confidence thresholds.", "Forecast source visibility.", "Performance tracking."],
    m: "Market prices provide information, but understanding what those prices mean requires additional analysis. PolyLean explores a more structured way to evaluate that information.",
    disc: "For informational purposes only. Not financial advice." },
  { n: "Qur'an Daily", s: "LIVE", c: "Digital Product · Islamic Technology", u: "https://quran-daily.floot.app", btn: "Explore Qur'an Daily",
    h: "Bringing Qur'anic reading and recitation into one experience.",
    d: "Qur'an Daily is a digital platform designed to make Qur'anic reading, listening and recitation discovery accessible through one experience.",
    x: ["All 114 surahs in Uthmani script.", "Audio recitation while reading.", "Multiple Qira'at and Riwayat.", "Adjustable reading text.", "Reciter applications and review.", "User accounts, uploads and supporter features."],
    m: "I wanted to explore how a digital product could bring reading, listening and reciter discovery together in a calm, accessible environment." },
  { n: "ChooseWise", s: "IN DEVELOPMENT", c: "Digital Product · Decision Support", u: "", btn: "",
    h: "Making everyday decisions easier to approach.",
    d: "ChooseWise is an upcoming decision-support tool designed to help people organise their thinking when faced with everyday choices.",
    x: ["Structured decision support.", "Exploration of everyday scenarios.", "Testing with real decisions.", "Refinement before public release."],
    m: "Sometimes the difficulty isn't a lack of options. It's knowing how to evaluate them. ChooseWise explores ways to make that process clearer." }
];
const productCard = (x) => `<article class="card tilt"><span class="mono">${esc(x.c)}</span><h3>${esc(x.n)} <span class="badge${x.s === "LIVE" ? "" : " build"}">${x.s}</span></h3><p><b>${esc(x.h)}</b></p><p>${esc(x.d)}</p><ul class="det">${x.x.map((i) => `<li>${esc(i)}</li>`).join("")}</ul><p class="meta"><b>Project motivation:</b> ${esc(x.m)}</p>${x.disc ? `<p class="note">${esc(x.disc)}</p>` : ""}${x.u ? `<a class="go" href="${x.u}" target="_blank" rel="noopener noreferrer" aria-label="${esc(x.btn)}">${esc(x.btn)} &rarr;</a>` : `<p class="note">Currently in development</p>`}</article>`;
const productMini = (x) => `<article class="card tilt"><span class="mono">${x.s}</span><h3>${esc(x.n)}</h3><p>${esc(x.h)}</p>${x.u ? `<a class="go" href="${x.u}" target="_blank" rel="noopener noreferrer">Explore ${esc(x.n)} &rarr;</a>` : ""}</article>`;

const pages = {};

/* ---------- home ---------- */
pages["index.html"] = head("index.html", "!Mahfoudh Musa | Computer Science, Web Development & Digital Design", `Explore the portfolio of Mahfoudh Musa, a Computer Science student and digital creator working across web development, software products, e-commerce, SEO and creative design.`) +
  `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Mahfoudh Musa", jobTitle: "Computer Science Student and Digital Builder", address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" }, url: SITE, email: EMAIL, alumniOf: "Yakubu Gowon University of Abuja", sameAs: [GITHUB, SUBSTACK, X] })}</script>\n` +
  header("index.html") + `
<section class="hero"><div class="wrap">
  <div class="hero-copy">
    <span class="mono">COMPUTER SCIENCE · DIGITAL PRODUCTS · CREATIVE TECHNOLOGY</span>
    <h1>I turn ideas into digital experiences.</h1>
    <p class="lead">I build websites, develop digital products and create solutions that bring technology, design and business together.</p>
    <p class="lead" style="margin-top:12px">My work spans software development, e-commerce, search optimization and visual creativity, with a focus on making ideas useful, functional and accessible.</p>
    <div class="cta-row"><a class="btn" href="work.html">Explore my work</a><a class="btn ghost" href="contact.html">Let's talk</a></div>
    <p style="margin-top:18px"><span class="chip">Open to meaningful projects</span></p>
  </div>
  <div class="scene hero-scene" data-stack aria-hidden="true">${stackHtml(4, true)}</div>
</div></section>

<section class="blk" style="padding-top:0"><div class="wrap plane">
  <p class="mono" style="margin-bottom:14px">A multidisciplinary approach to building for the digital world.</p>
  <div class="chips" style="margin-bottom:26px">${["Software & Web Development", "Digital Products & AI", "E-commerce & SEO", "Graphic & Visual Design", "Video & Motion Design"].map((t) => `<span class="chip">${t}</span>`).join("")}</div>
  <div class="facts">
    <div><b>06</b><span>Independent products developed</span></div><div><b>05</b><span>Products currently live</span></div><div><b>${NSTORES}</b><span>Online stores worked on</span></div><div><b>${NPLAT}</b><span>E-commerce platforms worked with</span></div><div><b>B.Sc.</b><span>Computer Science, in progress</span></div>
  </div>
</div></section>

<section class="blk" id="shipped"><div class="wrap">
  <div class="head plane"><span class="mono">WHAT I'VE BEEN BUILDING</span><h2>Ideas are interesting. What you build with them matters.</h2><p>A selection of independent digital products, experiments and practical solutions developed around problems worth solving.</p></div>
  <div class="grid plane">${PRODUCTS.map(productMini).join("")}</div>
  <p style="margin-top:22px"><a class="btn ghost" href="work.html">Explore all projects</a></p>
</div></section>

<section class="lay" id="layers" aria-labelledby="lay-h">
  <div class="wrap"><div class="lay-stick">
    <div>
      <div class="head" style="margin-bottom:22px"><span class="mono">HOW IT ALL FITS TOGETHER</span><h2 id="lay-h">Four layers that work together.</h2></div>
      <div class="lay-panels">${LAYERS.map(([k, t, h, li], i) => `<div class="lay-panel${i === 0 ? " on" : ""}"><span class="lay-count">LAYER ${i + 1} OF 4</span><h3>${t}: ${h}</h3><ul>${li.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
    </div>
    <div class="scene" data-nostack aria-hidden="true">${stackHtml(4)}</div>
  </div></div>
</section>

<section class="blk"><div class="wrap">
  <div class="head plane"><span class="mono">AREAS OF EXPERTISE</span><h2>Different disciplines. One creative mindset.</h2></div>
  <div class="cols3 plane">
    <div class="principle"><h3>01 — Software & Web Development</h3><p>Building functional websites, web applications and digital tools with attention to usability, structure and performance.</p></div>
    <div class="principle"><h3>02 — Digital Products & AI</h3><p>Exploring intelligent tools, automation and practical software solutions that make everyday tasks easier.</p></div>
    <div class="principle"><h3>03 — E-commerce & Digital Growth</h3><p>Helping online businesses improve their websites, product visibility, customer experience and digital marketing systems.</p></div>
    <div class="principle"><h3>04 — Graphic & Visual Design</h3><p>Creating visual assets and communication materials that make ideas easier to understand and brands easier to recognise.</p></div>
    <div class="principle"><h3>05 — Video & Motion Design</h3><p>Combining editing, visual storytelling and motion to communicate ideas through engaging digital content.</p></div>
  </div>
  <p style="margin-top:22px"><a class="btn ghost" href="services.html">Explore my services</a></p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="head plane"><span class="mono">HOW I THINK</span><h2>Understand the problem before choosing the solution.</h2></div>
  <div class="cols3 plane">
    <div class="principle"><h3>Think clearly.</h3><p>Every project starts with understanding what needs to be achieved.</p></div>
    <div class="principle"><h3>Build thoughtfully.</h3><p>Technology and design should serve a purpose, not simply look impressive.</p></div>
    <div class="principle"><h3>Keep improving.</h3><p>Testing, feedback and continuous learning are part of creating better work.</p></div>
  </div>
</div></section>

<section class="blk"><div class="wrap two">
  <div class="plane">
    <span class="mono">BEHIND THE WORK</span>
    <h2 style="margin:12px 0 16px">A curious mind with a practical approach to technology.</h2>
    <p style="color:var(--mute)">I'm Mahfoudh Musa, a Computer Science student and digital creator based in Abuja, Nigeria.</p>
    <p style="color:var(--mute);margin-top:12px">I enjoy exploring how technology works, developing useful products and combining technical thinking with creative execution.</p>
    <p style="color:var(--mute);margin-top:12px;margin-bottom:22px">Whether I'm building a web application, improving an online store or working on a visual concept, I approach every project as an opportunity to learn, solve problems and create something meaningful.</p>
    <a class="btn" href="about.html">More about me</a>
  </div>
  <div class="plane"><img class="portrait" src="assets/portrait.png" alt="Portrait of Mahfoudh Musa" width="900" height="1200" loading="lazy" decoding="async"></div>
</div></section>

<section class="blk"><div class="wrap plane two">
  <div><span class="mono">CURRENTLY EXPLORING</span><h2 style="margin:12px 0 0">Always learning. Always experimenting.</h2></div>
  <ul class="log">
    <li><b>Artificial Intelligence</b><span>Exploring intelligent applications and practical AI systems.</span></li>
    <li><b>Machine Learning</b><span>Developing my understanding of data-driven systems.</span></li>
    <li><b>Digital Products</b><span>Building and refining independent software projects.</span></li>
    <li><b>Creative Technology</b><span>Exploring the relationship between design, technology and user experience.</span></li>
  </ul>
</div></section>
` + cta("Let's build something worth sharing.", "Have a project, an idea or a problem that needs a thoughtful digital solution? Let's start a conversation.") + footer();

/* ---------- work ---------- */
const storeChips = stores.stores.map((s) => `<a class="chip" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.platform)}">${esc(s.name)}</a>`).join("");
const worked = [...new Set(stores.stores.flatMap((s) => s.worked_on || []))];
const proofHtml = (testi.testimonials || []).length ? `<section class="blk"><div class="wrap plane"><div class="head"><span class="mono">WORDS FROM COLLABORATIONS</span><h2>Good work is also about how you work with people.</h2><p>Feedback from people I've had the opportunity to collaborate with.</p></div><div class="testi">${testi.testimonials.map((t) => `<figure class="testimonial"><blockquote>${esc(t.quote)}</blockquote><figcaption>${esc([t.name, t.store].filter(Boolean).join(", "))}</figcaption></figure>`).join("")}</div>${(testi.proof_images || []).length ? `<div class="proofs">${testi.proof_images.map((p) => `<a href="${p.src}" target="_blank" rel="noopener"><img src="${p.src}" alt="${esc(p.alt || "Client result screenshot")}" loading="lazy" decoding="async"${p.w ? ` width="${p.w}" height="${p.h}"` : ""}></a>`).join("")}</div>${testi.proof_note ? `<p class="proof-note">${esc(testi.proof_note)}</p>` : ""}` : ""}</div></section>` : "";
pages["work.html"] = head("work.html", "!Selected Projects & E-commerce Work | Mahfoudh Musa", "Explore independent software projects, digital products and e-commerce collaborations by Mahfoudh Musa.") + header("work.html") +
  phead("SELECTED PROJECTS & COLLABORATIONS", "Work that reflects curiosity, creativity and execution.", "A collection of digital products I've developed and online businesses I've contributed to. From independent software projects to e-commerce work, each represents a different opportunity to explore ideas, solve problems and put skills into practice.") + `
<section class="blk" id="products"><div class="wrap">
  <div class="head plane"><span class="mono">INDEPENDENT PROJECTS</span><h2>Built around problems worth solving.</h2><p>These are independent projects I've developed, explored or currently have in progress. Each has its own purpose, functionality and direction.</p></div>
  <div class="grid plane">${PRODUCTS.map(productCard).join("")}</div>
</div></section>
<section class="blk" id="stores"><div class="wrap plane">
  <div class="head"><span class="mono">WORKING WITH ONLINE BUSINESSES</span><h2>Beyond building products, I've worked on real online stores.</h2><p>I've contributed to e-commerce projects across different platforms, working on areas including store improvements, marketing, product presentation, search optimization and customer experience.</p></div>
  <p class="mono" style="margin-bottom:14px">Shopify · WooCommerce · Wix · BigCommerce · Ecwid</p>
  <div class="chips">${storeChips}</div>
  <p class="note" style="margin-top:18px">Selected businesses I've contributed to. The scope of work varied by project.</p>
</div></section>
${proofHtml}` + cta("Have a project in mind?", "I'd be interested in understanding what you're working on and exploring how I could contribute.") + footer();

/* ---------- services ---------- */
const SVC = [
  { t: "01 — Website & Web Application Development", tag: "Building experiences people can actually use.", d: "I develop websites and web-based applications with attention to functionality, responsive layouts, usability and maintainable structure.", li: ["Business and portfolio websites.", "E-commerce websites.", "Responsive web interfaces.", "Interactive web applications.", "Website improvements and redesigns.", "Front-end development."], tech: "HTML, CSS, JavaScript, WordPress and Shopify." },
  { t: "02 — E-commerce Development & Optimization", tag: "Creating better online shopping experiences.", d: "I help online businesses improve the way their products are presented, discovered and purchased.", li: ["Online store setup and customization.", "Product and collection presentation.", "Store structure and navigation.", "Product-page improvements.", "Customer journey optimization.", "Store audits and usability reviews."], tech: "Shopify, WooCommerce, Wix, BigCommerce and Ecwid." },
  { t: "03 — SEO & Search Visibility", tag: "Making websites easier to understand and discover.", d: "I work on website optimization and search visibility, focusing on the technical and content elements that help search engines understand a website.", li: ["Keyword research.", "On-page SEO.", "Technical SEO reviews.", "Search Console analysis.", "Product and collection optimization.", "Metadata and content improvements.", "Indexing and crawlability checks."] },
  { t: "04 — Google Merchant Center & Shopping", tag: "Improving how products appear across Google's shopping ecosystem.", d: "I help online stores organize product information and address feed-related issues.", li: ["Merchant Center setup and reviews.", "Product feed optimization.", "Product title and description improvements.", "Product identifiers and attributes.", "Price and availability consistency.", "Feed diagnostics and disapproval investigation."] },
  { t: "05 — Pinterest Marketing", tag: "Connecting products with people searching for ideas and inspiration.", d: "I work on Pinterest as an organic discovery and product-visibility channel for e-commerce businesses.", li: ["Pinterest business account setup.", "Catalog and product feed organization.", "Pinterest boards and content planning.", "Keyword research.", "Pin design and optimization.", "Pinterest Tag and conversion tracking."] },
  { t: "06 — Email Marketing & Klaviyo", tag: "Building customer communication beyond the first purchase.", d: "I work with email marketing systems to help online businesses organize customer communication and automate important stages of the customer journey.", li: ["Klaviyo setup and configuration.", "Welcome email flows.", "Abandoned-cart automation.", "Post-purchase communication.", "Customer segmentation.", "Campaign planning.", "Email content and structure."] },
  { t: "07 — AI Tools & Automation", tag: "Making technology useful beyond the demonstration.", d: "I explore and develop practical AI-powered tools and automation systems that can simplify repetitive processes and improve how information is handled.", li: ["AI-powered applications.", "Chatbots and assistants.", "Research and website analysis tools.", "Workflow automation.", "Data-driven utilities.", "Practical software integrations."] },
  { t: "08 — Graphic Design, Video & Motion", tag: "Communicating ideas through visual experiences.", d: "I create digital visual content that supports brands, products and online communication.", li: ["Social media graphics.", "Marketing and advertising creatives.", "Product graphics.", "Video editing.", "Short-form video content.", "Motion design and animated visuals."], tech: "Tools include Canva and Adobe creative applications." }
];
const PROCESS = [["01 — Understand", "I learn about the project, its objectives, audience and requirements."], ["02 — Plan", "I identify the important tasks and establish a suitable direction."], ["03 — Create", "I develop, design or implement the agreed solution."], ["04 — Refine", "I review the work, test important functionality and make necessary improvements."], ["05 — Deliver", "I provide the completed work and relevant handover information."]];
pages["services.html"] = head("services.html", "!Web Development, E-commerce, SEO & Creative Services | Mahfoudh Musa", "Explore web development, e-commerce optimization, SEO, digital marketing, AI tools, graphic design and video services.") + header("services.html") +
  phead("WHAT I CAN HELP YOU WITH", "Turning digital ideas into practical solutions.", "My work sits across technology, design and digital business. I offer a range of services covering website development, e-commerce, search optimization and creative production. The approach depends on the project's goals, requirements and scope.") + `
<section class="blk" id="growth"><div class="wrap">
  <div class="grid plane">${SVC.map((s, i) => `<article class="card tilt" id="${i === 6 ? "agents" : "s" + i}"><span class="mono">${s.t.split(" — ")[0]}</span><h3>${s.t.split(" — ")[1]}</h3><p class="why"><b>${s.tag}</b></p><p>${s.d}</p><ul class="det">${s.li.map((x) => `<li>${x}</li>`).join("")}</ul>${s.tech ? `<p class="get">${s.tech}</p>` : ""}</article>`).join("")}</div>
</div></section>
<section class="blk"><div class="wrap plane">
  <div class="head"><span class="mono">THE PROCESS</span><h2>Clear thinking. Thoughtful execution.</h2></div>
  <ol class="steps">${PROCESS.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ol>
</div></section>` + cta("Have something specific in mind?", "Not every project needs the same solution. Tell me what you're trying to achieve, and we can discuss the best approach.") + footer();

/* ---------- audit ---------- */
pages["audit.html"] = head("audit.html", "!Free Website & E-commerce Audit | Mahfoudh Musa", "Analyse your website across search visibility, product information, trust signals, marketing infrastructure, AI readability and mobile performance.") + header("audit.html") +
  `<section class="phead"><div class="wrap">
  <div class="hero-copy"><span class="mono">FREE WEBSITE ANALYSIS TOOL</span><h1 style="font-size:clamp(2.2rem,6vw,4.2rem)">Understand what's happening behind your website.</h1><p class="lead" style="color:var(--mute);font-size:1.15rem;max-width:56ch">Your website is made up of more than its visible design. Search visibility, product information, technical structure, tracking and user experience all contribute to how it performs. Enter your website address to receive an automated review of publicly accessible pages and identify areas that may need attention.</p>
  <form id="audit-form" class="audit-form" novalidate><input id="audit-url" type="text" inputmode="url" autocomplete="url" placeholder="Enter your website URL" aria-label="Enter your website URL" required><button class="btn" type="submit">Analyse my website</button></form>
  <p id="audit-status" role="status" aria-live="polite"></p><p><button type="button" id="audit-sample" class="chip" style="cursor:pointer">View a sample report</button></p></div>
  <div class="scene" data-stack aria-hidden="true">${stackHtml(4)}</div>
</div></section>
<section class="blk"><div class="wrap">
  <div id="audit-results" hidden></div>
  <div id="audit-report" hidden class="plane" style="margin-top:40px"><div class="head"><h2>Want a more detailed explanation?</h2><p>Leave your email address to receive a plain-language summary of the findings and suggested next steps.</p></div>
    <form class="form" name="audit-report" method="POST" action="/thanks.html" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="audit-report"><p class="hp"><label>Leave empty <input name="bot-field"></label></p>
    <input type="hidden" id="audit-report-url" name="site-url"><div class="field"><label for="ar-email">Your email address</label><input id="ar-email" type="email" name="email" autocomplete="email" required></div><button class="btn" type="submit">Send me the report</button></form></div>
  <div class="two plane" style="margin-top:56px"><div><span class="mono">01 — 06</span><h2 style="margin-top:12px">Six areas. One clearer picture.</h2><p class="note" style="margin-top:14px">Know what needs attention first. The report highlights the areas that need further investigation and provides a starting point for prioritizing improvements.</p></div>
  <ul class="log"><li><b>01 — Search & Content</b><span>Reviews page titles, descriptions, headings, sitemap, robots directives and image alternative text.</span></li><li><b>02 — Google Shopping Data</b><span>Examines publicly available product information, including price, currency, availability and product identifiers.</span></li><li><b>03 — Trust & Policies</b><span>Checks important website trust elements, including shipping, returns, privacy, contact information and HTTPS.</span></li><li><b>04 — Marketing Infrastructure</b><span>Looks for signals associated with analytics, Pinterest Tag, Meta Pixel, Klaviyo and Search Console.</span></li><li><b>05 — AI Readability</b><span>Examines structured data, llms.txt and publicly observable AI crawler accessibility.</span></li><li><b>06 — Mobile & Performance</b><span>Reviews viewport configuration, image sizing, lazy loading and available performance indicators.</span></li></ul></div>
  <p class="note" style="margin-top:30px">This is an automated preliminary assessment of publicly accessible website pages. It does not access private accounts, guarantee search performance or replace a comprehensive manual audit. Findings should be verified before implementation.</p>
</div></section>` + cta("Better decisions start with better information.", "Explore your website, understand its weak points and decide what deserves attention.").replace("Discuss a project", "Run a free audit").replace('href="contact.html">Run a free audit', 'href="audit.html">Run a free audit') + footer(`<script src="js/audit.js" defer></script>\n`);

/* ---------- about ---------- */
pages["about.html"] = head("about.html", "!About Mahfoudh Musa | Technology & Creative Work", "Learn about Mahfoudh Musa, a Computer Science student interested in software development, digital products, e-commerce and creative technology.") + header("about.html") +
  `<section class="phead"><div class="wrap two">
  <div class="hero-copy"><span class="mono">A LITTLE ABOUT ME</span><h1 style="font-size:clamp(2.2rem,6vw,4.2rem)">Learning by building. Growing through experience.</h1><p class="lead" style="color:var(--mute);font-size:1.15rem;max-width:56ch">I'm Mahfoudh Musa, a Computer Science student and multidisciplinary digital creator based in Abuja, Nigeria. I'm interested in the intersection of technology, creativity and business, particularly how ideas can become useful products and meaningful digital experiences.</p></div>
  <div><img class="portrait" src="assets/portrait.png" alt="Portrait of Mahfoudh Musa" width="900" height="1200" decoding="async"></div>
</div></section>
<section class="blk"><div class="wrap two">
  <div class="plane prose"><span class="mono">MY STORY</span><h2 style="margin-top:12px">Curiosity is where most of my projects begin.</h2>
    <p>My interest in technology goes beyond learning how software works. I enjoy understanding problems, experimenting with possible solutions and building things that people can interact with.</p>
    <p>Through my Computer Science studies, I've been developing my technical foundation while exploring practical work in web development, software projects and digital systems.</p>
    <p>I've also worked across e-commerce and online marketing, gaining experience with website improvements, product presentation, search visibility and customer engagement.</p>
    <p>On the creative side, I enjoy graphic design, video editing and exploring motion design as additional ways to communicate ideas.</p>
    <p>These interests may involve different tools and disciplines, but they share one thing: the opportunity to create something useful.</p></div>
  <div class="plane"><span class="mono">HOW I THINK</span><h2 style="margin-top:12px">More than knowing the tools.</h2>
    <ul class="log" style="margin-top:16px">
      <li><b>I value understanding.</b><span>Knowing how to use a tool matters, but understanding why and when to use it matters more.</span></li>
      <li><b>I enjoy experimentation.</b><span>Some of my best learning experiences come from building independent projects, testing ideas and improving what I've created.</span></li>
      <li><b>I believe in practical work.</b><span>Concepts become more meaningful when they are applied to real problems.</span></li>
      <li><b>I keep developing.</b><span>Technology changes constantly. I see learning as an ongoing part of becoming better at what I do.</span></li>
    </ul></div>
</div></section>
<section class="blk"><div class="wrap plane">
  <div class="head"><span class="mono">MY TECHNICAL AND CREATIVE TOOLKIT</span><h2>Tools I work with and continue to explore.</h2></div>
  <div class="cols3">
    <div class="principle"><h3>Development</h3><p>HTML · CSS · JavaScript · Python</p></div>
    <div class="principle"><h3>Platforms</h3><p>WordPress · Shopify · WooCommerce</p></div>
    <div class="principle"><h3>E-commerce & Marketing</h3><p>Google Merchant Center · Google Search Console · Pinterest · Klaviyo · SEO</p></div>
    <div class="principle"><h3>Design & Creative</h3><p>Canva · Adobe Photoshop · Adobe Illustrator · Adobe Premiere Pro · Adobe After Effects</p></div>
    <div class="principle"><h3>Technology interests</h3><p>AI applications · Automation · Machine Learning · Digital Products</p></div>
  </div>
</div></section>
<section class="blk"><div class="wrap two">
  <div class="plane"><span class="mono">EDUCATION</span><h2 style="margin:12px 0 16px">Building a foundation in Computer Science.</h2><p>Currently pursuing a B.Sc. in Computer Science.</p><p style="color:var(--mute);margin-top:12px">My academic journey complements my practical interests in software development, problem-solving and technology.</p></div>
  <div class="plane"><span class="mono">BEYOND THE PROJECTS</span><h2 style="margin:12px 0 16px">There's always something new to explore.</h2><p style="color:var(--mute)">Outside individual projects, I enjoy exploring emerging technologies, learning new tools, studying how digital products work and experimenting with ideas that connect technology and everyday life.</p><p style="color:var(--mute);margin-top:12px">I'm particularly interested in AI, software development, digital innovation and the creative possibilities of technology.</p></div>
</div></section>` + cta("Every good collaboration starts somewhere.", "If you have an idea, a challenge or something interesting to build, I'd be glad to hear about it.").replace("Discuss a project", "Get in touch").replace('href="contact.html">Get in touch', 'href="contact.html">Get in touch') + footer();

/* ---------- contact ---------- */
pages["contact.html"] = head("contact.html", "!Contact Mahfoudh Musa | Discuss a Project", "Get in touch with Mahfoudh Musa about web development, digital products, e-commerce, SEO and creative projects.") + header("contact.html") +
  phead("LET'S CONNECT", "Have something in mind? Let's talk.", "Whether you're planning a website, developing a digital product, improving an online store or exploring a creative project, I'd be interested in hearing about it. Share a little about what you need, and I'll get back to you with an honest response about how I can contribute.") + `
<section class="blk"><div class="wrap two">
  <form class="form plane" name="contact" method="POST" action="/thanks.html" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="contact"><p class="hp"><label>Leave empty <input name="bot-field"></label></p>
    <div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" placeholder="Enter your name" required></div>
    <div class="field"><label for="email">Email address</label><input id="email" type="email" name="email" autocomplete="email" placeholder="Where can I reach you?" required></div>
    <div class="field"><label for="link">Website or project link</label><input id="link" name="link" inputmode="url" placeholder="Add a link (optional)"></div>
    <div class="field"><label for="topic">What are you looking for?</label><select id="topic" name="topic"><option>Website development</option><option>Web application development</option><option>E-commerce development</option><option>SEO and search optimization</option><option>Google Merchant Center</option><option>Pinterest marketing</option><option>Email marketing</option><option>AI tools and automation</option><option>Graphic design</option><option>Video editing and motion design</option><option>Something else</option></select></div>
    <div class="field"><label for="message">Tell me about your project</label><textarea id="message" name="message" placeholder="What are you trying to build, improve or achieve?" required></textarea></div>
    <button class="btn" type="submit">Send message</button></form>
  <div class="plane prose"><h2 style="margin-top:0">What happens next?</h2>
    <ol class="steps"><li><b>01 — You share your idea</b><span>Send your project details or website link.</span></li><li><b>02 — I review your requirements</b><span>I'll consider the scope, objectives and whether my skills match what you need.</span></li><li><b>03 — We discuss the next step</b><span>I'll respond with an honest assessment and, where appropriate, a way forward.</span></li></ol>
    <h3 style="margin-top:22px">Other ways to connect</h3>
    <p>Email: <a class="tlink" href="mailto:${EMAIL}">${EMAIL}</a> <button type="button" id="copy-email" data-copy="${EMAIL}" class="chip" style="cursor:pointer">Copy</button></p>
    <p>WhatsApp: <a class="tlink" href="${WA}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>
    <p>Location: Abuja, Nigeria. Working remotely with clients worldwide.</p></div>
</div></section>
<section class="blk"><div class="wrap"><p class="lead" style="font-size:1.1rem;max-width:60ch">Good ideas deserve thoughtful execution. Let's see what we can create together.</p></div></section>` + footer();

/* ---------- thanks, 404, legal ---------- */
pages["thanks.html"] = head("thanks.html", "Thank you", "Your message was sent.", '<meta name="robots" content="noindex">\n') + header("thanks.html") +
  `<section class="blk"><div class="wrap"><div class="head"><span class="mono">Sent</span><h1 style="font-size:clamp(2.2rem,6vw,4rem)">Thank you. Your message has been sent.</h1><p>I will reply as soon as possible. For urgent matters, contact me on WhatsApp.</p></div><div class="cta-row"><a class="btn" href="index.html">Back to home</a><a class="btn ghost" href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></section>` + footer();
pages["404.html"] = head("404.html", "Page not found", "That page is not here.", '<meta name="robots" content="noindex">\n') + header("404.html") +
  `<section class="blk"><div class="wrap"><div class="head"><span class="mono">404</span><h1 style="font-size:clamp(2.2rem,6vw,4rem)">Page not found.</h1><p>The page may have moved. Use the links below to continue.</p></div><div class="cta-row"><a class="btn" href="index.html">Home</a><a class="btn ghost" href="work.html">Work</a></div></div></section>` + footer();
const legal = (file, title, body) => head(file, title, title + " for mahfoudhconsult.netlify.app.") + header(file) + `<section class="blk"><div class="wrap"><div class="head"><h1 style="font-size:clamp(2.2rem,6vw,4rem)">${title}</h1></div><span class="draft">Draft: review before relying on this</span><div class="prose">${body}</div></div></section>` + footer();
pages["privacy.html"] = legal("privacy.html", "Privacy", `<p>This page explains what happens to the information you give this site. I'm Mahfoudh Musa. Reach me at <a class="tlink" href="mailto:${EMAIL}">${EMAIL}</a>.</p><h2>Forms</h2><p>The contact form collects your name, email, an optional website link and your message. The audit report form collects your email and the site you audited. I use this only to reply to you. Netlify processes form submissions.</p><h2>The free audit</h2><p>The site address you enter is sent to my audit service, which fetches your public pages, robots.txt, sitemap and llms.txt to score them. I do not store the result. If a Google PageSpeed key is configured, the address is also sent to Google's PageSpeed service.</p><h2>Third-party services</h2><ul><li>The voice assistant is provided by Fish Audio. It loads only after you first interact with the page. If you use it, your voice is processed by that service.</li><li>Fonts are hosted on this site.</li></ul><p>These services may set their own cookies or collect technical data such as your IP address.</p><h2>Your choices</h2><p>Write to me and I will delete a message you sent. You can choose not to use the forms, the audit or the voice assistant.</p>`);
pages["terms.html"] = legal("terms.html", "Terms", `<p>By using this site you agree to the points below. Questions: <a class="tlink" href="mailto:${EMAIL}">${EMAIL}</a>.</p><h2>What this site is</h2><p>The portfolio of Mahfoudh Musa, a Computer Science student and digital creator. It describes my work and projects. It is not an offer or a contract. Any work is agreed with you directly before it starts.</p><h2>The free audit</h2><p>The audit reads public pages and reports what it measures. Results can change between runs, and they are a starting point, not a full review. I can't promise it will work every time. Nothing here is financial advice, including PolyLean.</p><h2>Stores and screenshots</h2><p>Store names, logos and links belong to their owners. Results vary by store.</p><h2>Links to other sites</h2><p>This site links to other sites and loads some third-party services. I'm not responsible for their content or data practices.</p><h2>Changes</h2><p>I may update these terms. The version on this page is the current one.</p>`);

for (const [f, html] of Object.entries(pages)) fs.writeFileSync(path.join(ROOT, f), html);
const urls = ["index.html", "work.html", "services.html", "audit.html", "about.html", "contact.html", "privacy.html", "terms.html"];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}/${u === "index.html" ? "" : u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "llms.txt"), `# Mahfoudh Musa\n> Computer Science student and digital builder in Abuja, Nigeria. Builds websites, digital products and AI tools, and works on e-commerce, SEO, Google Shopping, Pinterest and email marketing.\n\n- [Work](${SITE}/work.html): products and client stores\n- [Services](${SITE}/services.html): services\n- [Free audit](${SITE}/audit.html): automated website review\n- [Contact](${SITE}/contact.html)\n`);
console.log("built", Object.keys(pages).length, "pages");
