export const caseMemo = `
# Case Memo: Whitmore Structured Credit Opportunities Fund II, L.P.

**To:** Investment Committee
**From:** Joint Venture (Harsh Goel, Swastik Paul, Shreya Sarfar)
**Date:** January 12, 2026
**Subject:** Q4 2025 Performance, Risk, and Recon Review – Structured Debt & Derivatives Sleeve

---

## PART 1 — EXECUTIVE SUMMARY

### A. Investment Conclusion
**Mixed / Under Pressure.** 
While the underlying assets are generating substantial gross revenue, the sleeve's financial performance is being severely eroded by structural financing costs, inefficient hedges, and recognition-timing gaps. The portfolio requires **corrective action** to resolve a covenant breach and fix critical hedging errors. 

### B. Financial Performance
* **Total Revenue (FY 2025):** $32.5M
* **Total Direct Costs:** -$37.5M (Interest, Fees, Leases)
* **Net Income:** -$5.0M
* **Net Yield (Before Fund-Level Leverage):** 5.74%
* **Net Yield (Fully Loaded):** -1.19%
* **ROE:** -1.31%
* **Asset Coverage:** 1.67x (Limit 1.55x; Compliant)

*Interpretation:* The unlevered yield of 5.74% indicates the underlying assets are performing reasonably well. However, the cost of the Greystone revolver and Ironbridge term loan, combined with swap costs and operating expenses, completely wipes out the yield, resulting in a negative ROE. 

### C. Top 5 Findings
1. **Critical Hedging Error (GBP FX):** The GBP/USD forward (WTM-FX-0044) was executed in the wrong direction (buying GBP instead of selling GBP). This doubled the fund's exposure to GBP depreciation instead of hedging the Thornbury £28M loan.
2. **Covenant Breach Risk:** Aggregate exposure to Orion Studios exceeds the 12.5% concentration limit if the mezzanine tranche is held at par ($54.75M net exposure vs. $48.1M limit). 
3. **Significant Cash vs. Recognition Gap:** Recognition-timing risk is elevated at 51.2%. The fund accrued $1.85M in PIK interest and $640k in delinquent interest, inflating recognized income relative to actual cash generated.
4. **Basis Risk on Interest Rate Swap:** The $250M IRS has a 14.7bps persistent basis drag against the revolver due to differing post-LIBOR Credit Spread Adjustments (26.161bps on swap vs. 11.448bps on loan).
5. **Content Lease Classification:** The $1.8M annual content library lease is being treated as operating expense by Fund Accounting, distorting the reported yield of the credit sleeve versus the entertainment sleeve.

### D. Top 5 Risks
1. **Market/Hedging Risk (High):** Unhedged and improperly hedged FX exposures (GBP wrong direction, JPY under-hedged).
2. **Compliance Risk (High):** Orion concentration limit breach requiring agent waiver.
3. **Credit Risk (Medium):** Emberlight's consecutive PIK elections (approaching penalty step-up) and Orion's restructuring.
4. **Operational Risk (Medium):** Conflicting records across servicers (e.g., Timberline prepayment not reflected in Servicer Alpha tape).
5. **Liquidity Risk (Low):** Undrawn capital remains adequate, but operating cash is heavily reliant on LP calls due to negative net yield.

### E. Immediate Actions
1. **Unwind and Reverse the GBP FX Forward:** Immediately close the long GBP forward and enter a short GBP forward to properly hedge the Thornbury loan.
2. **Formalize Orion Mezzanine Mark:** Work with Fund Accounting to formally write down the Orion mezzanine loan to recovery value (42.25%) and apply the CDS offset to cure the concentration covenant.
3. **Re-size JPY FX Forward:** Increase the JPY forward notional by ¥337.8M to match the newly reset loan principal.
4. **Correct Servicer Tapes:** Instruct Servicer Alpha to reflect the $4.5M Timberline prepayment and adjust Q4 accruals.
5. **Reconcile CDS Settlement:** Book the $14.4M CDS cash settlement as a realized gain (protection buyer) and clear the unclassified ledger entry.

---

## PART 2 — CASE AND PORTFOLIO OVERVIEW

**Fund Structure:** Whitmore Structured Credit Opportunities Fund II, L.P. is a levered fund vehicle employing a leased-asset investment model.
**Investment Strategy:** Generating yield through direct lending (senior/mezzanine) to entertainment obligors, supplemented by options/derivatives for yield enhancement and hedging, and content sub-licensing.

**Portfolio Architecture:**
* **Loan Book:** 12 active loans, ranging from senior secured to mezzanine and revolvers. Major exposures include Orion Studios, Lumivue Streaming, and Timberline Music Rights.
* **Derivatives:** 
  * $250M Interest Rate Swap (hedging debt cost)
  * CDS protection bought (Orion, Lumivue) and sold (Timberline Entertainment)
  * FX Forwards (GBP, JPY, EUR)
  * Listed and OTC options (ORNX, LMVU, EMBL, FRGF, SLRA)
* **Leased Assets:** $450k/qtr content library lease generating streaming/sync royalties, plus standard office/IT leases.
* **Financing:** $300M Greystone Revolver ($32M+ drawn across facilities) and $200M Ironbridge Term Loan.
* **Equity / NAV:** Estimated $385M Total NAV. Total LP Commitments $500M ($421.8M net called).

---

## PART 3 — DATA RECONCILIATION AND ADJUSTMENTS

| Issue | Raw Data | Adjustment | Financial Impact | Why It Matters |
| :--- | :--- | :--- | :--- | :--- |
| **Timberline Prepayment** | Alpha tape shows $35M balance | Adjusted to $30.5M | Reduces Q4 accrued interest by ~$10k | Overstates assets and recognized income. |
| **Orion CDS Settlement** | Unclassified $14.4M cash in | Recognized as realized gain against mezz write-down | Neutralizes the economic loss on the mezz loan | Resolves the open accounting item; confirms the hedge worked. |
| **Orion Mezzanine Accrual** | Q4 coupon ($640k) accrued | Reversed the accrual | Reduces net income by $640k | The RSA specifies accrued interest will not be paid; recognizing it inflates revenue. |
| **GBP FX Hedge Direction** | Bought £22.4M forward | Marked as an active speculative loss rather than a hedge | Loss of $2.27M realized | The trade increased exposure instead of hedging it. |
| **JPY Loan Reset** | Beta tape shows ¥2.4B | Adjusted to ¥2.737B | Unhedged exposure of ¥337.8M | FX forward is undersized by ~$2.15M equivalent. |
| **Content Lease True-up** | Not in ledger | Accrued $537k expense | Reduces Q4 net income | Matches the 12% royalty excess clause in the lease agreement. |

---

## PART 4 — PORTFOLIO PERFORMANCE ANALYSIS

### Revenue Analysis
* **Loan Interest (Cash):** Generates the bulk of revenue but is constrained by PIK toggles (Emberlight) and defaults (Orion).
* **CDS/Options Premium:** Modest income generation (e.g., Timberline CDS sold for 380bps).
* **Content Royalties:** Sub-license revenue of $6.27M significantly outpaced the $1.8M base lease cost, providing excellent margin.

### Cost Analysis
* **Debt Interest:** $200M Ironbridge term loan at 8.25% fixed costs $16.5M annually. The Greystone revolver adds floating rate costs (SOFR + 275).
* **Management Fee:** $3.8M annually (1.5% on $500M / 4 per quarter, adjusted for deployment).
* **Lease Costs:** Real estate and IT are standard. The content library base lease ($1.8M) + true-up ($537k) is the largest operating expense.

---

## PART 5 — RETURN ANALYSIS

* **Net Yield (Pre-Leverage): 5.74%**
  * *Interpretation:* The assets themselves (loans, content royalties) are generating positive returns.
* **Net Yield (Fully Loaded): -1.19%**
  * *Interpretation:* The cost of the $200M term loan + revolver + swap + GP fees completely overwhelms the asset yield. 
  * *Implication:* The fund is negatively levered. The cost of debt is higher than the yield on assets.
* **Debt / Equity: 1.19x**
  * *Interpretation:* The fund is utilizing significant leverage, amplifying the negative spread.
* **Asset Coverage: 1.67x**
  * *Interpretation:* Despite negative cash flow, the asset base remains large enough to satisfy the 1.55x covenant.

---

## PART 6 — RECOGNITION VS CASH ANALYSIS

**Total Recognition-Timing Risk: 51.2%**

| Item | Cash | Recognized | Gap | Reason | Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Emberlight PIK** | $0 | $1.85M | -$1.85M | Elected PIK | Economic & Timing |
| **Orion Mezz Q4** | $0 | $640k | -$640k | Default / RSA | Accounting |
| **CDS Settlement** | $14.4M | $0 (until resolved) | +$14.4M | Ops lag | Timing |
| **Content True-up** | $0 | -$537k | +$537k | Accrual before payment | Timing |

*Implication:* The fund is recognizing income it hasn't received in cash, which masks operating cash flow weakness.

---

## PART 7 — HEDGE EFFECTIVENESS

| Hedge | Exposure | Notional | Net Impact | Effectiveness | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Greystone IRS** | Floating Debt | $250M | Swap lost $3.8M; Debt cost fell | Hedges floating rate risk | **PARTIALLY EFFECTIVE** (Basis drag of 14.7bps) |
| **Orion CDS** | Mezz Loan | $25M | Paid out $14.4M | Perfectly offset Mezz loss | **EFFECTIVE** |
| **GBP FX Fwd** | £28M Loan | £22.4M | Lost $2.27M | Direction was wrong; doubled exposure | **INEFFECTIVE** |
| **JPY FX Fwd** | ¥2.73B Loan | ¥2.4B | Partially offset | Under-hedged due to reset | **PARTIALLY EFFECTIVE** |

---

## PART 8 — COUNTERPARTY RISK

* **Copperfield / Aldgate (Prime Broker):** -$789k net exposure. (Note: These are the same entity post-acquisition; consolidate for limits).
* **Greystone Trust Bank:** $3.8M net exposure on the IRS. Fund owes MTM.
* **Ashford Ridge (CDS):** Positive exposure of $1.39M on the Lumivue CDS (in the money).

*Conclusion:* Counterparty risk is well managed with bilateral CSAs. No critical concentrations.

---

## PART 9 — SINGLE-NAME CONCENTRATION

**Obligor: Orion Studios Holdings LLC**
* Limit: 12.5% of NAV ($48.1M)
* Senior: $45M
* Revolver: $9.75M
* Options: Net ~$225k
* Mezzanine (at Par): $25M → Net = $79.75M
* Less CDS: -$25M → Net = $54.75M **(OVER LIMIT)**
* Mezzanine (at Recovery 42.25%): $10.56M → Net = $40.3M **(UNDER LIMIT)**

*Implication:* The covenant breach is a technical accounting issue. Once the mezzanine is formally marked down per the RSA and CDS cash is netted, the fund returns to compliance.

---

## PART 10 — REVOLVER AND LIQUIDITY ANALYSIS

* **Operating Cash:** ~$41M
* **Undrawn LP Commitments:** $78.2M
* **Undrawn Revolver:** $23.25M
* **Total Liquidity:** ~$142.45M
* **Liquidity Coverage:** Adequate for near-term debt service and lease obligations, but structural negative yield will drain cash over time.

---

## PART 11 — LEASE / CONTENT ECONOMICS

The Timberline catalog lease costs $1.8M base + $537k true-up ($2.33M total). It generated $6.27M in royalties.
* **Net Contribution:** $3.94M
* **Net Margin:** 62.8%
*Implication:* Fund Accounting treats this as OPEX, but the PM is correct that it acts as an alternative capital structure. It is highly accretive.

---

## PART 12 — RISK MATRIX

| Risk | Evidence | Probability | Severity | Mitigation |
| :--- | :--- | :--- | :--- | :--- |
| **FX Direction Error** | GBP fwd bought instead of sold | High | High | Immediate unwind and re-strike |
| **Negative Leverage** | Pre-leverage yield 5.74% vs Fully loaded -1.19% | High | High | Evaluate retiring the 8.25% Ironbridge term loan |
| **Concentration Breach** | Orion at par > 12.5% NAV | High | Medium | Finalize RSA exchange and mark down mezz |
| **Credit Deterioration** | Emberlight 2nd PIK election | Medium | Medium | Engage management before 3rd election triggers 15% rate |

---

## PART 13 — MANAGEMENT DECISION FRAMEWORK

* **CONTINUE:** Content library sub-licensing (highly profitable).
* **CHANGE:** FX execution protocols; formalize PM/Ops trade direction checks.
* **STOP:** Selling "carry" CDS (Timberline) until portfolio yield stabilizes.
* **MONITOR:** Emberlight PIK toggle status and Lumivue credit spread.
* **ESCALATE:** Orion concentration waiver and Ironbridge term loan refinancing.

---

## PART 14 — RECOMMENDATIONS

1. **Immediate (0-30 days):** Execute the GBP forward reversal. Cost of error is realized; prevent further exposure. Owner: Treasury/Trading.
2. **Immediate (0-30 days):** Execute the Orion mezzanine mark-down and book the CDS gain to clear the covenant breach. Owner: Fund Finance.
3. **Near Term (30-90 days):** Increase the JPY forward to match the new ¥2.73B notional. Owner: Treasury.
4. **Medium Term (3-12 months):** Restructure the fund's liabilities. The 8.25% fixed term loan is too expensive for the 5-6% asset yield. Owner: Portfolio Management / GP.

---

## PART 15 — FINAL INVESTMENT COMMITTEE CONCLUSION

**Maintain with Corrective Action.**
The underlying portfolio assets are performing adequately and the content leasing strategy is highly accretive. The CDS hedges functioned exactly as designed during the Orion default. However, operational failures in FX execution and severe structural negative leverage are destroying the fund's yield. The committee must urgently correct the FX exposures, formalize the Orion restructuring to clear the covenant breach, and initiate a strategic review of the fund's debt stack to achieve a positive ROE.
`;
