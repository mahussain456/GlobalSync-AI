import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { getStaticPageSEO } from "@/lib/seo";

export default function DataSourcesPage() {
  const seo = getStaticPageSEO("data-sources");
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative">
      <SEOHead {...seo} />


      <SiteNav />
      <main className="flex-1 max-w-3xl mx-auto px-6 pt-16 pb-12 w-full relative z-10">
        <h1 className="text-3xl font-bold mb-6 font-heading text-ink">GlobalSync AI Data Sources</h1>
        <div className="prose meridian-prose max-w-none text-quiet text-sm leading-relaxed space-y-6">
          <p>
            This page lists where GlobalSync AI gets its time zone and exchange rate data, how often it updates, and what the numbers do and do not include.
          </p>

          <h2 className="text-xl font-bold text-ink mt-8 mb-3">Time Zone Data Sources</h2>
          <p>
            All time zone calculations, offsets, and daylight saving time (DST) transitions are computed using the official <strong className="text-ink">IANA Time Zone Database (tzdata)</strong>. This database is the authoritative global standard used by major operating systems (including Linux, macOS, and Android), databases, and web browsers to maintain accurate, up-to-date regional clock offsets.
          </p>

          <h2 className="text-xl font-bold text-ink mt-8 mb-3">Currency Exchange Rate Sources</h2>
          <p>
            Currency conversions use live market rates (Coinbase public rate feed), each checked against <strong className="text-ink">ExchangeRate-API</strong> daily reference rates. Each result shows the time it was taken. A reference rate does not include transfer-provider fees or guarantee the amount received.
          </p>

          <h2 className="text-xl font-bold text-ink mt-8 mb-3">Data Refresh Rates and Update Schedules</h2>
          <p>
            Live rates refresh every minute. A live quote more than 3% away from the daily reference is ignored and the reference is shown instead. Dated build snapshots are labeled when used offline. Live clocks are synced to our server clock, so a wrong device clock does not skew them. Time zone rules come from your browser’s Intl implementation; keep your browser and operating system up to date. Historical rate data for trend charts is updated once daily.
          </p>

          <h2 className="text-xl font-bold text-ink mt-8 mb-3">Accuracy and Limitations</h2>
          <p>
            While we strive for absolute precision, financial markets fluctuate constantly, and local governments occasionally implement time zone or daylight saving changes with short notice. The exchange rates displayed are for informational purposes only; they do not include the markup or retail transaction fees that your bank or money transfer operator may charge. For high-value transactions or critical scheduling, we advise verifying data with official banking institutions or local government publications.
          </p>

          <h2 className="text-xl font-bold text-ink mt-8 mb-3">How GlobalSync AI Calculates Meeting Overlap</h2>
          <p>
            The meeting planner uses 9 AM to 5 PM local time as default working hours for each city, and you can change them. It converts every city to UTC for the date you choose, checks each 15-minute start time, and only offers meetings that fit fully inside everyone's working hours. If no slot works, it tells you.
          </p>

          <h2 className="text-xl font-bold text-ink mt-8 mb-3">Learn More & Support</h2>
          <p>
            The <Link to="/methodology" className="text-pine hover:underline">methodology page</Link> goes into more detail on the calculations and the one AI feature.
          </p>
          <p>
            If you spot a wrong number or want to suggest a feature, get in touch through the <Link to="/contact" className="text-pine hover:underline">Contact Page</Link>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
