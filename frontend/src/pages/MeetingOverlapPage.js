import { useState, useMemo } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Calendar, ArrowRight, CheckCircle2, Users, ChevronDown, ChevronUp } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { rotateBySeed } from "@/lib/linkSpread";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import DesktopAppCTA from "@/components/DesktopAppCTA";
import AdBanner from "@/components/AdBanner";
import { getMeetingCorridor, MEETING_CORRIDORS } from "@/data/meetingCorridors";

// Hand-picked crawl paths from each corridor to its matching guide and to
// indexable tool pages. Only link pairs listed in the sitemap (never the
// noindexed generated /time or /currency pages).
const CORRIDOR_LINKS = {
  "us-india": [
    { to: "/guides/best-time-meeting-est-ist", label: "EST to IST meeting time guide" },
    { to: "/meeting-overlap/us-pakistan", label: "US and Pakistan time difference" },
    { to: "/freelance-rate/usd-to-inr", label: "USD to INR freelance rate" },
  ],
  "uk-india": [
    { to: "/guides/best-meeting-time-uk-india", label: "UK to India meeting time guide" },
    { to: "/meeting-overlap/us-india", label: "US and India time difference" },
    { to: "/freelance-rate/gbp-to-inr", label: "GBP to INR freelance rate" },
  ],
  "us-pakistan": [
    { to: "/guides/invoice-us-client-from-pakistan", label: "How to invoice a US client from Pakistan" },
    { to: "/meeting-overlap/us-india", label: "US and India time difference" },
    { to: "/freelance-rate/usd-to-pkr", label: "USD to PKR freelance rate" },
  ],
  "us-philippines": [
    { to: "/guides/us-philippines-overlap-hours-virtual-assistant", label: "US to Philippines VA overlap guide" },
    { to: "/freelance-rate/usd-to-php", label: "USD to PHP freelance rate" },
    { to: "/currency/usd-to-php", label: "USD to PHP exchange rate" },
    { to: "/guides/best-timezone-tools-remote-teams-2026", label: "Best time zone tools for remote teams" },
  ],
  "us-europe": [
    { to: "/time/new-york-to-london", label: "New York to London time" },
    { to: "/time/lisbon-to-new-york", label: "Lisbon to New York time" },
    { to: "/time/austin-to-berlin", label: "Austin to Berlin time" },
  ],
  "us-australia": [
    { to: "/time/san-francisco-to-sydney", label: "San Francisco to Sydney time" },
    { to: "/time/san-francisco-to-new-york", label: "San Francisco to New York time" },
    { to: "/guides/best-timezone-tools-remote-teams-2026", label: "Best time zone tools for remote teams" },
  ],
  "us-brazil": [
    { to: "/freelance-rate/usd-to-brl", label: "USD to BRL freelance rate" },
    { to: "/currency/usd-to-brl", label: "USD to BRL exchange rate" },
    { to: "/guides/worldtimebuddy-alternative-remote-teams", label: "World Time Buddy alternatives" },
  ],
  "uk-australia": [
    { to: "/meeting-overlap/us-australia", label: "US and Australia time difference" },
    { to: "/meeting-overlap/uk-india", label: "UK and India time difference" },
    { to: "/guides/schedule-meetings-across-time-zones", label: "How to schedule across time zones" },
  ],
  "us-nigeria": [
    { to: "/freelance-rate/usd-to-ngn", label: "USD to NGN freelance rate" },
    { to: "/guides/invoicing-international-clients-currency-guide", label: "How to invoice international clients" },
    { to: "/invoice", label: "Free invoice generator" },
  ],
  "uk-pakistan": [
    { to: "/meeting-overlap/us-pakistan", label: "US and Pakistan time difference" },
    { to: "/meeting-overlap/uk-india", label: "UK and India time difference" },
    { to: "/invoice", label: "Free invoice generator" },
  ],
  "europe-asia": [
    { to: "/time/london-to-tokyo", label: "London to Tokyo time" },
    { to: "/time/bali-to-london", label: "Bali to London time" },
    { to: "/time/london-to-dubai", label: "London to Dubai time" },
    { to: "/time/dubai-to-mumbai", label: "Dubai to Mumbai time" },
  ],
};
import { generate24hTable, getOffsetDiff, formatOffsetDescription } from "@/lib/timezoneUtils";
import { bestTimeAnswer, callWindows, clockChanges, duration, workWindows } from "@/lib/corridorTimes";
import { trueNow } from "@/lib/trueTime";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left py-4 flex items-start justify-between gap-4 text-ink hover:text-pine transition-colors"
        aria-expanded={open}
      >
        <span className="font-medium text-sm leading-snug">{question}</span>
        {open
          ? <ChevronUp className="w-4 h-4 flex-shrink-0 mt-0.5 text-pine" />
          : <ChevronDown className="w-4 h-4 flex-shrink-0 mt-0.5 text-quiet" />}
      </button>
      {/* Always in the HTML (hidden until opened) so the prerendered page and the
          FAQPage schema carry the same answers. Rendering it only when open left
          the static HTML with questions and no answers. */}
      <div className="pb-4 text-quiet text-sm leading-relaxed" hidden={!open}>
        {answer}
      </div>
    </div>
  );
}

export default function MeetingOverlapPage() {
  const { corridor } = useParams();
  const corridorData = getMeetingCorridor(corridor);

  const [cityA, ianaA] = corridorData?.placesA[0] ?? ["New York", "America/New_York"];
  const [cityB, ianaB] = corridorData?.placesB[0] ?? ["Mumbai", "Asia/Kolkata"];

  const table24h = useMemo(() => generate24hTable(ianaA, ianaB, trueNow()), [ianaA, ianaB]);

  if (!corridorData) return <Navigate to="/meeting-overlap" replace />;

  const { h1, shortA, shortB, regionA, regionB, placesA, placesB, fairnessAdvice } = corridorData;
  const now = trueNow();
  const the = (name) => (/^(US|UK|Philippines)$/.test(name) ? `the ${name}` : name);
  const nameA = the(shortA), nameB = the(shortB);
  const work = workWindows(ianaA, ianaB, now)[0];
  const overlapType = work ? `${duration(work.minutes)} of shared 9 to 5 hours` : "No shared 9 to 5 hours";
  const bestTime = bestTimeAnswer(cityA, ianaA, cityB, ianaB, now);
  const diffNow = formatOffsetDescription(cityA, cityB, getOffsetDiff(ianaA, ianaB, now));
  const callRows = placesA.flatMap(([a, zoneA]) => placesB.map(([b, zoneB]) => ({
    a, b, diff: getOffsetDiff(zoneA, zoneB, now), windows: callWindows(zoneA, zoneB, now),
  })));
  const changes = clockChanges(cityA, ianaA, cityB, ianaB, now);
  const changesText = changes.length
    ? changes.map(c => `On ${c.date}, clocks in ${c.city} go ${c.direction} and ${c.gap}.`).join(" ")
    : `Neither ${cityA} nor ${cityB} changes its clocks, so the gap stays the same all year.`;

  const siblingCorridors = rotateBySeed(MEETING_CORRIDORS.filter(c => c.slug !== corridor), corridor).slice(0, 4);

  // Schemas
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.globalsync-ai.com/" },
      { "@type": "ListItem", "position": 2, "name": "Meeting Overlap Guides", "item": "https://www.globalsync-ai.com/meeting-overlap" },
      { "@type": "ListItem", "position": 3, "name": `${regionA} & ${regionB}`, "item": `https://www.globalsync-ai.com/meeting-overlap/${corridor}` },
    ],
  };

  const faqList = [
    {
      question: `What is the time difference between ${nameA} and ${nameB}?`,
      answer: `${diffNow}${changes.length ? ` The next change is on ${changes[0].date}. After that, ${changes[0].gap}.` : " The gap stays the same all year."}`
    },
    {
      question: `What is the best time to call ${nameB} from ${nameA}?`,
      answer: bestTime
    },
    {
      question: `When does the time difference between ${nameA} and ${nameB} change?`,
      answer: changesText
    },
    {
      question: `How do we share out-of-hours meetings fairly?`,
      answer: fairnessAdvice
    },
    {
      question: `Can I check a different date or add more cities?`,
      answer: `Yes. The free Meeting Planner compares up to five cities on any date and exports the time to your calendar.`
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <SEOHead
        title={`${shortA} and ${shortB} Time Difference, Best Time to Call`}
        description={`The live time difference between ${nameA} and ${nameB}, the best time to call from each city, shared work hours and the next clock change dates.`}
        canonical={`https://www.globalsync-ai.com/meeting-overlap/${corridor}`}
        schema={[breadcrumbSchema, faqSchema]}
      />

      <SiteNav />

      <main>
      <article className="max-w-4xl mx-auto px-6 pt-12 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-400 mb-6 flex flex-wrap items-center gap-1.5">
          <Link to="/" className="hover:text-quiet">Home</Link>
          <span>/</span>
          <Link to="/meeting-overlap" className="hover:text-quiet">Meeting Overlap Guides</Link>
          <span>/</span>
          <span className="text-quiet">{regionA} & {regionB}</span>
        </nav>

        {/* H1 */}
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-4">
          {h1}
        </h1>

        {/* AEO Above-Fold Answer Box */}
        <div className="bg-gem-gold/10 border border-line rounded-2xl px-6 py-5 mb-8">
          <p className="text-ink text-base mb-4" suppressHydrationWarning>
            <strong>Time difference right now:</strong> {diffNow}
          </p>
          <div className="flex items-center gap-2 text-pine font-semibold text-xs uppercase tracking-wider mb-2">
            <CheckCircle2 className="w-4 h-4" /> Best time to call or meet
          </div>
          <p className="text-ink font-semibold text-lg leading-snug mb-3" suppressHydrationWarning>
            {bestTime}
          </p>
          <p className="text-pine text-xs">{overlapType} between {cityA} and {cityB}</p>
        </div>

        <section className="mb-10" aria-labelledby="best-call-heading">
          <h2 id="best-call-heading" className="font-heading text-xl font-bold text-ink mb-3">
            Best time to call {nameB} from {nameA}
          </h2>
          <p className="text-quiet text-sm mb-4">
            These times keep the caller between 7 AM and 10 PM, and the person you call between 8 AM and 9 PM. They are correct for today and follow daylight saving time.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-surface text-quiet">
                  <th className="px-4 py-3 font-semibold">From and to</th>
                  <th className="px-4 py-3 font-semibold">Call at (your time)</th>
                  <th className="px-4 py-3 font-semibold">Their time</th>
                </tr>
              </thead>
              <tbody>
                {callRows.map(({ a, b, diff, windows }) => (
                  <tr key={a + b} className="border-t border-line align-top">
                    <td className="px-4 py-3 text-ink">
                      <span className="font-semibold">{a} to {b}</span>
                      <span className="block text-xs text-quiet">{diff === 0 ? "Same time" : `${b} is ${duration(diff)} ${diff > 0 ? "ahead" : "behind"}`}</span>
                    </td>
                    <td className="px-4 py-3 text-ink">{windows.map(w => <span key={w.a} className="block">{w.a}</span>)}</td>
                    <td className="px-4 py-3 text-quiet">{windows.map(w => <span key={w.b} className="block">{w.b}</span>)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="clock-change-heading">
          <h2 id="clock-change-heading" className="font-heading text-xl font-bold text-ink mb-3">
            When the time difference changes
          </h2>
          {changes.length ? (
            <ul className="space-y-2 text-sm text-quiet leading-relaxed">
              {changes.map(c => (
                <li key={c.city + c.date}>
                  <strong className="text-ink">{c.date}:</strong> clocks in {c.city} go {c.direction}. After that, {c.gap}.
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-quiet leading-relaxed">{changesText}</p>
          )}
        </section>

        <AdBanner slot="top" className="mb-8" />

        {/* Deep Link CTA to Interactive Tool */}
        <div className="bg-surface border border-line rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-lg font-bold text-ink mb-1">
              Need to schedule a multi-city team call?
            </h2>
            <p className="text-quiet text-sm">
              Use our interactive Meeting Planner tool to compare multiple team locations with a visual time slider.
            </p>
          </div>
          <Link
            to="/meeting-planner"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-pine text-paper font-bold text-sm rounded-xl px-5 py-3 hover:bg-ink transition-colors"
          >
            <Calendar className="w-4 h-4" /> Open Meeting Planner
          </Link>
        </div>

        {/* 24-Hour Overlap Heat Table */}
        <section className="mb-10">
          <h2 className="font-heading text-xl font-bold text-ink mb-3">
            {cityA} to {cityB}: 24-hour time table
          </h2>
          <p className="text-quiet text-sm mb-4">
            Every hour of today in {cityA}, with the time in {cityB}. Green rows are hours when both cities are between 9 AM and 5 PM. Use the meeting planner for another date.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-line mb-2">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-surface text-quiet">
                  <th className="px-4 py-3 font-semibold">{cityA}</th>
                  <th className="px-4 py-3 font-semibold">{cityB}</th>
                  <th className="px-4 py-3 font-semibold hidden sm:table-cell">Working hours</th>
                </tr>
              </thead>
              <tbody>
                {table24h.map(({ fromTime, toTime }, i) => {
                  const hourA = i;
                  const isBizA = hourA >= 9 && hourA < 17;
                  const hourB = parseInt(toTime.split(":")[0], 10);
                  const isBizB = hourB >= 9 && hourB < 17;
                  const isOverlap = isBizA && isBizB;
                  return (
                    <tr key={fromTime} className={`border-t border-line ${isOverlap ? "bg-emerald-900/10" : ""}`}>
                      <td className="px-4 py-2.5 font-mono text-ink">{fromTime}</td>
                      <td className={`px-4 py-2.5 font-mono font-semibold ${isOverlap ? "text-emerald-800" : "text-ink"}`}>
                        {toTime}
                        {isOverlap && <span className="ml-2 text-xs text-emerald-500 font-sans font-normal">Both at work</span>}
                      </td>
                      <td className="px-4 py-2.5 text-xs text-quiet hidden sm:table-cell">
                        {isOverlap
                          ? "Both at work"
                          : isBizA
                          ? `Work hours in ${cityA} only`
                          : isBizB
                          ? `Work hours in ${cityB} only`
                          : "Outside work hours in both"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Rotation Fairness Advice */}
        <section className="mb-10 bg-surface border border-line rounded-2xl p-6">
          <h2 className="font-heading text-xl font-bold text-ink mb-3 flex items-center gap-2">
            <Users className="w-5 h-5 text-pine" />
            How to share the awkward hours
          </h2>
          <p className="text-quiet text-sm leading-relaxed mb-4">
            {fairnessAdvice}
          </p>
          <div className="bg-amber-900/10 border border-amber-700/20 rounded-xl p-4 text-xs text-quiet space-y-1">
            <strong className="text-amber-800 block mb-1">Async Handoff Best Practice:</strong>
            When live overlap is shorter than 2 hours, end each day with a short written handoff (decisions made, what is blocked, what is next) so the other team can pick up the work without waiting for a reply.
          </div>
        </section>

        <AdBanner slot="mid" className="mb-8" />

        {/* FAQ Section */}
        <section className="mb-10 bg-surface border border-line rounded-2xl p-6">
          <h2 className="font-heading text-xl font-bold text-ink mb-4">
            Frequently Asked Questions
          </h2>
          <div>
            {faqList.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </section>

        {/* Sibling Corridor Links */}
        {siblingCorridors.length > 0 && (
          <section className="mb-10">
            <h2 className="font-heading text-lg font-semibold text-ink mb-4">
              Related Meeting Overlap Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {siblingCorridors.map(c => (
                <Link
                  key={c.slug}
                  to={`/meeting-overlap/${c.slug}`}
                  className="flex items-center justify-between bg-surface hover:bg-surface border border-line rounded-xl px-4 py-3.5 text-sm text-ink hover:text-pine transition-all"
                >
                  <span>{c.h1}</span>
                  <ArrowRight className="w-4 h-4 text-pine flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {CORRIDOR_LINKS[corridor] && (
          <section className="mb-10" aria-labelledby="corridor-links-heading">
            <h2 id="corridor-links-heading" className="font-heading text-lg font-semibold text-ink mb-4">
              Related guides and tools
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CORRIDOR_LINKS[corridor].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="flex items-center justify-between bg-surface border border-line rounded-xl px-4 py-3.5 text-sm text-ink hover:text-pine transition-all">
                    <span>{l.label}</span>
                    <ArrowRight className="w-4 h-4 text-pine flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Footer Navigation Hub Links */}
        <div className="flex flex-wrap gap-3 text-sm">
          <Link to="/meeting-overlap" className="text-pine hover:underline">All meeting overlap guides</Link>
          <span className="text-quiet">·</span>
          <Link to="/meeting-planner" className="text-pine hover:underline">Global Meeting Planner</Link>
          <span className="text-quiet">·</span>
          <Link to="/time-zone-converter" className="text-pine hover:underline">Time Zone Converter</Link>
          <span className="text-quiet">·</span>
          <Link to="/guides/schedule-meetings-across-time-zones" className="text-pine hover:underline">Scheduling across time zones guide</Link>
        </div>
      </article>
      </main>

      <DesktopAppCTA placement="meeting_overlap" />
      <SiteFooter />
    </div>
  );
}
