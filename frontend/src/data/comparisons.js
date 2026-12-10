/**
 * comparisons.js
 * Definitions and comparative analysis for 4 comparison & alternative pages.
 */

export const COMPARISONS = [
  {
    slug: 'world-time-buddy-alternative',
    // Merged into the guide on the same topic (301 in vercel.json) so the two
    // pages stop competing for the same searches.
    mergedInto: '/guides/worldtimebuddy-alternative-remote-teams',
    h1: 'GlobalSync AI vs World Time Buddy: 2026 Comparison for Remote Teams',
    competitorName: 'World Time Buddy',
    metaTitle: 'World Time Buddy Alternative: GlobalSync AI vs World Time Buddy',
    metaDescription: 'World Time Buddy vs GlobalSync AI: how they compare for multi-city scheduling, plain-English input, currency conversion and use on a phone.',
    competitorStrengths: [
      'More than ten years of use, and a grid layout many people already know.',
      'Quick to drag across a few locations side by side.',
      'Can create calendar events for Google, Outlook and iCal.'
    ],
    globalSyncStrengths: [
      'Type a request in plain English, like "9am EST call with London and Tokyo", instead of picking cities from menus.',
      'Live currency conversion and freelance rate tools for 160+ currencies, next to the time tools.',
      'A layout built for phones as well as desktops.',
      'Overlap guides for city pairs with little or no shared working time, with advice on rotating call times.'
    ],
    verdict: 'World Time Buddy is still a good choice if you like lining up a few cities on a grid. GlobalSync AI suits people who also need currency and rate tools, or who would rather type a question than click through menus.',
    faqs: [
      {
        q: 'Why look for a World Time Buddy alternative?',
        a: 'World Time Buddy is good at the hour grid. People look elsewhere when they also need currency conversion, rate calculations or a plain-English input next to their time zone tools.'
      },
      {
        q: 'Is GlobalSync AI free to use?',
        a: 'Yes, GlobalSync AI offers free time zone conversion, meeting planning, and live exchange rate tools with no mandatory account creation.'
      }
    ]
  },
  {
    slug: 'timeanddate-alternative',
    // Merged into the guide on the same topic (301 in vercel.json) so the two
    // pages stop competing for the same searches.
    mergedInto: '/guides/timeanddate-alternatives-2026',
    h1: 'GlobalSync AI vs Timeanddate.com: Comparison for Remote Workers',
    competitorName: 'Timeanddate',
    metaTitle: 'Timeanddate.com Alternative: GlobalSync AI vs Timeanddate',
    metaDescription: 'Timeanddate.com vs GlobalSync AI for remote teams: meeting planning, world clocks, astronomy data, currency tools and plain-English input compared.',
    competitorStrengths: [
      'Very deep reference data: astronomy, eclipses, weather and historical time zone rules.',
      'Covers a huge number of locations, including small towns.',
      'Daylight saving countdowns and a full archive of past clock changes.'
    ],
    globalSyncStrengths: [
      'Made for remote teams and freelancers rather than as a reference almanac.',
      'Combines time zone conversion with live exchange rates and freelance income calculations.',
      'A lighter, simpler layout.',
      'Type a question in plain English (an AI model picks the tool; the tools calculate the answer).'
    ],
    verdict: 'Timeanddate.com is the place to go for reference data about time, dates and astronomy. GlobalSync AI is quicker for the day-to-day jobs of a remote worker: finding a meeting time and dealing with money in another currency.',
    faqs: [
      {
        q: 'When should I use Timeanddate vs GlobalSync AI?',
        a: 'Use Timeanddate.com if you need historical astronomical data, sunrise/sunset times, or detailed municipal archives. Use GlobalSync AI if you are scheduling global team meetings, calculating cross-border freelance income, or converting time zones quickly.'
      }
    ]
  },
  {
    slug: 'every-time-zone-alternative',
    h1: 'GlobalSync AI vs Every Time Zone: Design & Utility Comparison',
    competitorName: 'Every Time Zone',
    metaTitle: 'Every Time Zone Alternative: GlobalSync AI vs Every Time Zone',
    metaDescription: 'Every Time Zone vs GlobalSync AI for remote team scheduling: the visual slider, plain-English input and currency tools compared.',
    competitorStrengths: [
      'A clean slider that shows the whole day across your cities at once.',
      'Minimal design with nothing extra on the page.',
      'Simple shareable event link creation.'
    ],
    globalSyncStrengths: [
      'Includes full currency conversion and freelance rate calculators alongside time zone tools.',
      'Type a request in plain English instead of moving a slider.',
      '24-hour conversion tables and daylight saving notes for 40+ zone pairs such as EST to IST.',
      'The core tools are free and need no account.'
    ],
    verdict: 'Every Time Zone is the nicest way to glance at a few time zones at once. GlobalSync AI adds plain-English input, currency tools and reference pages for common time zone pairs.',
    faqs: [
      {
        q: 'Does GlobalSync AI support visual time sliders?',
        a: 'Yes, GlobalSync AI features an interactive visual timeline in the Meeting Planner tool while also supporting direct AI natural language queries.'
      }
    ]
  },
  {
    slug: 'best-time-zone-converter-remote-teams',
    // Merged into the guide on the same topic (301 in vercel.json) so the two
    // pages stop competing for the same searches.
    mergedInto: '/guides/best-timezone-tools-remote-teams-2026',
    h1: 'Best Time Zone Converters for Remote Teams in 2026',
    competitorName: 'Industry Roundup',
    metaTitle: 'Best Time Zone Converters for Remote Teams (2026 Review)',
    metaDescription: 'GlobalSync AI, World Time Buddy, timeanddate.com and Every Time Zone compared for remote teams, with the best pick for each kind of team.',
    competitorStrengths: [
      'Different layouts to suit different habits: grids, sliders and reference pages.',
      'All usable for free in a browser, with nothing to install.'
    ],
    globalSyncStrengths: [
      'Time zone conversion, meeting planning, live exchange rates and freelance rate math in one place.',
      'Plain-English questions in the workspace: an AI model picks the right tool so you skip the dropdowns.',
      'Written for people who work with clients and teammates in other countries.'
    ],
    verdict: 'It depends on what you do most: timeanddate.com for reference data, World Time Buddy for the hour grid, Every Time Zone for a quick visual view, and GlobalSync AI if you want time zones and money tools together.',
    faqs: [
      {
        q: 'What is the best free time zone converter for remote workers?',
        a: 'For a quick check of one city, a search engine is fine. For a team spread over several continents, you want a tool that shows several cities side by side and their shared working hours, such as GlobalSync AI or World Time Buddy.'
      }
    ]
  }
];

/** Comparison pages merged into the longer guide on the same topic. Mirrored as 301s in vercel.json. */
export const MERGED_COMPARISONS = {
  'world-time-buddy-alternative': { to: '/guides/worldtimebuddy-alternative-remote-teams', label: 'World Time Buddy alternatives for remote teams' },
  'timeanddate-alternative': { to: '/guides/timeanddate-alternatives-2026', label: 'timeanddate.com alternatives for remote work' },
  'best-time-zone-converter-remote-teams': { to: '/guides/best-timezone-tools-remote-teams-2026', label: 'The best time zone tools for remote teams' },
};

export function getComparison(slug) {
  const base = COMPARISONS.find(c => c.slug === slug);
  if (!base) return null;
  const d = COMPARISON_DETAILS[slug] || {};
  return { ...base, ...d, faqs: [...base.faqs, ...(d.extraFaqs || [])] };
}

// ─── Long-form content per comparison (rendered by ComparisonPage) ────────────
// intro: paragraphs under the H1. table: feature rows (true / false / string).
// whoFor: when to pick each tool. extraFaqs: appended to faqs.
// Keep competitor claims to things that are publicly visible on their sites.
export const COMPARISON_DETAILS = {
  "every-time-zone-alternative": {
    intro: [
      "Every Time Zone is known for one beautifully simple idea: a single horizontal timeline with your cities stacked on top of each other, and a slider you drag to see what time it is everywhere at once. It looks great, loads fast and is easy to share with a teammate.",
      "Where it stops is everything around that moment. There is no currency conversion, no rate math for freelancers and no ready-made pages that answer common questions like how many hours ahead Sydney is from San Francisco. GlobalSync AI keeps a visual timeline in its Meeting Planner but adds the tools remote workers reach for next.",
      "This comparison covers what each tool does well and who each one suits.",
    ],
    table: [
      { feature: "Visual timeline across several cities", gs: "Meeting Planner timeline", comp: true },
      { feature: "Shareable link to a specific time", gs: true, comp: true },
      { feature: "Export to Google Calendar, Outlook or Apple Calendar (.ics)", gs: true, comp: false },
      { feature: "Type a request in plain English", gs: true, comp: false },
      { feature: "Hour-by-hour conversion pages for popular pairs (e.g. EST to IST)", gs: true, comp: false },
      { feature: "Live currency converter (160+ currencies)", gs: true, comp: false },
      { feature: "Freelance rate converter by country", gs: true, comp: false },
      { feature: "Embeddable world clock for your own site", gs: true, comp: false },
    ],
    whoFor: {
      comp: "You want the cleanest possible single-screen view of a few time zones and nothing else.",
      gs: "You want that view plus currency, rate and invoicing tools for working with people in other countries.",
    },
    extraFaqs: [
      { q: "Is Every Time Zone free?", a: "The main Every Time Zone timeline is free to use in the browser. GlobalSync AI's core time and currency tools are free as well, without an account." },
      { q: "What is the best Every Time Zone alternative with currency conversion?", a: "GlobalSync AI combines time zone tools with a live currency converter covering 160+ currencies and a freelance rate converter, so you can schedule a call and price the work in one place." },
    ],
  },
};
