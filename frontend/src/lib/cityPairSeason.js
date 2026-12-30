// Date-specific UTC offsets and alternative gaps in a calendar year.
function offsetAt(formatter, date) {
  const parts = formatter.formatToParts(date);
  const name = (parts.find(p => p.type === "timeZoneName") || {}).value || "GMT";
  const m = name.match(/GMT([+-])(\d{2}):?(\d{2})?/);
  return m ? (m[1] === "-" ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || "0", 10)) : 0;
}
const fmtUtc = (min) => `UTC${min < 0 ? "−" : "+"}${Math.floor(Math.abs(min) / 60)}${Math.abs(min) % 60 ? ":" + String(Math.abs(min) % 60).padStart(2, "0") : ""}`;
const fmtGap = (min) => {
  const h = Math.floor(Math.abs(min) / 60), m = Math.abs(min) % 60;
  return `${h} hour${h === 1 ? "" : "s"}${m ? ` ${m} minutes` : ""}`;
};
function gapSentence(a, b, diff) {
  if (diff === 0) return `${b} and ${a} show the same time`;
  return `${diff > 0 ? b : a} is ${fmtGap(diff)} ahead of ${diff > 0 ? a : b}`;
}
export function seasonNote(cityA, cityB, now = new Date()) {
  const y = now.getUTCFullYear();
  const formatter = (timeZone) => new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longOffset" });
  const from = formatter(cityA.timezone), to = formatter(cityB.timezone);
  const gap = (d) => offsetAt(to, d) - offsetAt(from, d);
  const nowA = offsetAt(from, now), nowB = offsetAt(to, now);
  const nowGap = nowB - nowA;
  const dateStr = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  let text = `Times below are for ${dateStr}, with ${cityA.name} on ${fmtUtc(nowA)} and ${cityB.name} on ${fmtUtc(nowB)}, so ${gapSentence(cityA.name, cityB.name, nowGap)}.`;
  // Daily samples at UTC noon capture the short periods when only one city has changed clocks.
  const gaps = new Set([nowGap]);
  for (let d = new Date(Date.UTC(y, 0, 1, 12)); d.getUTCFullYear() === y; d.setUTCDate(d.getUTCDate() + 1)) {
    gaps.add(gap(d));
  }
  const others = [...gaps].filter(g => g !== nowGap).sort((a, b) => a - b);
  if (others.length) {
    text += ` During other parts of ${y}, ${others.map(other => gapSentence(cityA.name, cityB.name, other)).join("; or ")}. Check the exact date when planning future calls.`;
  }
  return text;
}
