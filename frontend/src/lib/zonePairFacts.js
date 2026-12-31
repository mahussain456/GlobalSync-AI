// Facts for the /convert pages. Abbreviations (EST, IST) are fixed offsets, so the
// table never changes. Cities do change clocks, so the live lines use IANA zones.
import { clock, clockChanges, duration, gapPhrase, sharedWindows } from "./corridorTimes";
import { getOffsetDiff, getUTCOffsetMinutes } from "./timezoneUtils";

const PLACES = { UTC: "UTC", "Asia/Kolkata": "India", "Asia/Seoul": "South Korea" };
export const placeName = (iana) => PLACES[iana] || iana.split("/").pop().replace(/_/g, " ");

// "9 PM", "7:30 AM": the way people type a time into a search box.
export const shortClock = (minutes) => clock(minutes).replace(":00", "");

export function hourRows(diff) {
  return Array.from({ length: 24 }, (_, hour) => {
    const to = hour * 60 + diff;
    const day = Math.floor(to / 1440);
    const toHour = (((to % 1440) + 1440) % 1440) / 60;
    return {
      hour,
      from: shortClock(hour * 60),
      to: shortClock(to),
      day: day > 0 ? "next day" : day < 0 ? "previous day" : "",
      shared: hour >= 9 && hour < 17 && toHour >= 9 && toHour < 17,
    };
  });
}

// Longest shared 9 to 5 stretch, or the most polite calling hours when there is none.
export function meetingWindow(diff) {
  const longest = (list) => list.sort((x, y) => y.minutes - x.minutes)[0];
  const work = longest(sharedWindows(diff, [540, 1020], [540, 1020]));
  if (work) return { ...work, work: true, length: duration(work.minutes) };
  const call = longest(sharedWindows(diff, [420, 1320], [480, 1260]));
  return call ? { ...call, work: false, length: duration(call.minutes) } : null;
}

const currentAbbr = (iana, meta, now) =>
  meta.observesDST && getUTCOffsetMinutes(iana, now) !== meta.stdOffsetHours * 60 ? meta.dstAbbr : meta.stdAbbr;

// Set only while a city is on a different abbreviation from the one in the page title.
export function liveNote({ from, to, fromIANA, toIANA }, fromMeta, toMeta, now) {
  const notes = [[from, fromIANA, fromMeta], [to, toIANA, toMeta]]
    .map(([abbr, iana, meta]) => ({ abbr, city: placeName(iana), current: currentAbbr(iana, meta, now) }))
    .filter((n) => n.abbr !== n.current)
    .map((n) => `${n.city} is on ${n.current} today, not ${n.abbr}`);
  if (!notes.length) return null;
  return `${notes.join(", and ")}. Going by the clocks right now, ${gapPhrase(placeName(fromIANA), placeName(toIANA), getOffsetDiff(fromIANA, toIANA, now))}.`;
}

export const zoneChanges = (iana, now) => clockChanges(placeName(iana), iana, "UTC", "UTC", now);

// What clock changes do to the gap over the next 12 months. Both cities can switch
// on the same date, so only the last entry for each date is the real gap.
export function gapThroughYear(fromIANA, toIANA, now) {
  const a = placeName(fromIANA);
  const b = placeName(toIANA);
  const today = gapPhrase(a, b, getOffsetDiff(fromIANA, toIANA, now));
  const byDate = new Map(clockChanges(a, fromIANA, b, toIANA, now).map((c) => [c.date, c.gap]));
  const steps = [];
  let previous = today;
  for (const [date, gap] of byDate) {
    if (gap !== previous) steps.push({ date, gap });
    previous = gap;
  }
  return { today, steps, changesClocks: byDate.size > 0 };
}
