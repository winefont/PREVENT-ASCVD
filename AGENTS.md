# PREVENT-ASCVD Risk Calculator

## Project Overview
- Web-based cardiovascular risk calculator implementing the AHA PREVENT (Predicting Risk of cardiovascular disease EVENTs) equations.
- The product is aimed at Taiwan-based general public users with no medical background.
- All UI copy must be in Traditional Chinese used in Taiwan.
- Medical labels should be shown bilingually in the form `中文名稱(English abbreviation)`.

## Current Deployment Model
- The current production-style setup is Cloudways + WordPress.
- `web/prevent-engine.js` is uploaded to the website as a standalone public JavaScript file.
- Current expected public URL: `https://www.ok1.com.tw/prevent-ascvd/prevent-engine.js`
- Current expected server path: `/public_html/prevent-ascvd/prevent-engine.js`
- `web/prevent-calculator.html` is a WordPress-ready HTML fragment pasted into a Custom HTML block.
- If the engine hosting URL changes, update the `<script src>` in `web/prevent-calculator.html` and update the documentation in `README.md` at the same time.

## Key Files
```text
PREVENT-ASCVD/
├── AGENTS.md
├── README.md
├── Docs/
│   └── PREVENT.md
├── PREVENT/
│   ├── R/AHAprevent/R/AHA_prevent_equations.R
│   └── AHA_prevent_STATA/
├── scripts/
│   └── generate-prevent-engine.js
└── web/
    ├── prevent-engine.js
    ├── prevent-calculator.html
    └── test/
        └── test-calculations.html
```

## File Responsibilities
- `web/prevent-engine.js`
  - Pure calculation engine only.
  - No DOM access.
  - Must work in both browser and Node.js.
  - Exposes the global `PREVENT` object in browser and `module.exports` in Node.
- `web/prevent-calculator.html`
  - WordPress-ready HTML fragment with inline CSS and inline UI JavaScript.
  - Handles DOM rendering, form events, eGFR helper, validation display, and result presentation.
  - Must remain scoped with the `.prevent-calc` prefix to avoid theme conflicts.
- `scripts/generate-prevent-engine.js`
  - Regenerates `web/prevent-engine.js` from the official AHA R source file.
- `web/test/test-calculations.html`
  - Browser-based regression test page for vignette cases and helper checks.

## Product Requirements
- Keep SDI in the calculator because the licensed AHA PREVENT model includes it.
- Label SDI clearly as U.S.-specific data:
  - `社會剝奪指數(SDI，美國資料)`
  - Explain that Taiwan currently has no directly corresponding standard dataset.
  - Recommend leaving it blank for non-U.S. users.
- The results area must be mobile-friendly.
  - Do not rely on wide tables that require horizontal scrolling on phones.
  - Prefer stacked cards or responsive panels for 10-year and 30-year risk display.
- The calculator must include clear educational and medical disclaimers.
- The page must include licensing notice for `萬灃國際有限公司` near the top and bottom.
- The page must clearly state that the licensed AHA PREVENT source code is for noncommercial use on this page and should not be copied or reused for commercial purposes.

## UI and Content Guidance
- Use clear, plain-language Traditional Chinese suitable for the Taiwan public.
- Preserve bilingual medical terms such as:
  - `總膽固醇(Total Cholesterol)`
  - `醣化血色素(HbA1c)`
  - `腎絲球過濾率(eGFR)`
- Keep the current informational structure unless the user asks otherwise:
  - top hero / overview
  - usage suitability and exclusion notes
  - calculator form
  - mobile-friendly results
  - bottom explanatory and licensing section
- Do not remove the licensing notice or SDI field unless the user explicitly requests it.
- Do not replace SDI with Taiwan ADI or any local socioeconomic index while still calling the result official PREVENT. If a local adaptation is ever added, it must be clearly separated and labeled as a modified model.

## PREVENT Engine API
The engine exposes:

```js
PREVENT.calculate(params)
PREVENT.validate(params)
PREVENT.calcEgfr(creatinine, age, sex)
PREVENT.preventBase(params)
PREVENT.preventUacr(params)
PREVENT.preventHba1c(params)
PREVENT.preventSdi(params)
PREVENT.preventFull(params)
```

### Parameter Shape
```js
{
  sex,       // 0=male, 1=female
  age,       // 30-79
  tc,        // 130-320 mg/dL, needed for CVD/ASCVD
  hdl,       // 20-100 mg/dL, needed for CVD/ASCVD
  sbp,       // 90-200 mmHg
  dm,        // 0 or 1
  smoking,   // 0 or 1
  bmi,       // 18.5-39.9 kg/m², needed for HF
  egfr,      // >0 mL/min/1.73m²
  bptreat,   // 0 or 1
  statin,    // 0 or 1, needed for CVD/ASCVD
  uacr,      // >=0 mg/g or null
  hba1c,     // >0% or null
  sdi        // 1-10 or null
}
```

### Return Shape
```js
{
  model,     // "base" | "uacr" | "hba1c" | "sdi" | "full"
  cvd10,
  cvd30,
  ascvd10,
  ascvd30,
  hf10,
  hf30
}
```

## Model Selection Logic
- No optional fields -> `base`
- Only `uacr` -> `uacr`
- Only `hba1c` -> `hba1c`
- Only `sdi` -> `sdi`
- Any combination of 2 or more optional predictors -> `full`

## Validation and Interpretation Rules
- Coefficients and formulas must exactly match `PREVENT/R/AHAprevent/R/AHA_prevent_equations.R`.
- Validation ranges must follow the R source logic.
- `null` in JavaScript corresponds to `NA` in the R package for optional values.
- 30-year estimates are only valid for ages 30-59.
- CVD and ASCVD outputs require valid `tc`, `hdl`, and `statin`.
- HF outputs require valid `bmi`.
- When inputs are missing or out of scope, the UI should explain why a specific output is unavailable.
- SDI should remain usable in code, but UI copy must warn that Taiwan lacks directly corresponding official SDI data.

## Testing and Verification
- Use `web/test/test-calculations.html` to compare against published vignette examples.
- Regenerate the engine with:
```bash
node scripts/generate-prevent-engine.js
```
- Quick Node.js sanity check:
```bash
node -e "const PREVENT=require('./web/prevent-engine.js'); console.log(PREVENT.calcEgfr(0.8,45,1));"
```
- Before finishing calculator UI changes:
  - verify inline script parsing
  - verify the engine still loads from the configured URL
  - verify mobile layout does not require horizontal scrolling
  - verify licensing and SDI notes are still present

## Source of Truth
- Official formulas: `PREVENT/R/AHAprevent/R/AHA_prevent_equations.R`
- Supporting AHA explainer used in content decisions: `Docs/PREVENT.md`
- Current public-facing calculator fragment: `web/prevent-calculator.html`
