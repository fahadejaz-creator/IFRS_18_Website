# IFRS 18 Ready

A small practice website to help a finance team in Pakistan prepare for the move from **IAS 1** to **IFRS 18 Presentation and Disclosure in Financial Statements**.

> This is a practice site for learning only. It is not professional advice.

## What is on the site

| Page | What it does |
| --- | --- |
| **Home** | What IFRS 18 is, with four key facts: when it was issued, when it takes effect, what it replaces and how it is applied. |
| **What changes** | The five main changes, each in two or three plain sentences. |
| **Your dates** | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** | Eight transition tasks you can tick, with a count of tasks done. |

There is no database, no sign-in and no secret keys. Nothing is sent anywhere. Checklist ticks are saved only in your own browser (its "local storage"), so they stay on that device and that browser only.

## How to run it on your computer

1. Install **Node.js** (the "LTS" version) from https://nodejs.org.
2. Open a terminal (PowerShell on Windows) in this folder.
3. Install the packages the site needs (only needed the first time):
   ```
   npm install
   ```
4. Start the site:
   ```
   npm run dev
   ```
5. Open http://localhost:3000 in your browser. Press `Ctrl + C` in the terminal to stop it.

Other commands:

- `npm run lint` checks the code for common mistakes.
- `npm run build` builds the finished site (Vercel runs this when you publish).

## How to change the colours

Every colour is set in **one place**: the top of `app/globals.css`.

```css
:root {
  --brand: #1e3a8a;            /* main colour: header, buttons, headings */
  --on-brand: #ffffff;         /* text placed on top of the main colour */
  ...
}
```

The site is dark blue and white. Change a value, for example `--brand: #14532d;` for dark green, and save the file. The whole site updates. Colours are written as hex codes; any online "colour picker" will give you one. Keep text readable: dark text on light backgrounds, and white text on a dark `--brand`.

## How to change the text

- Home page: `app/page.tsx`
- What changes: `app/what-changes/page.tsx`
- Your dates: `app/your-dates/page.tsx` (the date rule is in `lib/dates.ts`)
- Checklist: `app/checklist/page.tsx`
- Menu and footer: `components/Header.tsx` and `components/Footer.tsx`
- Source links: `lib/sources.ts`

## Publishing on Vercel (free)

1. Commit and push this folder to GitHub (for example with GitHub Desktop).
2. Sign in at https://vercel.com with your GitHub account and choose **Add New → Project**.
3. Pick this repository. Vercel detects Next.js by itself. Leave the settings as they are and click **Deploy**.
4. Each later push to GitHub updates the site automatically.

## Where the facts come from

Every fact comes from the IFRS Foundation's own website, and each page shows the source under each fact.

| Fact | Source |
| --- | --- |
| Issued in April 2024 | [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/) |
| Effective for annual periods beginning on or after 1 January 2027, earlier application permitted | [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/); [Primary Financial Statements project page](https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/) |
| Replaces IAS 1; some IAS 1 paragraphs moved to IAS 8 and IFRS 7 | [IFRS 18 standard page](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/) |
| Applied retrospectively, prior-year comparatives restated under IAS 8; applies to interim statements in the first year | [IFRS 18 Project Summary, page 15](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf) |
| Does not change measurement; focus on profit or loss (Home intro) | Project Summary, page 2 |
| Five categories; operating is the default; banks and insurers | Project Summary, pages 5–8 |
| Two new subtotals | IFRS 18 standard page; Project Summary, page 4 |
| MPMs: definition, single note, reconciliation with tax and NCI effects | Project Summary, pages 9–11 |
| Grouping, nature/function, specified expenses by nature | Project Summary, page 13; [IFRS 18 on one page](https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf) |
| Statement of cash flows changes (IAS 7) | Project Summary, page 14 |
| Which statements change most | Project Summary, page 3 |

Note: the Project Summary is prepared by IFRS Foundation staff and says it is not authoritative. The full text of IFRS 18 is only available to IFRS Digital subscribers and was not used.
