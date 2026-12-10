import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Check, X, Shield, Sparkles, ArrowRight, Clock, DollarSign, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import AdBanner from "@/components/AdBanner";
import { getComparison, COMPARISONS, MERGED_COMPARISONS } from "@/data/comparisons";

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

export default function ComparisonPage() {
  const { slug } = useParams();
  const comparison = getComparison(slug);

  if (MERGED_COMPARISONS[slug]) return <Navigate to={MERGED_COMPARISONS[slug].to} replace />;
  if (!comparison) return <Navigate to="/time-zone-converter" replace />;
  if (comparison.mergedInto) return <Navigate to={comparison.mergedInto} replace />;

  const { h1, competitorName, metaTitle, metaDescription, competitorStrengths, globalSyncStrengths, verdict, faqs, intro, table, whoFor, compLabel } = comparison;
  const compHeader = compLabel || competitorName;
  const cell = (v) => v === true
    ? <Check className="w-4 h-4 text-pine mx-auto" aria-label="Yes" />
    : v === false
      ? <X className="w-4 h-4 text-quiet mx-auto" aria-label="No" />
      : <span className="text-xs text-quiet">{v}</span>;

  const siblingComparisons = [
    ...COMPARISONS.filter(c => c.slug !== slug && !MERGED_COMPARISONS[c.slug]).map(c => ({ to: `/compare/${c.slug}`, label: c.h1 })),
    ...Object.values(MERGED_COMPARISONS),
  ];

  // Schemas
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.globalsync-ai.com/" },
      { "@type": "ListItem", "position": 2, "name": "Tool Comparisons", "item": `https://www.globalsync-ai.com/compare/${slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <SEOHead
        title={metaTitle}
        description={metaDescription}
        canonical={`https://www.globalsync-ai.com/compare/${slug}`}
        schema={[breadcrumbSchema, faqSchema]}
      />

      <SiteNav />

      <article className="max-w-4xl mx-auto px-6 pt-12 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-400 mb-6 flex items-center gap-1.5">
          <Link to="/" className="hover:text-quiet">Home</Link>
          <span>/</span>
          <span className="text-quiet">Tool Comparisons</span>
        </nav>

        {/* H1 */}
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-4">
          {h1}
        </h1>

        {intro?.length ? (
          <div className="space-y-4 mb-8">
            {intro.map((para, i) => (
              <p key={i} className={`text-quiet leading-relaxed ${i === 0 ? "text-lg" : ""}`}>{para}</p>
            ))}
          </div>
        ) : (
          <p className="text-quiet text-lg mb-8 leading-relaxed">
            An honest, transparent comparison of features, workflow design, and strengths to help remote teams choose the right time zone and currency tools.
          </p>
        )}

        <AdBanner slot="top" className="mb-8" />

        {/* Side-by-Side Comparison Box */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Competitor Strengths */}
          <div className="bg-surface border border-line rounded-2xl p-6">
            <div className="flex items-center gap-2 text-pine font-heading font-bold text-lg mb-4 pb-3 border-b border-line">
              <Shield className="w-5 h-5" /> What {competitorName} Does Best
            </div>
            <ul className="space-y-3 text-sm text-quiet">
              {competitorStrengths.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-800 flex-shrink-0 mt-0.5" />
                  <span className="leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* GlobalSync AI Strengths */}
          <div className="bg-gem-gold/10 border border-line rounded-2xl p-6">
            <div className="flex items-center gap-2 text-ink font-heading font-bold text-lg mb-4 pb-3 border-b border-line">
              <Sparkles className="w-5 h-5 text-pine" /> GlobalSync AI Advantages
            </div>
            <ul className="space-y-3 text-sm text-ink">
              {globalSyncStrengths.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-pine flex-shrink-0 mt-0.5" />
                  <span className="leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {table?.length > 0 && (
          <section className="mb-10 bg-surface border border-line rounded-2xl p-6 overflow-x-auto">
            <h2 className="font-heading text-xl font-bold text-ink mb-4">
              Feature Comparison: GlobalSync AI vs {compHeader}
            </h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left">
                  <th className="py-2 pr-4 font-semibold text-ink">Feature</th>
                  <th className="py-2 px-4 font-semibold text-ink text-center">GlobalSync AI</th>
                  <th className="py-2 pl-4 font-semibold text-ink text-center">{compHeader}</th>
                </tr>
              </thead>
              <tbody>
                {table.map((row, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    <td className="py-2.5 pr-4 text-quiet">{row.feature}</td>
                    <td className="py-2.5 px-4 text-center">{cell(row.gs)}</td>
                    <td className="py-2.5 pl-4 text-center">{cell(row.comp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {whoFor && (
          <section className="mb-10 grid md:grid-cols-2 gap-6">
            <div className="bg-surface border border-line rounded-2xl p-6">
              <h2 className="font-heading text-lg font-bold text-ink mb-2">Choose {compHeader} if</h2>
              <p className="text-quiet text-sm leading-relaxed">{whoFor.comp}</p>
            </div>
            <div className="bg-gem-gold/10 border border-line rounded-2xl p-6">
              <h2 className="font-heading text-lg font-bold text-ink mb-2">Choose GlobalSync AI if</h2>
              <p className="text-ink text-sm leading-relaxed">{whoFor.gs}</p>
            </div>
          </section>
        )}

        {/* Fair Verdict Section */}
        <section className="bg-surface border border-line rounded-2xl p-6 mb-10">
          <h2 className="font-heading text-xl font-bold text-ink mb-3">
            Our Honest Verdict
          </h2>
          <p className="text-quiet text-base leading-relaxed mb-6">
            {verdict}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/time-zone-converter"
              className="inline-flex items-center gap-2 bg-pine text-paper font-bold text-sm rounded-xl px-5 py-3 hover:bg-ink transition-colors"
            >
              <Clock className="w-4 h-4" /> Try Time Zone Converter
            </Link>
            <Link
              to="/currency-converter"
              className="inline-flex items-center gap-2 bg-surface border border-line text-ink font-semibold text-sm rounded-xl px-5 py-3 hover:bg-surface transition-colors"
            >
              <DollarSign className="w-4 h-4 text-pine" /> Currency Converter
            </Link>
          </div>
        </section>

        <AdBanner slot="mid" className="mb-8" />

        {/* FAQ Section */}
        <section className="mb-10 bg-surface border border-line rounded-2xl p-6">
          <h2 className="font-heading text-xl font-bold text-ink mb-4">
            Frequently Asked Questions
          </h2>
          <div>
            {faqs.map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </section>

        {/* Other Comparisons */}
        {siblingComparisons.length > 0 && (
          <section className="mb-10">
            <h2 className="font-heading text-lg font-semibold text-ink mb-4">
              Related comparisons
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {siblingComparisons.map(c => (
                <Link
                  key={c.to}
                  to={c.to}
                  className="flex items-center justify-between bg-surface hover:bg-surface border border-line rounded-xl px-4 py-3.5 text-xs text-ink hover:text-pine transition-all"
                >
                  <span className="line-clamp-1">{c.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-pine flex-shrink-0 ml-2" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Hub Links */}
        <div className="flex flex-wrap gap-3 text-sm">
          <Link to="/time-zone-converter" className="text-pine hover:underline">Time Zone Converter</Link>
          <span className="text-quiet">·</span>
          <Link to="/meeting-planner" className="text-pine hover:underline">Meeting Planner</Link>
          <span className="text-quiet">·</span>
          <Link to="/freelancer-rate-converter" className="text-pine hover:underline">Freelancer Rate Converter</Link>
        </div>
      </article>

      <SiteFooter />
    </div>
  );
}
