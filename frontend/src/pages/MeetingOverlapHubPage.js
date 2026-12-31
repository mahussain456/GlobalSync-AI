import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Users, Globe, Clock } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import DesktopAppCTA from "@/components/DesktopAppCTA";
import { MEETING_CORRIDORS } from "@/data/meetingCorridors";
import { bestTimeAnswer } from "@/lib/corridorTimes";
import { trueNow } from "@/lib/trueTime";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.globalsync-ai.com/" },
    { "@type": "ListItem", "position": 2, "name": "Meeting Overlap Guides", "item": "https://www.globalsync-ai.com/meeting-overlap" },
  ],
};

export default function MeetingOverlapHubPage() {
  const now = trueNow();
  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <SEOHead
        rawTitle="Time Difference and Best Meeting Times by Country | GlobalSync AI"
        description="Live time differences and the best time to call between the US, UK, Europe, India, Pakistan, the Philippines, Nigeria, Australia, Brazil and East Asia."
        canonical="/meeting-overlap"
        keywords="global meeting times, distributed team scheduling, time zone overlap, remote work collaboration, international meeting planner"
        schema={[breadcrumbSchema]}
      />

      <SiteNav />

      <div className="max-w-5xl mx-auto px-6 pt-12 pb-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-400 mb-6 flex items-center gap-1.5">
          <Link to="/" className="hover:text-quiet">Home</Link>
          <span>/</span>
          <span className="text-quiet">Meeting Overlap Guides</span>
        </nav>

        {/* H1 + Intro */}
        <header className="mb-10"><h1 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-4">
            Time Difference and Best Meeting Times by Country
          </h1>
          <div className="inline-flex items-center gap-2 bg-gem-gold/10 text-pine rounded-full px-3 py-1 text-xs font-medium mb-4 border border-line">
            <Users className="w-3.5 h-3.5" /> {MEETING_CORRIDORS.length} country and region pairs
          </div>

          <p className="text-quiet text-lg max-w-3xl leading-relaxed">
            Pick a pair to see the time difference right now, the best time to call from each city, and the dates when the gap changes.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              to="/meeting-planner"
              className="inline-flex items-center gap-1.5 bg-pine text-paper font-semibold text-sm rounded-xl px-4 py-2.5 hover:bg-ink transition-colors"
            >
              <Calendar className="w-4 h-4" /> Open Meeting Planner
            </Link>
            <Link
              to="/time-zone-converter"
              className="inline-flex items-center gap-1.5 bg-surface border border-line text-ink text-sm rounded-xl px-4 py-2.5 hover:bg-surface transition-colors"
            >
              Time Zone Converter
            </Link>
          </div>
        </header>

        {/* Corridor Grid */}
        <section className="mb-12">
          <h2 className="font-heading text-xl font-bold text-ink mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-pine" />
            Choose a pair
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MEETING_CORRIDORS.map(c => (
              <Link
                key={c.slug}
                to={`/meeting-overlap/${c.slug}`}
                className="group bg-surface hover:bg-surface border border-line hover:border-line rounded-2xl p-5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading font-bold text-ink group-hover:text-pine text-base transition-colors">
                      {c.h1}
                    </span>
                    <ArrowRight className="w-4 h-4 text-quiet group-hover:text-pine transition-colors flex-shrink-0" />
                  </div>
                  <p className="text-xs text-quiet mb-3 leading-relaxed">
                    {bestTimeAnswer(...c.placesA[0], ...c.placesB[0], now)}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-pine font-medium bg-gem-gold/10 rounded-lg px-3 py-1.5 border border-line w-fit">
                  <Clock className="w-3 h-3" /> See call times and clock changes
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Informational Guidance */}
        <section className="bg-surface border border-line rounded-2xl p-6 text-sm text-quiet leading-relaxed space-y-4">
          <h2 className="font-heading text-base font-semibold text-ink">Keep it fair</h2>
          <p>
            When teams span more than 6 time zones, they share few or no working hours.
            If the same team members are consistently required to join calls early in the morning or late at night, they carry the whole cost.
          </p>
          <p>
            Each page shows which side is outside normal hours, so you can take turns.
          </p>
        </section>
      </div>

      <DesktopAppCTA placement="meeting_overlap_hub" />
      <SiteFooter />
    </div>
  );
}
