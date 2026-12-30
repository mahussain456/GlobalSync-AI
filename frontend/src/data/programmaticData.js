import { rotateBySeed } from "@/lib/linkSpread";
// ─── Programmatic SEO Data ────────────────────────────────────────────────────
// City + currency metadata and pair-specific content for all programmatic pages.

// ─── CITIES ──────────────────────────────────────────────────────────────────
export const CITIES = {
  "new-york":      { name: "New York",      country: "USA",         timezone: "America/New_York",     abbr: "EST/EDT", utcStd: -5,  role: "the financial capital of the United States" },
  "london":        { name: "London",        country: "UK",          timezone: "Europe/London",         abbr: "GMT/BST", utcStd: 0,   role: "a global financial and tech hub" },
  "tokyo":         { name: "Tokyo",         country: "Japan",       timezone: "Asia/Tokyo",            abbr: "JST",     utcStd: 9,   role: "Asia's largest financial centre" },
  "dubai":         { name: "Dubai",         country: "UAE",         timezone: "Asia/Dubai",            abbr: "GST",     utcStd: 4,   role: "the business hub of the Middle East" },
  "mumbai":        { name: "Mumbai",        country: "India",       timezone: "Asia/Kolkata",          abbr: "IST",     utcStd: 5.5, role: "India's financial and tech capital" },
  "san-francisco": { name: "San Francisco", country: "USA",         timezone: "America/Los_Angeles",   abbr: "PST/PDT", utcStd: -8,  role: "the heart of Silicon Valley" },
  "lisbon":        { name: "Lisbon",        country: "Portugal",    timezone: "Europe/Lisbon",         abbr: "WET/WEST",utcStd: 0,   role: "Europe's fastest-growing digital nomad hub" },
  "bali":          { name: "Bali",          country: "Indonesia",   timezone: "Asia/Makassar",         abbr: "WITA",    utcStd: 8,   role: "the world's most popular digital nomad island" },
  "austin":        { name: "Austin",        country: "USA",         timezone: "America/Chicago",       abbr: "CST/CDT", utcStd: -6,  role: "a rapidly growing US tech hub" },
  "berlin":        { name: "Berlin",        country: "Germany",     timezone: "Europe/Berlin",         abbr: "CET/CEST",utcStd: 1,   role: "Europe's leading startup and tech city" },
  "singapore":     { name: "Singapore",     country: "Singapore",   timezone: "Asia/Singapore",        abbr: "SGT",     utcStd: 8,   role: "the business gateway to Southeast Asia" },
  "sydney":        { name: "Sydney",        country: "Australia",   timezone: "Australia/Sydney",      abbr: "AEST/AEDT",utcStd: 10, role: "Australia's largest business and tech city" },
};

// ─── CITY PAIRS ──────────────────────────────────────────────────────────────
export const CITY_PAIRS = {
  "new-york-to-london": {
    from: "new-york", to: "london",
    searchVolume: "high",
    context: "New York to London is the busiest business time zone pair in the world, and one of the easier ones to work across. London is 5 hours ahead of New York for most of the year, so 9 AM in Manhattan is 2 PM in London. The gap drops to 4 hours for a few weeks each spring and autumn, because the US and the UK change their clocks on different weekends: the US moves forward in mid-March and back in early November, the UK on the last Sundays of March and October. Those weeks are when recurring meetings get missed.",
    meetingTip: "Book shared calls between 9 AM and 12 PM New York time, which is 2 PM to 5 PM in London. Put anything important in the New York morning, because by 1 PM Eastern most of the London office has gone home.",
    faqs: [
      { q: "Is London always 5 hours ahead of New York?", a: "No. It is 5 hours for most of the year, but 4 hours for roughly three weeks in March and one week in late October or early November, when only one country has changed its clocks." },
      { q: "What is a good time for a New York and London meeting?", a: "10 AM in New York works well. It is 3 PM in London, so nobody starts early and nobody stays late." },
      { q: "Who changes their clocks first?", a: "The US moves its clocks forward on the second Sunday of March, about two to three weeks before the UK, which switches on the last Sunday of March. In autumn the UK goes back first, on the last Sunday of October, and the US follows a week later." },
      { q: "If it's 9 AM in New York, what time is it in London?", a: "Usually 2 PM. During the short transition weeks in spring and autumn it is 1 PM." },
    ],
    related: ["london-to-tokyo", "new-york-to-dubai", "san-francisco-to-new-york"],
  },
  "london-to-tokyo": {
    from: "london", to: "tokyo",
    searchVolume: "high",
    context: "London and Tokyo have very little working overlap. Tokyo is 9 hours ahead of London in the UK winter and 8 hours ahead during British Summer Time. Japan does not use daylight saving, so the change always comes from the UK side. When London starts work at 9 AM, it is already 6 PM in Tokyo and the office is emptying out. Most teams on this route run largely on written updates and recorded videos, and keep live calls for when they are really needed.",
    meetingTip: "For a live call, use 8 AM in London, which is 5 PM in Tokyo in winter or 4 PM in summer. If the meeting is recurring, alternate it with an evening slot for London now and then, so the Tokyo team is not always the one staying late.",
    faqs: [
      { q: "How big is the time gap between London and Tokyo?", a: "9 hours during the UK winter and 8 hours while the UK is on British Summer Time." },
      { q: "Is there a normal 9 to 5 overlap?", a: "No. At most you get an hour or so at the start of the London day and the end of the Tokyo day." },
      { q: "Does Japan change its clocks for daylight saving?", a: "No. Japan stays on Japan Standard Time (UTC+9) all year, so any change in the gap comes from the UK." },
      { q: "How do teams work across this gap?", a: "Mostly in writing. A clear end-of-day handoff note from each side, recorded walkthroughs instead of live demos, and a short live call once a week or less is a common pattern." },
    ],
    related: ["new-york-to-london", "dubai-to-mumbai", "new-york-to-tokyo"],
  },
  "dubai-to-mumbai": {
    from: "dubai", to: "mumbai",
    searchVolume: "high",
    context: "Dubai and Mumbai are one of the easiest pairs to schedule across. Mumbai is 1 hour 30 minutes ahead of Dubai, and neither the UAE nor India uses daylight saving time, so the gap is the same every day of the year. With large Indian business and family communities in the UAE, a lot of calls run on this route, and almost the entire working day overlaps.",
    meetingTip: "Any time in the normal working day works. 10 AM in Dubai is 11:30 AM in Mumbai, and 3 PM in Mumbai is 1:30 PM in Dubai. The only thing to watch is the half hour, which people forget when they set calendar invites by hand.",
    faqs: [
      { q: "What is the time difference between Dubai and Mumbai?", a: "Mumbai is 1 hour 30 minutes ahead of Dubai, all year round." },
      { q: "If I schedule a 9 AM meeting in Dubai, when is that in Mumbai?", a: "10:30 AM in Mumbai, which suits a morning standup for both teams." },
      { q: "Do either of these cities use daylight saving time?", a: "No. Neither the UAE nor India changes its clocks, so the 90 minute gap never moves." },
      { q: "How much working time overlaps?", a: "Nearly all of it. A 9 to 6 day in Dubai and a 9 to 6 day in Mumbai share about seven and a half hours." },
    ],
    related: ["new-york-to-dubai", "london-to-dubai", "new-york-to-london"],
  },
  "san-francisco-to-new-york": {
    from: "san-francisco", to: "new-york",
    searchVolume: "high",
    context: "San Francisco is 3 hours behind New York, and that never changes, because California and New York switch to and from daylight saving on the same dates. The practical issue is the start of the day: by the time San Francisco is at its desk at 9 AM, New York has already done half a morning and is thinking about lunch.",
    meetingTip: "Avoid 9 AM Eastern for anything that includes the West Coast, since that is 6 AM in San Francisco. Between 12 PM and 4 PM Eastern, which is 9 AM to 1 PM Pacific, both offices are comfortably at work.",
    faqs: [
      { q: "How many hours behind is San Francisco compared to New York?", a: "3 hours, all year." },
      { q: "What time is 10 AM Eastern in Pacific time?", a: "7 AM Pacific, which is early for most people on the West Coast." },
      { q: "When is the best time for both coasts to meet?", a: "Early afternoon in New York. A 1 PM Eastern meeting is 10 AM in San Francisco." },
      { q: "Does the time gap ever change?", a: "No. Both cities change their clocks on the same days, so the gap stays at 3 hours." },
    ],
    related: ["new-york-to-london", "austin-to-berlin", "lisbon-to-new-york"],
  },
  "lisbon-to-new-york": {
    from: "lisbon", to: "new-york",
    searchVolume: "medium",
    context: "Lisbon is 5 hours ahead of New York for most of the year, which is a big part of why so many freelancers and remote workers with US clients have moved there. You get your morning to yourself, and New York comes online at 2 PM Lisbon time, leaving a solid afternoon of overlap before your evening. Portugal and the US both use daylight saving but switch on different dates, so for a few weeks in spring and autumn the gap is 4 hours.",
    meetingTip: "Keep afternoons in Lisbon for US calls. 3 PM in Lisbon is 10 AM in New York, a good mid-morning slot for them and a reasonable end of the day for you.",
    faqs: [
      { q: "How far ahead is Lisbon from New York?", a: "5 hours for most of the year, and 4 hours for a few weeks in March and late October or early November, when only one side has changed its clocks." },
      { q: "Why do remote workers with US clients like Lisbon?", a: "The 5 hour gap means the US East Coast starts work in your early afternoon, so you get real overlap without working late into the night." },
      { q: "What is the best meeting window?", a: "2 PM to 6 PM in Lisbon, which is 9 AM to 1 PM in New York." },
      { q: "Is Lisbon on the same time as Paris and Berlin?", a: "No. Lisbon uses the same time as London (WET, or WEST in summer), one hour behind Paris, Madrid and Berlin." },
    ],
    related: ["new-york-to-london", "austin-to-berlin", "san-francisco-to-new-york"],
  },
  "bali-to-london": {
    from: "bali", to: "london",
    searchVolume: "medium",
    seoTitle: "Bali to UK Time Difference: Bali Is 7 or 8 Hours Ahead | GlobalSync AI",
    seoDescription: "Bali is 8 hours ahead of the UK in winter and 7 hours ahead during British Summer Time. See the live time in Bali and London, an hour-by-hour table and the best call times.",
    context: "Working from Bali with clients in London means your working day moves into the evening. Bali is 8 hours ahead of London during the UK winter and 7 hours ahead during British Summer Time. When London starts at 9 AM, it is 5 PM in Bali in winter and 4 PM in summer. Bali runs on Central Indonesia Time (WITA, UTC+8) and never changes its clocks, so the gap only moves when the UK does, in late March and late October.",
    meetingTip: "Block 4 PM to 8 PM Bali time as your London window. That covers 8 AM to 12 PM in the UK in winter, or 9 AM to 1 PM in summer. Do your own focused work in the Bali morning, before London is awake.",
    faqs: [
      { q: "What is the time difference between Bali and London?", a: "Bali is 8 hours ahead of London in the UK winter and 7 hours ahead during British Summer Time." },
      { q: "Is it practical to work with UK clients from Bali?", a: "Yes, if you are fine working late afternoons and evenings. Most live calls will fall between 4 PM and 9 PM Bali time." },
      { q: "Does Bali change its clocks?", a: "No. Bali stays on WITA (UTC+8) all year. Any change in the gap comes from the UK moving its clocks." },
      { q: "Can I work with US clients from Bali?", a: "It is much harder. Bali is 12 to 13 hours ahead of New York and 15 to 16 hours ahead of San Francisco, so live calls usually land very late at night or very early in the morning." },
    ],
    related: ["lisbon-to-new-york", "london-to-tokyo", "austin-to-berlin"],
  },
  "london-to-bali": {
    from: "london", to: "bali",
    searchVolume: "medium",
    seoTitle: "UK Time to Bali Time: What Time Is It in Bali Now? | GlobalSync AI",
    seoDescription: "Convert UK time to Bali time (WITA, UTC+8). 9 AM in London is 5 PM in Bali in winter and 4 PM in summer. Live clocks and the best times to call Bali from the UK.",
    quickAnswer: "Bali is 8 hours ahead of London during GMT and 7 hours ahead during British Summer Time (BST). At 9 AM in London, it is 5 PM or 4 PM in Bali, respectively. Standard 9 AM to 5 PM workdays overlap for one hour during BST and do not overlap during GMT.",
    context: "Most people checking London to Bali time are either planning a trip, calling someone who has moved out there, or managing a freelancer who works from the island. Bali runs on Central Indonesia Time (WITA, UTC+8) and never changes its clocks, so the gap depends entirely on the UK. Bali is 8 hours ahead of London from late October to late March, and 7 hours ahead while the UK is on British Summer Time. By the time London sits down for lunch, it is already evening in Ubud and Canggu.",
    meetingTip: "For standard 9 AM to 5 PM workdays, meet from 9 to 10 AM London time (4 to 5 PM Bali time) during BST. During GMT there is no shared working-hour window; agree on an early London start or a later Bali finish. For flexible calls, 8 to 11 AM London is 3 to 6 PM in Bali during BST or 4 to 7 PM during GMT.",
    faqs: [
      { q: "What is the time difference between the UK and Bali?", a: "Bali is 8 hours ahead of the UK in winter (GMT) and 7 hours ahead in summer (BST). Bali does not observe daylight saving time, so the change happens only when the UK moves its clocks in late March and late October." },
      { q: "If it's 9 AM in London, what time is it in Bali?", a: "It's 5 PM in Bali during the UK winter and 4 PM during British Summer Time." },
      { q: "What time should I call family in Bali from the UK?", a: "Early morning UK time works best. A 7 AM call from London reaches Bali at 2 PM or 3 PM, while a call after 3 PM in the UK reaches Bali late in the evening, close to midnight." },
      { q: "Is Bali time the same as Jakarta time?", a: "No. Bali uses WITA (UTC+8), one hour ahead of Jakarta, which uses WIB (UTC+7). Double-check which one an Indonesian contact means when they quote a time." },
    ],
    related: ["bali-to-london", "london-to-tokyo", "london-to-dubai"],
  },
  "san-francisco-to-sydney": {
    from: "san-francisco", to: "sydney",
    searchVolume: "medium",
    seoTitle: "San Francisco to Sydney Time: Sydney Is 17 to 19 Hours Ahead | GlobalSync AI",
    seoDescription: "Convert San Francisco time to Sydney time. Sydney is 17 to 19 hours ahead depending on daylight saving. Live clocks, hour-by-hour table and the best SF to Sydney meeting slots.",
    quickAnswer: "Sydney is 17 to 19 hours ahead of San Francisco, depending on both cities’ daylight saving schedules. For a regular weekday meeting, 4 to 5 PM Monday to Thursday in San Francisco falls between 9 AM and noon Tuesday to Friday in Sydney throughout the year.",
    context: "San Francisco and Sydney are tied together by tech, venture capital and a steady flow of Australian founders building for the US market. Sydney is 17 to 19 hours ahead of San Francisco, and the gap shifts several times a year because the two cities run daylight saving in opposite seasons: about 19 hours from November to early March, 17 hours from April to early October, and 18 hours in the weeks between. The simplest mental model is that Sydney is roughly one day ahead, minus a few hours.",
    meetingTip: "For standard 9 AM to 5 PM workdays, the reliable year-round slot is 4 to 5 PM Monday to Thursday in San Francisco. In Sydney this is 9 to 10 AM the next day at a 17-hour gap, 10 to 11 AM at 18 hours, or 11 AM to noon at 19 hours. Use the selected date in the meeting planner for other slots.",
    faqs: [
      { q: "How many hours ahead is Sydney from San Francisco?", a: "Between 17 and 19 hours, depending on the time of year. It is 19 hours during the northern winter, 17 hours during the northern summer, and 18 hours for a few weeks in spring and autumn when only one city has changed its clocks." },
      { q: "If it's 9 AM Monday in Sydney, what time is it in San Francisco?", a: "It's Sunday afternoon in San Francisco: 2 PM at a 19-hour gap, 3 PM at 18 hours, or 4 PM at 17 hours." },
      { q: "Why does the time gap keep changing?", a: "Australia's daylight saving runs from early October to early April, while California's runs from March to November. Because the seasons are reversed, the gap moves in steps over the year instead of staying fixed." },
      { q: "What's the best way to handle a SF and Sydney team?", a: "Pick one overlap slot in the Pacific afternoon, rotate who takes the less convenient end, and make Friday handoffs explicit, since Sydney is already into Saturday for most of San Francisco's Friday." },
    ],
    related: ["san-francisco-to-new-york", "new-york-to-tokyo", "london-to-tokyo"],
  },
  "austin-to-berlin": {
    from: "austin", to: "berlin",
    searchVolume: "medium",
    context: "Berlin is 7 hours ahead of Austin for most of the year, so the two cities only share the Austin morning and the Berlin afternoon. Both use daylight saving, but the US and Europe switch on different weekends. For about three weeks in March and one week around the start of November the gap is 6 hours, and those are the weeks recurring meetings tend to go wrong.",
    meetingTip: "Use the Austin morning. 8 AM in Texas is 3 PM in Berlin, and you have until roughly 10 AM Austin time before the Berlin team wraps up for the day.",
    faqs: [
      { q: "How far ahead is Berlin from Austin?", a: "7 hours for most of the year, and 6 hours during the short periods in spring and autumn when only one side has changed its clocks." },
      { q: "If it's 9 AM in Berlin, what time is it in Austin?", a: "2 AM in Austin, or 3 AM during the transition weeks." },
      { q: "What is the best overlap time?", a: "8 AM to 10 AM in Austin, which is 3 PM to 5 PM in Berlin." },
      { q: "Do the clock changes affect recurring meetings?", a: "Yes. Check your recurring invites in March and at the end of October, because the meeting can move by an hour for one side." },
    ],
    related: ["lisbon-to-new-york", "new-york-to-london", "san-francisco-to-new-york"],
  },
  "new-york-to-dubai": {
    from: "new-york", to: "dubai",
    searchVolume: "medium",
    context: "Dubai is 9 hours ahead of New York during the US winter and 8 hours ahead during US daylight saving time. The UAE does not change its clocks, so the gap moves only when the US does. A normal New York working day barely touches the Dubai working day: when New York starts at 9 AM, Dubai is at 5 or 6 PM and finishing up.",
    meetingTip: "The usual answer is an 8 AM call in New York, which is 4 PM or 5 PM in Dubai. If New York mornings are impossible, an evening slot in New York means a very early morning in Dubai, so use it rarely.",
    faqs: [
      { q: "What is the time difference between New York and Dubai?", a: "Dubai is 9 hours ahead in the US winter and 8 hours ahead during US daylight saving time." },
      { q: "If I schedule a 10 AM meeting in New York, what time is it in Dubai?", a: "7 PM in Dubai during the US winter, or 6 PM in summer, both after normal working hours." },
      { q: "Is there any normal business overlap?", a: "Very little. At best the first hour of the New York day overlaps the last hour of the Dubai day." },
      { q: "How do teams handle this?", a: "By alternating who takes the inconvenient slot, and by doing most of the work through written updates rather than calls." },
    ],
    related: ["dubai-to-mumbai", "new-york-to-london", "london-to-dubai"],
  },
  "london-to-dubai": {
    from: "london", to: "dubai",
    searchVolume: "medium",
    context: "London to Dubai is a comfortable pair. Dubai is 4 hours ahead of London in the UK winter and 3 hours ahead during British Summer Time, which leaves plenty of shared working hours. In 2022 the UAE government moved to a Monday to Friday week, with a half day on Friday, and most private companies followed, so working weeks now line up with London for most of the week.",
    meetingTip: "Late morning to early afternoon in London works best. 10 AM in London is 2 PM in Dubai in winter, and 1 PM in London is 5 PM in Dubai. Avoid Friday afternoons, when many Dubai offices finish early.",
    faqs: [
      { q: "How many hours ahead is Dubai from London?", a: "4 hours in the UK winter and 3 hours during British Summer Time." },
      { q: "What time is 9 AM London time in Dubai?", a: "1 PM in winter and 12 PM in summer." },
      { q: "Does Dubai use daylight saving time?", a: "No. Dubai stays on Gulf Standard Time (UTC+4) all year, so only the UK side changes." },
      { q: "How much working time overlaps?", a: "About four to five hours on a normal day, which is enough for most teams to work in real time." },
    ],
    related: ["dubai-to-mumbai", "new-york-to-dubai", "new-york-to-london"],
  },
  "new-york-to-tokyo": {
    from: "new-york", to: "tokyo",
    searchVolume: "high",
    context: "New York and Tokyo are about as far apart as two major business cities get. Tokyo is 14 hours ahead of New York during the US winter and 13 hours ahead during US daylight saving time. When New York starts work, Tokyo is heading to bed, and there is no overlap at all during normal office hours. Teams that work across this pair successfully do most of it in writing, and keep live calls short and infrequent.",
    meetingTip: "The most workable slot is 7 PM or 8 PM in New York, which is 8 AM to 10 AM the next morning in Tokyo, depending on the season. It costs New York an evening, so agree on how often it happens and rotate it if you can.",
    faqs: [
      { q: "How big is the gap between New York and Tokyo?", a: "14 hours during US standard time and 13 hours during US daylight saving time. Japan does not change its clocks." },
      { q: "If it's 9 AM on Tuesday in New York, what time is it in Tokyo?", a: "11 PM on Tuesday in Tokyo during the US winter, or 10 PM during US summer time." },
      { q: "Is there a good time to meet?", a: "Not within normal business hours. Someone has to take an evening or early morning call, most often New York in the evening." },
    ],
    related: ["london-to-tokyo", "new-york-to-dubai", "new-york-to-london"],
  },
};

// ─── CURRENCIES ──────────────────────────────────────────────────────────────
export const CURRENCIES_META = {
  "usd": { name: "US Dollar",        country: "United States",  symbol: "$",  code: "USD", description: "the world's primary reserve currency and the dominant currency for international trade" },
  "eur": { name: "Euro",             country: "Eurozone",       symbol: "€",  code: "EUR", description: "the official currency of 20 EU member states and the world's second-largest reserve currency" },
  "gbp": { name: "British Pound",    country: "United Kingdom", symbol: "£",  code: "GBP", description: "the oldest currency still in use and one of the world's most traded currencies" },
  "inr": { name: "Indian Rupee",     country: "India",          symbol: "₹",  code: "INR", description: "the currency of the world's largest freelancing workforce and a major IT outsourcing hub" },
  "pkr": { name: "Pakistani Rupee",  country: "Pakistan",       symbol: "₨", code: "PKR", description: "the currency of a growing remote work and tech outsourcing nation" },
  "ngn": { name: "Nigerian Naira",   country: "Nigeria",        symbol: "₦",  code: "NGN", description: "the currency of Africa's largest economy and a major source of global remote tech talent" },
  "brl": { name: "Brazilian Real",   country: "Brazil",         symbol: "R$", code: "BRL", description: "the currency of Latin America's largest economy and a growing remote work hub" },
  "sar": { name: "Saudi Riyal",      country: "Saudi Arabia",   symbol: "﷼", code: "SAR", description: "the currency of one of the world's largest oil economies, pegged to the US Dollar" },
  "aed": { name: "UAE Dirham",       country: "UAE",            symbol: "د.إ",code: "AED", description: "the currency of a major global business hub, pegged to the US Dollar at 3.6725" },
  "jpy": { name: "Japanese Yen",     country: "Japan",          symbol: "¥",  code: "JPY", description: "Asia's most widely traded currency and a traditional safe-haven asset" },
  "aud": { name: "Australian Dollar",country: "Australia",      symbol: "A$", code: "AUD", description: "a major commodity currency and the currency of a growing remote work and tech hub" },
  "cad": { name: "Canadian Dollar",  country: "Canada",         symbol: "C$", code: "CAD", description: "closely correlated with the US Dollar and important for North American remote workers" },
  "php": { name: "Philippine Peso",  country: "Philippines",    symbol: "₱",  code: "PHP", description: "the currency of one of the world's largest remittance-receiving economies and a major BPO and remote work hub" },
};

// ─── CURRENCY PAIRS ───────────────────────────────────────────────────────────
export const CURRENCY_PAIRS = {
  "usd-to-php": {
    from: "usd", to: "php",
    context: "USD to PHP is one of the busiest money corridors on the planet. Millions of Filipinos working abroad send money home every month, and for families receiving it, the difference between a good rate and a bad one is measured in groceries rather than trading margin. The peso tends to move on US interest rate decisions, Philippine inflation, and the seasonal surge in remittances toward the end of the year. If you are sending money regularly, small differences compound quickly.",
    remoteTip: "Compare the pesos actually received, not the headline rate. Two services can advertise the same rate and deliver different amounts once transfer fees are applied. If you send on a schedule, check two or three providers each time rather than staying loyal to one.",
    faqs: [
      { q: "How do I find the real USD to PHP rate?", a: "Start from the reference rate on this page, which is aligned with benchmark rates and carries the date it was taken. That is the mid-point before anyone adds a margin. The rate a bank or remittance service gives you will be lower, so use this as your baseline for comparison rather than the amount that will arrive." },
      { q: "Why does the remittance rate differ from the rate shown here?", a: "Remittance providers quote a rate that already includes their margin, and may add a separate transfer fee on top. Two providers quoting the same headline rate can still deliver different amounts once fees are applied. Compare the final pesos received." },
      { q: "When is the best time to send money from the US to the Philippines?", a: "There is no reliably best time. USD/PHP moves on US interest rate decisions, Philippine inflation and central bank policy, and seasonal remittance demand that rises toward the end of the year. Rather than timing the market, compare the total amount received across providers on the day you send." },
      { q: "How often does the USD to PHP rate change?", a: "The underlying market rate moves continuously during trading hours. The rate shown here refreshes every minute while the page is open, and the time it was taken is shown with the figure." },
    ],
    related: ["usd-to-inr", "usd-to-pkr", "usd-to-ngn", "php-to-usd"],
  },
  "usd-to-eur": {
    from: "usd", to: "eur",
    context: "Dollar to euro is the most traded exchange rate in the world, and for European freelancers with American clients it decides what every invoice is actually worth. Over the past twenty years the euro has ranged from well above the dollar to below it, dipping under parity in 2022. The rate moves mostly on the gap between US Federal Reserve and European Central Bank interest rates, and on news about inflation and growth on each side of the Atlantic.",
    remoteTip: "If you live in the eurozone and bill in dollars, a weaker dollar is a pay cut you will not see on the invoice. For long contracts, consider quoting in euros, or add a clause to revisit the rate if it moves more than a few percent.",
    faqs: [
      { q: "Where does the USD to EUR rate on this page come from?", a: "It is the mid-market rate: the midpoint between what banks are buying and selling at. It is the fairest reference point, and what you get from a bank or app will be slightly worse." },
      { q: "Why does my bank give me a worse rate?", a: "Banks and payment apps add a margin on top of the mid-market rate, and some charge a separate fee as well. Compare the final number of euros you receive." },
      { q: "Is the euro always worth more than the dollar?", a: "Usually, but not always. The euro fell below one dollar for several months in 2022." },
      { q: "How often does the rate change?", a: "Continuously while markets are open, from Sunday evening to Friday evening US time. On a large transfer, a few hours can make a noticeable difference." },
    ],
    related: ["usd-to-gbp", "eur-to-gbp", "usd-to-inr"],
  },
  "usd-to-gbp": {
    from: "usd", to: "gbp",
    context: "Dollar to pound is the rate that decides what a US invoice is worth to a UK agency, or what a London trip costs an American. The pound has been through some sharp moves in the last decade, including the fall after the 2016 Brexit vote and the slide in September 2022 after the UK mini-budget, so this pair can swing more than people expect.",
    remoteTip: "If you are in the UK and paid in dollars, receive them into a multi-currency account and convert when it suits you. Letting a high street bank convert each payment as it arrives usually costs more.",
    faqs: [
      { q: "How many pounds will I get for my US dollars?", a: "One dollar buys less than one pound, and the exact amount changes through the day. The live converter at the top of this page shows the current rate." },
      { q: "Should I invoice US clients in USD or GBP?", a: "Most US clients prefer to pay in dollars, and invoicing in pounds can mean extra fees for them. Billing in USD and converting yourself is usually simpler." },
      { q: "What moves the pound against the dollar?", a: "Interest rate decisions from the Bank of England and the Federal Reserve, inflation figures, and UK political news." },
      { q: "Why do transfer services give different amounts?", a: "Some charge a fee and give a rate close to mid-market. Others advertise no fee but use a worse rate. Compare how many pounds actually arrive." },
    ],
    related: ["usd-to-eur", "eur-to-gbp", "gbp-to-inr"],
  },
  "eur-to-gbp": {
    from: "eur", to: "gbp",
    context: "Euro to pound matters to anyone who lives or works across the UK and the continent: a designer in Berlin with London clients, a British retiree in Spain, a UK company buying from suppliers in France. Since the Brexit vote in 2016, the pair has been more sensitive to UK and EU trade news, though in normal times it moves less than either currency does against the dollar.",
    remoteTip: "If you move money between euros and pounds often, you do not have to convert every payment the day it lands. Holding both currencies and converting in larger, less frequent amounts usually costs less in fees.",
    faqs: [
      { q: "What is the current euro to pound exchange rate?", a: "Check the live converter above. One euro buys less than one pound, and the exact rate moves throughout the day." },
      { q: "Is 1 euro worth more than 1 pound?", a: "No. It takes more than one euro to buy one pound." },
      { q: "Did Brexit affect the EUR/GBP rate?", a: "Yes. The pound fell sharply against the euro after the 2016 referendum, and the pair has reacted to UK and EU trade news since." },
      { q: "What is the cheapest way to send euros to the UK?", a: "Online transfer services usually beat bank wires. Compare the number of pounds that arrive, not just the fee." },
    ],
    related: ["usd-to-eur", "usd-to-gbp", "gbp-to-inr"],
  },
  "usd-to-inr": {
    from: "usd", to: "inr",
    context: "Dollar to rupee is one of the most important rates in the freelance economy. Millions of Indian developers, designers and consultants are paid in dollars and spend in rupees, so the rate on payout day decides what a month of work is worth at home. Over the long run the rupee has weakened against the dollar, while the Reserve Bank of India steps in to limit sharp day-to-day swings.",
    remoteTip: "When a large dollar payment arrives, look at the live rate before you withdraw. The difference between platforms is often bigger than the movement in the rate itself, so compare the rupees you will actually receive.",
    faqs: [
      { q: "How many rupees do I get for a dollar?", a: "Check the live converter above. The rate changes every day, and older figures you see quoted online are often out of date." },
      { q: "Why does this rate matter so much to Indian freelancers?", a: "On a $2,000 monthly invoice, a move of one rupee per dollar is a 2,000 rupee change in income." },
      { q: "Does the Indian government control the exchange rate?", a: "Not directly. The rupee floats, but the Reserve Bank of India buys and sells dollars to smooth out sharp moves." },
      { q: "Which payout method gives the best INR rate?", a: "Services that convert close to the mid-market rate usually beat PayPal's built-in conversion and most bank wires. Check the final rupee amount for your usual invoice size." },
    ],
    related: ["gbp-to-inr", "usd-to-pkr", "usd-to-eur"],
  },
  "usd-to-pkr": {
    from: "usd", to: "pkr",
    context: "Pakistan has one of the largest freelance workforces in the world, and most of it is paid in dollars. That makes the dollar to rupee rate part of everyday life. The rupee lost a large share of its value between 2022 and 2023, and there has long been a gap between the interbank rate and the open market rate. A stronger dollar raises income in rupees, but it usually comes with higher prices at home.",
    remoteTip: "If you can, keep part of your earnings in dollars and convert only what you need each month. It gives you some protection when the rupee weakens.",
    faqs: [
      { q: "What is the USD to PKR rate today?", a: "The live converter above shows the current mid-market rate. Banks and exchange companies will quote you slightly different buy and sell rates around it." },
      { q: "Why does this rate matter so much to freelancers?", a: "Many Pakistani professionals earn through Upwork, Fiverr or direct contracts with foreign clients, so the rate on payout day sets their monthly income." },
      { q: "What is the difference between the interbank and open market rate?", a: "The interbank rate is the rate banks trade at with each other. The open market rate is what licensed exchange companies offer for cash and some transfers, and it can be different, especially when dollars are in short supply." },
      { q: "How do I get USD earnings into a Pakistani bank account?", a: "Common routes include Payoneer, direct bank transfers and other licensed payment services. Compare fees and the rupee rate each one gives before choosing." },
    ],
    related: ["usd-to-inr", "usd-to-ngn", "usd-to-brl"],
  },
  "usd-to-ngn": {
    from: "usd", to: "ngn",
    context: "Dollar to naira is the rate Nigerian developers, writers and marketers watch most, since many of them are paid in dollars by foreign clients. In 2023 and 2024 the Central Bank of Nigeria unified the official exchange windows and let the naira trade more freely, and its value against the dollar fell sharply. A rate from a few months ago can be very different from today's.",
    remoteTip: "Know the difference between the official rate and the street rate, and use payout services that convert close to the market rate. On a monthly income, the gap between a good and a bad conversion can be large.",
    faqs: [
      { q: "How many naira is one US dollar?", a: "Check the live converter above. The rate has moved a great deal since the 2023 reforms, so older figures are often far out of date." },
      { q: "Why did the naira fall so much?", a: "Changes to how the central bank manages the currency, high inflation and a shortage of dollars all played a part." },
      { q: "What rate do freelancers actually get?", a: "It depends on the service. Fintech platforms such as Grey, Chipper Cash and Payoneer usually convert closer to the market rate than traditional bank channels did before the reforms." },
      { q: "Should I save in dollars if I live in Nigeria?", a: "Many remote workers keep savings in dollars and convert only what they need for monthly expenses, to protect against further falls in the naira." },
    ],
    related: ["usd-to-pkr", "usd-to-brl", "usd-to-inr"],
  },
  "usd-to-brl": {
    from: "usd", to: "brl",
    context: "US companies hire a lot of Brazilian developers, partly because São Paulo is only 4 to 5 hours ahead of San Francisco and 1 to 2 hours ahead of New York. For those engineers, the dollar to real rate is what turns a US salary into money they can spend. The real can move a lot, driven by Brazil's high interest rate (the Selic), commodity prices and political news.",
    remoteTip: "Taxes on foreign income in Brazil are not simple. Whatever service you use to bring dollars in, make sure it gives you the records your accountant needs, not just a good rate.",
    faqs: [
      { q: "What is the exchange rate for USD to BRL?", a: "The live converter above shows today's mid-market rate." },
      { q: "Why is the Brazilian real so volatile?", a: "It reacts strongly to the Selic interest rate, commodity prices and domestic politics, and it is one of the more actively traded emerging market currencies." },
      { q: "Why do US companies hire Brazilian developers?", a: "Strong engineering talent and a small time difference. A developer in São Paulo shares most of the working day with New York and a good part of it with San Francisco." },
      { q: "What is the best way to convert USD to BRL?", a: "Services like Wise, Remessa Online and Payoneer are widely used by Brazilian freelancers. Compare the reais you receive, and remember that IOF tax applies to many currency transactions." },
    ],
    related: ["usd-to-eur", "usd-to-ngn", "usd-to-pkr"],
  },
  "usd-to-sar": {
    from: "usd", to: "sar",
    context: "The Saudi riyal has been pegged to the US dollar at 3.75 since 1986, so this rate barely moves. For a consultant billing a client in Riyadh or an expat sending money home, the only real variable is the fee and margin your bank or transfer service adds.",
    remoteTip: "Because the rate is fixed, there is no point waiting for a better rate. Spend the effort comparing transfer fees instead.",
    faqs: [
      { q: "Is the Saudi riyal fixed to the US dollar?", a: "Yes. It has been pegged at 3.75 riyals per dollar since 1986." },
      { q: "Will the peg change?", a: "It is possible in principle, but the Saudi central bank has kept it through decades of oil price swings, and there is no sign it plans to change it." },
      { q: "If the rate is fixed, why do banks quote different amounts?", a: "They add a small margin or a flat fee. You might see 3.74 instead of 3.75 when you actually transfer." },
      { q: "Does the peg help businesses?", a: "Yes. It removes exchange rate risk between the riyal and the dollar, which makes contracts and pricing more predictable." },
    ],
    related: ["usd-to-aed", "usd-to-inr", "usd-to-eur"],
  },
  "gbp-to-inr": {
    from: "gbp", to: "inr",
    context: "The UK has a large Indian community and close business ties with India, so a lot of money moves from pounds to rupees: family remittances, payments to Indian freelancers from UK startups, and students paying fees in the other direction. The rate depends on both the UK economy and Bank of England decisions, and on the rupee, which the Reserve Bank of India manages closely.",
    remoteTip: "If you are an Indian freelancer with a UK client, ask to be paid in pounds rather than having them convert to dollars first. Two conversions mean two margins.",
    faqs: [
      { q: "How many rupees do I get for one British pound?", a: "Check the live converter above. A pound buys more rupees than a dollar does, and the exact number changes daily." },
      { q: "Is it better to be paid in GBP or USD by a UK client?", a: "Usually GBP. If the client converts pounds to dollars and you then convert dollars to rupees, you pay for two conversions instead of one." },
      { q: "What moves the GBP/INR rate?", a: "UK inflation and Bank of England decisions on one side, and the rupee's own movements, which the Reserve Bank of India smooths, on the other." },
      { q: "What is the best way to send pounds to India?", a: "Online providers such as Wise or Remitly usually give a rate close to the mid-market rate, and generally beat high street banks." },
    ],
    related: ["usd-to-inr", "usd-to-gbp", "eur-to-gbp"],
  },
  "usd-to-aed": {
    from: "usd", to: "aed",
    context: "The UAE dirham has been pegged to the US dollar at 3.6725 since 1997. For anyone earning in dollars and living in Dubai or Abu Dhabi, that means dollar income keeps the same value against local costs, and for businesses it takes currency risk out of dollar contracts.",
    remoteTip: "Because the rate is fixed, you can sign long dollar contracts without worrying about what they will be worth in dirhams next year. Compare transfer fees rather than watching the rate.",
    faqs: [
      { q: "What is the exchange rate for USD to AED?", a: "It is fixed at 3.6725 dirhams per US dollar." },
      { q: "Does the dirham ever move against the dollar?", a: "The official rate does not. Banks and exchange houses add a small margin, so the rate you get may differ slightly from 3.6725." },
      { q: "Why is the dirham pegged to the dollar?", a: "Oil, the UAE's main export for decades, is priced in dollars. Tying the dirham to the dollar keeps export income and trade predictable." },
      { q: "Is the UAE popular with remote workers?", a: "Yes. There is no personal income tax, and dollar earnings hold their value against local costs because of the peg." },
    ],
    related: ["usd-to-sar", "usd-to-inr", "usd-to-eur"],
  },
  // ─── Demand-backed pairs (GSC, Dec 2026) ─────────────────────────────────────
  // Each of these was a generated noindex pair that Google was already showing
  // for real queries. Hand-written here so they ship indexable and in the sitemap.
  "aud-to-gbp": {
    from: "aud", to: "gbp",
    seoTitle: "AUD to GBP: Australian Dollar to British Pound Live Rate | GlobalSync AI",
    seoDescription: "Live AUD to GBP rate. See how many British pounds your Australian dollars buy today, with a 30-day trend and tips for moving money between Australia and the UK.",
    context: "Australia and the UK are linked by one of the busiest migration corridors in the world. Working holiday makers, nurses, teachers, retirees moving home and freelancers with clients on both sides all end up checking the Aussie dollar against the pound. The two currencies behave very differently. The Australian dollar is a commodity currency that rises and falls with iron ore prices, demand from China and global risk appetite, while the pound tracks UK inflation and Bank of England decisions. That mix means AUD to GBP can move several percent in a few weeks, which matters a lot if you are moving savings or a house deposit.",
    remoteTip: "If you earn in Australian dollars and send money to the UK, avoid moving everything in one go. Splitting a large transfer across a few weeks smooths out the swings, and a specialist transfer service will usually beat a bank's margin by a wide stretch.",
    faqs: [
      { q: "How many British pounds is 1 Australian dollar?", a: "One Australian dollar buys a fraction of a pound, and the exact amount changes through the trading day. The live converter at the top of this page shows the current mid-market rate." },
      { q: "Why does the Australian dollar move so much against the pound?", a: "The Aussie dollar is closely tied to commodity prices and to China's economy, so it often falls when global markets get nervous. The pound reacts more to UK data and Bank of England rate decisions. When those forces pull in opposite directions, the pair moves quickly." },
      { q: "What is the cheapest way to send AUD to the UK?", a: "Compare the final amount of pounds you receive, not the advertised fee. Specialist services such as Wise or OFX usually give a rate close to mid-market, while banks often add a margin of 2 to 4 percent on top of their fee." },
      { q: "Is AUD to GBP the same as AUD to UK pound?", a: "Yes. GBP is the ISO code for the British pound sterling, which is the currency used across the United Kingdom." },
    ],
    related: ["aud-to-eur", "gbp-to-usd", "eur-to-gbp"],
  },
  "gbp-to-usd": {
    from: "gbp", to: "usd",
    seoTitle: "GBP to USD: British Pound to US Dollar Live Rate | GlobalSync AI",
    seoDescription: "Live GBP to USD rate. Convert British pounds to US dollars at the mid-market rate, see the 30-day trend, and learn what moves cable.",
    context: "Pound to dollar is one of the oldest and most traded exchange rates in the world. Traders call it cable, after the transatlantic telegraph cable that once carried the price between London and New York. For UK freelancers and agencies, it is the number that decides what a US invoice is really worth. For Americans, it decides what a trip to London or a UK contractor will cost. The rate reacts to interest rate decisions from both the Bank of England and the Federal Reserve, to inflation data on both sides of the Atlantic, and to UK political news.",
    remoteTip: "If you are UK based and paid by US clients, a dollar account that lets you hold USD and convert when the rate suits you can be worth more than any fee saving. Converting every invoice the day it lands means you take whatever rate the market gives you that day.",
    faqs: [
      { q: "How many US dollars is 1 British pound?", a: "One pound has bought more than one US dollar throughout modern history, but the exact amount changes every few seconds while markets are open. Check the live converter above for the current mid-market rate." },
      { q: "Why is GBP/USD called cable?", a: "In the 1800s the exchange rate between London and New York was sent over a transatlantic telegraph cable. Traders still use the nickname today." },
      { q: "What moves the pound against the dollar?", a: "Interest rate decisions from the Bank of England and the Federal Reserve matter most, followed by inflation and jobs data. UK political events and global risk sentiment, which tends to favour the dollar in a crisis, also move the pair." },
      { q: "Should I invoice US clients in pounds or dollars?", a: "Most US clients prefer to pay in dollars. Invoicing in USD makes you easier to hire, then you control the conversion yourself using a low-cost transfer service." },
    ],
    related: ["usd-to-gbp", "eur-to-gbp", "gbp-to-jpy"],
  },
  "aud-to-eur": {
    from: "aud", to: "eur",
    seoTitle: "AUD to EUR: Australian Dollar to Euro Live Rate | GlobalSync AI",
    seoDescription: "Live AUD to EUR rate. Convert Australian dollars to euros at the mid-market rate, with a 30-day trend and tips for travel and transfers to Europe.",
    context: "Australian dollar to euro is the rate behind every European gap year, every Aussie backpacker in Berlin and every Australian business buying from suppliers in Germany, Italy or France. The Australian dollar is a commodity currency, so it tends to strengthen when iron ore, coal and gas prices are high and weaken when global markets turn cautious. The euro moves with European Central Bank policy and the health of the eurozone economy. Because Europe is a long and expensive trip from Australia, even a small move in this rate changes what a holiday or a tuition bill really costs.",
    remoteTip: "If you are an Australian freelancer billing European clients, quote in euros when the client insists, but build a small buffer into your rate. A few cents of movement in AUD/EUR over a long project can quietly eat a whole week of income.",
    faqs: [
      { q: "How many euros is 1 Australian dollar?", a: "One Australian dollar buys less than one euro, and the exact figure changes throughout the day. The live converter on this page shows the current mid-market rate." },
      { q: "Is it better to exchange AUD to EUR in Australia or in Europe?", a: "Usually neither at a counter. Airport and high-street exchange desks build a large margin into their rates. A travel card or account that converts close to mid-market will almost always give you more euros." },
      { q: "Why does the Aussie dollar fall when markets are nervous?", a: "Investors treat the Australian dollar as a risk currency because Australia's economy depends heavily on commodity exports. In a sell-off, money tends to flow towards safer currencies, and the euro is generally seen as safer than the Aussie dollar." },
      { q: "Does the euro work in every European country?", a: "No. The euro is used in 20 EU countries, but the UK, Switzerland, Sweden, Denmark, Poland, Norway and several others have their own currencies." },
    ],
    related: ["aud-to-gbp", "usd-to-eur", "eur-to-gbp"],
  },
  "aed-to-jpy": {
    from: "aed", to: "jpy",
    seoTitle: "AED to JPY: UAE Dirham to Japanese Yen Live Rate | GlobalSync AI",
    seoDescription: "Live AED to JPY rate. Convert UAE dirhams to Japanese yen at the mid-market rate. Learn why AED/JPY moves almost exactly like USD/JPY.",
    context: "Dubai and Tokyo are connected by direct flights, a big expat community and steady trade in cars, electronics and energy. The key thing to know about dirham to yen is that the UAE dirham is pegged to the US dollar at 3.6725. That means AED to JPY is really the dollar to yen rate divided by 3.6725. When you hear that the yen has weakened against the dollar, it has weakened against the dirham by the same amount. The yen itself is driven by Bank of Japan policy, which kept interest rates near zero for years and made the yen one of the cheapest major currencies to borrow.",
    remoteTip: "If you live in the UAE and plan a trip to Japan, watch the dollar to yen headlines rather than anything about the dirham. A weak yen makes Japan noticeably cheaper for UAE residents, and those swings can be large over a few months.",
    faqs: [
      { q: "How many yen is 1 UAE dirham?", a: "One dirham buys several dozen yen. Because the dirham is pegged to the US dollar, the exact amount follows the USD to JPY rate. Check the live converter above for today's figure." },
      { q: "Why does AED to JPY move like USD to JPY?", a: "The Central Bank of the UAE fixes the dirham at 3.6725 per US dollar. Any move in the dollar against the yen passes straight through to the dirham." },
      { q: "Is AED to yen the same as AED to JPY?", a: "Yes. JPY is the ISO code for the Japanese yen." },
      { q: "What moves the Japanese yen?", a: "Mostly the gap between Japanese interest rates and rates elsewhere, especially in the US. When Japanese rates are far below US rates, the yen tends to weaken. Changes in Bank of Japan policy or a global market scare can send it sharply higher." },
    ],
    related: ["usd-to-aed", "aed-to-cad", "gbp-to-jpy"],
  },
  "aed-to-cad": {
    from: "aed", to: "cad",
    seoTitle: "AED to CAD: UAE Dirham to Canadian Dollar Live Rate | GlobalSync AI",
    seoDescription: "Live AED to CAD rate. Convert UAE dirhams to Canadian dollars at the mid-market rate, with tips for expats moving savings from Dubai to Canada.",
    context: "A large number of people move between the UAE and Canada: South Asian and Arab families who worked in Dubai or Abu Dhabi and later settle in Toronto, Calgary or Vancouver, plus Canadians on tax-free contracts in the Gulf. Because the dirham is pegged to the US dollar at 3.6725, AED to CAD tracks the US dollar to Canadian dollar rate almost exactly. The Canadian dollar, often called the loonie, moves with oil prices, Bank of Canada decisions and the health of its biggest trading partner, the United States.",
    remoteTip: "If you are moving savings from the UAE to Canada for a down payment or immigration proof of funds, transfer in a few tranches rather than all at once. It also helps to keep a record of each transfer, since Canadian banks and immigration officers may ask where the money came from.",
    faqs: [
      { q: "How many Canadian dollars is 1 UAE dirham?", a: "One dirham buys a fraction of a Canadian dollar. Since the dirham is pegged to the US dollar, the exact amount follows USD to CAD. The live converter above shows today's rate." },
      { q: "Is the dirham pegged to the Canadian dollar?", a: "No. The dirham is pegged only to the US dollar. Its value against the Canadian dollar moves as USD/CAD moves." },
      { q: "What is the cheapest way to send money from Dubai to Canada?", a: "Compare how many Canadian dollars arrive, not just the fee. Exchange houses in the UAE and online services often beat bank wire rates, but the gap varies, so check two or three quotes for large amounts." },
      { q: "Why does oil affect the Canadian dollar?", a: "Canada is a major oil exporter, so higher oil prices bring more foreign money into the country and tend to support the loonie." },
    ],
    related: ["usd-to-aed", "aed-to-jpy", "cad-to-inr"],
  },
  "cad-to-inr": {
    from: "cad", to: "inr",
    seoTitle: "CAD to INR: Canadian Dollar to Indian Rupee Live Rate Today | GlobalSync AI",
    seoDescription: "Live CAD to INR rate today. Convert Canadian dollars to Indian rupees at the mid-market rate and compare what your family actually receives.",
    context: "Canada is home to one of the largest Indian communities outside India, from international students in Ontario and British Columbia to tech workers and families who send money home every month. That makes Canadian dollar to rupee one of the most checked rates for remittances. The loonie moves with oil prices and Bank of Canada policy, while the rupee is managed closely by the Reserve Bank of India, which steps in to smooth sharp moves. Over long periods the rupee has tended to weaken gradually against most major currencies, so a Canadian dollar has generally bought more rupees over time.",
    remoteTip: "For regular transfers home, the margin hidden in the exchange rate usually costs more than the transfer fee. A difference of one rupee per dollar on a monthly transfer adds up to a meaningful amount over a year, so check the mid-market rate on this page before you send.",
    faqs: [
      { q: "What is the CAD to INR rate today?", a: "The live converter at the top of this page shows the current mid-market rate. Your bank or transfer service will quote a slightly lower rate that includes its margin." },
      { q: "What is the best way to send money from Canada to India?", a: "Online transfer services usually beat traditional bank wires on both rate and fee. Compare the final rupee amount for your transfer size, since some services are cheaper for small amounts and others for large ones." },
      { q: "Why do Indian students in Canada track this rate?", a: "Tuition and living costs are paid in Canadian dollars but often funded in rupees. A weaker rupee means families in India need to send more to cover the same bill." },
      { q: "Does India tax money received from Canada?", a: "Money sent by family is generally not treated as income for the receiver, but rules depend on the relationship and the amount. Check current guidance from the Indian tax department or an adviser for your situation." },
    ],
    related: ["usd-to-inr", "gbp-to-inr", "aed-to-cad"],
  },
  "pkr-to-gbp": {
    from: "pkr", to: "gbp",
    seoTitle: "PKR to GBP: Pakistani Rupee to British Pound Live Rate | GlobalSync AI",
    seoDescription: "Live PKR to GBP rate. Convert Pakistani rupees to UK pounds at the mid-market rate, plus what moves the rupee against sterling.",
    context: "The UK has one of the largest Pakistani communities in the world, so rupee to pound is checked constantly by families, students and businesses on both sides. Most of the money flows from the UK to Pakistan, but people also convert rupees to pounds to pay UK tuition, visa costs or property deposits. The Pakistani rupee has lost a lot of value against the pound over the past decade as Pakistan dealt with inflation, current account pressure and IMF programmes, while the State Bank of Pakistan manages the official rate. That long downward trend means timing matters when you convert a large sum.",
    remoteTip: "If you are paying UK fees from Pakistan, get quotes from more than one bank or licensed exchange company before converting. Rupee rates can differ noticeably between providers, and a large transfer is worth a few phone calls.",
    faqs: [
      { q: "How many pounds is 1 Pakistani rupee?", a: "One rupee is worth a very small fraction of a pound, so most people look at it the other way round, as rupees per pound. The live converter above shows both directions." },
      { q: "Why has the rupee fallen against the pound?", a: "Higher inflation in Pakistan than in the UK, pressure on Pakistan's foreign exchange reserves and periods of political and economic uncertainty have all weighed on the rupee over the last decade." },
      { q: "Is PKR to pound the same as PKR to GBP?", a: "Yes. GBP is the code for the British pound sterling used in the UK." },
      { q: "Where can I get the real PKR to GBP rate?", a: "The mid-market rate on this page is the reference rate between buyers and sellers. Banks and exchange companies quote a buy and sell rate on either side of it, and the gap is their margin." },
    ],
    related: ["usd-to-pkr", "gbp-to-inr", "pkr-to-cad"],
  },
  "pkr-to-cad": {
    from: "pkr", to: "cad",
    seoTitle: "PKR to CAD: Pakistani Rupee to Canadian Dollar Live Rate | GlobalSync AI",
    seoDescription: "Live PKR to CAD rate. Convert Pakistani rupees to Canadian dollars at the mid-market rate, with tips for students and new immigrants.",
    context: "Canada has become one of the top destinations for Pakistani students and skilled immigrants, and every application starts with a currency question: how many rupees does it take to cover tuition, settlement funds or a first month's rent in Toronto or Mississauga? The rupee has weakened considerably over the past decade because of inflation and pressure on Pakistan's reserves, while the Canadian dollar moves with oil prices and Bank of Canada policy. For anyone planning a move, the rate on the day funds are converted can change the total cost by a large amount.",
    remoteTip: "If you are building proof of funds for a Canadian study permit or immigration file, convert and move the money early and keep every bank statement. Last-minute large transfers are both more expensive and harder to document.",
    faqs: [
      { q: "How many Canadian dollars is 1 Pakistani rupee?", a: "One rupee is a very small fraction of a Canadian dollar, so most people think in rupees per Canadian dollar. Use the live converter above to see both directions at today's rate." },
      { q: "Is PKR to CAD the same as Pak to CAD?", a: "Yes. PKR is the code for the Pakistani rupee and CAD is the Canadian dollar." },
      { q: "Why do rupee rates differ between banks?", a: "Each bank and exchange company sets its own buy and sell rate around the market rate. The difference is their margin, and it can vary a lot between providers." },
      { q: "What moves the Canadian dollar?", a: "Oil prices, Bank of Canada interest rate decisions and the US economy, since the United States is Canada's largest trading partner." },
    ],
    related: ["pkr-to-gbp", "usd-to-pkr", "cad-to-inr"],
  },
  "ngn-to-usd": {
    from: "ngn", to: "usd",
    seoTitle: "NGN to USD: Naira to US Dollar Live Rate | GlobalSync AI",
    seoDescription: "Live NGN to USD rate. Convert Nigerian naira to US dollars at the mid-market rate and understand the gap between official and street rates.",
    context: "Naira to dollar is the exchange rate Nigerian freelancers, importers, students abroad and families watch most closely. In 2023 and 2024 the Central Bank of Nigeria unified its official exchange windows and let the naira trade much more freely, and the currency lost a large share of its value against the dollar as a result. For Nigerian tech workers earning in dollars, a weaker naira raised local purchasing power, but for anyone paying dollar costs such as foreign tuition, software subscriptions or imported goods, it made life far more expensive. The rate can still differ between banks, licensed dealers and the street market.",
    remoteTip: "If you earn in dollars as a Nigerian freelancer, keep part of your income in a dollar account or domiciliary account and convert only what you need each month. That protects your savings from sudden naira weakness.",
    faqs: [
      { q: "How many US dollars is 1 naira?", a: "One naira is worth a very small fraction of a dollar, so most people quote naira per dollar instead. The live converter above shows both directions at the current mid-market rate." },
      { q: "Why is the street rate different from the official rate?", a: "When dollars are scarce at banks, people turn to parallel market dealers who charge more. The gap narrowed after the 2023 and 2024 reforms but can widen again when dollar supply is tight." },
      { q: "Is naira to USD the same as NGN to USD?", a: "Yes. NGN is the ISO code for the Nigerian naira." },
      { q: "How can Nigerian freelancers receive dollars?", a: "Common options include domiciliary accounts at Nigerian banks and online platforms that hold USD balances. Compare withdrawal fees and the naira rate each one offers before choosing." },
    ],
    related: ["usd-to-ngn", "ngn-to-eur", "gbp-to-usd"],
  },
  "brl-to-aud": {
    from: "brl", to: "aud",
    seoTitle: "BRL to AUD: Brazilian Real to Australian Dollar Live Rate | GlobalSync AI",
    seoDescription: "Live BRL to AUD rate. Convert Brazilian reais to Australian dollars at the mid-market rate, with tips for students and workers moving to Australia.",
    context: "Brazilians are one of the fastest growing groups of international students in Australia, especially in English language courses in Sydney, Melbourne, Brisbane and the Gold Coast. That makes real to Aussie dollar a rate many families check before paying tuition or sending living costs. Both are commodity currencies: Brazil exports soybeans, iron ore and oil, while Australia exports iron ore, coal and gas, and both economies are heavily exposed to demand from China. The real is usually the more volatile of the two because of Brazil's higher interest rates, inflation and political swings.",
    remoteTip: "If you are paying a full course fee in Australian dollars, ask your school whether you can pay in instalments. Spreading payments over several months lowers the risk of converting everything on a bad day for the real.",
    faqs: [
      { q: "How many Australian dollars is 1 Brazilian real?", a: "One real buys a fraction of an Australian dollar. The live converter at the top of this page shows today's mid-market rate." },
      { q: "Why do BRL and AUD often move together?", a: "Both countries are large commodity exporters selling heavily to China, so both currencies tend to rise when commodity demand is strong and fall when global markets turn cautious." },
      { q: "What is the cheapest way to send reais to Australia?", a: "Online transfer services generally offer rates closer to mid-market than Brazilian banks. Check whether IOF tax applies to your transfer, since it adds to the cost of sending money abroad from Brazil." },
      { q: "Is the real more volatile than the Australian dollar?", a: "Usually yes. Brazil's higher interest rates, inflation and political news cause bigger swings in the real than Australia typically sees in its dollar." },
    ],
    related: ["usd-to-brl", "aud-to-gbp", "aud-to-eur"],
  },
  "gbp-to-jpy": {
    from: "gbp", to: "jpy",
    seoTitle: "GBP to JPY: British Pound to Japanese Yen Live Rate | GlobalSync AI",
    seoDescription: "Live GBP to JPY rate. Convert British pounds to Japanese yen at the mid-market rate, with a 30-day trend and travel money tips for Japan.",
    context: "Pound to yen is one of the most volatile major currency pairs, which is why traders nicknamed it the dragon. For UK travellers, it decides how far a trip to Tokyo or Kyoto will stretch, and for UK businesses buying from Japan, it changes the cost of every order. The yen spent years weakened by the Bank of Japan's near-zero interest rates, while the pound has been supported by higher Bank of England rates. When that interest rate gap narrows, or when markets panic and investors rush into the yen as a safe haven, this pair can drop very quickly.",
    remoteTip: "Japan is still a cash-heavy country in many places, so plan how you will get yen before you fly. A card that converts at close to mid-market and lets you withdraw yen at convenience store ATMs usually beats exchanging pounds at the airport.",
    faqs: [
      { q: "How many yen is 1 British pound?", a: "One pound buys well over 100 yen, and the exact amount moves constantly. Check the live converter above for the current mid-market rate." },
      { q: "Why is GBP/JPY so volatile?", a: "It combines two currencies that react strongly to interest rate news, and the yen tends to jump during market sell-offs as investors look for safety. Those forces together produce big daily swings." },
      { q: "Is now a good time to buy yen for a trip to Japan?", a: "No one can reliably predict short-term moves. If the trip is fixed, converting part of your budget early and the rest closer to departure spreads the risk." },
      { q: "Can I use UK cards in Japan?", a: "Card acceptance in Japan has improved a lot, but smaller shops, shrines and rural areas often still prefer cash. Carry some yen and use a low-fee card for larger purchases." },
    ],
    related: ["gbp-to-usd", "aed-to-jpy", "eur-to-gbp"],
  },
};

// ─── GENERATE MISSING PERMUTATIONS ──────────────────────────────────────────────
Object.keys(CITIES).forEach(cityA => {
  Object.keys(CITIES).forEach(cityB => {
    if (cityA !== cityB) {
      const slug = `${cityA}-to-${cityB}`;
      if (!CITY_PAIRS[slug]) {
        CITY_PAIRS[slug] = {
          from: cityA,
          to: cityB,
          searchVolume: "low",
          generated: true,
          context: `See the current time difference between ${CITIES[cityA].name} and ${CITIES[cityB].name}, with live clocks and the hours both cities are at work.`,
          meetingTip: `Check the working hours overlap above to schedule a meeting that respects both ${CITIES[cityA].abbr} and ${CITIES[cityB].abbr} standard business hours.`,
          faqs: [
            { q: `What is the time difference between ${CITIES[cityA].name} and ${CITIES[cityB].name}?`, a: `The time difference varies depending on daylight saving time. Use the live clock above to see the exact current time gap.` },
            { q: `How can I schedule a meeting for both cities?`, a: `Find a time window where both cities are between 9 AM and 5 PM local time using the conversion table or our Meeting Planner tool.` }
          ],
          related: Object.keys(CITIES)
            .filter(c => c !== cityA && c !== cityB)
            .slice(0, 3)
            .map(c => `${cityA}-to-${c}`)
        };
      }
    }
  });
});

Object.keys(CURRENCIES_META).forEach(curA => {
  Object.keys(CURRENCIES_META).forEach(curB => {
    if (curA !== curB) {
      const slug = `${curA}-to-${curB}`;
      if (!CURRENCY_PAIRS[slug]) {
        CURRENCY_PAIRS[slug] = {
          from: curA,
          to: curB,
          generated: true,
          context: `Check the live mid-market exchange rate for ${CURRENCIES_META[curA].code} to ${CURRENCIES_META[curB].code}. Use it as your reference when you invoice a client or send money, and compare it with the rate your provider offers.`,
          remoteTip: `Always use the real mid-market rate when calculating your earnings from ${CURRENCIES_META[curA].code} to ${CURRENCIES_META[curB].code}.`,
          faqs: [
            { q: `What is the current ${CURRENCIES_META[curA].code} to ${CURRENCIES_META[curB].code} exchange rate?`, a: `The rate fluctuates constantly. Check the live value at the top of this page.` },
            { q: `Why does the exchange rate change?`, a: `Exchange rates are driven by global supply and demand, inflation, and central bank interest rates for both the ${CURRENCIES_META[curA].name} and the ${CURRENCIES_META[curB].name}.` }
          ],
          related: Object.keys(CURRENCIES_META)
            .filter(c => c !== curA && c !== curB)
            .slice(0, 3)
            .map(c => `${curA}-to-${c}`)
        };
      }
    }
  });
});

// ─── Index policy for generated pairs ───────────────────────────────────────────
// Generated pairs share one boilerplate paragraph, so they ship noindex and stay
// out of the sitemap (GSC, Oct 2026: indexed pages fell 131 → 41 after these went
// live). Only generated pairs that Google was already showing are kept indexable.
// To index another pair, hand-write it into CITY_PAIRS / CURRENCY_PAIRS instead.
export const INDEXABLE_GENERATED_PAIRS = new Set([
  "san-francisco-to-sydney",
  "ngn-to-eur",
]);
export const isPairIndexable = (slug, pairData) =>
  Boolean(pairData) && (!pairData.generated || INDEXABLE_GENERATED_PAIRS.has(slug));

// ─── Helper: get city pair from slug ─────────────────────────────────────────
export const getCityPair = (slug) => CITY_PAIRS[slug] || null;
export const getCurrencyPair = (slug) => CURRENCY_PAIRS[slug] || null;

// ─── All pair slugs for sitemap / listing ─────────────────────────────────────
export const ALL_CITY_PAIR_SLUGS = Object.keys(CITY_PAIRS);
export const ALL_CURRENCY_PAIR_SLUGS = Object.keys(CURRENCY_PAIRS);

// ─── Auto-generated related pairs (improves internal linking) ────────────────
// Most pairs don't have a hand-curated `related` list. Without these, every
// programmatic page is an orphan — linked only from the master "All pairs"
// list. These helpers return 6 related pairs that share at least one city /
// currency with the source pair, so each page gets multiple inbound links from
// genuinely related pages and SEO crawlers don't flag thin internal linking.

export const getRelatedCityPairs = (slug, limit = 6) => {
  const pair = CITY_PAIRS[slug];
  if (!pair) return [];
  // Always merge curated + auto-derived so every page has enough inbound links.
  // Prefer curated entries first (more likely to be high-quality matches).
  const cities = new Set([pair.from, pair.to]);
  const sameFrom = ALL_CITY_PAIR_SLUGS.filter(s => {
    if (s === slug) return false;
    const p = CITY_PAIRS[s];
    return p && p.from === pair.from;
  });
  const sameTo = ALL_CITY_PAIR_SLUGS.filter(s => {
    if (s === slug) return false;
    const p = CITY_PAIRS[s];
    return p && p.to === pair.to;
  });
  const sharedCity = ALL_CITY_PAIR_SLUGS.filter(s => {
    if (s === slug) return false;
    const p = CITY_PAIRS[s];
    return p && (cities.has(p.from) || cities.has(p.to));
  });
  // 反向页永远排第一：用户最常做的就是把方向倒过来，而且这保证每一页
  // 至少多一条来自兄弟页的入链。
  const reverse = ALL_CITY_PAIR_SLUGS.find(s => {
    const p = CITY_PAIRS[s];
    return p && p.from === pair.to && p.to === pair.from;
  });
  const merged = [
    ...(reverse ? [reverse] : []),
    ...(pair.related || []),
    ...rotateBySeed(sameFrom, slug),
    ...rotateBySeed(sameTo, slug),
    ...rotateBySeed(sharedCity, slug),
  ];
  return Array.from(new Set(merged)).slice(0, limit);
};

export const getRelatedCurrencyPairs = (slug, limit = 6) => {
  const pair = CURRENCY_PAIRS[slug];
  if (!pair) return [];
  const codes = new Set([pair.from, pair.to]);
  const sameFrom = ALL_CURRENCY_PAIR_SLUGS.filter(s => {
    if (s === slug) return false;
    const p = CURRENCY_PAIRS[s];
    return p && p.from === pair.from;
  });
  const sameTo = ALL_CURRENCY_PAIR_SLUGS.filter(s => {
    if (s === slug) return false;
    const p = CURRENCY_PAIRS[s];
    return p && p.to === pair.to;
  });
  const sharedCode = ALL_CURRENCY_PAIR_SLUGS.filter(s => {
    if (s === slug) return false;
    const p = CURRENCY_PAIRS[s];
    return p && (codes.has(p.from) || codes.has(p.to));
  });
  // 反向页永远排第一：用户最常做的就是把方向倒过来，而且这保证每一页
  // 至少多一条来自兄弟页的入链。
  const reverse = ALL_CURRENCY_PAIR_SLUGS.find(s => {
    const p = CURRENCY_PAIRS[s];
    return p && p.from === pair.to && p.to === pair.from;
  });
  const merged = [
    ...(reverse ? [reverse] : []),
    ...(pair.related || []),
    ...rotateBySeed(sameFrom, slug),
    ...rotateBySeed(sameTo, slug),
    ...rotateBySeed(sharedCode, slug),
  ];
  return Array.from(new Set(merged)).slice(0, limit);
};
