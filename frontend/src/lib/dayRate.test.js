import { DAY_RATE_DEFAULTS as D, billableDays, salaryToDayRate, dayRateToSalary } from './dayRate';

test('billable days are working days minus every kind of day off', () => {
  expect(billableDays(D)).toBe(205);
  expect(billableDays({ ...D, daysPerWeek: 3, holidays: 16.8, sickDays: 0, gapDays: 0 })).toBeCloseTo(139.2);
});
test('salary converts to a day rate with the extra added first', () => {
  const r = salaryToDayRate(41000, D);
  expect(r.yearly).toBeCloseTo(49200);
  expect(r.dayRate).toBeCloseTo(240);
  expect(r.hourly).toBeCloseTo(30);
});
test('the two directions undo each other', () => {
  const settings = { ...D, extraPercent: 35, gapDays: 41 };
  expect(dayRateToSalary(salaryToDayRate(52345, settings).dayRate, settings).salary).toBeCloseTo(52345);
});
test('blank, negative or impossible input gives no answer', () => {
  for (const bad of ['', -1, 'abc', Infinity, null, undefined]) {
    expect(salaryToDayRate(bad, D)).toBeNull();
    expect(dayRateToSalary(bad, D)).toBeNull();
  }
  expect(billableDays({ ...D, daysPerWeek: 0 })).toBeNull();
  expect(billableDays({ ...D, daysPerWeek: 8 })).toBeNull();
  expect(billableDays({ ...D, holidays: '' })).toBeNull();
  expect(billableDays({ ...D, gapDays: 300 })).toBeNull();
  expect(salaryToDayRate(40000, { ...D, hoursPerDay: 0 })).toBeNull();
});
test('text from form fields works the same as numbers', () => {
  const text = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, String(v)]));
  expect(salaryToDayRate('41000', text).dayRate).toBeCloseTo(240);
});
