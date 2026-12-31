import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { ToolHero, ToolSection, ToolFaq, RelatedTools } from '@/components/tool/ToolPage';
import { DAY_RATE_DEFAULTS, billableDays, salaryToDayRate, dayRateToSalary } from '@/lib/dayRate';
import { getStaticPageSEO } from '@/lib/seo';
import { markToolUsed } from '@/lib/analytics';

const CURRENCIES = ['GBP', 'EUR', 'USD', 'AUD', 'CAD', 'INR', 'PKR', 'AED', 'NGN', 'PHP', 'ZAR'];
const SALARIES = [25000, 30000, 35000, 40000, 50000, 60000, 75000, 100000];
const DAY_RATES = [150, 200, 250, 300, 400, 500, 600, 800];
const FIELDS = [
  ['daysPerWeek', 'Working days per week'],
  ['holidays', 'Holidays and bank holidays (days)'],
  ['sickDays', 'Sick and training days'],
  ['gapDays', 'Days with no paid work'],
  ['extraPercent', 'Extra for costs you now cover (%)'],
  ['hoursPerDay', 'Hours per day'],
];
const inputClass = 'w-full bg-paper border border-line rounded-xl px-4 py-3 text-ink';
const cell = 'py-3 pr-4 text-left';

const money = (value, currency, digits = 0) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);

const D = DAY_RATE_DEFAULTS;
const EXAMPLE = salaryToDayRate(40000, D);
const EXAMPLE_BACK = dayRateToSalary(300, D);

const faqs = [
  { q: 'How do I calculate my day rate from a salary?', a: `Add a percentage for the costs an employer would normally pay, then divide by the days you can actually bill. For a £40,000 salary with ${D.extraPercent}% added and ${EXAMPLE.days} billable days, that is ${money(EXAMPLE.yearly, 'GBP')} ÷ ${EXAMPLE.days} = ${money(EXAMPLE.dayRate, 'GBP')} a day.` },
  { q: 'What is a £300 day rate as a yearly salary?', a: `With ${EXAMPLE_BACK.days} billable days, £300 a day brings in ${money(EXAMPLE_BACK.yearly, 'GBP')} a year before tax. Take off the ${D.extraPercent}% that covers your own costs and it compares to a salary of about ${money(EXAMPLE_BACK.salary, 'GBP')}.` },
  { q: 'How many billable days are there in a year?', a: `A five day week gives 260 working days a year. Take off holidays, sick days, training and gaps between clients. The starting figures on this page leave ${EXAMPLE.days}. Change them to match your own year.` },
  { q: 'Why not just divide my salary by 260?', a: 'An employee is paid for holidays and sick days. A freelancer is not. If you divide by 260, you only earn the same money if you work every weekday of the year.' },
  { q: 'Does this include tax, National Insurance or IR35?', a: 'No. Every figure is before tax. Tax depends on where you live, how you trade and, in the UK, whether a contract falls inside IR35. Use an official calculator or an accountant for take-home pay.' },
];

export default function DayRateCalculatorPage() {
  const [mode, setMode] = useState('salary');
  const [amounts, setAmounts] = useState({ salary: '40000', rate: '300' });
  const [currency, setCurrency] = useState('GBP');
  const [settings, setSettings] = useState(D);

  const fromSalary = mode === 'salary';
  const amount = amounts[mode];
  const result = fromSalary ? salaryToDayRate(amount, settings) : dayRateToSalary(amount, settings);
  const days = billableDays(settings);
  const rows = (fromSalary ? SALARIES : DAY_RATES).map(value =>
    fromSalary ? salaryToDayRate(value, settings) : dayRateToSalary(value, settings));

  return <div className="min-h-screen flex flex-col bg-paper text-ink">
    <SEOHead {...getStaticPageSEO('day-rate-calculator', { faqs })} /><SiteNav />
    <main id="main-content" className="flex-1 w-full">
      <ToolHero title="Day rate calculator" intro="Turn a salary into a day rate, or a day rate into a yearly salary. Holidays, sick days and gaps between clients are counted, so the number holds up over a real year.">
        <section aria-label="Day rate calculator" onInputCapture={() => markToolUsed('day_rate')} className="bg-surface rounded-xl border border-line p-5 sm:p-8">
          <fieldset className="mb-6">
            <legend className="text-sm mb-2">What do you want to work out?</legend>
            <div className="flex flex-wrap gap-3">
              {[['salary', 'Salary to day rate'], ['rate', 'Day rate to salary']].map(([value, label]) =>
                <label key={value} className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium focus-within:ring-2 focus-within:ring-pine ${mode === value ? 'bg-pine text-paper border-pine' : 'bg-paper text-ink border-line'}`}>
                  <input type="radio" name="mode" value={value} checked={mode === value} onChange={() => setMode(value)} className="sr-only" />{label}
                </label>)}
            </div>
          </fieldset>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="text-sm space-y-2">{fromSalary ? 'Yearly salary before tax' : 'Day rate before tax'}<input type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={e => setAmounts({ ...amounts, [mode]: e.target.value })} className={inputClass} /></label>
            <label className="text-sm space-y-2">Currency<select value={currency} onChange={e => setCurrency(e.target.value)} className={inputClass}>{CURRENCIES.map(code => <option key={code}>{code}</option>)}</select></label>
            {FIELDS.map(([key, label]) =>
              <label key={key} className="text-sm space-y-2">{label}<input type="number" inputMode="decimal" min="0" step="any" value={settings[key]} onChange={e => setSettings({ ...settings, [key]: e.target.value })} className={inputClass} /></label>)}
          </div>
          <div aria-live="polite" className="mt-8 border-t border-line pt-6 space-y-3">
            {result ? <>
              <p className="text-sm text-quiet">{fromSalary ? 'Charge at least' : 'Compares to a salary of about'}</p>
              <p className="text-3xl font-bold text-pine" data-testid="day-rate-result">{fromSalary ? `${money(result.dayRate, currency)} a day` : `${money(result.salary, currency)} a year`}</p>
              <p className="text-ink">{money(result.hourly, currency, 2)} an hour. {money(result.yearly, currency)} billed over {Number(result.days.toFixed(1))} billable days.</p>
              <p className="text-sm text-quiet">Before tax. This is a pricing guide, not take-home pay.</p>
              <Link to="/invoice" className="btn-primary inline-flex">Create an invoice</Link>
            </> : <p role="alert" className="text-orange-800">Check the numbers. Use zero or more for the amount, 1 to 7 working days a week, 1 to 24 hours a day, up to 200% extra, and leave at least one billable day in the year.</p>}
          </div>
        </section>
      </ToolHero>
      <div className="tool-shell tool-body">
        <ToolSection id="table" title={fromSalary ? 'Salary to day rate table' : 'Day rate to salary table'} intro={days ? `Worked out from your settings above: ${Number(days.toFixed(1))} billable days a year and ${settings.extraPercent}% extra for your own costs.` : 'Fix the settings above to see the table.'}>
          {days && rows.every(Boolean) && <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr className="border-b border-line">
              <th scope="col" className={cell}>{fromSalary ? 'Yearly salary' : 'Day rate'}</th>
              <th scope="col" className={cell}>{fromSalary ? 'Day rate' : 'Similar salary'}</th>
              <th scope="col" className={cell}>Hourly</th>
            </tr></thead>
            <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-line">
              <th scope="row" className={`${cell} font-medium`}>{money(fromSalary ? r.salary : r.dayRate, currency)}</th>
              <td className={cell}>{money(fromSalary ? r.dayRate : r.salary, currency)}</td>
              <td className={cell}>{money(r.hourly, currency, 2)}</td>
            </tr>)}</tbody>
          </table></div>}
        </ToolSection>
        <ToolSection id="how" title="How to work out your day rate">
          <ol className="list-decimal pl-5 space-y-3 text-quiet">
            <li><strong className="text-ink">Start with the salary you want to match.</strong> Our example uses £40,000.</li>
            <li><strong className="text-ink">Add the costs an employer would cover.</strong> Think pension, insurance, equipment and software. We start at {D.extraPercent}%, which makes {money(EXAMPLE.yearly, 'GBP')}. It is a starting point, so use your own figure if you know it.</li>
            <li><strong className="text-ink">Count the days you can bill.</strong> 260 weekdays, minus {D.holidays} holidays, {D.sickDays} sick and training days and {D.gapDays} days without paid work, leaves {EXAMPLE.days}.</li>
            <li><strong className="text-ink">Divide.</strong> {money(EXAMPLE.yearly, 'GBP')} ÷ {EXAMPLE.days} = {money(EXAMPLE.dayRate, 'GBP')} a day.</li>
          </ol>
          <p className="text-quiet mt-5">The {D.holidays} days match the <a className="underline" href="https://www.gov.uk/holiday-entitlement-rights" target="_blank" rel="noopener noreferrer">UK legal minimum for paid holiday</a> on a five day week. Employers can count bank holidays towards it.</p>
        </ToolSection>
        <ToolFaq faqs={faqs} />
        <RelatedTools links={[
          { to: '/freelancer-rate-converter', label: 'Freelance rate in another currency' },
          { to: '/invoice', label: 'Free invoice builder' },
          { to: '/guides/freelancer-rates-international-clients-currency', label: 'Setting rates for overseas clients' },
        ]} />
      </div>
    </main><SiteFooter />
  </div>;
}
