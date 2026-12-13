import Link from "next/link";
import Source from "@/components/Source";
import { SOURCES } from "@/lib/sources";

// HOME PAGE: what IFRS 18 is, plus four key facts.
export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new IFRS
        Accounting Standard on how companies present and disclose information in their financial
        statements. Its focus is the statement of profit or loss.
      </p>
      <p>
        It does not change how you measure profit. It changes how you present and disclose it:
        new categories and subtotals in the income statement, disclosure of
        management-defined performance measures, and clearer rules for grouping information.
      </p>
      <Source sources={[SOURCES.projectSummary]} detail="page 2" />

      <h2>Four key facts</h2>
      <div className="card-grid">
        <section className="card">
          <p className="card-label">Issued</p>
          <p className="card-value">April 2024</p>
          <p>Issued by the International Accounting Standards Board (IASB).</p>
          <Source sources={[SOURCES.standardPage]} />
        </section>

        <section className="card">
          <p className="card-label">Effective date</p>
          <p className="card-value">1 January 2027</p>
          <p>
            For annual reporting periods beginning on or after 1 January 2027. Earlier application
            is permitted.
          </p>
          <Source sources={[SOURCES.standardPage, SOURCES.projectPage]} />
        </section>

        <section className="card">
          <p className="card-label">What it replaces</p>
          <p className="card-value">IAS 1</p>
          <p>
            It replaces IAS 1 <em>Presentation of Financial Statements</em>. Unchanged IAS 1
            requirements have moved into IFRS 18 and other standards (IAS 8 and IFRS 7).
          </p>
          <Source sources={[SOURCES.standardPage]} />
        </section>

        <section className="card">
          <p className="card-label">How it is applied</p>
          <p className="card-value">Retrospectively</p>
          <p>
            Comparative information for the prior year is restated, in line with IAS 8. The new
            requirements also apply to interim financial statements in the first year.
          </p>
          <Source sources={[SOURCES.projectSummary]} detail="page 15" />
        </section>
      </div>

      <h2>Next steps</h2>
      <ul>
        <li>
          Read the <Link href="/what-changes">five main changes</Link>.
        </li>
        <li>
          Work out <Link href="/your-dates">your first IFRS 18 year</Link> from your year-end.
        </li>
        <li>
          Track your progress with the <Link href="/checklist">transition checklist</Link>.
        </li>
      </ul>
    </>
  );
}
