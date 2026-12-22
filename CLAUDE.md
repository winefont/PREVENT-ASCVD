# PREVENT-ASCVD Risk Calculator

## Project Overview
- Web-based cardiovascular risk calculator implementing the AHA PREVENT (Predicting Risk of cardiovascular disease EVENTs) equations.
- The product is aimed at Taiwan-based general public users with no medical background.
- All UI copy must be in Traditional Chinese used in Taiwan.
- Medical labels should be shown bilingually in the form `中文名稱(English abbreviation)`.

## 對話分工

- 子代理與排程叫起來的對話不適用這一節，只做交代的事。
- 主對話先看未結案的 Issue 和 PR，用幾行說明要怎麼改，負責人確認後才動工。
- 改計算引擎或版面、跑回歸測試、比對公式，派給 `implementer`、`verifier`、`investigator` 子代理（都用 Opus）；找不到時用通用子代理並指定 `model` 為 `opus`。小修改可以自己做。
- 負責人說「交接」或「封存」時，執行 `handoff` skill，沒做完的事寫在 Issue。這個 repo 是公開的，不寫內部資訊。

## Current Deployment Model

- 正式網站是 `www.ok1.com.tw`，2026-11-24 起由 Cloudflare 回應，不再是 Cloudways 的 WordPress。
- 網站實際使用的計算引擎放在網站自己的 repo（`site/assets/prevent-ascvd/prevent-engine.js`），公開網址是 `https://www.ok1.com.tw/prevent-ascvd/prevent-engine.js`。
- 本 repo 保存官方公式來源、產生引擎的程式與回歸測試。改了 `web/prevent-engine.js` 不會自動上線，要另外更新網站 repo 的同一個檔案。

## Key Files
```text
PREVENT-ASCVD/
├── AGENTS.md
├── CLAUDE.md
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
