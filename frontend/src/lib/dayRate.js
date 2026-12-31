// Day rate sums, before tax. Every assumption is an input the page shows.
export const DAY_RATE_DEFAULTS = {
  daysPerWeek: 5,
  holidays: 28, // UK legal minimum paid holiday for a 5-day week, bank holidays can count towards it
  sickDays: 5,
  gapDays: 22,
  extraPercent: 20,
  hoursPerDay: 8,
};

const LIMITS = {
  daysPerWeek: [1, 7],
  holidays: [0, 364],
  sickDays: [0, 364],
  gapDays: [0, 364],
  extraPercent: [0, 200],
  hoursPerDay: [1, 24],
};

// Returns clean numbers, or null when any setting is blank or out of range.
export function readSettings(settings) {
  const clean = {};
  for (const [key, [min, max]] of Object.entries(LIMITS)) {
    const raw = settings[key];
    const value = Number(raw);
    if (String(raw ?? '').trim() === '' || !Number.isFinite(value) || value < min || value > max) return null;
    clean[key] = value;
  }
  return clean;
}

export function billableDays(settings) {
  const s = readSettings(settings);
  if (!s) return null;
  const days = 52 * s.daysPerWeek - s.holidays - s.sickDays - s.gapDays;
  return days >= 1 ? days : null;
}

function readAmount(amount) {
  const value = Number(amount);
  return String(amount ?? '').trim() === '' || !Number.isFinite(value) || value < 0 ? null : value;
}

export function salaryToDayRate(salary, settings) {
  const pay = readAmount(salary);
  const days = billableDays(settings);
  if (pay === null || days === null) return null;
  const { extraPercent, hoursPerDay } = readSettings(settings);
  const yearly = pay * (1 + extraPercent / 100);
  const dayRate = yearly / days;
  return { salary: pay, dayRate, yearly, hourly: dayRate / hoursPerDay, days };
}

export function dayRateToSalary(rate, settings) {
  const dayRate = readAmount(rate);
  const days = billableDays(settings);
  if (dayRate === null || days === null) return null;
  const { extraPercent, hoursPerDay } = readSettings(settings);
  const yearly = dayRate * days;
  return { salary: yearly / (1 + extraPercent / 100), dayRate, yearly, hourly: dayRate / hoursPerDay, days };
}
