// Live answers for the /meeting-overlap pages: shared work hours, polite call
// windows and the next clock changes. Everything is calculated from IANA zones,
// so no time on those pages is typed in by hand.
import { getOffsetDiff, getUTCOffsetMinutes } from "./timezoneUtils";

const DAY = 1440;
const DAY_MS = 86400000;
const wrap = (m) => ((m % DAY) + DAY) % DAY;

export function clock(minutes) {
  const m = wrap(minutes);
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export function duration(minutes) {
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const parts = [];
  if (h) parts.push(`${h} hour${h === 1 ? "" : "s"}`);
  if (m || !h) parts.push(`${m} minutes`);
  return parts.join(" ");
}

export function gapPhrase(nameA, nameB, diff) {
  return diff === 0
    ? `${nameB} and ${nameA} show the same time`
    : `${nameB} is ${duration(diff)} ${diff > 0 ? "ahead of" : "behind"} ${nameA}`;
}

// Stretches of A's day when A is inside [aFrom, aTo) and B is inside [bFrom, bTo).
export function sharedWindows(diff, [aFrom, aTo], [bFrom, bTo]) {
  const windows = [];
  for (let a = aFrom; a < aTo; a += 15) {
    const b = wrap(a + diff);
    if (b < bFrom || b >= bTo) continue;
    const last = windows[windows.length - 1];
    if (last && last.end === a) last.end = a + 15;
    else windows.push({ start: a, end: a + 15 });
  }
  return windows.map((w) => ({
    ...w,
    minutes: w.end - w.start,
    a: `${clock(w.start)} to ${clock(w.end)}`,
    b: `${clock(w.start + diff)} to ${clock(w.end + diff)}`,
  }));
}

// Both sides between 9:00 AM and 5:00 PM.
export function workWindows(zoneA, zoneB, now) {
  return sharedWindows(getOffsetDiff(zoneA, zoneB, now), [540, 1020], [540, 1020]);
}

// The caller is up (7:00 AM to 10:00 PM) and the other person can politely be
// called (8:00 AM to 9:00 PM). Windows under 30 minutes are not worth listing.
export function callWindows(zoneA, zoneB, now) {
  return sharedWindows(getOffsetDiff(zoneA, zoneB, now), [420, 1320], [480, 1260]).filter((w) => w.minutes >= 30);
}

export function bestTimeAnswer(cityA, zoneA, cityB, zoneB, now) {
  const byLength = (x, y) => y.minutes - x.minutes;
  const work = workWindows(zoneA, zoneB, now).sort(byLength)[0];
  if (work) {
    return `Both sides are at work from ${work.a} in ${cityA}, which is ${work.b} in ${cityB}. That is ${duration(work.minutes)} of shared 9 to 5 hours.`;
  }
  const call = callWindows(zoneA, zoneB, now).sort(byLength)[0];
  const none = `${cityA} and ${cityB} share no 9 to 5 hours.`;
  return call ? `${none} The best time to call is ${call.a} in ${cityA}, which is ${call.b} in ${cityB}.` : none;
}

// Clock changes in the next 12 months for either zone, with the gap after each.
// Noon UTC falls after the switch and on the same calendar date in every zone we use.
export function clockChanges(cityA, zoneA, cityB, zoneB, now) {
  const changes = [];
  const start = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12);
  for (let i = 1; i <= 365; i++) {
    const day = new Date(start + i * DAY_MS);
    const before = new Date(start + (i - 1) * DAY_MS);
    for (const [city, zone] of [[cityA, zoneA], [cityB, zoneB]]) {
      const shift = getUTCOffsetMinutes(zone, day) - getUTCOffsetMinutes(zone, before);
      if (!shift) continue;
      changes.push({
        city,
        direction: shift > 0 ? "forward" : "back",
        date: day.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
        gap: gapPhrase(cityA, cityB, getOffsetDiff(zoneA, zoneB, day)),
      });
    }
  }
  return changes;
}
