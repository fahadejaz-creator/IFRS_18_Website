// The IFRS Foundation pages that every fact on this site comes from.
// If a link changes, update it here and every page picks it up.

export type SourceInfo = {
  name: string;
  url: string;
};

export const SOURCES = {
  // The IFRS 18 page in the list of issued standards
  standardPage: {
    name: "IFRS Foundation — IFRS 18 standard page",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  // The completed project page for Primary Financial Statements
  projectPage: {
    name: "IFRS Foundation — Primary Financial Statements project page",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
  // The IFRS 18 Project Summary (PDF, April 2024)
  projectSummary: {
    name: "IFRS Foundation — IFRS 18 Project Summary (PDF, April 2024)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  // "IFRS 18 on one page" (PDF, April 2024)
  onePage: {
    name: "IFRS Foundation — IFRS 18 on one page (PDF, April 2024)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf",
  },
} satisfies Record<string, SourceInfo>;
