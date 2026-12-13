import { mkdir, rm, writeFile, cp } from "node:fs/promises";
import { clinic, treatments, reviews } from "../src/content.mjs";
const websiteAnalytics = "<script>\n(() => {\n  const key = \"website-analytics-opt-out\";\n  let preference;\n  try { preference = localStorage.getItem(key); } catch { return; }\n\n  if (preference !== \"true\") {\n    window.va = window.va || function () {\n      (window.vaq = window.vaq || []).push(arguments);\n    };\n    const script = document.createElement(\"script\");\n    script.src = \"/_vercel/insights/script.js\";\n    document.head.appendChild(script);\n  }\n\n  const control = document.createElement(\"details\");\n  control.style.cssText = \"margin:1rem;padding:.5rem;font-size:.875rem\";\n  const label = document.createElement(\"summary\");\n  label.textContent = \"Website analytics\";\n  const purpose = document.createElement(\"p\");\n  purpose.textContent = \"We use Vercel Web Analytics to count visits and improve this website without analytics cookies.\";\n  const button = document.createElement(\"button\");\n  button.type = \"button\";\n  const optedOut = preference === \"true\";\n  button.textContent = optedOut ? \"Allow website analytics\" : \"Turn off website analytics\";\n  button.addEventListener(\"click\", () => {\n    try {\n      localStorage.setItem(key, String(!optedOut));\n      location.reload();\n    } catch {\n      purpose.textContent = \"This browser could not save your analytics preference.\";\n    }\n  });\n  control.append(label, purpose, button);\n  (document.querySelector(\"footer\") || document.body).appendChild(control);\n})();\n</script>";

const out = new URL("../dist/", import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL("../public/", import.meta.url), out, { recursive: true });
await cp(
  new URL("../src/styles.css", import.meta.url),
  new URL("styles.css", out),
);
await cp(new URL("../src/site.js", import.meta.url), new URL("site.js", out));

const escape = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icons = {
  whatsapp:
    '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8a8.5 8.5 0 1 1 16.1-4.1Z"/><path d="M8.1 7.5c.4-.3.8 0 1 .5l.6 1.4c.1.3-.2.6-.6 1 .7 1.6 1.6 2.5 3.3 3.2.4-.5.7-1 1-1l1.7.8c.5.2.5.6.3 1-.3.8-.9 1.3-1.7 1.3-2.6-.1-6.9-3.8-7-6.6 0-.7.6-1.4 1.4-1.6Z"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/>',
  phone:
    '<path d="m7 3 3 5-2 2c1.2 2.6 3.4 4.8 6 6l2-2 5 3c-.6 3-2 4-4 4C10 20 4 14 3 7c0-2 1-3.4 4-4Z"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
};
const icon = (name) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const wa = (label = "Enquire on WhatsApp", style = "primary", treatment = "") =>
  `<a class="button ${style}" href="${clinic.whatsapp}?text=${encodeURIComponent(treatment ? `Hi Amy, I’d like to enquire about ${treatment}.` : "Hi Amy, I’d like to enquire about a facial at The Skin Reset Clinic.")}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")}${label}</a>`;
const book = (label = "Book an appointment", style = "primary") =>
  `<a class="button ${style}" href="${clinic.bookingUrl}">${label} ${icon("arrow")}</a>`;
const nav = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/treatments/", "Treatments"],
  ["/the-clinic/", "The Clinic"],
  ["/contact/", "Contact"],
];
const divider =
  '<div class="ornament" aria-hidden="true"><span></span>✦<span></span></div>';
const brand = `<img src="/assets/brand-symbol.webp" alt="" width="415" height="460"><span class="brand-words"><span>THE SKIN RESET</span><span class="brand-clinic">- CLINIC -</span><span class="brand-tagline">RESET. RESTORE. RENEW</span></span>`;
function header(path) {
  return `<header class="site-header"><div class="header-inner"><a class="brand" href="/" aria-label="The Skin Reset Clinic home">${brand}</a><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav">Menu <span aria-hidden="true">☰</span></button><nav id="main-nav" aria-label="Main navigation">${nav.map(([url, label]) => `<a href="${url}"${url === path ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>${book("Book online", "dark header-cta")}</div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="footer-main"><p>The Skin Reset Clinic, Cheadle Hulme</p><div class="footer-links"><a href="/privacy/">Privacy</a><a href="/booking-information/">Booking information</a></div></div><p class="copyright">© ${new Date().getFullYear()} The Skin Reset Clinic. Reset. Restore. Renew.</p></footer>`;
}
function booking() {
  return `<section class="booking-band" aria-labelledby="booking-heading"><div class="container"><h2 id="booking-heading">Make time for your skin.</h2><p class="eyebrow light">Book your appointment online</p><div class="appointment-times"><p><strong>Friday:</strong> 9.30am, 11.00am &amp; 12.30pm</p><p><strong>Saturday:</strong> 9.30am &amp; 11.00am</p></div><div class="booking-links">${book()}${wa("Ask Amy a question", "outline")}<a href="tel:+447814079580">${icon("phone")}${clinic.phone}</a><a href="${clinic.instagram}" target="_blank" rel="noopener noreferrer">${icon("instagram")}@theskinresetclinicuk</a></div><p class="booking-note">£20 deposit · Full clinic address shared after booking</p></div></section>`;
}
const intro = `<section class="intro shadow-wash"><div class="container intro-grid"><div><h2>A facial that <br>starts with you.</h2><span class="short-rule" aria-hidden="true"></span></div><div class="intro-copy"><p>Every appointment at The Skin Reset Clinic begins with a thorough consultation and skin analysis, allowing me to understand your skin, your concerns and what you’d like to achieve.</p><p>Using professional Circadia skincare, I carefully select and combine products to address your skin needs. But it’s not just the products that are bespoke. I also adapt the treatments and techniques used to create a facial tailored specifically to you, supporting healthier skin while providing a relaxing, restorative experience.</p></div></div></section>`;
function cards() {
  return `<section class="treatment-section container" aria-labelledby="treatment-heading"><h2 id="treatment-heading" class="center">Your treatments</h2>${divider}<div class="treatment-grid">${treatments.map((t) => `<article class="treatment-card"><h3><a href="/treatments/#${t.id}">${t.name}</a></h3><p>${t.summary}</p><p class="treatment-meta">${t.duration} minutes · £${t.price}</p><a class="text-link" href="/treatments/#${t.id}">${t.id === "led-reset" ? "Explore this treatment" : "Explore this facial"} ${icon("arrow")}</a></article>`).join("")}</div></section>`;
}
const reviewBand = `<section class="review-band shadow-wash" aria-label="Client review"><div class="container"><div class="quote-mark" aria-hidden="true">“</div><figure><blockquote>“The thorough personal consultation,<br class="desktop-break"> beautiful room and heated bed were<br class="desktop-break"> all really lovely.”</blockquote><figcaption>Jo · Client review</figcaption></figure><a class="text-link" href="/about/#client-reviews">More kind words ${icon("arrow")}</a></div></section>`;
const seasonal = `<aside class="seasonal"><span aria-hidden="true">✦</span><div><h2>A little something seasonal</h2><p>Alongside my regular treatment menu, I occasionally introduce seasonal facials and special offers.</p><p>These will be featured on my <a href="/#seasonal-offers">homepage</a>, and you can also follow The Skin Reset Clinic on <a href="${clinic.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a> or Facebook for the latest treatments, offers and a little look behind the scenes.</p></div></aside>`;
function pageIntro(kicker, title, description) {
  return `<section class="page-intro shadow-wash"><div class="container"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="lead">${description}</p></div></section>`;
}

const pages = {
  "/": {
    title: "Bespoke Facials in Cheadle Hulme | The Skin Reset Clinic",
    description:
      "Bespoke facials with Amy, a VTCT qualified Skin Therapist in Cheadle Hulme. Circadia skincare and Dermalux LED, tailored to you. Facials from £45.",
    body: `<section class="hero"><img class="hero-image" src="/assets/advanced-facial-application.webp" alt="Amy applying a personalised treatment mask during a facial" width="1448" height="2048" fetchpriority="high"><div class="container hero-content"><p class="eyebrow">Bespoke facials · Cheadle Hulme</p><span class="short-rule" aria-hidden="true"></span><h1>Your skin.<br>Your space.<br>Your reset.</h1><p class="hero-description">Personalised skincare and time<br class="desktop-break"> for yourself, with Amy.</p><div class="hero-actions"><a class="button primary" href="/treatments/">Explore treatments ${icon("arrow")}</a>${book("Book online", "outline")}</div></div></section><div class="trust-strip"><span>VTCT qualified</span><i aria-hidden="true">·</i><span>Fully insured</span><i aria-hidden="true">·</i><span>One client at a time</span></div>${intro}<section class="container home-photos" aria-label="A closer look at your appointment"><figure><img src="/assets/amy-at-work.webp" alt="Amy gently cleansing a client’s skin with sponges during a facial" width="1448" height="2048" loading="lazy"><figcaption>Care, tailored to your skin.</figcaption></figure><figure><img src="/assets/amy-consultation.webp" alt="Amy completing a client consultation at The Skin Reset Clinic" width="1448" height="2048" loading="lazy"><figcaption>Time for your skin. Time for you.</figcaption></figure></section>${cards()}<section class="soft-section" id="seasonal-offers" aria-labelledby="seasonal-heading"><div class="container"><div class="prose"><p class="eyebrow">Something to look forward to</p><h2 id="seasonal-heading">Seasonal treatments<br>and special offers.</h2><p>A little seasonal indulgence, with treatments tailored to your skin.</p></div><div class="offer-grid"><article class="offer-card"><a class="offer-artwork" href="/assets/festive-skin-reset.webp" target="_blank" rel="noopener noreferrer" aria-label="View the full Festive Skin Reset treatment poster"><img src="/assets/festive-skin-reset.webp" alt="The Festive Skin Reset: a bespoke seasonal facial. Cosy winter comfort meets a little festive indulgence. 60 minutes, £75." width="1125" height="1478" loading="lazy"></a><div class="offer-copy"><h3>The Festive Skin Reset</h3><p class="offer-price">60 minutes · £75</p><p>A bespoke seasonal facial, carefully selected to suit your skin’s individual needs. The festive skincare menu includes almond, honey, berries, snow algae, charcoal, and caviar lime &amp; passionfruit.</p>${wa("Enquire about the festive facial", "primary", "The Festive Skin Reset")}</div></article><article class="offer-card"><a class="offer-artwork" href="/assets/black-friday-reset.webp" target="_blank" rel="noopener noreferrer" aria-label="View the full Black Friday offer poster"><img src="/assets/black-friday-reset.webp" alt="Black Friday Treat: your personalised Reset Facial for £60, usually £75. Book between 9 and 30 November for a treatment in December or January. £20 deposit to secure your appointment." width="1125" height="1634" loading="lazy"></a><div class="offer-copy"><h3>Black Friday Treat</h3><p class="offer-price">60 minutes · £60 <span class="offer-was">Usually £75</span></p><p>Your personalised Reset Facial, with 60 minutes to relax, restore and reset.</p><p>Book between <strong>9–30 November</strong> for a treatment in <strong>December or January</strong>. A £20 deposit secures your appointment.</p>${wa("Enquire about the Black Friday offer", "primary", "the Black Friday Reset Facial offer")}</div></article></div></div></section><section class="container gift-vouchers" aria-labelledby="gift-heading"><p class="eyebrow">A thoughtful gift</p><h2 id="gift-heading">The Gift of a Skin Reset</h2><p class="lead">Treat someone special to a little time just for them.</p><p>Gift vouchers are available for treatments at The Skin Reset Clinic, as beautifully presented printed vouchers or digital vouchers.</p>${wa("Get in touch to purchase", "primary", "a gift voucher")}<img class="gift-voucher-image" src="/assets/gift-voucher.webp" alt="The Skin Reset Clinic gift voucher, presented in cream and gold with space for the recipient, sender, treatment or value, voucher number and expiry date" width="1125" height="787" loading="lazy"></section>${reviewBand}${booking()}`,
  },
  "/about/": {
    title: "Meet Amy | The Skin Reset Clinic, Cheadle Hulme",
    description:
      "Meet Amy, a VTCT qualified and fully insured Skin Therapist. A personal approach to facials, Circadia skincare and skin mixology in Cheadle Hulme.",
    body: `${pageIntro("Your skin, understood", "A personal approach.<br>A little time for you.", "Bespoke skincare with Amy, your VTCT qualified and fully insured Skin Therapist in Cheadle Hulme.")}<section class="container editorial"><div class="editorial-image amy-portrait"><img src="/assets/amy-portrait.webp" alt="Amy, the founder of The Skin Reset Clinic" width="1125" height="1368"></div><div><h2>Hello, I’m Amy</h2><p>I’m Amy, the face behind The Skin Reset Clinic, a small, private skin clinic I’ve created at home in Cheadle Hulme.</p><p>As a mum of two, I understand how easy it is to put yourself at the bottom of the list. After many years working in roles supporting and caring for others, I decided to follow my interest in skincare and train as a Skin Therapist.</p><p>I wanted to create somewhere women could take a little time for themselves, feel comfortable and receive professional, personalised treatments in a calm and welcoming environment.</p><p>I believe skincare should be straightforward and realistic. I’m not here to point out imperfections or promise unrealistic results, but to offer honest advice and treatments that make a positive difference.</p><p>For me, it’s not just about improving the appearance of your skin. It’s also about how you feel when you leave - relaxed, refreshed and a little more confident.</p><p>I love getting to know my clients and making sure everyone feels welcome, listened to and completely at ease.</p>${wa("Let’s talk about your skin")}</div></section><section class="soft-section"><div class="container prose"><p class="eyebrow">Thoughtfully personalised</p><h2>Three treatments.<br>Many ways to make them yours.</h2><a class="text-link" href="/treatments/">Explore Treatments ${icon("arrow")}</a></div></section><section id="client-reviews" class="container reviews-section"><h2 class="center">Kind words, from clients.</h2>${divider}<div class="reviews-grid">${reviews.map((r) => `<figure class="review"><span class="small-quote" aria-hidden="true">“</span><blockquote>${r.quote}</blockquote><figcaption>— ${r.name}</figcaption></figure>`).join("")}</div></section>${booking()}`,
  },
  "/treatments/": {
    title: "Bespoke Facials & LED Treatments | The Skin Reset Clinic",
    description:
      "Explore The Reset Facial (£75), Advanced Reset Facial (£90) and LED Skin Reset (£45). Personalised Circadia skincare and Dermalux Flex MD in Cheadle Hulme.",
    body: `${pageIntro("The treatment menu", "Three ways to reset.", "I’ve kept my treatment menu intentionally simple, allowing me to focus on what your skin really needs rather than offering lots of different facials.</p><p class=\"lead\">Each treatment is carefully tailored, with products and techniques selected to suit your individual skin concerns and preferences.</p><p class=\"lead\">Not sure which treatment is right for you? I’m always happy to help you choose.")}<div class="container treatment-jumps">${treatments.map((t) => `<a href="#${t.id}">${t.name}<span>£${t.price}</span></a>`).join("")}</div><div class="container treatment-details">${treatments.map((t, i) => `<article class="treatment-detail" id="${t.id}"><div class="detail-visual${t.secondImage ? " detail-pair" : ""}"><img src="/assets/${t.image}" alt="${t.alt}" width="1131" height="1600" loading="lazy">${t.secondImage ? `<img class="detail-secondary" src="/assets/${t.secondImage}" alt="${t.secondAlt}" width="1131" height="1600" loading="lazy">` : ""}<span class="treatment-number">0${i + 1}</span></div><div><p class="eyebrow">${t.duration} minutes · £${t.price}</p><h2>${t.name}</h2><p class="lead">${t.introduction}</p>${t.paragraphs.map((p) => `<p>${p}</p>`).join("")}${book(t.id === "led-reset" ? "Book this treatment" : "Book this facial")}</div></article>`).join("")}</div><div class="container">${seasonal}<section class="faq-section"><h2>A few things you might be wondering.</h2><details><summary>Which facial should I choose?</summary><p>You don’t need to know exactly what your skin needs before booking. If you’re unsure which treatment to choose, just send me a message and I’ll be happy to help.</p></details><details><summary>Do you offer paid add-ons or courses?</summary><p>There are currently no separate paid add-ons or treatment courses. The menu is kept simple and each appointment is personalised. Additional treatments or courses may be introduced as the clinic develops.</p></details><details><summary>Can LED be included in my facial?</summary><p>Yes, LED light therapy may be incorporated into The Reset Facial or The Advanced Reset Facial where I feel it would be beneficial for your skin.</p><p>As each facial is personalised, other elements of the treatment may be adapted to allow sufficient time.</p></details><details><summary>Is extra time needed for my first appointment?</summary><p>Please allow a little extra time for a full consultation and skin assessment at your first appointment.</p></details></section></div>${booking()}`,
  },
  "/the-clinic/": {
    title: "Your Visit | The Skin Reset Clinic, Cheadle Hulme",
    description:
      "Your visit to The Skin Reset Clinic in Cheadle Hulme. Appointments on Fridays and Saturdays, a personal consultation and time to relax.",
    body: `${pageIntro("The clinic · Cheadle Hulme", "Your space.<br>Time to switch off.", "A calm, private space designed for you to relax, unwind and enjoy a little time for yourself.")}<section class="container editorial"><div><p class="eyebrow">A little space for yourself</p><h2>Thoughtful skincare.<br>A calm, personal visit.</h2><p>The Skin Reset Clinic is a calm, private and welcoming space where you can step away from the busyness of everyday life and enjoy a little time for yourself.</p><p>With just one client at a time, appointments are unhurried, giving you the opportunity to relax and unwind.</p><p>From the peaceful surroundings to the comfort of a heated treatment bed, every detail has been carefully considered to help you feel comfortable and at ease.</p><p>The Skin Reset Clinic is based in Cheadle Hulme, with the full address provided once your appointment is confirmed.</p><a class="text-link" href="/booking-information/">Plan your first visit ${icon("arrow")}</a></div><div class="editorial-image clinic-photo"><img src="/assets/clinic-room.webp" alt="A view into The Skin Reset Clinic, with Amy providing a facial in the private treatment room" width="1600" height="1131" loading="lazy"></div></section><section class="soft-section"><div class="container visit-grid"><div><h2>Why I Chose Circadia</h2><p>I work with Circadia, a professional skincare range that focuses on supporting the skin’s natural functions and maintaining healthy skin.</p><p>What I particularly love about Circadia is the flexibility it gives me to create individual treatments. With a wide range of professional products, enzymes and masks, I can carefully select and combine ingredients to suit different skin types and concerns.</p></div><div><h2>Dermalux LED Light Therapy</h2><p>I’ve also invested in the Dermalux Flex MD, a professional LED light therapy device that uses different wavelengths of light to support skin health and natural rejuvenation.</p><p>This gentle, non-invasive technology complements my personalised approach to skincare and can be offered as a standalone treatment or incorporated into a facial where appropriate.</p></div></div></section>${booking()}`,
  },
  "/contact/": {
    title: "Contact & Book a Facial | The Skin Reset Clinic",
    description:
      "Book a bespoke facial with Amy in Cheadle Hulme online with a £20 card deposit. For questions, WhatsApp or text 07814 079580.",
    body: `${pageIntro("Let’s find your reset", "Good skin starts<br>with a conversation.", "Choose your treatment and appointment online. If you are unsure which facial is right for you, Amy is happy to help.")}<section class="container contact-grid"><div><p class="eyebrow">Get in touch</p><h2>Say hello to Amy.</h2><div class="contact-actions">${book()}${wa("Ask Amy a question", "outline")}<a class="button outline" href="sms:+447814079580">${icon("phone")}Text ${clinic.phone}</a><a class="button outline" href="${clinic.instagram}" target="_blank" rel="noopener noreferrer">${icon("instagram")}Message on Instagram</a></div><p>You can also send a message to <strong>The Skin Reset Clinic</strong> on Facebook.</p><p class="small">Book online with your basic contact details and a £20 card deposit per treatment. Your confirmation and appointment reminder are sent by email. Amy handles consultation and medical information separately.</p></div><div class="contact-note"><p class="eyebrow">Cheadle Hulme</p><h2>A time for you.</h2><dl><dt>Friday</dt><dd>9.30am, 11.00am &amp; 12.30pm</dd><dt>Saturday</dt><dd>9.30am &amp; 11.00am</dd></dl><p>Choose from the available appointments online. The full clinic address is shared after your booking is confirmed.</p><a class="text-link" href="/booking-information/">Booking &amp; cancellations ${icon("arrow")}</a></div></section>`,
  },
  "/booking-information/": {
    title: "Booking Information & Cancellations | The Skin Reset Clinic",
    description:
      "How to book at The Skin Reset Clinic, including your £20 deposit, payment information, first visit and 48-hour cancellation and changes policy.",
    body: `${pageIntro("Before your visit", "Booking information.", "Everything you need to know about arranging your appointment.")}<section class="container policy prose"><h2>How to book</h2><p>Choose your treatment and an available appointment in our <a href="${clinic.bookingUrl}">online booking system</a>. If you need help choosing a treatment, contact Amy by text or WhatsApp on <a href="tel:+447814079580">${clinic.phone}</a>.</p><ol><li>A <strong>£20 deposit per treatment, paid securely by card online</strong>, is required to secure your appointment.</li><li>The remaining balance is payable after your treatment, either by <strong>cash or bank transfer</strong>.</li><li>The <strong>full clinic address</strong> will be shared once your booking is confirmed.</li><li>You will receive a booking confirmation and appointment reminder by email. Amy will arrange consultation and medical information separately.</li><li>For your first appointment, please allow a little extra time for a full consultation and skin assessment.</li></ol><h2>Cancellations &amp; changes</h2><p>Please give at least <strong>48 hours’ notice</strong> if you need to cancel or rearrange your appointment.</p><p>With <strong>at least 48 hours’ notice</strong>, your <strong>£20 deposit can be refunded or transferred to a new appointment</strong>.</p><p>With less than 48 hours’ notice, or for a missed appointment, <strong>the deposit will normally be retained, subject to applicable consumer rights</strong>.</p><p>Use the private manage-booking link in your confirmation email to view, reschedule or cancel, subject to the cancellation policy. Contact Amy directly about deposit refunds or if you need help.</p>${wa("Contact Amy")}</section>${booking()}`,
  },
  "/privacy/": {
    title: "Privacy Information | The Skin Reset Clinic",
    description:
      "Privacy information for The Skin Reset Clinic. Ask Amy for the full or short privacy notice and information about treatment records.",
    body: `${pageIntro("Your information", "Privacy, with care.", "At The Skin Reset Clinic, your privacy is important to me.")}<section class="container policy prose"><p>During your consultation and treatments, I collect certain personal information to help me provide safe, appropriate and personalised skincare.</p><p>Your information is treated confidentially and handled in accordance with UK data protection legislation.</p><p>For more information about how your personal information is collected, used, stored and protected, please read my full Privacy Notice.</p><p>Please contact me for a copy of the full Privacy Notice.</p>${wa("Request the full Privacy Notice")}<h2>Online booking</h2><p>The separate booking system collects your contact details and appointment choices to manage your booking and send confirmations and reminders. Card deposits are processed securely by Stripe. Consultation and medical information are arranged separately with Amy.</p><h2>Contacting the clinic</h2><p>WhatsApp, Instagram and Facebook links take you to those services. Information you share there is also handled under the relevant service’s privacy terms.</p><p>This website uses Vercel Web Analytics to measure visits and improve the site without analytics cookies. You can opt out using Website analytics at the bottom of the page. This website has no enquiry form or advertising trackers.</p></section>`,
  },
  "/404/": {
    title: "Page Not Found | The Skin Reset Clinic",
    description: "Find your way back to The Skin Reset Clinic.",
    body: `${pageIntro("A small detour", "Let’s find your way back.", "This page could not be found. Your reset is still here.")}<div class="container not-found"><a class="button primary" href="/">Back to home ${icon("arrow")}</a><a class="button outline" href="/treatments/">Explore treatments</a></div>`,
  },
};

const origin = "https://www.theskinresetclinic.co.uk";
const schema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: clinic.name,
  url: origin,
  description: pages["/"].description,
  telephone: "+447814079580",
  areaServed: { "@type": "Place", name: "Cheadle Hulme" },
  priceRange: "£45–£90",
  sameAs: [clinic.instagram],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Bespoke facials",
    itemListElement: treatments.map((t) => ({
      "@type": "Offer",
      price: String(t.price),
      priceCurrency: "GBP",
      itemOffered: { "@type": "Service", name: t.name, description: t.summary },
    })),
  },
};
for (const [path, page] of Object.entries(pages)) {
  const canonical = path === "/404/"
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${origin}${path}"><meta property="og:url" content="${origin}${path}">`;
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}">${canonical}<meta name="theme-color" content="#faf6f0"><meta property="og:type" content="website"><meta property="og:locale" content="en_GB"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:image" content="${origin}/assets/clinic-room.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/brand-symbol.webp"><link rel="preload" href="/assets/cormorant-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><script src="/site.js" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script></head><body><a class="skip-link" href="#main">Skip to content</a>${header(path)}<main id="main">${page.body}</main>${footer()}${websiteAnalytics}</body></html>`;
  const target = path === "/" ? out : new URL(path.slice(1), out);
  await mkdir(target, { recursive: true });
  await writeFile(new URL("index.html", target), html);
  if (path === "/404/") await writeFile(new URL("404.html", out), html);
}
const locations = Object.keys(pages)
  .filter((path) => path !== "/404/")
  .map((path) => `  <url><loc>${origin}${path}</loc></url>`)
  .join("\n");
await writeFile(new URL("sitemap.xml", out),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`,
);
await writeFile(new URL("robots.txt", out),
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
console.log(`Built ${Object.keys(pages).length} pages into dist/`);
