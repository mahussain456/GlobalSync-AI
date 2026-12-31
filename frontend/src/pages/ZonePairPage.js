import { ABBREVIATION_OFFSETS, convertFixedTime } from "@/lib/timeCalculations";
import { useState, useMemo } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Clock, ArrowRight, AlertCircle, CheckCircle2, Sun, Moon, ChevronDown, ChevronUp } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import DesktopAppCTA from "@/components/DesktopAppCTA";
import AdBanner from "@/components/AdBanner";
import { getZonePair, getRelatedPairs, ZONE_META } from "@/data/zonePairs";
import { getPairContext } from "@/data/pairContext";
import { formatUTCOffset } from "@/lib/timezoneUtils";
import { duration } from "@/lib/corridorTimes";
import { gapThroughYear, hourRows, liveNote, meetingWindow, placeName, shortClock, zoneChanges } from "@/lib/zonePairFacts";
import { trueNow } from "@/lib/trueTime";

const clockFromInput = (value) => {
  const [h, m] = value.split(":").map(Number);
  return shortClock(h * 60 + m);
};

// ─── Inline time converter widget ────────────────────────────────────────────
function ZoneWidget({ zonePair }) {
  const [inputTime, setInputTime] = useState("09:00");
  const [inputDate, setInputDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const converted = useMemo(() => {
    try {
      return convertFixedTime(inputDate, inputTime, zonePair.from, zonePair.to);
    } catch (_) {
      return null;
    }
  }, [inputTime, inputDate, zonePair.from, zonePair.to]);

  return (
    <div className="bg-surface border border-line rounded-2xl p-6 mb-8">
      <h2 className="font-heading text-lg font-semibold text-ink mb-4">
        Convert a fixed abbreviation time
      </h2>
      <div className="flex flex-wrap gap-4 items-end mb-4">
        <div>
          <label className="block text-xs text-quiet mb-1">Date</label>
          <input
            aria-label="Conversion date" type="date"
            value={inputDate}
            onChange={e => setInputDate(e.target.value)}
            className="bg-surface border border-line rounded-lg px-3 py-2 text-ink text-sm focus:outline-none focus:border-line"
          />
        </div>
        <div>
          <label className="block text-xs text-quiet mb-1">Time in {zonePair.from}</label>
          <input
            aria-label="Time to convert" type="time"
            value={inputTime}
            onChange={e => setInputTime(e.target.value)}
            className="bg-surface border border-line rounded-lg px-3 py-2 text-ink text-sm focus:outline-none focus:border-line"
          />
        </div>
      </div>
      {converted && (
        <div className="flex items-center gap-3 p-4 bg-gem-gold/10 border border-line rounded-xl">
          <div className="text-quiet text-sm">{clockFromInput(inputTime)} {zonePair.from}</div>
          <ArrowRight className="w-4 h-4 text-pine" />
          <div>
            <div className="text-ink font-semibold">{converted.toTime.replace(/^0/, "").replace(":00", "")} {zonePair.to}</div>
            <div className="text-quiet text-xs">{converted.toDateStr}
              {converted.dayDiff !== 0 && (
                <span className="ml-1 text-pine">
                  ({converted.dayDiff > 0 ? "+" : ""}{converted.dayDiff} day)
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Collapsible FAQ item ─────────────────────────────────────────────────────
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

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ZonePairPage() {
  const { pair } = useParams();
  const zonePair = getZonePair(pair);

  if (!zonePair) return <Navigate to="/convert" replace />;

  const { from, to, fromIANA, toIANA, fromAbbrNote } = zonePair;
  const fromMeta = ZONE_META[fromIANA] ?? {};
  const toMeta   = ZONE_META[toIANA]   ?? {};
  const context  = getPairContext(pair);

  // Core computations (static — react-snap captures these as HTML)
  const diffMinutes   = ABBREVIATION_OFFSETS[to] - ABBREVIATION_OFFSETS[from];
  const now            = trueNow();
  const gap            = diffMinutes === 0
    ? `${to} and ${from} show the same time`
    : `${to} is ${duration(diffMinutes)} ${diffMinutes > 0 ? "ahead of" : "behind"} ${from}`;
  const example        = `9 AM ${from} is ${shortClock(540 + diffMinutes)} ${to}`;
  const rows           = hourRows(diffMinutes);
  const best           = meetingWindow(diffMinutes);
  const note           = liveNote(zonePair, fromMeta, toMeta, now);
  const year           = gapThroughYear(fromIANA, toIANA, now);
  const relatedPairs   = getRelatedPairs(pair, 6);

  const fromOffsetStr = formatUTCOffset(ABBREVIATION_OFFSETS[from]);
  const toOffsetStr   = formatUTCOffset(ABBREVIATION_OFFSETS[to]);

  const seoTitle = `${from} to ${to}: Time Converter and Hourly Chart`;
  const seoDesc  = `${gap}, so ${example}. Convert any time from ${from} to ${to}, see all 24 hours in AM and PM, and check when the clocks change.`;

  // JSON-LD schemas
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.globalsync-ai.com/" },
      { "@type": "ListItem", "position": 2, "name": "Time Zone Converters", "item": "https://www.globalsync-ai.com/convert" },
      { "@type": "ListItem", "position": 3, "name": `${from} to ${to}`, "item": `https://www.globalsync-ai.com/convert/${pair}` },
    ],
  };

  const faqItems = buildFAQ({ from, to, fromIANA, toIANA, gap, diffMinutes, best, year });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };

  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": `${from} to ${to} Time Zone Converter`,
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Web",
    "isAccessibleForFree": true,
    "publisher": { "@id": "https://www.globalsync-ai.com/#org" },
    "url": `https://www.globalsync-ai.com/convert/${pair}`,
  };

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <SEOHead
        title={seoTitle}
        description={seoDesc}
        canonical={`https://www.globalsync-ai.com/convert/${pair}`}
        schema={[breadcrumbSchema, faqSchema, toolSchema]}
        noIndex={!context?.context}
      />

      <SiteNav />

      <article className="max-w-4xl mx-auto px-6 pt-12 pb-16">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-400 mb-6 flex flex-wrap items-center gap-1.5">
          <Link to="/" className="hover:text-quiet">Home</Link>
          <span>/</span>
          <Link to="/convert" className="hover:text-quiet">Time Zone Converters</Link>
          <span>/</span>
          <span className="text-quiet">{from} to {to}</span>
        </nav>

        {/* H1 */}
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-4">
          {from} to {to} Time Zone Converter
        </h1>

        {/* AEO above-fold answer block — present in raw HTML, cited by LLMs */}
        <div
          className="bg-gem-gold/10 border border-line rounded-2xl px-6 py-5 mb-8"
          data-schema-type="answer"
        >
          <p className="text-ink font-semibold text-lg leading-snug mb-2">
            {gap}. {example}, and 9 PM {from} is {shortClock(1260 + diffMinutes)} {to}.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-quiet mt-3">
            <span>
              <span className="text-pine font-medium">{from}</span>{" "}
              ({fromOffsetStr})
            </span>
            <span className="text-pine">→</span>
            <span>
              <span className="text-pine font-medium">{to}</span>{" "}
              ({toOffsetStr})
            </span>
          </div>
          {fromAbbrNote && (
            <p className="text-xs text-quiet mt-2 italic">{fromAbbrNote}</p>
          )}
          {note && <p className="text-sm text-ink mt-3">{note}</p>}
        </div>

        <AdBanner slot="top" className="mb-8" />

        {/* Interactive converter widget */}
        <ZoneWidget zonePair={zonePair} />

        {/* 24-hour conversion table */}
        <section className="mb-10" aria-labelledby="table-heading">
          <h2 id="table-heading" className="font-heading text-xl font-bold text-ink mb-4">
            {from} to {to} chart: every hour of the day
          </h2>
          <p className="text-quiet text-sm mb-4">
            Find your {from} time on the left and read the {to} time next to it.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface text-quiet">
                  <th className="text-left px-4 py-3 font-medium">
                    Time in {from} ({fromOffsetStr})
                  </th>
                  <th className="text-left px-4 py-3 font-medium">
                    Time in {to} ({toOffsetStr})
                  </th>
                  <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">
                    Work hours
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ hour, from: fromTime, to: toTime, day, shared }) => (
                  <tr key={hour} className={`border-t border-line ${shared ? "bg-emerald-900/10" : ""}`}>
                    <td className="px-4 py-2.5 text-ink">{fromTime} {from}</td>
                    <td className={`px-4 py-2.5 font-semibold ${shared ? "text-emerald-800" : "text-ink"}`}>
                      {toTime} {to}
                      {day && <span className="ml-2 text-xs text-quiet font-normal">{day}</span>}
                    </td>
                    <td className="px-4 py-2.5 text-quiet text-xs hidden sm:table-cell">
                      {shared ? "Both at work (9 to 5)" : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-quiet mt-2 italic">
            Green rows are 9 AM to 5 PM on both sides. {from} and {to} are fixed offsets from UTC, so this chart is the same all year.
          </p>
        </section>

        {/* Business hours overlap */}
        <section className="mb-10 bg-surface border border-line rounded-2xl p-6" aria-labelledby="overlap-heading">
          <h2 id="overlap-heading" className="font-heading text-xl font-bold text-ink mb-3">
            Best Meeting Times: {from} and {to}
          </h2>
          <div className="flex items-start gap-3">
            {best?.work
              ? <CheckCircle2 className="w-5 h-5 text-emerald-800 flex-shrink-0 mt-0.5" />
              : <AlertCircle className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />}
            <p className="text-ink text-sm leading-relaxed">{meetingAnswer(from, to, best)}</p>
          </div>
          <p className="text-xs text-quiet mt-4">
            For a set date or more than two cities, use the{" "}
            <Link to="/meeting-planner" className="text-pine hover:underline">Meeting Planner</Link>.
          </p>
        </section>

        {/* Hand-written corridor context (stub until human writes it) */}
        {context && (
          <section className="mb-10 bg-surface border border-line rounded-2xl p-6" aria-labelledby="corridor-heading">
            <h2 id="corridor-heading" className="font-heading text-xl font-bold text-ink mb-3">
              Working Across {from} and {to}
            </h2>
            <p className="text-quiet leading-relaxed">{context.context}</p>
            {context.corridor && (
              <div className="mt-3 inline-flex items-center gap-1.5 bg-gem-gold/10 border border-line rounded-full px-3 py-1 text-xs text-pine">
                {context.corridor}
              </div>
            )}
          </section>
        )}

        {/* DST section */}
        <section className="mb-10" aria-labelledby="dst-heading">
          <h2 id="dst-heading" className="font-heading text-xl font-bold text-ink mb-4">
            Daylight Saving Time: {from} and {to}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[{ abbr: from, meta: fromMeta, iana: fromIANA }, { abbr: to, meta: toMeta, iana: toIANA }].map(({ abbr, meta, iana }) => (
              <div key={abbr} className="bg-surface border border-line rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  {meta.observesDST
                    ? <Sun className="w-4 h-4 text-amber-800" />
                    : <Clock className="w-4 h-4 text-quiet" />}
                  <span className="font-semibold text-ink text-sm">{abbr}: {meta.fullName ?? abbr}</span>
                </div>
                {meta.observesDST ? (
                  <>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-block bg-amber-400/10 text-amber-800 text-xs rounded-full px-2 py-0.5">Observes DST</span>
                    </div>
                    <div className="text-quiet text-sm space-y-1 mt-2">
                      <div>Standard: <span className="text-ink font-mono">{formatUTCOffset((meta.stdOffsetHours ?? 0) * 60)}</span></div>
                      <div>DST ({meta.dstAbbr}): <span className="text-ink font-mono">{formatUTCOffset((meta.dstOffsetHours ?? 0) * 60)}</span></div>
                      {zoneChanges(iana, now).map((c) => (
                        <div key={c.date} className="text-xs text-quiet">
                          Clocks go {c.direction} on <strong className="text-ink">{c.date}</strong>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-quiet mt-3 leading-relaxed">{meta.dstNote}</p>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-block bg-gem-sage/10 text-quiet text-xs rounded-full px-2 py-0.5">No DST, fixed offset</span>
                    </div>
                    <div className="text-quiet text-sm mt-2">
                      Year-round: <span className="text-ink font-mono">{formatUTCOffset((meta.stdOffsetHours ?? 0) * 60)}</span>
                    </div>
                    <p className="text-xs text-quiet mt-3 leading-relaxed">{meta.dstNote}</p>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 bg-surface border border-line rounded-xl p-4 text-sm text-quiet">
            <p>{yearAnswer(fromIANA, toIANA, year)}</p>
            {year.steps.length > 0 && (
              <ul className="list-disc pl-5 mt-2 space-y-1">
                {year.steps.map((step) => <li key={step.date}>From {step.date}: {step.gap}.</li>)}
              </ul>
            )}
          </div>
        </section>

        <AdBanner slot="mid" className="mb-8" />

        {/* FAQ */}
        <section className="mb-10 bg-surface border border-line rounded-2xl p-6" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-heading text-xl font-bold text-ink mb-4">
            Frequently Asked Questions
          </h2>
          <div>
            {faqItems.map((item, i) => (
              <FAQItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </section>

        {/* Internal links — related pairs */}
        {relatedPairs.length > 0 && (
          <section className="mb-10" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-heading text-lg font-semibold text-ink mb-4">
              Related Time Zone Converters
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {relatedPairs.map(p => (
                <Link
                  key={p.slug}
                  to={`/convert/${p.slug}`}
                  className="flex items-center gap-2 bg-surface hover:bg-surface border border-line hover:border-line rounded-xl px-4 py-3 transition-all text-sm text-ink hover:text-pine"
                >
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                  {p.from} to {p.to}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Hub links */}
        <div className="flex flex-wrap gap-3 text-sm">
          <Link to="/convert" className="text-pine hover:underline">← All time zone converters</Link>
          <span className="text-quiet">·</span>
          <Link to="/time-zone-converter" className="text-pine hover:underline">Time Zone Converter tool</Link>
          <span className="text-quiet">·</span>
          <Link to="/meeting-planner" className="text-pine hover:underline">Meeting Planner</Link>
        </div>

      </article>

      <DesktopAppCTA placement="zone_pair" />
      <SiteFooter />
    </div>
  );
}

// ─── Shared wording for the page and its FAQ schema ───────────────────────────
function meetingAnswer(from, to, best) {
  if (!best) return `${from} and ${to} share no reasonable calling hours, so one side has to start early or stay late.`;
  return best.work
    ? `The best time is ${best.a} ${from}, which is ${best.b} ${to}. That is ${best.length} when both sides are inside 9 to 5.`
    : `${from} and ${to} share no 9 to 5 hours. The easiest time to call is ${best.a} ${from}, which is ${best.b} ${to}.`;
}

function yearAnswer(fromIANA, toIANA, year) {
  const a = placeName(fromIANA);
  const b = placeName(toIANA);
  if (year.steps.length) return `The gap between ${a} and ${b} moves during the year, because they do not change their clocks together. Today, ${year.today}.`;
  return year.changesClocks
    ? `The gap between ${a} and ${b} stays the same all year, because both change their clocks on the same dates. ${year.today}.`
    : `The gap between ${a} and ${b} stays the same all year, because neither changes its clocks. ${year.today}.`;
}

function buildFAQ({ from, to, fromIANA, toIANA, gap, diffMinutes, best, year }) {
  const at = (hour) => `${shortClock(hour * 60)} ${from} is ${shortClock(hour * 60 + diffMinutes)} ${to}`;
  const steps = year.steps.map((step) => `From ${step.date}, ${step.gap}.`).join(" ");
  return [
    { question: `What is the time difference between ${from} and ${to}?`, answer: `${gap}. For example, ${at(12)}.` },
    { question: `How do I convert ${from} to ${to}?`, answer: `${diffMinutes === 0 ? "You do not need to change anything" : `${diffMinutes > 0 ? "Add" : "Take away"} ${duration(diffMinutes)}`}. So ${at(9)}, ${at(13)} and ${at(21)}.` },
    { question: `What is the best time for a meeting between ${from} and ${to}?`, answer: meetingAnswer(from, to, best) },
    { question: `Does the gap change with daylight saving time?`, answer: `${from} and ${to} are fixed, so the conversion is the same all year. ${yearAnswer(fromIANA, toIANA, year)}${steps ? ` ${steps}` : ""}` },
  ];
}
