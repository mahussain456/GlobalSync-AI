import { seasonNote } from "./cityPairSeason";

const city = (name, timezone) => ({ name, timezone });
const sf = city("San Francisco", "America/Los_Angeles");
const sydney = city("Sydney", "Australia/Sydney");
const london = city("London", "Europe/London");
const bali = city("Bali", "Asia/Makassar");
const ny = city("New York", "America/New_York");
const date = (value) => new Date(value + "T12:00:00Z");

test("SF/Sydney includes the intermediate 18-hour gap", () => {
  const note = seasonNote(sf, sydney, date("2027-01-15"));
  expect(note).toContain("Sydney is 19 hours ahead of San Francisco");
  expect(note).toContain("Sydney is 18 hours ahead of San Francisco");
  expect(note).toContain("Sydney is 17 hours ahead of San Francisco");
});

test("NY/London includes the temporary four-hour gap", () => {
  const note = seasonNote(ny, london, date("2027-01-15"));
  expect(note).toContain("London is 5 hours ahead of New York");
  expect(note).toContain("London is 4 hours ahead of New York");
});

test("London/Bali states both GMT and BST differences", () => {
  const note = seasonNote(london, bali, date("2027-07-15"));
  expect(note).toContain("Bali is 7 hours ahead of London");
  expect(note).toContain("Bali is 8 hours ahead of London");
});

test("fixed zones do not invent an alternative gap", () => {
  const note = seasonNote(city("Dubai", "Asia/Dubai"), bali, date("2027-07-15"));
  expect(note).toContain("Bali is 4 hours ahead of Dubai");
  expect(note).not.toContain("During other parts");
});
