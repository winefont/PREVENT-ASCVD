# PREVENT-ASCVD Risk Calculator

## Project Overview
A web-based cardiovascular risk calculator implementing the AHA PREVENT (Predicting Risk of cardiovascular disease EVENTs) equations. The calculator allows users to input their health measurements and receive 10-year and 30-year risk estimates for CVD, ASCVD, and Heart Failure.

## Target Audience
- Taiwan-based general public (no medical background)
- All UI text in Traditional Chinese (繁體中文), Taiwan usage
- Medical terms displayed bilingually: `中文名稱(English abbreviation)`

## Architecture

### 2-File Separation (JS Engine + HTML Frontend)
The code is split into two files to keep the WordPress page lightweight:

- **`web/prevent-engine.js`** — Pure calculation engine (all PREVENT equations + eGFR calculator + validation). Hosted on **GitHub Pages** as a free CDN. No UI code.
- **`web/prevent-calculator.html`** — Frontend UI with inline CSS and minimal inline JS for form handling. Loads the engine via `<script src>`. Pasted into WordPress Custom HTML block.

All calculations are performed client-side in JavaScript. No server, API, or database required.

### Key Files
```
PREVENT-ASCVD/
├── CLAUDE.md                    # This file
├── DEVELOPMENT_PLAN.md          # Implementation plan
├── PREVENT/                     # Original AHA PREVENT R & STATA packages (reference)
│   ├── R/AHAprevent/R/AHA_prevent_equations.R   # Source of truth for coefficients
│   └── AHA_prevent_STATA/       # STATA implementation (reference)
├── Docs/                        # AHA FAQ documents
├── web/                         # Web calculator (our code)
│   ├── prevent-engine.js        # Calculation engine (pure JS, no UI)
│   ├── prevent-calculator.html  # Frontend UI (inline CSS + minimal inline JS)
│   └── test/
│       └── test-calculations.html  # Test page to verify JS matches R output
```

### Hosting & Deployment
- `prevent-engine.js` → pushed to this repo, served via GitHub Pages
  - URL pattern: `https://<username>.github.io/PREVENT-ASCVD/web/prevent-engine.js`
- `prevent-calculator.html` → content (without `<html>`/`<head>`/`<body>`) pasted into WordPress Custom HTML block
  - The `<script src="...">` tag in the HTML points to the GitHub Pages URL for the JS engine

### prevent-engine.js API
The engine exposes a global `PREVENT` object:
```js
PREVENT.calculate(params)    // Auto-selects best equation, returns risk results
PREVENT.validate(params)     // Returns { valid: bool, errors: [] }
PREVENT.calcEgfr(creatinine, age, sex)  // CKD-EPI 2021 eGFR calculator
PREVENT.preventBase(params)  // Base equation directly
PREVENT.preventUacr(params)  // Base + UACR equation
PREVENT.preventHba1c(params) // Base + HbA1c equation
PREVENT.preventSdi(params)   // Base + SDI equation
PREVENT.preventFull(params)  // Full equation (all optional vars)
```

**Parameter object shape:**
```js
{
  sex,       // 0=male, 1=female (required)
  age,       // 30-79 (required)
  tc,        // total cholesterol, 130-320 mg/dL (for CVD/ASCVD)
  hdl,       // HDL cholesterol, 20-100 mg/dL (for CVD/ASCVD)
  sbp,       // systolic BP, 90-200 mmHg (required)
  dm,        // diabetes, 0 or 1 (required)
  smoking,   // 0 or 1 (required)
  bmi,       // 18.5-39.9 kg/m² (for HF)
  egfr,      // >0 mL/min/1.73m² (required)
  bptreat,   // BP treatment, 0 or 1 (required)
  statin,    // statin use, 0 or 1 (for CVD/ASCVD)
  uacr,      // ≥0 mg/g (optional, null if not provided)
  hba1c,     // >0% (optional, null if not provided)
  sdi        // 1-10 (optional, US-only, null if not provided)
}
```

**Return object shape:**
```js
{
  model,     // string: "base", "uacr", "hba1c", "sdi", or "full"
  cvd10,     // 10-year CVD risk % (or null if not calculable)
  cvd30,     // 30-year CVD risk %
  ascvd10,   // 10-year ASCVD risk %
  ascvd30,   // 30-year ASCVD risk %
  hf10,      // 10-year HF risk %
  hf30       // 30-year HF risk %
}
```

## PREVENT Equations Overview

### Five Equation Variants
1. **Base** — core risk factors only
2. **UACR** — base + urine albumin-creatinine ratio
3. **HbA1c** — base + hemoglobin A1c
4. **SDI** — base + social deprivation index (US-only)
5. **Full** — base + UACR + HbA1c + SDI

### Auto-Selection Logic
The `PREVENT.calculate()` function picks the equation automatically:
- No optional fields → `base`
- Only UACR → `uacr`
- Only HbA1c → `hba1c`
- Only SDI → `sdi`
- UACR + HbA1c + SDI (any combination of 2+) → `full`

### Input Parameters
| Parameter | Range | Required |
|-----------|-------|----------|
| Sex (性別) | Male/Female | Yes |
| Age (年齡) | 30-79 (10yr), 30-59 (30yr) | Yes |
| Total Cholesterol (總膽固醇) | 130-320 mg/dL | For CVD/ASCVD |
| HDL Cholesterol (高密度脂蛋白膽固醇) | 20-100 mg/dL | For CVD/ASCVD |
| Systolic BP (收縮壓) | 90-200 mmHg | Yes |
| Diabetes (糖尿病) | Yes/No | Yes |
| Smoking (吸菸) | Yes/No | Yes |
| BMI (身體質量指數) | 18.5-39.9 kg/m² | For HF |
| eGFR (腎絲球過濾率) | >0 mL/min/1.73m² | Yes |
| BP Treatment (血壓藥物治療) | Yes/No | Yes |
| Statin Use (降血脂藥物) | Yes/No | For CVD/ASCVD |
| UACR (尿液白蛋白與肌酸酐比值) | ≥0 mg/g | Optional |
| HbA1c (醣化血色素) | >0% | Optional |
| SDI (社會剝奪指數) | 1-10 | Optional, US-only |

### Output
- 10-year and 30-year predicted risk (%) for:
  - Total CVD (心血管疾病)
  - ASCVD (動脈粥狀硬化性心血管疾病)
  - Heart Failure (心臟衰竭)

### Core Formula
```
Risk% = 100 × exp(log_odds) / (1 + exp(log_odds))
```
Where `log_odds` is a linear combination of transformed risk factors with sex-specific coefficients.

## Development Guidelines

### Code Style
- JavaScript: ES6+, use `const`/`let`, arrow functions
- CSS: Use CSS custom properties for theming
- HTML: Semantic HTML5, ARIA attributes for accessibility
- All user-facing strings in Traditional Chinese (Taiwan)
- Medical terms: always show both Chinese and English, e.g. `醣化血色素(HbA1c)`

### File Responsibilities
- **prevent-engine.js**: Zero DOM access. Pure math + validation. Must work in Node.js or browser.
- **prevent-calculator.html**: All DOM manipulation, event handling, UI rendering. Calls `PREVENT.*` functions from the engine.

### Calculation Accuracy
- All coefficients must exactly match the R source: `PREVENT/R/AHAprevent/R/AHA_prevent_equations.R`
- Validation ranges must match R code's validation logic
- Use the R code's test examples in vignettes to verify output
- `null` in JS corresponds to `NA` in R for optional parameters

### WordPress Compatibility
- The HTML file content (without `<html>`, `<head>`, `<body>` tags) is pasted into a WordPress Custom HTML block
- CSS must be scoped with `.prevent-calc` prefix to avoid WP theme conflicts
- The only external dependency is the `<script src>` for the engine JS (hosted on GitHub Pages)
- Inline CSS in `<style>` tag, inline UI JS in `<script>` tag

### Testing
- `web/test/test-calculations.html` loads `prevent-engine.js` and runs automated assertions
- Compare JS output against R package examples from vignettes
- Test edge cases: boundary values, missing optional fields, out-of-range inputs
- Test on mobile viewport sizes

## Important Notes
- SDI is US-only; show with a note for Taiwan users: "此指標僅適用於美國居民"
- eGFR can be entered directly or calculated from creatinine using CKD-EPI 2021
- The calculator is for educational purposes, not medical diagnosis
- Include appropriate medical disclaimer
