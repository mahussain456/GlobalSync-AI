import { gapThroughYear, hourRows, liveNote, meetingWindow, placeName } from './zonePairFacts';
import { ZONE_META, ZONE_PAIRS } from '../data/zonePairs';
import { getPairContext } from '../data/pairContext';
import { ABBREVIATION_OFFSETS } from './timeCalculations';
import pkg from '../../package.json';

const winter = new Date('2026-12-31T12:00:00Z');
const summer = new Date('2027-07-01T12:00:00Z');
const pair = (slug) => ZONE_PAIRS.find((p) => p.slug === slug);
const note = (slug, now) => { const p = pair(slug); return liveNote(p, ZONE_META[p.fromIANA], ZONE_META[p.toIANA], now); };

test('chart shows the searched hours in AM and PM, with day changes', () => {
  expect(hourRows(60)[21]).toMatchObject({ from: '9 PM', to: '10 PM', day: '' });
  expect(hourRows(60)[23]).toMatchObject({ from: '11 PM', to: '12 AM', day: 'next day' });
  expect(hourRows(-840)[9]).toMatchObject({ from: '9 AM', to: '7 PM', day: 'previous day' });
  expect(hourRows(690)[8]).toMatchObject({ from: '8 AM', to: '7:30 PM' });
});
test('zones that change clocks together never report a moving gap', () => {
  for (const slug of ['cst-to-est', 'pst-to-cst', 'mst-to-pst']) {
    const p = pair(slug);
    expect(gapThroughYear(p.fromIANA, p.toIANA, winter)).toMatchObject({ steps: [], changesClocks: true });
  }
  expect(gapThroughYear('UTC', 'Asia/Kolkata', winter)).toMatchObject({ steps: [], changesClocks: false });
});
test('zones that change on different dates list each real gap', () => {
  const { steps } = gapThroughYear('Europe/London', 'America/Chicago', winter);
  expect(steps.map((s) => [s.date, s.gap.match(/\d+/)[0]])).toEqual([
    ['14 March 2027', '5'], ['28 March 2027', '6'], ['31 October 2027', '5'], ['7 November 2027', '6'],
  ]);
});
test('a live note appears only when a city is off its named abbreviation', () => {
  expect(note('est-to-ist', winter)).toBeNull();
  expect(note('est-to-ist', summer)).toContain('New York is on EDT today, not EST');
  expect(note('est-to-ist', summer)).toContain('9 hours 30 minutes ahead');
  expect(note('bst-to-est', winter)).toContain('London is on GMT today, not BST');
});
test('meeting window uses shared work hours, or calling hours when there are none', () => {
  expect(meetingWindow(60)).toMatchObject({ work: true, a: '9:00 AM to 4:00 PM', b: '10:00 AM to 5:00 PM' });
  expect(meetingWindow(690).work).toBe(false);
});
test('every pair has complete, matching data, its own copy and a prerendered route', () => {
  const contexts = ZONE_PAIRS.map((p) => getPairContext(p.slug)?.context);
  expect(contexts.every(Boolean)).toBe(true);
  expect(new Set(contexts).size).toBe(ZONE_PAIRS.length);
  expect(new Set(ZONE_PAIRS.map((p) => p.slug)).size).toBe(ZONE_PAIRS.length);
  for (const p of ZONE_PAIRS) {
    expect(p.slug).toBe(`${p.from}-to-${p.to}`.toLowerCase());
    expect(pkg.reactSnap.include).toContain(`/convert/${p.slug}`);
    for (const [abbr, iana] of [[p.from, p.fromIANA], [p.to, p.toIANA]]) {
      const meta = ZONE_META[iana];
      const hours = abbr === meta.stdAbbr ? meta.stdOffsetHours : abbr === meta.dstAbbr ? meta.dstOffsetHours : NaN;
      expect(ABBREVIATION_OFFSETS[abbr]).toBe(hours * 60);
      expect(placeName(iana)).toBeTruthy();
    }
  }
});
