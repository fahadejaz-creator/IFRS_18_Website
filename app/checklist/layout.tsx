import type { Metadata } from "next";

// Sets the browser-tab title for the Checklist page.
export const metadata: Metadata = {
  title: "Checklist — IFRS 18 Ready",
};

export default function ChecklistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
