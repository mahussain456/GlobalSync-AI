import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Globe, ArrowLeft, Clock, TrendingUp, History, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AIInput from "@/components/AIInput";
import TimeConverter from "@/components/TimeConverter";
import CurrencyConverter from "@/components/CurrencyConverter";
import HistoryPanel from "@/components/HistoryPanel";
import OnboardingModal from "@/components/OnboardingModal";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import SavedTeamsPanel from "@/components/SavedTeamsPanel";
import { saveQueryHistory } from "@/lib/queryHistory";

export default function Dashboard() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("time");
  const [aiDispatch, setAiDispatch] = useState(null);
  const [pendingQuery, setPendingQuery] = useState(searchParams.get("q") || "");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("gs_user");
    try { if (stored) setUser(JSON.parse(stored)); } catch { /* Continue as guest. */ }
  }, []);

  useEffect(() => { setPendingQuery(searchParams.get("q") || ""); }, [searchParams]);

  const handleOnboardingComplete = (userData) => {
    setUser(userData);
    setShowOnboarding(false);
  };

  const handleAIResult = async (result) => {
    setAiDispatch({ ...result, ts: Date.now() });
    const { intent, originalQuery } = result;
    saveQueryHistory(originalQuery, intent);
    if (intent === "currency_conversion") setActiveTab("currency");
    else if (intent === "time_conversion" || intent === "meeting_overlap") setActiveTab("time");

  };

  return (
    <>
      <SEOHead
        rawTitle="GlobalSync AI Dashboard | Time Zone & Currency Converter"
        description="Convert time zones, plan meetings across cities, and check live currency rates for 160+ currencies. Free dashboard, no signup required."
        canonical="/dashboard"
        keywords="time zone converter, currency converter, meeting planner, world clock, live exchange rates"
        noIndex={true}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "GlobalSync AI Dashboard",
          "url": "https://www.globalsync-ai.com/dashboard",
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "All",
          "isAccessibleForFree": true,
          "publisher": { "@id": "https://www.globalsync-ai.com/#org" }
        }}
      />
      {showOnboarding && <OnboardingModal onComplete={handleOnboardingComplete} />}

      <div className="min-h-screen bg-background" data-testid="dashboard">
        <SiteNav />

        <div className="max-w-6xl mx-auto px-6 py-8">
          <header className="workspace-heading"><div><h1>Your global workspace.</h1><p>Compare time zones, check currencies, and find a shared moment to connect.</p></div><SavedTeamsPanel /></header>
          {/* AI Input */}
          <div className="mb-6 fade-in-up">
            <AIInput
              onResult={handleAIResult}
              key={searchParams.get("q") || "manual"}
              initialQuery={pendingQuery}
              autoSubmit={!!pendingQuery}
              onAutoSubmitDone={() => setPendingQuery("")}
            />
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: Globe,      label: "85+ Cities",       sub: "Time Zones",       color: "text-pine",   bg: "bg-surface"   },
              { icon: TrendingUp, label: "160+ Currencies",  sub: "Live Rates",        color: "text-pine",bg: "bg-surface"},
              { icon: Sparkles,   label: "Plain-English",    sub: "Questions (AI)",  color: "text-pine", bg: "bg-surface" },
            ].map(({ icon: Icon, label, sub, color, bg }) => (
              <div key={label} className="dash-stat-card">
                <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-ink font-heading truncate">{label}</div>
                  <div className="text-xs text-quiet truncate">{sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} data-testid="dashboard-tabs">
            <TabsList className="bg-surface  rounded-xl border border-line text-ink p-1 mb-6 w-full sm:w-auto ">
              <TabsTrigger
                value="time"
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium data-[state=active]:bg-gem-gold data-[state=active]:text-gem-forest   transition-all"
                data-testid="tab-time"
              >
                <Clock className="w-4 h-4" /> Time Zones
              </TabsTrigger>
              <TabsTrigger
                value="currency"
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium data-[state=active]:bg-gem-gold data-[state=active]:text-gem-forest   transition-all"
                data-testid="tab-currency"
              >
                <TrendingUp className="w-4 h-4" /> Currency
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium data-[state=active]:bg-gem-gold data-[state=active]:text-gem-forest   transition-all"
                data-testid="tab-history"
              >
                <History className="w-4 h-4" /> History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="time">
              <TimeConverter aiDispatch={aiDispatch?.intent === "time_conversion" || aiDispatch?.intent === "meeting_overlap" ? aiDispatch : null} />
            </TabsContent>
            <TabsContent value="currency">
              <CurrencyConverter aiDispatch={aiDispatch?.intent === "currency_conversion" ? aiDispatch : null} />
            </TabsContent>
            <TabsContent value="history">
              <HistoryPanel onReplay={query => { setPendingQuery(query); setActiveTab('time'); }} />
            </TabsContent>
          </Tabs>

          {/* Humanized SEO Guide */}
          <div className="mt-16 bg-surface  rounded-xl p-8 md:p-10 border border-line text-ink  fade-in-up stagger-3">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-ink mb-6">
              How to Get the Most Out of GlobalSync
            </h2>
            <div className="space-y-5 text-quiet text-[15px] leading-relaxed">
              <p>
                If you work remotely or manage a team spread across countries, you probably switch between a world clock, a currency converter and a calendar several times a day. This dashboard puts those in one place.
              </p>
              <p>
                <strong className="text-ink block mb-1">Ask in plain English</strong>
                The box at the top takes plain English, so you can skip the dropdowns. Type <em>"Best meeting time for New York, Dubai and Singapore"</em> and it shows the working hours each city shares. The answer itself comes from the time zone tools, not from the AI.
              </p>
              <p>
                <strong className="text-ink block mb-1">Currency conversion with dated reference rates</strong>
                Type <em>"1500 EUR to USD"</em> and the dashboard switches to the currency tab with the conversion. Each result shows where the rate came from and when it was taken, so you know how fresh it is.
              </p>
              <p>
                <strong className="text-ink block mb-1">Check before you send the invite</strong>
                Most missed international meetings come down to one wrong conversion, often around a daylight saving change. Bookmark this page and check here before you send the invite. It is free and does not need an account.
              </p>
            </div>
          </div>
        </div>
        <SiteFooter />
      </div>
    </>
  );
}
