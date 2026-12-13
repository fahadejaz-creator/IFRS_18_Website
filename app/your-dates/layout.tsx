import type { Metadata } from "next";

// Sets the browser-tab title for the Your dates page.
export const metadata: Metadata = {
  title: "Your dates — IFRS 18 Ready",
};

export default function YourDatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
