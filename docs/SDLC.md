# Farmeasy software development life cycle

This record connects the 24-step product plan with the executable software. Each increment starts with a user decision, defines an observable outcome, and closes only when the relevant checks pass. The three presentations stay with the academic team.

## 1. Planning and feasibility · steps 01–06

The prototype supports one operator demonstrating both farmer and manager roles on one device. It uses synthetic records and local storage. It has no server, identity verification, legal contract or payment channel. A feasible lot must preserve the grower's declared floor and the kitchen's delivered ceiling. A forecast is advisory. The experiment compares allocation timing, not farmer welfare.

## 2. Requirements and design · steps 07–11

| ID | Acceptance example | Implementation | Verification |
|---|---|---|---|
| R01 | 4,000 diners at 125 g require 500 kg before deductions | plan, draft | browser, Meal planner |
| R02 | Floor ₹24 and ₹2 freight give ₹26 gross at a ₹30 cap. At ₹25 there is a ₹1 gap | price, quote | core and browser, Price lab |
| R03 | Ignore case and excess spaces. Reject mismatched grade, area, late or expired produce | key, timing, match | core |
| R04 | A 500 kg hold blocks a duplicate and expires only at its deadline | propose, left, expireHolds | core |
| R05 | A changed price invalidates an earlier acceptance. A cancellation requires the other role | act, revision and cancel fields | core and browser reload |
| R06 | If 300 kg of 500 kg are harvested, reopen 200 kg. A 600 kg harvest exposes 100 kg | act, experiment | core and scenario grid |
| R07 | Rejecting 100 kg of a dispatched 500 kg reopens demand without relisting rejected produce | received | core and browser |
| R08 | Receipt of 290 kg with 270 used and 5 discarded leaves 15 kg | act, records | browser, Ledger |
| R09 | A missing history falls back to portions. Compare model error with a weekday baseline | forecast, predict, stress | core and browser |
| R10 | Changing role exposes the correct actions and saved offers survive a reload | chooseRole, save, render | Chromium at 360 and 1366 px |

### State model

An offer holds both quantities. The manager can accept, decline or counter once. A counter requires farmer approval. A confirmed order progresses through planned, growing, harvested, dispatched, received and completed. Releasing a hold restores capacity. Harvest correction adjusts the affected lot only. Receipt rejection removes unusable weight. A completed order retains its consumed allocation.

### Design constraints

Track whole kg, integer paise and ISO calendar dates. Store one versioned dataset per browser profile. Count non-released commitments once on each side. Retain the agreed price on the original portion. A revision mismatch must fail without changing state. A browser cannot guarantee concurrency across independent devices.

## 3. Implementation · steps 13–15

The production entry is index.html. Keep static markup, calculation functions and event handlers independently testable. The regression calculation uses attendance in hundreds. Benchmarks use synthetic data. Formula or fixture changes require regeneration of [the experiment record](experiments.md) and reconciliation of the academic results before release.

## 4. Verification · steps 17–18

Run node tests/core.mjs and the Playwright journey in tests/browser.mjs as described in the README. The GitHub workflow retains screenshots. Run [51059614339](https://github.com/nandhakumar-kb/farmeasy/actions/runs/51059614339) passed against 7bb3bb9. The first runner used an incompatible Ubuntu version. Pinning Ubuntu 24.04 uncovered a separate defect where the DOM role attribute shadowed the application role. The dedicated chooseRole handler resolved it. The Make offer step guards that regression.

## 5. Release · steps 20–24

Keep private academic information outside GitHub. Verify the exact candidate commit, its Actions result, the experiment tables and the absence of production secrets. Publish only the static entry point to Vercel. Confirm ready state, production alias and the served Farmeasy title. Run the demo on synthetic records before inviting users. A green CI run does not confirm real-world accuracy.

## 6. Maintenance and change control

For each defect record the requirement ID, browser, minimal synthetic fixture, expected and observed results, severity and commit. Add a failing regression case before fixing it. Block release on duplicate allocation, price-limit violations, unapproved term changes or exposure of private data. For a failed release restore the last verified Vercel deployment, recheck the alias and document the regression. Before a storage schema change, test old records in a separate profile and include an explicit migration or a new key. Never reset user data to recover a release.

Outstanding validation includes real farmer and manager usability, full Tamil review, comparable market quotes, multiple-device coordination and contractual terms. Maintain the local-demo warning until the product scope changes.