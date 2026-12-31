/**
 * meetingCorridors.js
 * Data for the /meeting-overlap country pair pages.
 *
 * placesA / placesB: [city, IANA zone]. The first of each is the anchor for the
 * headline answer and the 24-hour table; every combination gets a row in the
 * "best time to call" table. Never type a meeting time here: times are
 * calculated in lib/corridorTimes.js so they follow daylight saving.
 */
const NEW_YORK = ['New York', 'America/New_York'];
const CHICAGO = ['Chicago', 'America/Chicago'];
const DENVER = ['Denver', 'America/Denver'];
const SAN_FRANCISCO = ['San Francisco', 'America/Los_Angeles'];
const US = [NEW_YORK, CHICAGO, DENVER, SAN_FRANCISCO];
const LONDON = ['London', 'Europe/London'];
const BERLIN = ['Berlin', 'Europe/Berlin'];
const MUMBAI = ['Mumbai', 'Asia/Kolkata'];
const KARACHI = ['Karachi', 'Asia/Karachi'];

const corridor = (slug, shortA, shortB, rest) => ({
  slug,
  shortA,
  shortB,
  h1: `${shortA} and ${shortB} Time Difference and Working Hours Overlap`,
  ...rest,
});

export const MEETING_CORRIDORS = [
  corridor('us-india', 'US', 'India', {
    regionA: 'United States (EST/PST)',
    regionB: 'India (IST)',
    placesA: US,
    placesB: [MUMBAI],
    fairnessAdvice: 'Alternate early morning US calls with evening US calls, so neither the Indian team nor the US team takes every out-of-hours meeting.',
  }),
  corridor('us-philippines', 'US', 'Philippines', {
    regionA: 'United States (EST/PST)',
    regionB: 'Philippines (PHT)',
    placesA: US,
    placesB: [['Manila', 'Asia/Manila']],
    fairnessAdvice: 'Many Philippine support and outsourcing teams work night shifts that match US business hours. If your team works days, a US evening call reaches Manila in the morning.',
  }),
  corridor('us-europe', 'US', 'Europe', {
    regionA: 'United States (EST/PST)',
    regionB: 'Europe (GMT/CET)',
    placesA: [NEW_YORK, CHICAGO, SAN_FRANCISCO],
    placesB: [BERLIN, LONDON],
    fairnessAdvice: 'Keep shared meetings in the US East Coast morning, which is the European afternoon. The US West Coast and Europe share no 9 to 5 hours, so rotate who takes the early or late call.',
  }),
  corridor('us-australia', 'US', 'Australia', {
    regionA: 'United States (PST/EST)',
    regionB: 'Australia (AEST/AEDT)',
    placesA: [SAN_FRANCISCO, NEW_YORK],
    placesB: [['Sydney', 'Australia/Sydney'], ['Perth', 'Australia/Perth']],
    fairnessAdvice: 'A US afternoon is the next morning in Sydney, so a Friday afternoon call in the US lands on Saturday in Australia. Keep shared calls between Monday and Thursday US time.',
  }),
  corridor('us-brazil', 'US', 'Brazil', {
    regionA: 'United States (EST/PST)',
    regionB: 'Brazil (BRT)',
    placesA: US,
    placesB: [['São Paulo', 'America/Sao_Paulo']],
    fairnessAdvice: 'Most of the working day is shared with the US East Coast, so Brazilian teammates can join normal team meetings. Avoid US West Coast late afternoons, which run into the Brazilian evening.',
  }),
  corridor('uk-india', 'UK', 'India', {
    regionA: 'United Kingdom (GMT/BST)',
    regionB: 'India (IST)',
    placesA: [LONDON],
    placesB: [MUMBAI],
    fairnessAdvice: 'Schedule calls during the UK morning. This reaches the Indian team in the afternoon, before their workday ends.',
  }),
  corridor('europe-asia', 'Europe', 'Asia', {
    regionA: 'Europe (GMT/CET)',
    regionB: 'East Asia (SGT/JST)',
    placesA: [BERLIN, LONDON],
    placesB: [['Singapore', 'Asia/Singapore'], ['Tokyo', 'Asia/Tokyo']],
    fairnessAdvice: 'European teams should take calls first thing in the morning, to reach colleagues in Asia before their workday ends.',
  }),
  corridor('us-pakistan', 'US', 'Pakistan', {
    regionA: 'United States (EST/PST)',
    regionB: 'Pakistan (PKT)',
    placesA: US,
    placesB: [KARACHI],
    fairnessAdvice: 'A US East Coast morning is the evening in Pakistan. Agree on fixed call days, and use written updates for everything that does not need a live talk.',
  }),
  corridor('uk-australia', 'UK', 'Australia', {
    regionA: 'United Kingdom (GMT/BST)',
    regionB: 'Australia (AEST/AEDT/AWST)',
    placesA: [LONDON],
    placesB: [['Sydney', 'Australia/Sydney'], ['Brisbane', 'Australia/Brisbane'], ['Perth', 'Australia/Perth']],
    fairnessAdvice: 'Someone always works outside normal hours between the UK and Sydney. Alternate UK early mornings, which are the evening in Sydney, with UK evenings, which are the next morning there. Perth is easier, because its late afternoon is the UK morning.',
  }),
  corridor('us-nigeria', 'US', 'Nigeria', {
    regionA: 'United States (EST/PST)',
    regionB: 'Nigeria (WAT)',
    placesA: US,
    placesB: [['Lagos', 'Africa/Lagos']],
    fairnessAdvice: 'Put shared calls in the US East Coast morning, which is the Nigerian afternoon. For US West Coast clients, agree on one or two fixed evenings a week in Nigeria instead of daily late calls.',
  }),
  corridor('uk-pakistan', 'UK', 'Pakistan', {
    regionA: 'United Kingdom (GMT/BST)',
    regionB: 'Pakistan (PKT)',
    placesA: [LONDON],
    placesB: [KARACHI],
    fairnessAdvice: 'Schedule calls during the UK morning, which is the afternoon in Pakistan. UK afternoon calls run into the Pakistani evening.',
  }),
];

export function getMeetingCorridor(slug) {
  return MEETING_CORRIDORS.find(c => c.slug === slug) ?? null;
}
