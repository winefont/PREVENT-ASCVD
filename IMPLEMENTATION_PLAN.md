Context
Build a web-based cardiovascular risk calculator implementing AHA PREVENT equations. The project is greenfield — no web files exist. The R source code (PREVENT/R/AHAprevent/R/AHA_prevent_equations.R) is the source of truth for all coefficients. Target audience is Taiwan general public; all UI in Traditional Chinese.
Files to Create

web/prevent-engine.js — Pure calculation engine
web/prevent-calculator.html — Frontend UI
web/test/test-calculations.html — Automated test page


Step 1: Create web/prevent-engine.js
Port all R equations to a global PREVENT object with zero DOM access.
Internal helpers

mmolConversion(cholesterol) → cholesterol * 0.02586
adjust(uacr) → rounds UACR < 0.1 to 0.1
sdiCat(sdi) → decile to tertile (1-3→0, 4-6→1, 7-10→2)
logistic(logor) → 100 * Math.exp(logor) / (1 + Math.exp(logor))

Equation functions (port from R lines 97-2898)
Each function computes 6 outcomes (10yr/30yr × CVD/ASCVD/HF) with sex-specific coefficients:

preventBase(params) — R pred_risk_base (lines 97-396)
preventUacr(params) — R pred_risk_uacr (adds UACR terms)
preventHba1c(params) — R pred_risk_hba1c (adds HbA1c terms)
preventSdi(params) — R pred_risk_sdi (adds SDI terms)
preventFull(params) — R pred_risk_full (all optional vars, with missing-value coefficients)

Validation (validate(params))
Follow R's validation logic exactly:

Invalid sex/dm/smoking/bptreat → all null
Invalid statin → CVD/ASCVD null
age out of range (30-79 for 10yr, 30-59 for 30yr) → respective nulls
tc/hdl invalid → CVD/ASCVD null
sbp/egfr invalid → all null
bmi invalid → HF null

Auto-selection (calculate(params))

No optional → base
Only UACR → uacr
Only HbA1c → hba1c
Only SDI → sdi
2+ optional → full

eGFR Calculator (calcEgfr(creatinine, age, sex))
CKD-EPI 2021: 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^(-1.200) × 0.9938^age × (1.012 if female)

κ = 0.7 (female) / 0.9 (male)
α = -0.241 (female) / -0.302 (male)

Return shape
js{ model, cvd10, cvd30, ascvd10, ascvd30, hf10, hf30 }
Values are numbers (rounded to 1 decimal) or null when not calculable.

Step 2: Create web/test/test-calculations.html
Automated test page that loads prevent-engine.js and verifies against R vignette examples.
Test cases

Base: Female 45yo, dm=1, smoking=0, tc=200, hdl=60, sbp=120, bmi=25, egfr=95, bptreat=0, statin=0
UACR: Male 75yo, dm=0, tc=240, hdl=90, sbp=130, bmi=30, egfr=105, bptreat=1, statin=1, uacr=10 (no 30yr due to age)
HbA1c: Female 39yo, dm=1, tc=190, hdl=50, sbp=110, bmi=NA, egfr=120, bptreat=0, statin=0, hba1c=8 (no HF due to missing BMI)
SDI: Male 58yo, dm=0, tc=267, hdl=NA, sbp=150, bmi=35, egfr=45, bptreat=1, statin=NA, sdi=8 (HF only due to missing HDL)

Need to run R code first to get expected numeric outputs for comparison.
Approach

Run R test cases to capture expected values
Build HTML page with pass/fail assertions (tolerance ±0.1%)
Test edge cases: boundary values, missing fields, out-of-range inputs


Step 3: Create web/prevent-calculator.html
WordPress-compatible HTML with inline CSS and JS. No <html>/<head>/<body> wrappers (those exist in WordPress).
Structure (per DEVELOPMENT_PLAN.md)
A. Intro section — What is PREVENT, why assess risk, disclaimer
B. Input form — 4 sections:

Basic info: sex toggle, age input
Health data: tc, hdl, sbp, bmi, egfr (with creatinine calc option)
Medical history: dm, smoking, bptreat, statin (toggle buttons)
Optional advanced: uacr, hba1c, sdi (with US-only note)
C. Results — Table (6 outcomes), color-coded risk bars (<5% green, 5-7.5% yellow, 7.5-10% orange, ≥10% red), explanation text
D. Footer — References, disclaimer, AHA link

CSS

All scoped under .prevent-calc
CSS custom properties for theming
Responsive (mobile/tablet/desktop)

JS (inline)

Form handling, eGFR calculator toggle
Calls PREVENT.calculate() on submit
Renders results with color coding and bar visualization
Loads engine via <script src="https://winefont.github.io/PREVENT-ASCVD/web/prevent-engine.js">

Accessibility

ARIA labels on all inputs
Keyboard navigation
High contrast colors

All labels bilingual per terminology table in DEVELOPMENT_PLAN.md

Step 4: Get R Expected Values & Finalize Tests
Run the 4 R test cases to capture exact expected numeric outputs, then update test assertions.

Step 5: Commit & Push

Commit all 3 files with descriptive message
Push to claude/read-claude-md-82uSH


Verification

Open web/test/test-calculations.html in browser — all tests pass
Open web/prevent-calculator.html in browser — form renders, inputs work, results display correctly
Compare JS outputs against R outputs for all 4 test cases (tolerance ±0.01)
Test mobile viewport
Verify engine has no DOM access (pure functions)

Critical Files (source of truth)

PREVENT/R/AHAprevent/R/AHA_prevent_equations.R — All coefficients
PREVENT/R/AHAprevent/inst/doc/AHAprevent.R — Test case inputs
DEVELOPMENT_PLAN.md — UI design spec and Chinese terminology
CLAUDE.md — API shape and architecture constraints