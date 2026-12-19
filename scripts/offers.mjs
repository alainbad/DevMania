// Fixed-scope offer pages: Launch Site, AI Ops Pilot and E-invoicing Readiness.
// Proof and testimonial sections are intentionally absent until real, approved client material exists.
import fs from 'node:fs';

export const whatsapp = '971566407476';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa = msg => 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(msg);
const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Zm5.4 13.3c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.4Z"/></svg>';
const waButton = (msg, label = 'Talk to us on WhatsApp', cls = 'o-btn') => `<a class="${cls}" href="${esc(wa(msg))}" target="_blank" rel="noopener noreferrer" data-offer-whatsapp>${waIcon}${esc(label)}</a>`;

const launchVisual = `<div class="o-pic"><span class="o-samp">Sample design</span><div class="o-browser" aria-hidden="true"><div class="o-bbar"><i></i><i></i><i></i><span>yourcompany.ae</span></div><div class="o-site"><div class="o-l"><div class="o-snav"><b>Al Noor Trading</b><span>Products · About · Contact</span></div><h4>Packaging supplies, delivered across the GCC.</h4><p>Cartons, stretch film and pallets. Stock in Jebel Ali, quotes the same day.</p><span class="o-sbtn">Ask for a quote</span></div><div class="o-r"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><rect x="18" y="96" width="70" height="52" fill="#c98a4b"/><rect x="18" y="96" width="70" height="10" fill="#b0763e"/><rect x="60" y="56" width="62" height="44" fill="#d9a066"/><rect x="60" y="56" width="62" height="9" fill="#bf8650"/><rect x="96" y="104" width="78" height="44" fill="#e2b27c"/><rect x="96" y="104" width="78" height="9" fill="#c99560"/><rect x="0" y="148" width="200" height="12" fill="#8a6a45"/><rect x="0" y="160" width="200" height="40" fill="#162129"/><rect x="14" y="160" width="12" height="16" fill="#6e5438"/><rect x="94" y="160" width="12" height="16" fill="#6e5438"/><rect x="174" y="160" width="12" height="16" fill="#6e5438"/></svg></div></div><div class="o-tiles"><div>Cartons<small>12 sizes</small></div><div>Stretch film<small>Hand and machine</small></div><div>Pallets<small>Wood and plastic</small></div></div></div><div class="o-toast" aria-hidden="true"><span class="o-dot"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/></svg></span><span><b>New enquiry from the site</b>200 cartons, delivery to Jebel Ali</span></div></div>`;

const pilotVisual = `<div class="o-pic"><span class="o-samp">Sample data</span><div class="o-app" aria-hidden="true"><div class="o-apph"><b>Quote comparison, RFQ 2231</b><span>Read from 3 supplier emails</span></div><div class="o-files"><span>Quote_Supplier_A.pdf</span><span>offer-B.xlsx</span><span>Email from Supplier C</span></div><table class="o-q"><thead><tr><th>Supplier</th><th>Unit price</th><th>Lead time</th><th>Terms</th></tr></thead><tbody><tr><td>Supplier A</td><td>AED 14.20</td><td>21 days</td><td>30 days</td></tr><tr class="o-best"><td>Supplier B <span class="o-flag">suggested</span></td><td>AED 13.85</td><td>14 days</td><td>60 days</td></tr><tr><td>Supplier C</td><td>AED 13.10</td><td>45 days</td><td>Advance <span class="o-flag">flagged</span></td></tr></tbody></table><div class="o-appf"><span class="o-who2">Waiting for buyer approval</span><span class="o-fake o-g">Edit</span><span class="o-fake">Approve</span></div></div></div>`;

const node = (cls, icon, title, sub, own) => `<div class="o-node${cls}"><span class="o-ic"><svg viewBox="0 0 24 24">${icon}</svg></span><span><b>${title}</b><small>${sub}</small></span><span class="o-own">${own}</span></div>`;
const einvoiceVisual = `<div class="o-pic"><div class="o-flow" role="img" aria-label="How invoices flow: your systems, then the connector DevMania builds, then the accredited provider you choose, then the tax authority.">${[
  node('', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>', 'Your systems', 'Invoicing tool, ERP or spreadsheets', 'Yours'),
  node(' o-us', '<path d="M8 7 4 12l4 5M16 7l4 5-4 5M14 4l-4 16"/>', 'The connector', 'Maps fields, checks data, sends', 'DevMania builds'),
  node('', '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>', 'Accredited provider', 'The one you appoint', 'You choose'),
  node('', '<path d="M4 21h16M6 21V10M10 21V10M14 21V10M18 21V10M3 10l9-6 9 6"/>', 'Tax authority', 'Receives the invoice data', 'Via provider')
].join('<div class="o-arrow" aria-hidden="true"></div>')}</div><div class="o-dates"><div><strong>31 Mar 2027</strong><span>Appoint your accredited provider</span></div><div><strong>1 Jul 2027</strong><span>Go live with e-invoicing</span></div></div><p class="o-note">Dates for businesses under AED 50M revenue, set by Ministerial Decision No. 244 of 2025, Article 5. Confirm with your tax advisor.</p></div>`;

// Official source for every e-invoicing date on the site. Checked 19 December 2026.
export const einvoiceSource = 'https://tax.gov.ae/datafolder/Files/Legislation/2025/Ministerial%20Decision%20No.%20244%20of%202025%20on%20The%20Implementation%20of%20the%20Electronic%20Invoicing%20System.pdf';
const einvoiceDeadlines = ['UAE e-invoicing deadlines', 'Ministerial Decision No. 244 of 2025 sets when each group must appoint an Accredited Service Provider and start issuing e-invoices.', [
  ['Annual revenue under AED 50 million', 'Appoint a provider by 31 March 2027', 'Go live by 1 July 2027'],
  ['Annual revenue of AED 50 million or more', 'Appointment deadline has passed', 'Go live by 1 January 2027'],
  ['Government entities', 'Appoint a provider by 31 March 2027', 'Go live by 1 October 2027']],
  'Businesses that only sell to consumers (B2C) are outside the system until a later ministerial decision. Revenue means gross income in your most recent accounting period.'];

export const offers = [
  {
    slug: 'launch-site', name: 'Launch Site',
    title: 'Launch Site: Business Website in Two Weeks, From AED 4,500',
    description: 'A fixed-scope business website for UAE trading and service companies, live in two weeks. 5 to 7 pages, WhatsApp enquiries, basic SEO. From AED 4,500.',
    h1: 'A proper website for your business, live in two weeks.',
    lede: 'For UAE trading and service companies that win work on WhatsApp but still send buyers to an old site, or to no site at all.',
    facts: [['From', 'AED 4,500'], ['Live in', '2 weeks']],
    msg: "Hi DevMania, I'd like to talk about a Launch Site.",
    visual: launchVisual,
    who: ['Who it’s for', 'Small teams with a real business and a weak front door.', [
      ['Trading and distribution', 'Buyers and suppliers check your site before they send a purchase order.'],
      ['Logistics and freight', 'Shippers want your services, coverage and a fast way to ask for a rate.'],
      ['Service businesses', 'Clubs, studios and firms that need bookings or enquiries, not a brochure.']]],
    get: ['A fixed scope, so the price holds.', [
      ['5 to 7 pages', 'Home, services or products, about, contact and what your buyers ask for.'],
      ['WhatsApp button and enquiry form', 'Enquiries reach you where you already answer them.'],
      ['Basic SEO', 'Page titles, descriptions, sitemap and a fast mobile build.'],
      ['Google Business profile setup', 'So you show up on Maps with the right hours and number.'],
      ['Built for phones first', 'Most of your visitors will open it from WhatsApp.'],
      ['Arabic version', 'Available as an add-on.', true]]],
    plan: ['Two weeks, start to live', 'You review twice. We do the rest.', ['Week 1', 'Week 2'], [
      ['Kick-off', 0, 18, 'Call and content'], ['Design', 14, 38, 'Home page for review'], ['Build', 46, 40, 'All pages, forms, SEO'], ['Go live', 84, 16, 'Live', true]]],
    price: ['AED 4,500', 'Excluding VAT. Your fixed price depends on page count and content, and you get it before we start.', [
      ['Payment', '50% to start, 50% at launch'],
      ['After launch', 'Care Plan from AED 400 a month: hosting, backups, updates and small fixes'],
      ['Need bookings, payments or a store?', 'That is the Booking or Store Site, from AED 9,000']]],
    faq: [
      ['What do I need to give you?', 'Your logo, your services or product list, and a few photos if you have them. We write and tidy the rest with you.'],
      ['Is hosting included?', 'Hosting, backups and updates come with the Care Plan, from AED 400 a month.'],
      ['Can I change it later?', 'Yes. Small fixes are part of the Care Plan. Bigger changes are quoted first.'],
      ['Do you do Arabic?', 'Yes, as an add-on. Tell us at the start so the layout works both ways.']]
  },
  {
    slug: 'ai-ops-pilot', name: 'AI Ops Pilot',
    title: 'AI Ops Pilot: Automate One Workflow in 3 to 4 Weeks, From AED 9,500',
    description: 'Automate one repeated task, like reading supplier quotes or sorting enquiries, with human approval on every result. From AED 9,500, then from AED 500 a month.',
    h1: 'Take one repeated task off your team’s desk.',
    lede: 'We automate one workflow, like reading supplier quotes or sorting enquiries. A person approves every result, and we measure it against the manual way.',
    facts: [['From', 'AED 9,500'], ['Pilot length', '3 to 4 weeks']],
    msg: "Hi DevMania, I'd like to talk about an AI Ops Pilot.",
    visual: pilotVisual,
    who: ['Pick one workflow', 'One task, done well, beats a big AI project that never ships.', [
      ['Quote extraction and comparison', 'Supplier quotes arrive as PDFs, sheets and emails. The pilot reads them into one table for your buyer.'],
      ['Enquiry triage', 'Incoming emails and WhatsApp messages get sorted, tagged and drafted a reply. Your team sends it.'],
      ['Document data entry', 'Invoices, packing lists and delivery notes are read and entered into your system, ready to check.']]],
    get: ['A working pilot on your real documents, not a demo.', [
      ['Workflow mapping', 'We sit with the people who do the task today.'],
      ['The pilot, built on your data', 'Connected to the inbox, folder or system the task lives in.'],
      ['Human approval on every output', 'Nothing goes out or into your system until someone approves it.'],
      ['Before and after numbers', 'Time per item and error rate, measured against the manual way.'],
      ['Data handling note', 'What data is used, where it is processed and how keys are kept on the server.'],
      ['Handover and training', 'Your team runs it. We stay on call.']]],
    plan: ['Three to four weeks', 'Measured from the first day, so you know if it paid off.', ['Week 1', 'Week 2', 'Week 3', 'Week 4'], [
      ['Map', 0, 22, 'Task and baseline'], ['Build', 20, 40, 'Pilot on real documents'], ['Run', 55, 30, 'Live, with approval'], ['Review', 82, 18, 'Results', true]]],
    price: ['AED 9,500', 'Excluding VAT. Then from AED 500 a month to run, depending on volume.', [
      ['Payment', '50% to start, 50% when the pilot goes live'],
      ['Running costs', 'From AED 500 a month for hosting, AI usage and support, in one fee'],
      ['Scope', 'One workflow per pilot. More workflows are quoted after you see the results.']]],
    faq: [
      ['Will the AI send things on its own?', 'No. Every output waits for a person on your team to approve it.'],
      ['What happens to our documents?', 'They are used only for your pilot. We explain where they are processed before we start.'],
      ['Do we need new software?', 'Usually not. The pilot connects to the email, folders or system you already use.'],
      ['What if it saves less than we hoped?', 'You’ll see the numbers at the end and decide whether to keep it running.']]
  },
  {
    slug: 'e-invoicing-readiness', name: 'E-invoicing Readiness',
    title: 'UAE E-invoicing Integration for Your ERP, From AED 7,500',
    description: 'Get ready for UAE e-invoicing. We connect your ERP, invoicing tool or spreadsheets to your accredited provider and test it before go-live. From AED 7,500.',
    h1: 'UAE e-invoicing: connect your invoices to your provider before go-live.',
    lede: 'You choose an accredited provider. We connect your invoicing tool, ERP or spreadsheets to it, so invoices flow without retyping. For trading companies and other businesses under AED 50 million revenue, go-live is 1 July 2027.',
    facts: [['From', 'AED 7,500'], ['Timeline', 'After discovery']],
    msg: "Hi DevMania, I'd like to talk about E-invoicing Readiness.",
    warn: 'DevMania is not an accredited e-invoicing service provider. We build the connection to the provider you appoint.',
    visual: einvoiceVisual,
    deadlines: einvoiceDeadlines,
    related: [['Software for UAE trading companies', '/industries/trading-companies/'], ['API integration for websites and apps', '/services/api-integration/']],
    who: ['Who it’s for', 'Businesses whose invoices don’t come out of a ready-made e-invoicing system.', [
      ['Custom or older ERPs', 'Your system works, but it was never built to talk to an e-invoicing provider.'],
      ['Spreadsheet invoicing', 'Invoices are built in Excel or a simple tool and need clean, structured data.'],
      ['Website and order forms', 'Online orders or portals that create invoices need to feed the same flow.']]],
    get: ['Integration work, alongside your provider and your accountant.', [
      ['System review', 'Where your invoices come from today and what data is missing.'],
      ['Field mapping', 'Your data matched to the fields your provider requires.'],
      ['The connector', 'Built and documented, with error alerts when an invoice fails.'],
      ['Testing with your provider', 'Run against their test setup before anything goes live.'],
      ['Go-live support', 'We watch the first live invoices with your team.'],
      ['Handover', 'Documentation your team or accountant can follow.']]],
    plan: ['How it runs', 'Every connector is scoped after a short discovery, so the quote is real.', ['Discovery', 'Build', 'Test', 'Live'], [
      ['Discovery', 0, 24, 'Systems and scope'], ['Build', 22, 36, 'Mapping and connector'], ['Test', 52, 28, 'With your provider'], ['Go live', 78, 22, 'Live invoices', true]]],
    price: ['AED 7,500', 'Excluding VAT. Your fixed price depends on your systems and invoice volume, and is set after discovery.', [
      ['Payment under AED 15,000', '50% to start, 50% at go-live'],
      ['Payment above AED 15,000', '30% to start, 40% when testing with your provider passes, 30% at go-live'],
      ['Not included', 'The accredited provider’s own fees, and tax or accounting advice']]],
    faq: [
      ['Who has to use e-invoicing in the UAE?', 'Businesses subject to the system, in phases set by Ministerial Decision No. 244 of 2025. Businesses under AED 50 million annual revenue must appoint an Accredited Service Provider by 31 March 2027 and go live by 1 July 2027. Businesses that only sell to consumers are outside the system until a later decision.'],
      ['What is an Accredited Service Provider?', 'A provider accredited under the UAE e-invoicing system. Every business in scope must appoint one. Your invoices go through that provider, so your systems need to send it clean, complete data.'],
      ['Are you an accredited provider?', 'No. You appoint an accredited provider. We connect your systems to them.'],
      ['Which providers do you work with?', 'The one you choose. We check their technical requirements during discovery.'],
      ['Do you replace my accountant?', 'No. Your accountant keeps the tax and compliance work. We do the build.'],
      ['When should we start?', 'Before your provider deadline, so there is time to test. Discovery takes a short call.'],
      ['Can we start before our deadline?', 'Yes. Voluntary implementation has been open since 1 July 2026, so you can test and go live early.']]
  }
];

export const offerPaths = offers.map(o => '/offers/' + o.slug + '/');

// Industry page for UAE trading companies. It points to the offers above and makes no client or result claims.
const tradingVisual = `<div class="o-pic"><div class="o-flow" role="img" aria-label="How a trading company's work can connect: orders and supplier quotes, then the ERP or accounting system, then invoices, then the accredited e-invoicing provider.">${[
  node('', '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>', 'Orders and quotes', 'Website, WhatsApp, supplier emails', 'Coming in'),
  node(' o-us', '<path d="M8 7 4 12l4 5M16 7l4 5-4 5M14 4l-4 16"/>', 'Integrations', 'No retyping between systems', 'DevMania builds'),
  node('', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>', 'ERP or accounting', 'Stock, customers, invoices', 'Yours'),
  node('', '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>', 'E-invoicing provider', 'The one you appoint', 'You choose')
].join('<div class="o-arrow" aria-hidden="true"></div>')}</div><div class="o-dates"><div><strong>31 Mar 2027</strong><span>Appoint your e-invoicing provider</span></div><div><strong>1 Jul 2027</strong><span>Go live with e-invoicing</span></div></div><p class="o-note">Dates for businesses under AED 50M revenue, set by Ministerial Decision No. 244 of 2025, Article 5. Confirm with your tax advisor.</p></div>`;

export const trading = {
  path: '/industries/trading-companies/', name: 'Trading companies',
  title: 'Software and Integrations for UAE Trading Companies',
  description: 'E-invoicing, ERP and API integrations, and workflow automation for UAE trading and distribution companies. Fixed-scope offers from AED 4,500.',
  h1: 'Software and integrations for UAE trading companies.',
  lede: 'Trading and distribution teams run on quotes, purchase orders, stock and invoices spread across email, WhatsApp, spreadsheets and an ERP. We connect those systems, get your invoices ready for e-invoicing, and take repeated tasks off your team.',
  facts: [['Offers from', 'AED 4,500'], ['E-invoicing go-live', '1 July 2027']],
  msg: "Hi DevMania, I run a trading company and I'd like to talk about our systems.",
  needs: ['What trading companies need now', 'Three pieces of work come up again and again. Start with the one that has a deadline.', [
    ['E-invoicing connection', 'If your annual revenue is under AED 50 million, you must appoint an accredited provider by 31 March 2027 and go live by 1 July 2027. Your invoicing tool or ERP has to send that provider clean, complete data.', '/offers/e-invoicing-readiness/', 'See E-invoicing Readiness, from AED 7,500'],
    ['ERP and API integrations', 'Orders from your website, stock in your warehouse system and customers in your accounting tool often live apart. We connect them so a sale is entered once.', '/services/api-integration/', 'How we plan an API integration'],
    ['Operations automation', 'Reading supplier quotes into one comparison table, sorting enquiries or entering packing lists and delivery notes. A person on your team approves every result.', '/offers/ai-ops-pilot/', 'See AI Ops Pilot, from AED 9,500']]],
  start: ['Where to start', 'Pick by what is closest to a deadline or costs your team the most hours.', [
    ['Invoices built in Excel or an older ERP', 'Start with E-invoicing Readiness. We review where your invoices come from and what data is missing.'],
    ['A sale typed into two or three systems', 'Start with one integration, for example website orders into your ERP.'],
    ['Buyers comparing supplier quotes by hand', 'Start with an AI Ops Pilot on your real quotes, measured against the manual way.'],
    ['No website, or an old one buyers don’t trust', 'Start with a Launch Site, live in two weeks.']]],
  prices: ['Offers with a starting price', 'All prices exclude VAT. Your fixed price is set after a short discovery call.', [
    ['E-invoicing Readiness', 'From AED 7,500', '/offers/e-invoicing-readiness/'],
    ['AI Ops Pilot', 'From AED 9,500, then from AED 500 a month', '/offers/ai-ops-pilot/'],
    ['Launch Site', 'From AED 4,500', '/offers/launch-site/'],
    ['Custom integration', 'Quoted after you send a brief', '/services/api-integration/']]],
  faq: [
    ['Do trading companies need e-invoicing in the UAE?', 'Yes, if they are subject to the system and sell to other businesses. Businesses under AED 50 million annual revenue must appoint an Accredited Service Provider by 31 March 2027 and go live by 1 July 2027, under Ministerial Decision No. 244 of 2025.'],
    ['Do we need a new ERP?', 'Usually not. We connect the ERP, accounting tool or spreadsheets you already use to your provider and to your other systems.'],
    ['Can you connect our website orders to our ERP?', 'Yes, where the ERP offers an API or a supported import. We check that during discovery, before you pay for the build.'],
    ['Are you an accredited e-invoicing provider?', 'No. You appoint an accredited provider. We build the connection between your systems and that provider.'],
    ['Do you work with free zone companies?', 'Yes. These offers are open to mainland and free zone companies. Your accountant confirms how e-invoicing applies to your entity.']]
};

function renderTrading(t) {
  const [needH, needP, needs] = t.needs;
  const [startH, startP, starts] = t.start;
  const [priceH, priceP, prices] = t.prices;
  return `<div class="offer">${offerNav('')}
<nav class="breadcrumbs o-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t.name)}</span></nav>
<section class="o-hero"><div class="o-hero-grid"><div><p class="o-kicker">For trading companies</p><h1>${esc(t.h1)}</h1><p class="o-lede">${esc(t.lede)}</p><div class="o-facts">${t.facts.map(([k, v]) => `<div><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>${waButton(t.msg)}</div>${tradingVisual}</div></section>
<section class="o-sec"><div class="o-split"><div><h2>${esc(needH)}</h2><p>${esc(needP)}</p></div><div class="o-who">${needs.map(([h, p, href, label]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p><p><a class="o-more" href="${href}">${esc(label)}</a></p></div>`).join('')}</div></div></section>
${deadlinesSection(einvoiceDeadlines)}
<section class="o-sec"><div class="o-split"><div><h2>${esc(startH)}</h2><p>${esc(startP)}</p></div><ul class="o-get">${starts.map(([h, p]) => `<li>${esc(h)}<span>${esc(p)}</span></li>`).join('')}</ul></div></section>
<section class="o-sec"><div class="o-split"><div><h2>${esc(priceH)}</h2><p>${esc(priceP)}</p></div><div class="o-terms"><dl>${prices.map(([dt, dd, href]) => `<div><dt><a href="${href}">${esc(dt)}</a></dt><dd>${esc(dd)}</dd></div>`).join('')}</dl></div></div></section>
<section class="o-sec" id="questions"><div class="o-split"><div><h2>Questions</h2></div><div class="o-faq">${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
<section class="o-cta"><div><h2>Tell us how your orders and invoices move today.</h2><p>Dubai and Beirut. One conversation, a fixed scope and a clear price.</p></div>${waButton(t.msg, 'Message us about your systems')}</section>
</div>`;
}
export const industryPaths = [trading.path];

function offerNav(current) {
  return `<nav class="o-subnav" aria-label="DevMania offers">${offers.map(o => `<a href="/offers/${o.slug}/"${o.slug === current ? ' aria-current="page"' : ''}>${esc(o.name)}</a>`).join('')}</nav>`;
}

function deadlinesSection([h, p, rows, note]) {
  return `<section class="o-sec" id="deadlines"><div class="o-split"><div><h2>${esc(h)}</h2><p>${esc(p)}</p></div><div><table class="o-deadlines"><thead><tr><th scope="col">Who</th><th scope="col">Provider</th><th scope="col">E-invoicing</th></tr></thead><tbody>${rows.map(([who, appoint, live]) => `<tr><th scope="row">${esc(who)}</th><td>${esc(appoint)}</td><td>${esc(live)}</td></tr>`).join('')}</tbody></table><p class="o-note">${esc(note)} Source: <a href="${esc(einvoiceSource)}" target="_blank" rel="noopener">Ministerial Decision No. 244 of 2025, Article 5</a>, published by the Federal Tax Authority. Confirm how it applies to you with your tax advisor.</p></div></div></section>`;
}
const relatedLinks = items => `<p class="o-related">Related: ${items.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join(' · ')}</p>`;
const faqSchema = faq => ({'@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))});

function render(o) {
  const [whoH, whoP, whoItems] = o.who;
  const [getP, getItems] = o.get;
  const [planH, planP, cols, rows] = o.plan;
  const [price, priceNote, terms] = o.price;
  const u = (100 / cols.length) + '%';
  return `<div class="offer">${offerNav(o.slug)}
<section class="o-hero"><div class="o-hero-grid"><div><p class="o-kicker">${esc(o.name)}</p><h1>${esc(o.h1)}</h1><p class="o-lede">${esc(o.lede)}</p><div class="o-facts">${o.facts.map(([k, v]) => `<div><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>${waButton(o.msg)}${o.warn ? `<div class="o-warn"><i aria-hidden="true"></i><span>${esc(o.warn)}</span></div>` : ''}</div>${o.visual}</div></section>
${o.deadlines ? deadlinesSection(o.deadlines) : ''}
<section class="o-sec"><div class="o-split"><div><h2>${esc(whoH)}</h2><p>${esc(whoP)}</p></div><div class="o-who">${whoItems.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div></div></section>
<section class="o-sec"><div class="o-split"><div><h2>What you get</h2><p>${esc(getP)}</p></div><ul class="o-get">${getItems.map(([h, p, add]) => `<li${add ? ' class="o-add"' : ''}>${esc(h)}<span>${esc(p)}</span></li>`).join('')}</ul></div></section>
<section class="o-sec"><div class="o-split"><div><h2>${esc(planH)}</h2><p>${esc(planP)}</p></div><div class="o-plan"><div class="o-weeks"><div></div><div>${cols.map(c => `<span>${esc(c)}</span>`).join('')}</div></div>${rows.map(([label, left, width, text, hot]) => `<div class="o-row"><b>${esc(label)}</b><div class="o-track" style="--u:${u}"><div class="o-bar${hot ? ' o-hot' : ''}" style="left:${left}%;width:${width}%">${esc(text)}</div></div></div>`).join('')}</div></div></section>
<section class="o-sec"><div class="o-price"><div><h2>Price</h2><p class="o-big"><small>From</small> ${esc(price)}</p><p class="o-note">${esc(priceNote)}</p></div><div class="o-terms"><dl>${terms.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${esc(dd)}</dd></div>`).join('')}</dl></div></div></section>
<section class="o-sec" id="questions"><div class="o-split"><div><h2>Questions</h2>${o.related ? relatedLinks(o.related) : ''}</div><div class="o-faq">${o.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
<section class="o-cta"><div><h2>Tell us what you need. We reply on WhatsApp.</h2><p>Dubai and Beirut. One conversation, a fixed scope and a clear price.</p></div>${waButton('Hi DevMania, I would like to talk about the ' + o.name + '.', 'Message us about the ' + o.name)}</section>
</div>`;
}

const brandText = '<a class="journal-brand" href="/">Dev<span>Mania</span><small>YOUR AMBITION IS OUR NEXT BUILD</small></a>';
const brandLogo = '<a class="o-brand" href="/" aria-label="DevMania home"><span class="o-brand-image"><img src="/assets/logo.png" alt="DevMania" width="180" height="240"></span><span class="o-brand-wordmark" aria-hidden="true">Dev<span>Mania</span></span></a>';
const fontLinks = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/offers.css">';

export function buildOffers(page, write, org, origin) {
  fs.copyFileSync('src/offers.css', 'dist/offers.css');
  for (const o of offers) {
    const path = '/offers/' + o.slug + '/';
    const service = {'@type': 'Service', name: o.name, description: o.description, url: origin + path, provider: org, areaServed: {'@type': 'Country', name: 'United Arab Emirates'},
      offers: {'@type': 'Offer', priceCurrency: 'AED', priceSpecification: {'@type': 'PriceSpecification', minPrice: Number(o.price[0].replace(/\D/g, '')), priceCurrency: 'AED', valueAddedTaxIncluded: false}}};
    const schema = {'@context': 'https://schema.org', '@graph': [service, faqSchema(o.faq)]};
    let html = page(o.title, o.description, path, render(o), schema);
    if (!html.includes(brandText)) throw new Error('Offer pages expect the journal header brand.');
    html = html.replace(brandText, brandLogo).replace('</head>', fontLinks + '</head>').replace('<body>', '<body class="offer-page">');
    write(path.slice(1), html);
  }
  const t = trading;
  const crumbs = {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: origin + '/'}, {'@type': 'ListItem', position: 2, name: t.name, item: origin + t.path}]};
  const tradingSchema = {'@context': 'https://schema.org', '@graph': [{'@type': 'WebPage', name: t.title, description: t.description, url: origin + t.path, about: {'@type': 'Service', name: 'Software, e-invoicing integration and automation for trading companies', provider: org, areaServed: {'@type': 'Country', name: 'United Arab Emirates'}, audience: {'@type': 'BusinessAudience', name: 'UAE trading and distribution companies'}}}, faqSchema(t.faq), crumbs]};
  let html = page(t.title, t.description, t.path, renderTrading(t), tradingSchema);
  html = html.replace(brandText, brandLogo).replace('</head>', fontLinks + '</head>').replace('<body>', '<body class="offer-page">');
  write(t.path.slice(1), html);
  return ['offers.css'];
}
