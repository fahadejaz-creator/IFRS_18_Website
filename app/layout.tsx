import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css"; // all colours and styles live in this one file

// The title shown in the browser tab and in search results
export const metadata: Metadata = {
  title: "IFRS 18 Ready — moving from IAS 1 to IFRS 18",
  description:
    "A practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// Makes the site fit the width of a phone screen
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// The frame around every page: header at the top, footer at the bottom
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
          <div className="container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
