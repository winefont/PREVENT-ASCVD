# PREVENT-ASCVD

Taiwan-facing AHA PREVENT cardiovascular risk calculator with a WordPress-ready frontend and a standalone JavaScript calculation engine.

## Overview
- Implements the official AHA PREVENT equations in JavaScript.
- Provides 10-year and 30-year risk estimates for:
  - cardiovascular disease (CVD)
  - atherosclerotic cardiovascular disease (ASCVD)
  - heart failure (HF)
- Uses Traditional Chinese UI copy tailored for Taiwan users.
- Keeps the official SDI factor in the model, while clearly noting that Taiwan does not currently have a directly corresponding standard dataset.

## What Is In This Repo
- `web/prevent-engine.js`
  - Pure calculation engine generated from the official R source.
- `web/prevent-calculator.html`
  - WordPress-ready HTML fragment with inline CSS and inline UI JavaScript.
- `web/test/test-calculations.html`
  - Browser test page for vignette-based regression checks.
- `scripts/generate-prevent-engine.js`
  - Generator that converts the official R formulas into the browser/Node JavaScript engine.
- `PREVENT/`
  - Upstream AHA R and STATA reference implementations.
- `Docs/PREVENT.md`
  - Notes distilled from AHA PREVENT public documentation and usage guidance.

## Current Deployment
The live site `www.ok1.com.tw` has been served by Cloudflare since 2026-11-24; it no longer runs on Cloudways and WordPress.

- The site uses its own copy of the engine, published at `https://www.ok1.com.tw/prevent-ascvd/prevent-engine.js`.
- This repository keeps the official formula source, the engine generator and the regression tests. Changing `web/prevent-engine.js` here does not update the live site; the site's copy has to be updated separately.
- `web/prevent-calculator.html` is the original WordPress fragment, kept for reference.

## Features
- Auto-selects the best PREVENT equation variant:
  - Base
  - UACR
  - HbA1c
  - SDI
  - Full
- Includes CKD-EPI 2021 `eGFR` helper from serum creatinine.
- Mobile-friendly result cards for 10-year and 30-year risks.
- Clear Taiwan-facing explanation that `SDI` is a U.S.-specific predictor.
- Top and bottom licensing / noncommercial usage notice for `萬灃國際有限公司`.

## Development

### Regenerate the JavaScript engine
```bash
node scripts/generate-prevent-engine.js
```

This reads:

```text
PREVENT/R/AHAprevent/R/AHA_prevent_equations.R
```

and writes:

```text
web/prevent-engine.js
```

### Run quick Node.js sanity checks
```bash
node -e "const PREVENT=require('./web/prevent-engine.js'); console.log(PREVENT.calcEgfr(0.8,45,1));"
```

### Browser regression tests
Open:

```text
web/test/test-calculations.html
```

in a browser. It checks published vignette examples, auto-selection behavior, validation behavior, and `calcEgfr()`.

## Validation Rules
- 30-year estimates apply only to ages 30-59.
- CVD / ASCVD require valid `tc`, `hdl`, and `statin`.
- HF requires valid `bmi`.
- Optional fields should be passed as `null` when not provided.
- SDI remains part of the official licensed model, but Taiwan users should be told that there is no directly corresponding standard Taiwan dataset.

## Licensing and Usage Notice
This repository includes a calculator page that uses AHA PREVENT source code under authorization obtained by `萬灃國際有限公司`.

Important:
- The public-facing calculator page is intended for noncommercial use.
- Do not copy, republish, adapt, or reuse this page's code or calculation logic for commercial use.
- The calculator is for education and risk communication only, not medical diagnosis or treatment advice.

## Reference Sources
- `PREVENT/R/AHAprevent/R/AHA_prevent_equations.R`
- `Docs/PREVENT.md`
- AHA PREVENT calculator overview:
  - https://professional.heart.org/en/guidelines-and-statements/prevent-calculator
