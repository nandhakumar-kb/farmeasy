# Farmeasy experiment record

All results below come from deterministic demonstrations. There are no human subjects or real transactions in these runs. Results are rounded for display. Run the Research view in index.html to reproduce the tables.

## Allocation timing

A attempts the primary supplier. B can split the original request. C can also repair a harvest shortfall or route only an excess to a second buyer. Each request is 500 kg, with a 200 kg backup farm and a 100 kg conditional outlet. The cost column aggregates both buyers. No completed receipts are inferred. See experiment().

| Initial kg | Actual kg | Cap ₹/kg | Policy | Primary kg | Secondary kg | Total ₹ |
| --- | --- | --- | --- | --- | --- | --- |
| 300 | 300 | 25 | A | 0 | 0 | 0 |
| 300 | 300 | 25 | B | 0 | 0 | 0 |
| 300 | 300 | 25 | C | 0 | 0 | 0 |
| 300 | 300 | 30 | A | 300 | 0 | 8400 |
| 300 | 300 | 30 | B | 500 | 0 | 14050 |
| 300 | 300 | 30 | C | 500 | 0 | 14050 |
| 500 | 300 | 25 | A | 0 | 0 | 0 |
| 500 | 300 | 25 | B | 0 | 0 | 0 |
| 500 | 300 | 25 | C | 0 | 0 | 0 |
| 500 | 300 | 30 | A | 300 | 0 | 8400 |
| 500 | 300 | 30 | B | 300 | 0 | 8400 |
| 500 | 300 | 30 | C | 500 | 0 | 14050 |
| 500 | 500 | 25 | A | 0 | 0 | 0 |
| 500 | 500 | 25 | B | 0 | 0 | 0 |
| 500 | 500 | 25 | C | 0 | 0 | 0 |
| 500 | 500 | 30 | A | 500 | 0 | 14000 |
| 500 | 500 | 30 | B | 500 | 0 | 14000 |
| 500 | 500 | 30 | C | 500 | 0 | 14000 |
| 500 | 600 | 25 | A | 0 | 0 | 0 |
| 500 | 600 | 25 | B | 0 | 0 | 0 |
| 500 | 600 | 25 | C | 0 | 0 | 0 |
| 500 | 600 | 30 | A | 500 | 0 | 14000 |
| 500 | 600 | 30 | B | 500 | 0 | 14000 |
| 500 | 600 | 30 | C | 500 | 100 | 16850 |

Across all price settings the allocations are 40%, 45% and 50% of primary demand. Restricting to feasible price settings yields 80%, 90% and 100%. This deliberately balanced set of edge cases cannot estimate field effectiveness.

## Price sensitivity

The synthetic supplier requests a ₹24/kg minimum including production, packing and profit. Each case prices a 500 kg order. Only 12 combinations permit an agreement. The remaining three have a gap. Blank economic outcomes are infeasible sales, not zero-profit transactions. See termsStudy().

| Cap ₹/kg | Freight ₹/kg | Gap ₹/kg | Gross ₹/kg | Farmer profit ₹ | Buyer total ₹ |
| --- | --- | --- | --- | --- | --- |
| 25 | 1 | 0 | 24 | 2000 | 12500 |
| 25 | 2 | 1 | infeasible | infeasible | infeasible |
| 25 | 4 | 3 | infeasible | infeasible | infeasible |
| 26 | 1 | 0 | 24.5 | 2250 | 12750 |
| 26 | 2 | 0 | 24 | 2000 | 13000 |
| 26 | 4 | 2 | infeasible | infeasible | infeasible |
| 28 | 1 | 0 | 25.5 | 2750 | 13250 |
| 28 | 2 | 0 | 25 | 2500 | 13500 |
| 28 | 4 | 0 | 24 | 2000 | 14000 |
| 30 | 1 | 0 | 26.5 | 3250 | 13750 |
| 30 | 2 | 0 | 26 | 3000 | 14000 |
| 30 | 4 | 0 | 25 | 2500 | 14500 |
| 32 | 1 | 0 | 27.5 | 3750 | 14250 |
| 32 | 2 | 0 | 27 | 3500 | 14500 |
| 32 | 4 | 0 | 26 | 3000 | 15000 |

## Forecast sensitivity

Daily expected attendance in hundreds is 30 + (7i mod 11) + (i mod 7). Demand in kg is 4 + 1.25 times that input plus 0.5 times (((13i + j) mod 9) − 4). Day i ranges from 0 to 83. For each phase j from 0 through 8, fit the first 56 days and add a fixed shift only to the 28 held-out targets. The weekday average and the ridge estimator share the same data. The second criterion doubles the penalty for underestimation. See stress().

| Shift kg | Weekday MAE | Ridge MAE | Weekday weighted loss | Ridge weighted loss |
| --- | --- | --- | --- | --- |
| -12 | 11.576 | 11.999 | 11.576 | 11.999 |
| -6 | 5.916 | 5.999 | 6.086 | 5.999 |
| 0 | 3.663 | 1.136 | 5.707 | 1.704 |
| 6 | 6.617 | 6.001 | 13.138 | 12.001 |
| 12 | 12.424 | 12.001 | 24.848 | 24.001 |

The synthetic linear generator favours the regression under stable conditions. The negative shifts illustrate why kitchen managers should retain a manual fallback. The nine phases are dependent and should not be treated as independent institutions.

## Field validation plan

With permission, collect non-identifying records of planned and actual diner counts, menu changes, farm costs, dated comparable quotes, accepted kg, measured discard, retained inventory and rush orders. Predefine the evaluation window and thresholds. Compare each method with the kitchen's existing procurement plan under matched grades, dates and delivered costs. Keep private transaction data outside this repository.