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
    context: "If you work in tech or finance, chances are you’ve had to schedule a call between New York and London. Honestly, this is one of the easiest trans-Atlantic connections to manage. Usually, New York is about 5 hours behind London. So when you’re just pouring your first coffee at 9 AM in Manhattan, your London team is already wrapping up lunch at 2 PM. Things get a little wonky for a few weeks in the spring and fall because the US and the UK don't change their clocks for Daylight Saving Time on the exact same weekend. During that weird little overlap window, the gap is only 4 hours. But overall, it's a super predictable schedule that gives you a solid four hours of overlapping business time.",
    meetingTip: "Your golden window for meetings is anywhere from 9 AM to 1 PM Eastern Time. That translates to 2 PM to 6 PM in London. Try to knock out your important syncs early in the New York morning before the UK folks log off for the evening.",
    faqs: [
      { q: "Is London always 5 hours ahead of New York?", a: "Not always! While the standard difference is 5 hours, there's a short period in March and November where the gap shrinks to 4 hours because the US and UK adjust their clocks for Daylight Saving Time on different dates." },
      { q: "What's the most polite time to schedule a cross-team meeting?", a: "Aim for 10 AM in New York. That makes it 3 PM in London—nobody has to wake up early, and nobody has to stay late." },
      { q: "Who changes their clocks first?", a: "The US 'springs forward' about three weeks before the UK does. For those three weeks, you get a lovely 4-hour time difference instead of the usual 5." },
      { q: "If it's 9 AM in New York, what time is it in London?", a: "Normally, it's 2 PM in London. If you're in that quirky Daylight Saving transition period, it might be 1 PM." },
    ],
    related: ["london-to-tokyo", "new-york-to-dubai", "san-francisco-to-new-york"],
  },
  "london-to-tokyo": {
    from: "london", to: "tokyo",
    searchVolume: "high",
    context: "Trying to coordinate between London and Tokyo? Yeah, that’s a tough one. The time difference is usually 9 hours. Japan doesn't observe daylight saving time, so you don't have to worry about shifting clocks on their end, but the massive gap means someone is always going to be a little inconvenienced. When your London team is starting their day at 9 AM, it's already 6 PM in Tokyo and everyone there is heading home. A lot of teams handling this corridor end up doing almost everything asynchronously—sending Slack messages and emails that get picked up the next day.",
    meetingTip: "If you absolutely need to jump on a live call, your best bet is early morning in London (around 8 AM), which catches the Tokyo team at 5 PM right before they finish up. Just be nice and share the pain—maybe next week the Tokyo team takes an evening call so London doesn't always have to wake up early.",
    faqs: [
      { q: "How big is the time gap between London and Tokyo?", a: "It's 9 hours during the winter. In the summer, when the UK switches to British Summer Time (BST), the gap shrinks slightly to 8 hours." },
      { q: "Can we have a normal 9-to-5 meeting overlap?", a: "Unfortunately, no. A 9-to-5 overlap doesn't exist here. When one city is working, the other is usually sleeping or relaxing." },
      { q: "Does Japan change its clocks for daylight saving?", a: "Nope! Japan stays on standard time all year round. Any changes to the time difference are entirely due to the UK's clock changes." },
      { q: "How do remote teams survive this time zone gap?", a: "Heavy reliance on async communication. Tools like Loom for video updates and Notion for docs are lifesavers. Save the live Zoom calls for emergencies or monthly check-ins." },
    ],
    related: ["new-york-to-london", "dubai-to-mumbai", "new-york-to-tokyo"],
  },
  "dubai-to-mumbai": {
    from: "dubai", to: "mumbai",
    searchVolume: "high",
    context: "If you're managing a team split between Dubai and Mumbai, you hit the jackpot. This is one of the most pleasant time zone pairings out there. The difference is just 1 hour and 30 minutes. Even better? Neither the UAE nor India observes Daylight Saving Time, so you don't ever have to worry about the time gap randomly changing in the middle of the year. It's a permanent, easy-to-remember 90-minute difference.",
    meetingTip: "You can schedule meetings pretty much whenever you want during standard business hours. A 10 AM call in Dubai is 11:30 AM in Mumbai. A 3 PM call in Mumbai is 1:30 PM in Dubai. It really doesn't get much smoother than this.",
    faqs: [
      { q: "What's the exact time difference between Dubai and Mumbai?", a: "Mumbai is exactly 1 hour and 30 minutes ahead of Dubai. This never changes." },
      { q: "If I schedule a 9 AM meeting in Dubai, when is that for Mumbai?", a: "That would be 10:30 AM in Mumbai—perfect timing for a morning standup for both teams." },
      { q: "Do either of these cities do Daylight Saving Time?", a: "No, they don't! It’s a beautifully consistent 90-minute gap all year long." },
      { q: "Is it hard to plan meetings across this corridor?", a: "Not at all. Since the gap is so small, almost the entire 9-to-5 workday overlaps perfectly." },
    ],
    related: ["new-york-to-dubai", "london-to-dubai", "new-york-to-london"],
  },
  "san-francisco-to-new-york": {
    from: "san-francisco", to: "new-york",
    searchVolume: "high",
    context: "Ah, the classic US coast-to-coast connection. San Francisco is consistently 3 hours behind New York. Because both the East Coast and West Coast observe Daylight Saving Time on the exact same schedule, you never have to deal with weird fluctuating time gaps. It's always a 3-hour difference. While it's manageable, it does mean the New York team is usually finishing up their lunch break before the San Francisco team has even had their first cup of coffee.",
    meetingTip: "Don't schedule a 9 AM Eastern Time meeting unless you want your West Coast colleagues to hate you (that's 6 AM for them). The sweet spot is between 12 PM and 5 PM Eastern, which translates to a very reasonable 9 AM to 2 PM Pacific.",
    faqs: [
      { q: "How many hours behind is San Francisco compared to New York?", a: "San Francisco is always exactly 3 hours behind New York." },
      { q: "What time is 10 AM Eastern in Pacific time?", a: "It's 7 AM Pacific. Probably a bit too early for a casual sync!" },
      { q: "When is the best time for both coasts to meet?", a: "Anytime in the afternoon for New York. If New York schedules a meeting at 1 PM, it's 10 AM in San Francisco—perfect for everyone." },
      { q: "Does the time gap ever change?", a: "Nope! Since both locations spring forward and fall back on the same days, the 3-hour gap is locked in year-round." },
    ],
    related: ["new-york-to-london", "austin-to-berlin", "lisbon-to-new-york"],
  },
  "lisbon-to-new-york": {
    from: "lisbon", to: "new-york",
    searchVolume: "medium",
    context: "Lisbon has exploded in popularity with digital nomads, and a big reason is the friendly time zone overlap with the US East Coast. Lisbon is generally 5 hours ahead of New York. This makes it way easier to work with American clients compared to being further east in Europe. You can enjoy your morning in Portugal, go for a walk, grab lunch, and right around 2 PM, New York is waking up and ready to work. It’s arguably the best work-life balance setup for US-focused freelancers.",
    meetingTip: "Block out your afternoons for US client calls. A 3 PM meeting in Lisbon is 10 AM in New York, which is a great mid-morning slot for them and a nice afternoon wrap-up for you.",
    faqs: [
      { q: "How far ahead is Lisbon from New York?", a: "Lisbon is 5 hours ahead in the winter. During the summer, both cities observe daylight saving time, so it usually stays right around that 4 to 5 hour mark depending on the transition weeks." },
      { q: "Why is Lisbon so popular for remote workers with US clients?", a: "Because the 5-hour gap gives you a relaxed morning. By the time the East Coast logs on at 9 AM, it's already 2 PM in Lisbon. You get a solid overlap for meetings without having to stay up until midnight." },
      { q: "What's the best meeting window?", a: "Aim for 2 PM to 6 PM Lisbon time, which lines up with 9 AM to 1 PM in New York." },
      { q: "Is Lisbon in the same time zone as the rest of Western Europe?", a: "Actually, no! Lisbon shares a time zone with London (GMT/WET), meaning it's an hour behind places like Paris or Berlin." },
    ],
    related: ["new-york-to-london", "austin-to-berlin", "san-francisco-to-new-york"],
  },
  "bali-to-london": {
    from: "bali", to: "london",
    searchVolume: "medium",
    seoTitle: "Bali to UK Time Difference: Bali Is 7 or 8 Hours Ahead | GlobalSync AI",
    seoDescription: "Bali is 8 hours ahead of the UK in winter and 7 hours ahead during British Summer Time. See the live time in Bali and London, an hour-by-hour table and the best call times.",
    context: "Working from a villa in Bali while servicing clients in London sounds like the ultimate dream—until you try to schedule a meeting. Bali is 8 hours ahead of London during the UK winter (and 7 hours ahead in the summer). This means when London is just logging on at 9 AM, the sun is already starting to set in Bali at 5 PM. It requires a lot of discipline to make this work, and most Bali-based remote workers end up shifting their workdays heavily into the evening.",
    meetingTip: "If you're in Bali, block out 4 PM to 8 PM local time as your 'London window.' That corresponds to 8 AM to 12 PM in the UK. Just be prepared to take client calls while your friends are heading out for dinner.",
    faqs: [
      { q: "What is the time difference between Bali and London?", a: "Bali is 8 hours ahead of London in the winter. During British Summer Time, the gap shrinks to 7 hours." },
      { q: "Is it practical to work with UK clients from Bali?", a: "It's doable, but you have to be a night owl. Most of your live collaboration will happen between 4 PM and 9 PM Bali time." },
      { q: "Does Bali change its clocks?", a: "No, Bali stays on Central Indonesia Time (WITA) all year long. Any shifts in the time gap are due to London changing its clocks." },
      { q: "Can I work with US clients from Bali?", a: "Honestly? It's brutal. You're looking at a 12 to 15 hour gap, meaning you'll be taking meetings at 2 AM. London is much more manageable than New York." },
    ],
    related: ["lisbon-to-new-york", "london-to-tokyo", "austin-to-berlin"],
  },
  "london-to-bali": {
    from: "london", to: "bali",
    searchVolume: "medium",
    seoTitle: "UK Time to Bali Time: What Time Is It in Bali Now? | GlobalSync AI",
    seoDescription: "Convert UK time to Bali time (WITA, UTC+8). 9 AM in London is 5 PM in Bali in winter and 4 PM in summer. Live clocks and the best times to call Bali from the UK.",
    context: "Most people checking London to Bali time are either planning a trip, calling someone who has moved out there, or managing a freelancer who works from the island. Bali runs on Central Indonesia Time (WITA, UTC+8) and never changes its clocks, so the gap depends entirely on the UK. Bali is 8 hours ahead of London from late October to late March, and 7 hours ahead while the UK is on British Summer Time. By the time London sits down for lunch, it is already evening in Ubud and Canggu.",
    meetingTip: "From London, your realistic window is 8 AM to 11 AM UK time, which is 3 PM to 6 PM in Bali in summer or 4 PM to 7 PM in winter. Anything after 1 PM in London lands at 8 PM or later in Bali, so keep afternoon slots for async updates instead of calls.",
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
    context: "San Francisco and Sydney are tied together by tech, venture capital and a steady flow of Australian founders building for the US market. Sydney is 17 to 19 hours ahead of San Francisco, and the gap shifts several times a year because the two cities run daylight saving in opposite seasons: about 19 hours from November to early March, 17 hours from April to early October, and 18 hours in the weeks between. The simplest mental model is that Sydney is roughly one day ahead, minus a few hours.",
    meetingTip: "The only practical overlap is San Francisco late afternoon and Sydney early next morning. 3 PM in San Francisco is 10 AM the next day in Sydney during the US winter and 8 AM during the US summer. Book recurring calls around 2 PM to 4 PM Pacific and recheck them in March, April, October and November, when one side changes clocks.",
    faqs: [
      { q: "How many hours ahead is Sydney from San Francisco?", a: "Between 17 and 19 hours, depending on the time of year. It is 19 hours during the northern winter, 17 hours during the northern summer, and 18 hours for a few weeks in spring and autumn when only one city has changed its clocks." },
      { q: "If it's 9 AM Monday in Sydney, what time is it in San Francisco?", a: "It's Sunday afternoon in San Francisco: 2 PM when the gap is 19 hours, or 4 PM when it is 17 hours." },
      { q: "Why does the time gap keep changing?", a: "Australia's daylight saving runs from early October to early April, while California's runs from March to November. Because the seasons are reversed, the gap moves in steps over the year instead of staying fixed." },
      { q: "What's the best way to handle a SF and Sydney team?", a: "Pick one overlap slot in the Pacific afternoon, rotate who takes the less convenient end, and make Friday handoffs explicit, since Sydney is already into Saturday for most of San Francisco's Friday." },
    ],
    related: ["san-francisco-to-new-york", "new-york-to-tokyo", "london-to-tokyo"],
  },
  "austin-to-berlin": {
    from: "austin", to: "berlin",
    searchVolume: "medium",
    context: "Austin and Berlin are two massive, creative tech hubs, so we see a lot of collaboration between them. Berlin is typically 7 hours ahead of Austin. It's a pretty substantial gap. For the Austin team, catching the Berlin team means logging on early in the morning, right as the Germans are looking forward to the end of their day. Both places do observe daylight saving time, but Europe and the US switch on different weekends, which always causes at least one missed meeting a year.",
    meetingTip: "Your best bet is early morning in Austin. An 8 AM call in Texas is 3 PM in Germany. Keep meetings tight and try to schedule them before the Berlin team clocks out around 5 or 6 PM.",
    faqs: [
      { q: "How far ahead is Berlin from Austin?", a: "Normally, Berlin is 7 hours ahead of Austin. During the brief period in spring when the US has changed clocks but Europe hasn't, the gap is 6 hours." },
      { q: "If it's 9 AM in Berlin, what time is it in Austin?", a: "It's 2 AM in Austin. Let them sleep!" },
      { q: "What is the best overlap time for these cities?", a: "Between 8 AM and 10 AM Austin time, which is 3 PM to 5 PM in Berlin." },
      { q: "Do the clock changes mess up recurring meetings?", a: "Yes, absolutely. Always double-check your calendar in March and October to make sure the invite didn't accidentally shift by an hour." },
    ],
    related: ["lisbon-to-new-york", "new-york-to-london", "san-francisco-to-new-york"],
  },
  "new-york-to-dubai": {
    from: "new-york", to: "dubai",
    searchVolume: "medium",
    context: "Connecting New York and Dubai is a common headache for global enterprises. Dubai is usually 9 hours ahead of New York (8 hours during US summer time). Because Dubai doesn't do daylight saving time, the gap bounces between 8 and 9 hours depending on the season in the US. There is essentially zero overlap in standard 9-to-5 business hours, which forces someone to compromise.",
    meetingTip: "The most common solution is for New York to take an early morning call (say, 8 AM), which catches Dubai at 4 PM or 5 PM right before the workday ends. Alternatively, New York can do an evening call, but that forces Dubai into the early hours of the morning.",
    faqs: [
      { q: "What's the time difference between New York and Dubai?", a: "Dubai is 9 hours ahead of New York in the winter and 8 hours ahead during the summer." },
      { q: "If I schedule a 10 AM meeting in New York, what time is it in Dubai?", a: "It would be 7 PM (or 6 PM in summer) in Dubai—definitely after normal working hours." },
      { q: "Is there any normal business overlap?", a: "Not really. The closest you get is the first hour of the New York day overlapping with the last hour of the Dubai day." },
      { q: "How do teams survive this?", a: "By rotating the pain. One week New York wakes up early; the next week Dubai stays online late. And lots of async communication." },
    ],
    related: ["dubai-to-mumbai", "new-york-to-london", "london-to-dubai"],
  },
  "london-to-dubai": {
    from: "london", to: "dubai",
    searchVolume: "medium",
    context: "If you have to work across continents, London to Dubai is one of the better draws you can get. Dubai is just 4 hours ahead of London (and 3 hours ahead during the UK summer). It's a very manageable gap that allows for plenty of real-time collaboration. The only thing to remember is that Dubai's workweek used to be Sunday to Thursday, though it recently shifted to a Monday to Friday schedule for most international businesses, aligning perfectly with London.",
    meetingTip: "You have a massive window here. A 10 AM meeting in London is 2 PM in Dubai. A 1 PM meeting in London is 5 PM in Dubai. Basically, anything from late morning to early afternoon in the UK works beautifully.",
    faqs: [
      { q: "How many hours ahead is Dubai from London?", a: "Dubai is 4 hours ahead of London in the winter and 3 hours ahead in the summer." },
      { q: "What time is 9 AM London time in Dubai?", a: "It's 1 PM in Dubai. Perfect timing for a post-lunch sync." },
      { q: "Does Dubai observe Daylight Saving Time?", a: "No, Dubai stays on Gulf Standard Time all year. The time gap only changes when the UK shifts its clocks." },
      { q: "Is there a lot of business overlap?", a: "Tons! You get a solid 4 to 5 hours of overlapping business time every single day." },
    ],
    related: ["dubai-to-mumbai", "new-york-to-dubai", "new-york-to-london"],
  },
  "new-york-to-tokyo": {
    from: "new-york", to: "tokyo",
    searchVolume: "high",
    context: "Okay, let's be real—New York to Tokyo is basically the final boss of time zone scheduling. Tokyo is 14 hours ahead of New York in the winter (13 hours in the summer). It’s an absolutely brutal gap. When New York is waking up, Tokyo is getting ready for bed. There is zero overlap during normal business hours. If you're managing a team split across these two cities, you have to embrace a heavily asynchronous workflow, or people will burn out quickly from late-night calls.",
    meetingTip: "The most realistic option is an evening call in New York (around 7 PM or 8 PM), which is a morning call (8 AM or 9 AM) the next day in Tokyo. Yes, it means New York works after dinner, but it's better than 3 AM.",
    faqs: [
      { q: "How massive is the gap between New York and Tokyo?", a: "It's 14 hours during US standard time and 13 hours during US daylight saving time." },
      { q: "If it's 9 AM on Tuesday in New York, what time is it in Tokyo?", a: "It's 11 PM on Tuesday night in Tokyo. They are almost a full half-day ahead." },
      { q: "Is there any good time to meet?", a: "Not during standard business hours. Someone has to compromise. Usually, New York takes an evening call or Tokyo takes an early morning call." },
      { q: "How do companies actually make this work?", a: "They use a 'follow the sun' method. Tokyo does their work, passes the baton to New York at the end of their day, and New York picks it up. It requires amazing documentation and very few live meetings." },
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
    context: "The US Dollar and the Euro are the heavyweights of the financial world. If you're a European freelancer working with American clients, this is the exchange rate you probably check every single morning. Over the years, we've seen everything from the Euro being super strong, to the two currencies hitting nearly 1:1 parity. Keeping an eye on this rate is crucial because a small shift in the market can literally mean the difference between a good paycheck and a great one.",
    remoteTip: "Always negotiate your contracts with currency fluctuations in mind. If you're a European contractor getting paid in USD, a weakening dollar means you're taking a pay cut without even knowing it. Sometimes it's worth asking to be paid in Euros to lock in your actual income.",
    faqs: [
      { q: "How do I find the real USD to EUR rate?", a: "Use the live converter on this page! It pulls data directly from global forex markets, giving you the actual mid-market rate rather than a padded bank rate." },
      { q: "Why is my bank giving me a worse rate?", a: "Banks make money by taking a cut on the exchange rate. The rate you see on Google or GlobalSync is the 'interbank' rate. Your bank will almost always offer you slightly less Euros for your Dollars to cover their margin." },
      { q: "Is the Euro always worth more than the Dollar?", a: "Historically, yes, 1 Euro has usually bought more than 1 US Dollar. But they have come very close to parity in recent years depending on the economy." },
      { q: "How often does this rate change?", a: "Literally every second during the trading week. If you're moving a large amount of money, checking the rate at 9 AM versus 3 PM could actually make a noticeable difference." },
    ],
    related: ["usd-to-gbp", "eur-to-gbp", "usd-to-inr"],
  },
  "usd-to-gbp": {
    from: "usd", to: "gbp",
    context: "For anyone doing business between the States and the UK, the Dollar to Pound exchange rate is a daily obsession. The British Pound is one of the oldest currencies in the world, and traditionally, it has carried a lot of weight against the Dollar. However, big political shifts over the last decade have made this pair surprisingly volatile. If you're a UK-based agency billing clients in New York or San Francisco, watching this rate bounce around can be a real rollercoaster.",
    remoteTip: "If you live in the UK but invoice in USD, try to use a service like Wise or Revolut to receive your funds. They give you the real mid-market rate, which can save you a ton of money compared to letting a traditional high-street bank do the conversion for you.",
    faqs: [
      { q: "How many Pounds will I get for my US Dollars?", a: "It fluctuates daily. Typically, 1 USD buys a fraction of a Pound (often somewhere around £0.75 to £0.82), but you should check the live tracker for the exact rate right now." },
      { q: "Should I invoice my US clients in USD or GBP?", a: "US clients usually strongly prefer paying in USD. If you invoice them in GBP, they might get confused by the math or hit with foreign transaction fees. It's usually easier to invoice in USD and use a smart fintech app to convert it yourself." },
      { q: "What makes the GBP go up or down against the Dollar?", a: "A mix of everything: inflation reports, decisions by the Bank of England, and the overall strength of the US economy. Political news in the UK also plays a huge role." },
      { q: "Why do transfer services charge different amounts?", a: "Every service has a different fee structure. Some charge a flat fee but give you a great rate, while others claim 'zero fees' but give you a terrible exchange rate. Always look at the final amount of Pounds you'll actually receive." },
    ],
    related: ["usd-to-eur", "eur-to-gbp", "gbp-to-inr"],
  },
  "eur-to-gbp": {
    from: "eur", to: "gbp",
    context: "The Euro to British Pound conversion is the backbone of European cross-border trade. Whether you're a freelancer in Berlin selling design work to a startup in London, or a UK expat living in Spain, this rate dictates your buying power. Since the UK left the European Union, the relationship between these two currencies has seen its fair share of drama. Tracking this pair is essential if you straddle the UK and the continent.",
    remoteTip: "If you frequently move money between EUR and GBP, don't just convert whenever a client pays you. Keep an eye on the 7-day trend chart. Waiting a few days for the rate to bounce back in your favor can sometimes net you a nice little bonus.",
    faqs: [
      { q: "What is the current Euro to Pound exchange rate?", a: "The rate changes constantly. Historically, 1 Euro gets you around £0.85 to £0.90, but check the live tool above to see exactly what the market is doing today." },
      { q: "Is 1 Euro worth more than 1 Pound?", a: "No, in face value terms, the British Pound is generally 'stronger'. It usually takes more than 1 Euro to buy 1 Pound." },
      { q: "Did Brexit affect the EUR/GBP exchange rate?", a: "Massively. The value of the Pound dropped significantly against the Euro right after the 2016 vote, and the pair has remained sensitive to UK-EU trade news ever since." },
      { q: "What's the cheapest way to send Euros to the UK?", a: "Avoid traditional bank wires if you can. Use specialized online remittance services that offer the mid-market rate with a transparent, low fee upfront." },
    ],
    related: ["usd-to-eur", "usd-to-gbp", "gbp-to-inr"],
  },
  "usd-to-inr": {
    from: "usd", to: "inr",
    context: "This might be one of the most important currency pairs for the global freelance economy. India is home to millions of remote developers, designers, and consultants who do work for American companies. When you're getting paid in USD and spending in Indian Rupees, the exchange rate is basically your boss deciding your raise for the month. The Rupee has historically depreciated against the Dollar over the long term, but day-to-day fluctuations can still be nerve-wracking.",
    remoteTip: "When you receive a large USD payment, don't just blindly hit 'withdraw' to your local Indian bank account. Check the live rate first. If the Rupee is having a particularly strong day, you might want to wait a day or two for it to settle back down to maximize your payout.",
    faqs: [
      { q: "How many Rupees do I get for a Dollar?", a: "Check our live tracker! The rate changes every day, but recently it has hovered in the 82 to 85 INR per USD range." },
      { q: "Why do Indian freelancers care so much about this rate?", a: "Because it directly affects their income. If you invoice $2,000 a month, a small shift in the exchange rate can mean the difference of several thousand Rupees in your pocket." },
      { q: "Does the Indian government control the exchange rate?", a: "The Reserve Bank of India (RBI) doesn't strictly fix the rate, but they do intervene occasionally to prevent crazy spikes or crashes. They try to keep the Rupee relatively stable." },
      { q: "Which payout method gives the best INR rate?", a: "It depends, but generally, platforms that offer the 'mid-market rate' (like Wise) are better than letting PayPal or your local bank handle the conversion with their hidden markups." },
    ],
    related: ["gbp-to-inr", "usd-to-pkr", "usd-to-eur"],
  },
  "usd-to-pkr": {
    from: "usd", to: "pkr",
    context: "Pakistan’s remote tech and freelance sector is booming, which makes the US Dollar to Pakistani Rupee rate incredibly relevant. Earning in dollars while living in Pakistan provides a great economic advantage, but the PKR has seen a lot of volatility and depreciation in recent years. For a freelancer, a rising dollar might seem like a pay bump, but it usually coincides with local inflation. Keeping a close eye on this exchange rate is just part of the daily routine.",
    remoteTip: "If you have the option, holding onto your USD in a multi-currency account rather than immediately converting everything to PKR can be a smart way to hedge against local currency depreciation. Just convert what you need for your monthly expenses.",
    faqs: [
      { q: "What is the live USD to PKR rate today?", a: "The rate can change dramatically based on market conditions in Pakistan. Use our live converter tool above to see the exact open-market value right now." },
      { q: "Why is the USD to PKR rate so important for freelancers?", a: "Because thousands of Pakistani professionals earn their living through platforms like Upwork or direct US clients. Knowing when to convert those dollars into rupees can make a huge difference in their monthly budget." },
      { q: "What's the difference between the interbank and open market rate?", a: "The interbank rate is what banks use to trade with each other, while the open market rate is usually what you'll get when converting cash or using certain fintech apps. The open market rate often gives you slightly more rupees per dollar." },
      { q: "How do I get my USD earnings into a Pakistani bank account safely?", a: "Most freelancers use trusted services like Payoneer, Wise, or direct bank wire transfers, which the government has actually been trying to make easier for IT professionals." },
    ],
    related: ["usd-to-inr", "usd-to-ngn", "usd-to-brl"],
  },
  "usd-to-ngn": {
    from: "usd", to: "ngn",
    context: "Nigeria has an incredibly vibrant and fast-growing remote tech scene, making the US Dollar to Nigerian Naira conversion a hot topic. Nigerian software engineers, writers, and marketers are securing remote roles globally, mostly paid in USD. The Naira has experienced some intense devaluation and policy changes recently, meaning the exchange rate you get today might look completely different from what you got three months ago.",
    remoteTip: "Always be aware of the difference between the official bank rate and the parallel market rate. As a remote worker, you want to use payout platforms that offer rates closer to the true market value, otherwise, you could be losing a massive chunk of your hard-earned money.",
    faqs: [
      { q: "How many Naira is one US Dollar?", a: "This is a moving target due to recent economic reforms in Nigeria. Please check the live converter above to see the most current rate available." },
      { q: "Why did the Naira depreciate so much?", a: "A mix of economic factors, including changes in how the Central Bank of Nigeria manages the currency, inflation, and foreign exchange shortages, led to a significant adjustment in the currency's value." },
      { q: "What rate do freelancers actually get?", a: "Freelancers typically use fintech platforms (like Chipper Cash, Grey, or Payoneer) that offer rates reflective of the broader market, which traditionally offered more Naira per Dollar than the old, heavily restricted official rates." },
      { q: "Is it smart to save in USD if I live in Nigeria?", a: "Many remote workers prefer to keep their savings in USD or stablecoins to protect against Naira inflation, only converting to NGN for their immediate living expenses." },
    ],
    related: ["usd-to-pkr", "usd-to-brl", "usd-to-inr"],
  },
  "usd-to-brl": {
    from: "usd", to: "brl",
    context: "Brazil is rapidly becoming a powerhouse for remote tech talent. US companies love hiring Brazilian developers because they're highly skilled and work in very similar time zones. As a result, the US Dollar to Brazilian Real exchange rate is a big deal. The Real can be pretty sensitive to global economic shifts, meaning Brazilian remote workers need to pay close attention to the market to maximize their take-home pay.",
    remoteTip: "Brazil has a complex tax system. When you bring your USD earnings into the country as BRL, make sure you're using a service that provides the right documentation for your accountant. It's not just about getting the best rate; it's about staying compliant.",
    faqs: [
      { q: "What is the live exchange rate for USD to BRL?", a: "The rate fluctuates daily based on Brazil's economy and US dollar strength. Check our live tool above for the exact conversion right now." },
      { q: "Why is the Brazilian Real so volatile?", a: "The Real is heavily influenced by Brazil's interest rates (the Selic rate), commodity prices, and domestic politics. It's known as one of the more active emerging market currencies." },
      { q: "Why are US companies hiring so many Brazilians?", a: "Aside from having great tech talent, Brazil's time zones are incredibly convenient for US companies. An engineer in São Paulo is only a few hours ahead of San Francisco, making live collaboration much easier than hiring in Asia or Eastern Europe." },
      { q: "What's the best way to convert USD to BRL?", a: "Platforms like Remitly, Wise, and Payoneer are very popular among Brazilian freelancers because they offer competitive exchange rates and integrate well with local banking infrastructure." },
    ],
    related: ["usd-to-eur", "usd-to-ngn", "usd-to-pkr"],
  },
  "usd-to-sar": {
    from: "usd", to: "sar",
    context: "If you want a stress-free exchange rate, the US Dollar to Saudi Riyal is as good as it gets. The Saudi Riyal is officially pegged to the Dollar at a rock-solid rate of 3.75. This means if you're a consultant billing a client in Riyadh, or a Saudi expat sending money back to the US, you don't have to constantly refresh Google to see if you're losing money. The math is beautifully predictable.",
    remoteTip: "Because the rate is fixed, you don't need to try and 'time the market' to get a better conversion. You can confidently project your income months in advance without worrying about currency risk.",
    faqs: [
      { q: "Is the Saudi Riyal really locked to the US Dollar?", a: "Yes, it has been pegged at exactly 3.75 SAR to 1 USD since 1986. It's one of the most stable currency policies in the world." },
      { q: "Will the rate ever change?", a: "While technically possible, the Saudi central bank has maintained this peg through decades of economic ups and downs. It's highly unlikely to change anytime soon." },
      { q: "If the rate is fixed, why do banks charge different amounts?", a: "Even though the official rate is 3.75, banks and money transfer services still need to make a profit. They'll bake a tiny margin or flat fee into the transaction, which is why you might see a rate like 3.74 when you actually go to transfer money." },
      { q: "Is this good for businesses?", a: "Absolutely. A pegged currency removes the headache of exchange rate risk, making international trade and salary negotiations much simpler." },
    ],
    related: ["usd-to-aed", "usd-to-inr", "usd-to-eur"],
  },
  "gbp-to-inr": {
    from: "gbp", to: "inr",
    context: "The UK and India share massive economic and cultural ties, making the British Pound to Indian Rupee rate highly significant. Whether it's Indian freelancers working for London-based startups, or the massive UK diaspora sending remittances back home, billions of pounds flow across this corridor. Watching the GBP/INR rate is essential if you want to ensure your hard work in the UK translates into maximum value back in India.",
    remoteTip: "If you're an Indian freelancer and your UK client offers to pay you in USD or GBP, take a minute to do the math. Sometimes the Pound is performing exceptionally well against the Rupee, and billing in GBP might actually net you more money than switching it to USD first.",
    faqs: [
      { q: "How many Indian Rupees do I get for one British Pound?", a: "The rate varies, but a Pound is generally worth significantly more than a Dollar. Use the live converter tool above to see exactly how many Rupees you get per Pound today." },
      { q: "Is it better to get paid in GBP or USD from the UK?", a: "Get paid in the native currency (GBP). If your UK client converts to USD to pay you, they lose money on exchange fees, and then you lose money again converting USD to INR. Stick to GBP to INR direct transfers." },
      { q: "Why does the GBP/INR rate bounce around so much?", a: "It's a reflection of both the UK economy (like inflation and Bank of England decisions) and the Indian economy. Global events can push the rate up or down on a daily basis." },
      { q: "What's the best way to send Pounds to India?", a: "Look for online remittance providers rather than high-street banks. Services like TransferWise (now Wise) or Remitly usually give you an exchange rate that's very close to the true market rate." },
    ],
    related: ["usd-to-inr", "usd-to-gbp", "eur-to-gbp"],
  },
  "usd-to-aed": {
    from: "usd", to: "aed",
    context: "Just like in Saudi Arabia, doing business in Dubai or Abu Dhabi comes with a massive perk: the UAE Dirham is pegged directly to the US Dollar at a rate of 3.6725. For expats moving to Dubai or remote businesses setting up shop in the UAE, this is a dream come true. You never have to worry about your dollar-based savings suddenly losing value against local living expenses. It provides total financial peace of mind.",
    remoteTip: "Since there is zero exchange rate risk, you can confidently accept long-term contracts denominated in USD without worrying that your local purchasing power in Dubai will drop next year.",
    faqs: [
      { q: "What is the exact exchange rate for USD to AED?", a: "It is permanently fixed at 1 US Dollar = 3.6725 UAE Dirhams." },
      { q: "Does the UAE Dirham ever fluctuate against the Dollar?", a: "No, the Central Bank of the UAE maintains a strict peg. While retail banks might shave off a tiny fraction of a penny as a service fee, the core rate is locked." },
      { q: "Why did the UAE peg their currency to the Dollar?", a: "The UAE's economy was historically driven by oil, which is priced in US Dollars globally. Pegging the Dirham to the Dollar stabilized their economy and made international trade much more predictable." },
      { q: "Is Dubai a good place for remote workers?", a: "It's extremely popular due to zero income tax, great infrastructure, and the fact that your USD income holds a perfectly stable value against local costs." },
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
          context: `Coordinating between ${CITIES[cityA].name} and ${CITIES[cityB].name}? Use our live converter to find the current time difference and easily plan your next cross-border meeting.`,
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
          context: `Check the live mid-market exchange rate for ${CURRENCIES_META[curA].code} to ${CURRENCIES_META[curB].code}. Whether you are invoicing a client or sending remittances, tracking this rate ensures you get the best value.`,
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
