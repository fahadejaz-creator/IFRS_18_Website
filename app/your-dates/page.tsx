"use client"; // runs in the browser so the page can react when a month is picked

import { useState } from "react";
import Source from "@/components/Source";
import { SOURCES } from "@/lib/sources";
import { MONTHS, formatDate, getIfrs18Years } from "@/lib/dates";

// YOUR DATES PAGE: pick a year-end month, see the first IFRS 18 year and the comparative year.
export default function YourDatesPage() {
  // The month picked in the drop-down (1 = January ... 12 = December).
  // It starts on June, a common year-end in Pakistan.
  const [yearEndMonth, setYearEndMonth] = useState(6);

  const { firstYear, comparativeYear } = getIfrs18Years(yearEndMonth);

  return (
    <>
      <h1>Your dates</h1>
      <p className="lead">
        Pick the month your financial year ends. The page shows your first IFRS 18 year and the
        comparative year you will need to restate.
      </p>

      <div className="field">
        <label htmlFor="year-end">Financial year-end month</label>
        <select
          id="year-end"
          value={yearEndMonth}
          onChange={(event) => setYearEndMonth(Number(event.target.value))}
        >
          {MONTHS.map((month, index) => (
            <option key={month} value={index + 1}>
              {month}
            </option>
          ))}
        </select>
      </div>

      <div className="card-grid" aria-live="polite">
        <section className="card">
          <p className="card-label">Your first IFRS 18 year</p>
          <p className="card-value">
            {formatDate(firstYear.start)} to {formatDate(firstYear.end)}
          </p>
          <p>
            Your first annual financial statements under IFRS 18 are for the year ending{" "}
            <strong>{formatDate(firstYear.end)}</strong>. Interim financial statements in this year
            also follow IFRS 18.
          </p>
        </section>

        <section className="card">
          <p className="card-label">Comparative year to restate</p>
          <p className="card-value">
            {formatDate(comparativeYear.start)} to {formatDate(comparativeYear.end)}
          </p>
          <p>
            IFRS 18 is applied retrospectively, in line with IAS 8, so the comparative figures for
            this year are restated and shown under IFRS 18.
          </p>
        </section>
      </div>

      <h2>How this is worked out</h2>
      <p>
        IFRS 18 applies to annual reporting periods beginning on or after 1 January 2027, so your
        first IFRS 18 year is the first financial year that starts on or after that date. It is
        applied retrospectively, so the prior year is restated.
      </p>
      <Source sources={[SOURCES.standardPage, SOURCES.projectSummary]} detail="Project Summary page 15" />
      <p className="note">
        Earlier application is permitted, so a company may choose to start sooner. This page
        assumes a 12-month year that ends on the last day of the month; it does not cover 52/53-week
        years, or a first year that is longer or shorter than 12 months.
      </p>
    </>
  );
}
