// Works out a company's first IFRS 18 year and the comparative year to restate.
//
// The rule (from the IFRS Foundation): IFRS 18 applies to annual reporting periods
// beginning on or after 1 January 2027. So the first IFRS 18 year is the first
// financial year that STARTS on or after 1 January 2027.
//
// Assumption: a 12-month year that ends on the last day of a month.

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export type Period = {
  start: Date;
  end: Date;
};

export type Ifrs18Years = {
  firstYear: Period; // the first year reported under IFRS 18
  comparativeYear: Period; // the year before it, which is restated
};

// Last day of a month. monthNumber is 1 for January ... 12 for December.
// (Day 0 of the next month is the last day of this month; this handles leap years.)
function lastDayOfMonth(year: number, monthNumber: number): Date {
  return new Date(year, monthNumber, 0);
}

// yearEndMonth: 1 for January ... 12 for December
export function getIfrs18Years(yearEndMonth: number): Ifrs18Years {
  // A December year-end starts on 1 January, so its first IFRS 18 year starts 1 January 2027.
  // Any other year-end starts on the 1st of the following month in 2027
  // (for example a June year-end starts 1 July 2027) and ends in 2028.
  const startMonth = yearEndMonth === 12 ? 1 : yearEndMonth + 1; // 1 to 12
  const endYear = yearEndMonth === 12 ? 2027 : 2028;

  const firstYear: Period = {
    start: new Date(2027, startMonth - 1, 1), // JavaScript counts months from 0
    end: lastDayOfMonth(endYear, yearEndMonth),
  };

  // The comparative year is the 12 months just before.
  const comparativeYear: Period = {
    start: new Date(2026, startMonth - 1, 1),
    end: lastDayOfMonth(endYear - 1, yearEndMonth),
  };

  return { firstYear, comparativeYear };
}

// Shows a date like "30 June 2028"
export function formatDate(date: Date): string {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}
