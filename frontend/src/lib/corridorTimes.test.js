import { bestTimeAnswer, callWindows, clockChanges, workWindows } from "./corridorTimes";
import { MEETING_CORRIDORS } from "../data/meetingCorridors";

const NY = "America/New_York", LA = "America/Los_Angeles", LON = "Europe/London";
const winter = new Date("2027-01-15T12:00:00Z");
const summer = new Date("2027-07-15T12:00:00Z");

test("New York to India has no shared 9 to 5 and two call windows in winter", () => {
  expect(workWindows(NY, "Asia/Kolkata", winter)).toHaveLength(0);
  expect(callWindows(NY, "Asia/Kolkata", winter).map((w) => [w.a, w.b])).toEqual([
    ["7:00 AM to 10:30 AM", "5:30 PM to 9:00 PM"],
    ["9:30 PM to 10:00 PM", "8:00 AM to 8:30 AM"],
  ]);
});

test("windows follow daylight saving", () => {
  expect(callWindows(NY, "Asia/Kolkata", summer)[0].a).toBe("7:00 AM to 11:30 AM");
  expect(workWindows(LON, "Asia/Karachi", winter)[0].a).toBe("9:00 AM to 12:00 PM");
  expect(workWindows(LON, "Asia/Karachi", summer)[0].a).toBe("9:00 AM to 1:00 PM");
});

test("San Francisco afternoon overlaps Sydney morning", () => {
  expect(workWindows(LA, "Australia/Sydney", winter)[0]).toMatchObject({ a: "2:00 PM to 5:00 PM", b: "9:00 AM to 12:00 PM" });
});

test("the no-overlap answer gives times that match each other", () => {
  expect(bestTimeAnswer("New York", NY, "Manila", "Asia/Manila", winter)).toBe(
    "New York and Manila share no 9 to 5 hours. The best time to call is 7:00 PM to 10:00 PM in New York, which is 8:00 AM to 11:00 AM in Manila."
  );
});

test("clock changes carry the right dates and the gap after each", () => {
  expect(clockChanges("New York", NY, "London", LON, winter).map((c) => [c.city, c.direction, c.date, c.gap])).toEqual([
    ["New York", "forward", "14 March 2027", "London is 4 hours ahead of New York"],
    ["London", "forward", "28 March 2027", "London is 5 hours ahead of New York"],
    ["London", "back", "31 October 2027", "London is 4 hours ahead of New York"],
    ["New York", "back", "7 November 2027", "London is 5 hours ahead of New York"],
  ]);
  expect(clockChanges("Sydney", "Australia/Sydney", "Lagos", "Africa/Lagos", winter).map((c) => c.date)).toEqual(["4 April 2027", "3 October 2027"]);
  expect(clockChanges("Lagos", "Africa/Lagos", "Karachi", "Asia/Karachi", winter)).toEqual([]);
});

test.each(MEETING_CORRIDORS.map((c) => [c.slug, c]))("%s lists a call window for every city pair, all year", (_, c) => {
  for (const now of [winter, summer]) {
    for (const [, a] of c.placesA) for (const [, b] of c.placesB) {
      expect(callWindows(a, b, now).length).toBeGreaterThan(0);
    }
  }
});
