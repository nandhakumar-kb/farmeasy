# Farmeasy

A plant-to-plate decision support prototype for growers and institutional kitchens. Use the two demo roles in a single browser profile. All seeded people, costs, farms, dates and quantities are illustrative.

## Run locally

Download this repository and open index.html in a current browser. For reliable local storage, run `python -m http.server 4173 --bind 127.0.0.1` in the project directory and visit http://127.0.0.1:4173. No application dependencies or secrets are required. For static hosting, publish index.html as the root entry point with no build command.

## Five-minute demonstration

1. Start in Manager. Open Meal planner and calculate 4,000 portions at 125 g. The seeded campus request already represents this 500 kg example. Avoid publishing a duplicate.
2. In Price lab, compare the ₹30 delivered ceiling with ₹25. The lower ceiling leaves a ₹1/kg gap after freight.
3. Switch to Farmer. Open Matches and offer 500 kg from Marudham Farm to Campus kitchen at ₹26/kg. A pending offer holds capacity for 24 hours. The next app check releases expired holds.
4. In Manager → Orders, accept or counter. As Farmer, plan and start growing. Record a 300 kg harvest. The kitchen now needs 200 kg. Match River Farm and approve the new commitment. Total delivered commitment is ₹14,050.
5. Dispatch and switch to Manager to receive. Record any rejection with a reason. Rejected weight reopens demand and stays off the market. Record use and discard to calculate stored kg. Check Ledger.
6. Export a JSON snapshot before resetting. Repeat with 600 kg to see 100 kg available to Garden canteen. A reset replaces the current local demonstration.

## Decision rules

The price floor is the larger of the declared minimum and production plus packing plus minimum profit. The upper limit is the buyer's delivered ceiling less freight. The midpoint is rounded down to one paisa. The price lab can show a manually sourced reference in ₹/quintal. A midpoint does not establish fairness. Freight is per kg. No fixed-trip optimizer or live prices are included.

Existing bookings use integer kg and paise. Each harvest entry concerns the individual commitment. The area, grade, date and shelf-life checks assume accurate input. Growing time is an optional farmer estimate. The help panel uses predefined messages. The regression uses hundreds of diners and recorded kg. Predictions require human review.

## Reproducibility

Run `node tests/core.mjs` with Node 22. The Research view also runs 50 core assertions and shows the 24 allocation cases, 15 price scenarios and the forecast stress study. The tests in tests/browser.mjs use local Chromium with Playwright. Install with `npm install --no-save playwright@1.56.1` and `npx playwright install chromium`, start the local server above and run `node tests/browser.mjs`. The CI workflow runs both suites and retains browser screenshots as build artifacts.

## Scope

Static, single-browser simulation with role switching. No identity verification, cross-device synchronization, payment, crop insurance or contractual enforcement. Use only synthetic information. English is the principal UI language with Tamil labels for selected actions. The experiments measure allocation and forecast errors, not farmer welfare, actual delivery rates or food waste reduction. See [the experiment record](docs/experiments.md).