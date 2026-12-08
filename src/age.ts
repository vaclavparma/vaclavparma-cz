// A live age ("20 years, 10 months, 0 days, 19h, 32m and 07s"), by the calendar. The wording is up to the
// page: it passes the forms of years, months and days and which one goes with a number, so every language
// has its own rules.
const BORN = new Date(2006, 1, 8);

function age(now: Date) {
  let months = (now.getFullYear() - BORN.getFullYear()) * 12 + now.getMonth() - BORN.getMonth();
  let anchor = new Date(BORN.getFullYear(), BORN.getMonth() + months, BORN.getDate());
  if (anchor > now) {
    months--;
    anchor = new Date(BORN.getFullYear(), BORN.getMonth() + months, BORN.getDate());
  }
  let rest = Math.floor((now.getTime() - anchor.getTime()) / 1000);
  const seconds = rest % 60;
  rest = (rest - seconds) / 60;
  const minutes = rest % 60;
  rest = (rest - minutes) / 60;
  const hours = rest % 24;
  const days = (rest - hours) / 24;
  return { years: Math.floor(months / 12), months: months % 12, days, hours, minutes, seconds };
}

/**
 * @param el     the element to fill
 * @param forms  all the words years, months and days can take (e.g. [['year', 'years'], …])
 * @param pick   which of the forms goes with a number
 * @param and    the word before the seconds
 */
export function startAge(el: HTMLElement, forms: string[][], pick: (n: number, forms: string[]) => string, and: string) {
  const nbsp = ' ';
  // Minutes and seconds with a leading zero: with the digits all as wide (tabular-nums), the age is just as
  // long every second and the text after it doesn't jump.
  const pad = (n: number) => String(n).padStart(2, '0');
  const render = () => {
    const a = age(new Date());
    const [years, months, days] = [a.years, a.months, a.days].map((n, i) => `${n}${nbsp}${pick(n, forms[i])}`);
    el.textContent = `${years}, ${months}, ${days}, ${a.hours}h, ${pad(a.minutes)}m ${and} ${pad(a.seconds)}s`;
  };
  render();
  setInterval(render, 1000);
}
