# AdSense submission review — 28 November 2026

Scope: content and calculation repairs for MyCalcTools, MyCalendarTools and Wheel Name Picker. Preserve existing styling, colours, fonts, tool controls and published routes.

## Findings and repairs

- Replaced repeated calculator template panels with instructions tied to the real inputs, specific use cases and stated limitations. Added numerical examples rather than keyword or word-count padding.
- Expanded homepage guidance with concrete household, classroom and planning examples. Kept substantive guidance on the tools themselves rather than adding a generic blog.
- Corrected unsupported features in descriptions: child percentiles, egg altitude adjustment, scientific degree controls, freelance tax calculation and screen-time history.
- Added official 2026–27 local school dates for NYC, Hampshire and Toronto, with scope, source links and verification date. No invented national school calendar.
- Fixed tested mathematical defects: zero-interest loans, zero-return projections, equivalent air-fryer temperatures, month-end age and interval remainders, UTC/local weekday mixing, child invalid input, debt-capped HELP amounts and updated US/UK tax/marketplace fee scenarios.
- Corrected wheel storage wording and the pointer-to-winner geometry. Escaped entered names so punctuation/markup is displayed as text. Bounded random-number output requests.
- Added a solar unit diagram while retaining existing substantive diagrams. Label associations were added without changing controls or stylesheet rules.

## Verification evidence

All 140 local HTML/extensionless page documents parsed, including 229 inline scripts and their JSON-LD. Compared with the starting main branches: all 70 existing style blocks, all external stylesheets and all 369 controls with IDs remain unchanged. Existing routes, tool cards, publisher ID and ads.txt were retained.

MyCalcTools: numerical regression tests and existing 55-tool/page integrity checks. Calendar: content, indexing, school-calendar, days-between and month-end checks. Wheel: served-content, indexing, canonical, schema/footer and pointer geometry checks. Selected date arithmetic also exercised in western and Australian timezones.

These checks do not establish that every possible input, future date or individual financial/medical circumstance is supported. Estimates remain labelled with their actual assumptions. The Australian Medicare calculation is simplified; tax tools are not complete payroll or tax-return engines.

## Submission gate

Do not present a technical pass as Google approval. A local custom cookie banner does not demonstrate Google-certified CMP configuration. The AdSense account’s Privacy & Messaging settings, current rejection details and review status still require account verification. Personalised advertising for EEA, UK and Swiss users requires the applicable Google-certified CMP/TCF setup.

Verify the deployed commit and representative live results before claiming publication complete. The live crawl and deployment evidence will be reported with the change handoff. No AdSense review request was submitted by this repair.

## Primary references

- https://support.google.com/adsense/answer/7299563
- https://support.google.com/adsense/answer/10502938
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://support.google.com/adsense/answer/13554116
- https://www.ato.gov.au/tax-rates-and-codes/study-and-training-loan-minimum-repayment-income-and-rates
- https://www.irs.gov/publications/p505
- https://www.gov.uk/income-tax-rates
- https://gumroad.com/help/article/66-gumroads-fees
- https://www.etsy.com/legal/fees/
- https://www.etsy.com/legal/etsy-payments
- https://www.schools.nyc.gov/calendar/2026-2027-school-year-calendar
- https://www.hants.gov.uk/educationandlearning/schoolholidays
- https://www.tdsb.on.ca/Portals/0/docs/2026-27%20TDSB%20School%20Year%20Calendar%20Key%20Dates.pdf
