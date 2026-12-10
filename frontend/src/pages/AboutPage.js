import { Link } from "react-router-dom";
import { Globe, Clock, TrendingUp, Users, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { getStaticPageSEO } from "@/lib/seo";


export default function AboutPage() {
  const seo = getStaticPageSEO("about");
  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <SEOHead {...seo} />


      <SiteNav />

      <article className="max-w-4xl mx-auto px-6 pt-16 pb-8">
        <header className="mb-10"><h1 className="font-heading text-4xl md:text-5xl font-bold text-ink leading-tight mb-4">
            About GlobalSync AI: Free Tools for Remote Teams
          </h1>
          <div className="inline-flex items-center gap-2 bg-gem-gold/10 text-pine rounded-full px-3 py-1 text-xs font-medium mb-4 border border-line">
            <Globe className="w-3.5 h-3.5" /> Free · No Signup
          </div>

          <p className="text-lg text-quiet max-w-2xl leading-relaxed">
            A free toolkit for remote teams, freelancers and global workers who work across time zones every day. One feature, the question box in the workspace, uses AI to understand plain-English questions; every answer is calculated by the tools themselves.
          </p>
        </header>

        <section className="mb-10 bg-surface  rounded-xl border border-line p-7">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">The Story Behind GlobalSync AI</h2>
          <p className="text-quiet leading-relaxed mb-4">
            Hi, I'm Ahmed Hussain. I build and run GlobalSync AI. The site answers the small questions that come up every day when you work with people in other countries: what time it is for them, when you are both at work, and what an invoice is worth in another currency.
          </p>
          <p className="text-quiet leading-relaxed mb-4">
            The answers come from live data, not from tables typed in by hand. Times use the IANA time zone database in your browser. Exchange rates come from a live mid-market feed that refreshes every minute and is checked against a daily reference rate. In the workspace you can also type a question in plain English, like <em>"Best meeting time for London, Dubai, and Mumbai"</em>. AI only works out what you asked; the tools do the calculating.
          </p>
          <p className="text-quiet leading-relaxed">
            The core tools are free and need no account. Invoice PDFs are limited to three a month in each browser. Analytics load only if you accept cookies.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="font-heading text-2xl font-bold text-ink mb-6">Our Suite of Free Productivity Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Clock, color: "blue", title: "Time Zone Converter", desc: "See live local clocks for 85+ cities worldwide. Compare time zones side by side and identify who is in the office right now.", link: "/time-zone-converter" },
              { icon: TrendingUp, color: "emerald", title: "Currency Converter", desc: "Get live exchange rates for 160+ currencies worldwide — from USD, EUR, GBP, and JPY to INR, PKR, AED, NGN, and beyond.", link: "/currency-converter" },
              { icon: Users, color: "orange", title: "Meeting Planner", desc: "Automatically find the business-hour overlap between up to 5 cities. Get the best meeting time displayed in every city's local time.", link: "/meeting-planner" },
            ].map(({ icon: Icon, color, title, desc, link }) => {
              const styles = {
                blue: { borderHover: "hover:border-line", bg: "bg-gem-sage/10", text: "text-quiet" },
                emerald: { borderHover: "hover:border-line", bg: "bg-gem-gold/10", text: "text-pine" },
                orange: { borderHover: "hover:border-gem-mist/30", bg: "bg-gem-mist/10", text: "text-quiet" }
              }[color];
              return (
                <Link key={title} to={link} className={`bg-surface  rounded-xl border border-line p-5 ${styles.borderHover} hover:bg-surface transition-all`}>
                  <div className={`w-10 h-10 ${styles.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 ${styles.text}`} />
                  </div>
                  <h3 className="font-semibold text-ink mb-2">{title}</h3>
                  <p className="text-sm text-quiet leading-relaxed">{desc}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mb-10 bg-surface  rounded-xl border border-line p-7">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">How GlobalSync AI Makes Money</h2>
          <p className="text-quiet leading-relaxed mb-4">
            GlobalSync AI is free to use. Over time, the site may earn money through clearly labeled display advertising, affiliate partnerships, or product recommendations. Those relationships do not change how the core tools work or how editorial content is written.
          </p>
          <p className="text-quiet leading-relaxed">
            We aim to keep advertising separate from utility pages and to publish methodology, editorial, and contact information openly so users can judge the site on its merits.
          </p>
        </section>

        <section className="mb-10 bg-surface  rounded-xl border border-line p-7">
          <h2 className="font-heading text-2xl font-bold text-ink mb-6">Meet the Creator & Remote Engineering Community</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <img
                src="/team/ahmed.jpg"
                alt="Ahmed Hussain"
                width={56}
                height={56}
                loading="lazy"
                className="w-14 h-14 rounded-full object-cover shrink-0 border border-line"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden w-14 h-14 bg-gem-gold/20 text-pine rounded-full items-center justify-center font-bold text-xl shrink-0">
                AH
              </div>
              <div>
                <h3 className="font-semibold text-ink">Ahmed Hussain</h3>
                <div className="text-sm text-pine mb-2">Founder</div>
                <p className="text-sm text-quiet leading-relaxed mb-2">
                  I build the tools and publish the guides. Every time and rate in them comes from live data, and corrections sent through the contact page reach me directly.
                </p>
                <div className="flex gap-3 mt-2">
                  <a href="https://x.com/GlobalSyncAI" target="_blank" rel="noopener noreferrer me" className="text-sm text-pine hover:underline">X (Twitter)</a>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-gem-gold/20 text-pine rounded-full flex items-center justify-center font-bold text-xl shrink-0">
                GC
              </div>
              <div>
                <h3 className="font-semibold text-ink">Your corrections</h3>
                <div className="text-sm text-pine mb-2">Feedback from people who use the tools</div>
                <p className="text-sm text-quiet leading-relaxed">
                  If a time, a rate or a line in a guide looks wrong, tell me through the contact page. Confirmed errors are fixed and the page is updated.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10 bg-surface  rounded-xl border border-line p-7">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">Our Data Sources</h2>
          <p className="text-quiet leading-relaxed mb-4">
            We believe in transparency about where our data comes from. GlobalSync AI uses the following sources:
          </p>
          <ul className="space-y-3">
            {[
              ["Coinbase market data", "Live exchange rates for 140+ currencies, refreshed every minute."],
              ["ExchangeRate-API", "Daily reference rates for 160+ currencies. Every live quote is checked against them."],
              ["Frankfurter API (European Central Bank)", "7-day historical rate trend data for 31 major ECB-tracked currency pairs."],
              ["IANA Time Zone Database", "Industry-standard time zone data used by browsers worldwide for accurate, DST-aware time conversions."],
              ["Claude AI (Anthropic)", "Natural language processing to understand and parse free-text queries, extracting cities, currencies, and intent."],
            ].map(([source, desc]) => (
              <li key={source} className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-gem-gold mt-2 shrink-0" />
                <div>
                  <span className="font-semibold text-ink">{source}:</span>{" "}
                  <span className="text-quiet text-sm">{desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 bg-surface  rounded-xl border border-line p-7">
          <h2 className="font-heading text-2xl font-bold text-ink mb-4">Who is GlobalSync AI For?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Remote workers coordinating with global teammates",
              "Freelancers and contractors working with international clients",
              "Team managers scheduling cross-timezone standups",
              "Travellers tracking home time vs destination time",
              "Businesses monitoring international office hours",
              "Developers and engineers on distributed teams",
              "Finance professionals tracking live exchange rates",
              "Students and academics collaborating internationally",
            ].map(item => (
              <div key={item} className="flex items-start gap-2 text-sm text-quiet">
                <Zap className="w-3.5 h-3.5 text-pine mt-0.5 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-wash rounded-2xl border border-line p-7">
          <h2 className="font-heading text-xl font-bold text-ink mb-2">Get in Touch with Our Support Team</h2>
          <p className="text-quiet text-sm mb-4">Questions, feedback, or partnership enquiries? We'd love to hear from you.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-pine text-paper font-bold rounded-xl px-5 py-2.5 text-sm hover:opacity-90 transition-all">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </article>

      <SiteFooter />
    </div>
  );
}
