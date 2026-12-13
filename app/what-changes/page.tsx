import type { Metadata } from "next";
import Source from "@/components/Source";
import { SOURCES } from "@/lib/sources";

export const metadata: Metadata = {
  title: "What changes — IFRS 18 Ready",
};

// WHAT CHANGES PAGE: the five main changes, in plain words.
// To edit a change, edit its "title" or "text" below.
const CHANGES = [
  {
    title: "Five categories in the income statement",
    text: [
      "Every item of income and expense is put in one of five categories: operating, investing, financing, income taxes or discontinued operations.",
      "Operating is the default category: anything not in the other four goes there, including unusual or volatile items.",
      "Companies that invest or lend as a main business activity, such as banks and insurers, put some of those items in operating instead.",
    ],
    sources: [SOURCES.projectSummary],
    detail: "pages 5–8",
  },
  {
    title: "Two new required subtotals",
    text: [
      "The statement of profit or loss must show two defined subtotals: operating profit, and profit before financing and income taxes.",
      "This gives every company the same basic structure and makes companies easier to compare. It does not change how profit is measured.",
    ],
    sources: [SOURCES.standardPage, SOURCES.projectSummary],
    detail: "Project Summary page 4",
  },
  {
    title: "Disclosure of management-defined performance measures (MPMs)",
    text: [
      "MPMs are your own subtotals of income and expenses, such as “adjusted profit”, that you use in public communications like press releases, investor presentations or management commentary.",
      "They are disclosed in a single note, with a reconciliation to the most comparable IFRS subtotal, showing the income tax and non-controlling interest effect of each reconciling item.",
      "Measures that are not subtotals of income and expenses, such as free cash flow, are not MPMs.",
    ],
    sources: [SOURCES.projectSummary],
    detail: "pages 9–11",
  },
  {
    title: "Better grouping of information",
    text: [
      "New principles say when to aggregate (combine) and disaggregate (split) items, and whether information belongs in the primary statements or the notes.",
      "Operating expenses are presented by nature, by function, or a mix, whichever gives the most useful summary.",
      "If you present by function, the notes must show depreciation, amortisation, employee benefits, impairment losses and inventory write-downs in each operating line item.",
    ],
    sources: [SOURCES.projectSummary, SOURCES.onePage],
    detail: "Project Summary page 13",
  },
  {
    title: "Limited changes to the statement of cash flows",
    text: [
      "Under the indirect method, cash flows from operating activities must start from operating profit.",
      "For most companies, interest and dividends paid generally go in financing activities, and interest and dividends received generally go in investing activities, removing the old choices.",
    ],
    sources: [SOURCES.projectSummary],
    detail: "page 14",
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="lead">
        IFRS 18 has five main changes from IAS 1. Most of the change is in the statement of profit
        or loss. The balance sheet and the statement of changes in equity have minimal changes.
      </p>
      <Source sources={[SOURCES.projectSummary]} detail="page 3" />

      <ol className="change-list">
        {CHANGES.map((change, index) => (
          <li key={change.title} className="card">
            <h2 className="change-title">
              <span className="change-number">{index + 1}</span>
              {change.title}
            </h2>
            {change.text.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <Source sources={change.sources} detail={change.detail} />
          </li>
        ))}
      </ol>
    </>
  );
}
