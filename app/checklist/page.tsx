"use client"; // runs in the browser so ticks can be saved on this device

import { useEffect, useState } from "react";
import Source from "@/components/Source";
import { SOURCES, type SourceInfo } from "@/lib/sources";

// The name under which ticks are saved in this browser (never sent anywhere).
const STORAGE_KEY = "ifrs18-checklist-ticks";

// CHECKLIST PAGE: eight transition tasks. To change a task, edit its "text".
// Keep each "id" unchanged, or saved ticks for that task will be lost.
const TASKS: { id: string; text: string; sources: SourceInfo[]; detail?: string }[] = [
  {
    id: "dates",
    text: "Confirm your first IFRS 18 year and the comparative year to restate (see the Your dates page).",
    sources: [SOURCES.standardPage, SOURCES.projectSummary],
    detail: "Project Summary page 15",
  },
  {
    id: "categories",
    text: "Map every income statement line to one of the five categories: operating, investing, financing, income taxes or discontinued operations.",
    sources: [SOURCES.projectSummary],
    detail: "pages 5–7",
  },
  {
    id: "main-business",
    text: "Decide whether investing in assets or providing financing to customers is a main business activity, as this changes what goes in operating.",
    sources: [SOURCES.projectSummary],
    detail: "page 8",
  },
  {
    id: "find-mpms",
    text: "List the subtotals you use in press releases, investor presentations and management commentary to find your management-defined performance measures (MPMs).",
    sources: [SOURCES.projectSummary],
    detail: "page 10",
  },
  {
    id: "mpm-note",
    text: "Draft the single MPM note, including reconciliations with the income tax and non-controlling interest effect of each item.",
    sources: [SOURCES.projectSummary],
    detail: "page 11",
  },
  {
    id: "expenses",
    text: "Review how operating expenses are presented (nature, function or a mix). If by function, gather depreciation, amortisation, employee benefits, impairment and inventory write-downs for each line.",
    sources: [SOURCES.projectSummary],
    detail: "page 13",
  },
  {
    id: "cash-flows",
    text: "Update the cash flow statement: start the indirect method from operating profit and reclassify interest and dividends.",
    sources: [SOURCES.projectSummary],
    detail: "page 14",
  },
  {
    id: "restate",
    text: "Plan the restatement of the comparative year and the interim reports in your first IFRS 18 year.",
    sources: [SOURCES.projectSummary],
    detail: "page 15",
  },
];

export default function ChecklistPage() {
  // The ids of ticked tasks
  const [ticked, setTicked] = useState<string[]>([]);
  // Becomes true once saved ticks have been read, so we don't overwrite them with an empty list
  const [loaded, setLoaded] = useState(false);

  // When the page opens: read any saved ticks from this browser.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage once on load
          setTicked(parsed.filter((id): id is string => typeof id === "string"));
        }
      }
    } catch {
      // If saved data can't be read, just start with nothing ticked.
    }
    setLoaded(true);
  }, []);

  // Whenever the ticks change: save them in this browser.
  useEffect(() => {
    if (loaded) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ticked));
    }
  }, [ticked, loaded]);

  function toggle(id: string) {
    setTicked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const doneCount = TASKS.filter((task) => ticked.includes(task.id)).length;

  return (
    <>
      <h1>Transition checklist</h1>
      <p className="lead">
        Eight tasks to prepare for IFRS 18. Tick each one when it is done.
      </p>
      <p className="note">
        Your ticks are saved only in this browser on this device. Nothing is sent anywhere.
      </p>

      <p className="progress" aria-live="polite">
        {doneCount} of {TASKS.length} tasks done
      </p>

      <ul className="task-list">
        {TASKS.map((task) => {
          const isDone = ticked.includes(task.id);
          return (
            <li key={task.id} className={isDone ? "task done" : "task"}>
              <label>
                <input type="checkbox" checked={isDone} onChange={() => toggle(task.id)} />
                <span className="task-text">{task.text}</span>
              </label>
              <Source sources={task.sources} detail={task.detail} />
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={() => setTicked([])}>
        Clear all ticks
      </button>
    </>
  );
}
