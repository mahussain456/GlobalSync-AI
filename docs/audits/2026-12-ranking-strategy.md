# GlobalSync AI: ranking strategy

Written 9 December 2026. Companion file: `2026-12-keyword-research.xlsx` in this folder.

## The short version

The site does not rank because Google does not trust it yet, and it has given Google too many pages to judge. It has zero backlinks (Ahrefs Domain Rating 0). Google indexed 131 pages in July and only 41 by October. In three months the site got 3 clicks from 71 impressions.

The plan is:

1. **Fewer, better pages.** Merge the pages that compete with each other. Keep thin template pages out of Google until each one has a real reason to exist.
2. **Pick searches that weak sites already win.** Small sites (Domain Rating 0 to 28) are on page one for "time difference between X and Y", "best time to call X from Y", "best time for a meeting between X and Y", and "freelance rate calculator [country]". Leave currency pairs and big head terms alone.
3. **Get the first 20 to 30 real links.** These come from listings and launches that already rank for your topics: AlternativeTo, Product Hunt, Softpedia, the browser extension stores, dev.to, and VA agencies.

A realistic timeline: you should see indexing recover within 2 to 6 weeks of the fixes. First page-one positions for long, specific searches can come within 6 to 12 weeks after links start. Broad terms like "time zone converter" are a 12 month plus project. Nobody can promise a date, and anyone who does is guessing.

## 1. Why the site does not rank today

| Problem | Evidence | Effect |
|---|---|---|
| No authority | Ahrefs Domain Rating 0, 9 Dec 2026 | Google has no outside signal that anyone trusts the site |
| Indexing collapse | Search Console: 131 indexed on 23 Jul, 41 on 11 Oct | Most pages are not even in the race |
| Google crawled pages and said no | 103 pages "Crawled, currently not indexed" | Google read them and judged them not worth indexing. This is a quality signal, not a technical bug |
| Google did not bother crawling | 241 pages "Discovered, currently not indexed" | Low crawl priority, which is normal for a site with no links and many template pages |
| Pages competing with each other | `/us-india-meeting-time`, `/meeting-overlap/us-india` and a guide all aimed at the same search. Same for 3 compare pages and 3 guides | Google picks none of them, or the weakest one |
| Trust claims Google cannot check | About and Author pages claimed "over a decade" managing teams in New York, London and Tokyo, a "technical team", and 24 hour hotfixes | Google's quality guidance asks raters to check claims. Claims that cannot be checked hurt trust, and for money topics the bar is higher |
| One false number on the homepage | "160+ currencies on an invoice". The invoice builder has 11 | Fixed on this branch |
| Weak invoice page | Title "Interactive Invoice Builder", tool only, no explanation, a "tax deduction calculator" keyword that the page does not do | Fixed on this branch |

What is already good: prerendered HTML (Google sees real text without running JavaScript), clean canonicals, structured data on tool pages, live data with the source and time shown, a robots.txt that lets AI crawlers in, and an llms.txt file.

## 2. What Google's own rules say, and where the site stands

| Google guidance | What it means for this site | Status |
|---|---|---|
| Search Essentials: technical requirements | Googlebot can reach pages, they return 200, they have indexable content | Pass |
| Spam policy: scaled content abuse | Making many pages mainly to rank, with little value per page, is spam whether made by people, templates or AI. 300+ near-identical converter pages are the risk | Kept noindex. Reopen only pages with unique value (section 4) |
| Spam policy: site reputation abuse | Does not apply. No third-party content is hosted | Pass |
| Helpful content: "who, how, why" | Show who made it, how it was made, and why it exists for people, not for search | Improved on this branch: About, Author, Contact now state only true facts and explain how numbers are checked |
| E-E-A-T, with extra weight for money topics | Invoices, rates and getting paid are "your money" topics. Real authorship, real sources, honest limits | Improved. Still missing: outside proof that the author exists (see 5.4) |
| AI features (AI Overviews, AI Mode) | Google says no special markup is needed. The page must be indexed and eligible for a snippet. Clear, direct answers help | The corridor pages now open with a one-line live answer, which is the format AI answers quote |
| Link spam policy | No paid links, no link swaps, no keyword-rich links hidden in widgets | Plan in section 5 follows this |

## 3. What this branch changes (`seo/consolidate-trust-2026-12`, not deployed)

**Merged pages, with permanent (301) redirects so no link value is lost:**

- `/us-india-meeting-time` to `/meeting-overlap/us-india`
- `/global-meeting-planner-for-remote-teams` to `/meeting-planner`
- `/compare/world-time-buddy-alternative` to `/guides/worldtimebuddy-alternative-remote-teams`
- `/compare/timeanddate-alternative` to `/guides/timeanddate-alternatives-2026`
- `/compare/best-time-zone-converter-remote-teams` to `/guides/best-timezone-tools-remote-teams-2026`

All internal links now point at the page that stays. The five merged URLs leave the sitemap. After this branch was merged with the December 9 updates on main (40 time zone pages, 11 currency pairs and London to Bali added there), the sitemap holds 128 URLs.

**Corridor pages** (`/meeting-overlap/us-india` and 7 others): the main heading now targets "X and Y Time Difference and Working Hours Overlap". Each page opens with a live sentence such as "India is currently 10 hours 30 minutes ahead of New York." It is calculated in the browser, so it never goes stale. A new first FAQ answers the time difference question directly.

**Invoice page:** new title "Free Invoice Generator for Freelancers, No Sign Up". A how-it-works section, 5 FAQs, links to the getting-paid guides, and SoftwareApplication, FAQ and breadcrumb structured data. Every statement was checked against the code: 11 currencies, 3 free PDFs a month per browser, no account, PDF built in the browser, no tax lines.

**Trust pages:** About, Author, Press and Contact no longer claim things that cannot be checked. Removed: the New York, London and Tokyo team story, "over a decade of experience", teams across North America, Europe and South Asia, "our technical team and editorial reviewers", and the 24 hour hotfix promise. They now explain how times and rates are sourced and checked.

**You need to check these three things before deploying:**

1. The new About and Author text is in your voice and says only things that are true for you. If you do have real experience (years, roles, clients you can name), add it back with something a stranger can verify, such as a LinkedIn profile or a portfolio.
2. The Contact page now says "I read every message myself and usually reply within two business days." Change it if that is not true.
3. The homepage invoice card now says "11 invoice currencies" instead of the false "160+".

**Meeting Planner:** new title "Meeting Planner: Working Hours Overlap Calculator". Google suggests "working hours overlap calculator" first in all four markets checked, and the tool already does exactly this.

**Smaller fixes:** em dashes removed from page titles and headings that Google shows (currency pairs, city pairs, the convert hub, comparisons, the invoice PDF footer line).

## 4. Which pages to build, in order

The keyword file has the full list with evidence. The rule for every new page: it must answer something the existing pages do not, with live data. No page is published just to hold a keyword.

### 4.1 Corridor pages (highest value, fastest)

Searches like "time difference between india and usa" have weak sites on page one: howmuchblog.com (DR 6), travanya.com (DR 24), myticketstoindia.com (DR 28). Your corridor pages now answer the question in the first line, which none of those do with live data.

Add to each existing corridor page, in this order:

1. A section titled "Best time to call [country] from [country]" with a live table. universaltimedate.com (DR 26) ranks first for "best time to call india from usa" with this exact angle. Put it on the corridor page rather than a new page, so you build one strong page instead of two thin ones. Make a separate page only if Search Console later shows the call searches landing there.
2. A short "When the gap changes" line with the next daylight saving switch dates, computed live.

New corridor pages, each backed by an Autocomplete-confirmed search:

| New page | Main search | Why |
|---|---|---|
| `/meeting-overlap/uk-australia` | best time for a meeting between uk and australia | alltimezone.com ranks first with Domain Rating 0 |
| `/meeting-overlap/us-nigeria` | time difference between nigeria and usa | Nigeria is a stated audience. Suggested in all 4 markets checked |
| `/meeting-overlap/uk-pakistan` | time difference between pakistan and uk | Suggested in PK and US Autocomplete |

Stop there until these are indexed. Then add one corridor per week from the Autocomplete sheet.

### 4.2 Freelance rate pages by country

"freelance rate calculator india" has yourincomecalculator.com (DR 26) and solohourly.com (DR 28) on page one. You already have 13 indexable `/freelance-rate/` pages of about 420 words each. They read as templates. Pick the 4 that match your audience (USD to INR, USD to PKR, USD to PHP, USD to NGN). Give each one:

- A heading that matches the search, for example "Freelance Rate Calculator for India: Convert Your USD Rate to INR".
- A worked example table at the live rate (hourly, monthly, yearly).
- A short, sourced section on what payment platforms take on that corridor. Link to the provider's own fee page and give the date you checked.

### 4.3 Invoice and getting-paid guides

Write guide 6 from `docs/content-plan.md` (getting paid by a UK client from India). It covers LUT and FIRA, which "how to invoice international clients from india" results discuss. Cite official sources only (GST portal, RBI).

Add a "How to receive the payment" section to `/guides/invoice-us-client-from-pakistan` with a heading that matches "how to get payment from usa client in pakistan". Say plainly which services do and do not work in Pakistan, with sources and dates.

### 4.4 Converter pages (later, in small batches)

"est to ist" has currenttimeutc.com (DR 6) and days.to (DR 53) on page one. But 300+ converter pages are the reason Google lost trust. Reopen 5 converter pages at a time (EST to IST, PST to IST, EST to PHT, PKT to EST, GMT to IST). First give each a live table, the overlap with the business day, and the daylight saving dates for both sides. Watch "Crawled, currently not indexed" for 3 weeks before the next batch.

### 4.5 Do not chase

Currency pairs (usd to pkr, usd to inr). Wise, Revolut, Coinbase, OFX and Xoom hold page one with Domain Rating 73 to 91. Keep the 12 indexed currency pages for internal links and users, but put no new effort into ranking them.

## 5. Links and mentions (the real bottleneck)

With Domain Rating 0, content alone will not move rankings. These are the cheapest real links, ordered by effort. All are free unless marked.

| # | Where | Why it works | Effort |
|---|---|---|---|
| 1 | AlternativeTo: list GlobalSync AI as an alternative to World Time Buddy, timeanddate and Every Time Zone | AlternativeTo is the top result for "world time buddy alternative" | 20 min |
| 2 | Product Hunt: launch the invoice generator | Product Hunt pages rank for "invoice generator free no sign up" | 2 hours prep, 1 day of replies |
| 3 | Softpedia: submit the Windows world clock app | Softpedia is first for "free world clock widget for windows desktop" | 30 min |
| 4 | Chrome Web Store and Firefox Add-ons: publish the world clock extension (zips already in `public/downloads/world-clock-extension`) | Real users, a listing page that links back, and reviews from real people. Chrome charges a one-time developer fee, so get your OK first | 1 to 2 hours |
| 5 | Microsoft Store: submit the Windows app | The Store ranks for "world clock widget for windows". Check the current registration fee before signing up | 2 hours |
| 6 | dev.to and Hashnode: one honest build post, such as "Building a multi-currency PDF invoice in the browser with jsPDF" | dev.to posts rank for invoice tool searches. Developers share useful posts | 3 hours |
| 7 | SaaSHub and similar free tool directories | Small links, easy indexing help | 1 hour total |
| 8 | VA agencies (outsourceaccelerator.com, vamasters.com, stealthagents.com and similar) | They rank for the US and Philippines overlap topic. Offer your overlap guide as a free resource for their clients | 10 emails |
| 9 | Answer real questions on Reddit (r/freelance, r/digitalnomad, r/WorkOnline) and Quora, where the tool solves the exact question | Traffic and brand searches. Link only when it answers the question | 20 min a day |
| 10 | An embeddable world clock with a visible, branded "GlobalSync AI" credit link | Classic link-earning for time tools. Google's link spam policy bans keyword-rich or hidden widget links, so keep the anchor as the brand name | 1 day to build |

### 5.1 Ready copy for AlternativeTo

- **Name:** GlobalSync AI
- **Short description:** Free time zone converter, meeting planner and currency tools for freelancers and remote teams. No account needed.
- **Description:** GlobalSync AI shows the time in any city and finds the hours when two or more places are all at work. It converts money at the live mid-market rate, refreshed every minute, and every result shows its source and time. Freelancers can turn a rate into another currency and make a PDF invoice in 11 currencies, with a reference line in a second currency. The core tools are free and need no sign up. There is also a world clock app for Windows and Mac, and a browser extension for Chrome and Firefox.
- **Alternative to:** World Time Buddy, timeanddate.com, Every Time Zone
- **Tags:** time zone converter, meeting planner, world clock, currency converter, invoice generator, remote work
- **Platforms:** Online, Windows, Mac, Chrome, Firefox
- **License:** Free

### 5.2 Ready copy for Product Hunt (invoice generator)

- **Name:** GlobalSync Invoice Generator
- **Tagline (48 characters):** Free PDF invoices in 11 currencies. No sign up.
- **Description:** Make a clean PDF invoice for an international client in under a minute. Bill hourly, monthly or per project in USD, EUR, GBP, INR, PKR, PHP, NGN, CAD, AUD, AED or ZAR. Pick a second currency and the invoice adds a reference line at the live mid-market rate, so your client and you see the same number. Three free invoices a month, no account.
- **Maker's first comment:** write this yourself, in your own words. Say who you built it for and what problem you hit. Do not use anything from this document you cannot stand behind.
- **Topics:** Freelance, Invoicing, Productivity, Remote Work

### 5.3 Ready copy for Softpedia and the Microsoft Store

- **Name:** GlobalSync World Clock
- **Short description:** A small desktop world clock for people who work across time zones.
- Check before submitting: the installer version (1.2.0 is the newest in `public/downloads`), whether the .exe is code-signed (unsigned installers trigger a Windows SmartScreen warning, which hurts trust and installs), and the screenshots.

### 5.4 Prove the author exists

Google's quality raters look for evidence about the creator outside the site itself. Cheapest wins:

1. A LinkedIn profile for Ahmed Hussain that lists GlobalSync AI. Link it from the Author page with `rel="me"`, and add it to the Person `sameAs` in structured data.
2. The X account (already linked) posting the same guides.
3. The Product Hunt maker profile from 5.2.

## 6. Search Console and AI answers

**Search Console, after deploy:**

1. Resubmit `sitemap.xml`.
2. Use URL Inspection and "Request indexing" for these pages, about 10 a day: `/`, `/invoice`, `/meeting-overlap/us-india`, `/meeting-overlap/uk-india`, `/meeting-overlap/us-pakistan`, `/meeting-overlap/us-philippines`, `/meeting-overlap/us-australia`, `/time-zone-converter`, `/meeting-planner`, `/freelancer-rate-converter`.
3. On the "Page with redirect" report (12 pages, validation failed), click "Validate fix". These are old URLs that now redirect. That is correct, and they just need to drop out of the report.
4. Export Performance and Pages every 2 weeks. The numbers to watch are indexed pages and impressions.

**AI answers (Google AI Overviews, ChatGPT, Perplexity):** they quote short, direct, sourced answers from pages they can crawl. The corridor pages now lead with one. Do the same on every new page: the answer in the first 40 to 60 words, then the detail. robots.txt and llms.txt already let AI crawlers in. Brand mentions on other sites (section 5) are the main way AI systems learn a brand exists.

## 7. The 90 days

| Weeks | Do | Number that should move |
|---|---|---|
| 1 | Deploy this branch. Search Console steps in section 6. AlternativeTo, SaaSHub, Softpedia listings | Referring domains: 0 to 3+ |
| 2 to 3 | "Best time to call" sections on the 8 corridor pages. New `uk-australia` and `us-nigeria` corridors. LinkedIn profile and author sameAs | Indexed pages: 41 to 60+ |
| 3 to 4 | Product Hunt launch of the invoice generator. dev.to post the same week | Referring domains: 10+ |
| 5 to 6 | Upgrade the 4 freelance rate pages (4.2). Publish the browser extension | Impressions on rate searches |
| 7 to 8 | Content plan guide 6. The Pakistan payment section. 10 VA agency emails | Referring domains: 15 to 20 |
| 9 to 10 | First batch of 5 converter pages (4.4) | Crawled-not-indexed count stays flat or falls |
| 11 to 12 | Review Search Console. Double down on whatever earns impressions. Cut or merge what does not | Clicks a week |

## 8. What the keyword file does not have

It has no search volumes or difficulty scores. The Ahrefs account is on the free plan with 0 API units, and its free web checker now asks for a human verification step that I am not allowed to complete. Demand is shown as Google Autocomplete evidence instead, which proves people type the phrase but not how often. To add volumes: Google Keyword Planner is free with a Google Ads account, or Ahrefs Lite.

## Single next action

Deploy this branch, then list GlobalSync AI on AlternativeTo the same day. That moves referring domains from 0 to 1 and puts the site on the page that ranks first for "world time buddy alternative".
