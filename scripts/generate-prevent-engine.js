const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const sourcePath = path.join(
  repoRoot,
  'PREVENT',
  'R',
  'AHAprevent',
  'R',
  'AHA_prevent_equations.R',
);
const outputPath = path.join(repoRoot, 'web', 'prevent-engine.js');

const source = fs.readFileSync(sourcePath, 'utf8');

const MODELS = ['base', 'full', 'uacr', 'hba1c', 'sdi'];
const OUTCOME_KEYS = ['cvd10', 'ascvd10', 'hf10', 'cvd30', 'ascvd30', 'hf30'];
const DESTRUCTURED_FIELDS = [
  'age',
  'tc',
  'hdl',
  'sbp',
  'dm',
  'smoking',
  'bmi',
  'egfr',
  'bptreat',
  'statin',
  'uacr',
  'hba1c',
  'sdi',
];

function findMatchingBrace(text, openIndex) {
  let depth = 0;

  for (let index = openIndex; index < text.length; index += 1) {
    const char = text[index];

    if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;

      if (depth === 0) {
        return index;
      }
    }
  }

  throw new Error(`Unmatched brace at index ${openIndex}`);
}

function extractFunctionBody(name) {
  const marker = `${name} <- function`;
  const start = source.indexOf(marker);

  if (start === -1) {
    throw new Error(`Could not find function ${name}`);
  }

  const openBrace = source.indexOf('{', start);
  const closeBrace = findMatchingBrace(source, openBrace);
  return source.slice(openBrace + 1, closeBrace);
}

function extractSexBlocks(body) {
  const femaleIfIndex = body.indexOf('if(sex==1) {');

  if (femaleIfIndex === -1) {
    throw new Error('Could not find female branch');
  }

  const femaleOpenBrace = body.indexOf('{', femaleIfIndex);
  const femaleCloseBrace = findMatchingBrace(body, femaleOpenBrace);
  const maleElseIndex = body.indexOf('else {', femaleCloseBrace);
  const maleOpenBrace = body.indexOf('{', maleElseIndex);
  const maleCloseBrace = findMatchingBrace(body, maleOpenBrace);

  return {
    female: body.slice(femaleOpenBrace + 1, femaleCloseBrace),
    male: body.slice(maleOpenBrace + 1, maleCloseBrace),
  };
}

function convertInlineIfs(expression) {
  let next = expression;
  let previous = null;
  const inlineIfPattern =
    /\(?\s*if\(!\(is\.na\((\w+)\)\)\)\s*\{([^{}]*?)\}\s*else if \(is\.na\(\1\)\)\s*\{\(([^{}]*?)\)\}\s*\)?/g;

  while (next !== previous) {
    previous = next;
    next = next.replace(
      inlineIfPattern,
      '((($1 != null) ? ($2) : ($3)))',
    );
  }

  return next;
}

function transformExpression(expression) {
  let next = expression.replace(/\r/g, '');
  next = convertInlineIfs(next);
  next = next
    .replace(/\bmmol_conversion\(/g, 'mmolConversion(')
    .replace(/\bsdicat\(/g, 'sdiCat(')
    .replace(/\bmin\(/g, 'Math.min(')
    .replace(/\bmax\(/g, 'Math.max(')
    .replace(/\blog\(/g, 'Math.log(')
    .replace(/\^/g, '**')
    .replace(/\s+/g, ' ')
    .trim();

  return next;
}

function extractAssignments(block) {
  const pattern =
    /logor_(10yr|30yr)_(CVD|ASCVD|HF)\s*=\s*([\s\S]*?)(?=\n\s*logor_(?:10yr|30yr)_(?:CVD|ASCVD|HF)\s*=|$)/g;
  const assignments = {};
  let match;

  while ((match = pattern.exec(block))) {
    const [, horizon, outcome, expression] = match;
    const key = `${outcome.toLowerCase()}${horizon === '10yr' ? '10' : '30'}`;
    assignments[key] = transformExpression(expression);
  }

  for (const key of OUTCOME_KEYS) {
    if (!assignments[key]) {
      throw new Error(`Missing ${key} assignment`);
    }
  }

  return assignments;
}

function parseModelFormulas(model) {
  const functionBody = extractFunctionBody(`pred_risk_${model}`);
  const { female, male } = extractSexBlocks(functionBody);

  return {
    0: extractAssignments(male),
    1: extractAssignments(female),
  };
}

function renderFormulaFunction(expression) {
  return `({ ${DESTRUCTURED_FIELDS.join(', ')} }) => ${expression}`;
}

function renderModelFormulas(formulas) {
  return MODELS.map((model) => {
    const sexBlocks = ['0', '1']
      .map((sex) => {
        const outcomeLines = OUTCOME_KEYS.map(
          (key) => `        ${key}: ${renderFormulaFunction(formulas[model][sex][key])}`,
        ).join(',\n');

        return `      ${sex}: {\n${outcomeLines}\n      }`;
      })
      .join(',\n');

    return `    ${model}: {\n${sexBlocks}\n    }`;
  }).join(',\n');
}

const formulas = Object.fromEntries(MODELS.map((model) => [model, parseModelFormulas(model)]));

const output = `/* eslint-disable no-mixed-operators */
(function(root, factory) {
  const api = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }

  root.PREVENT = api;
})(typeof globalThis !== 'undefined' ? globalThis : window, function factory() {
  'use strict';

  const RESULT_KEYS = ['cvd10', 'cvd30', 'ascvd10', 'ascvd30', 'hf10', 'hf30'];
  const MODEL_OPTIONAL_FIELDS = ['uacr', 'hba1c', 'sdi'];
  const MODEL_FORMULAS = {
${renderModelFormulas(formulas)}
  };

  const isMissing = (value) => value == null || Number.isNaN(value);
  const isBinary = (value) => value === 0 || value === 1;
  const inRange = (value, min, max) =>
    Number.isFinite(value) && value >= min && value <= max;
  const toNumber = (value) => {
    if (value === '' || value == null) {
      return null;
    }

    const numeric = Number(value);
    return Number.isFinite(numeric) ? numeric : null;
  };

  const normalizeParams = (params = {}) => ({
    sex: toNumber(params.sex),
    age: toNumber(params.age),
    tc: toNumber(params.tc),
    hdl: toNumber(params.hdl),
    sbp: toNumber(params.sbp),
    dm: toNumber(params.dm),
    smoking: toNumber(params.smoking),
    bmi: toNumber(params.bmi),
    egfr: toNumber(params.egfr),
    bptreat: toNumber(params.bptreat),
    statin: toNumber(params.statin),
    uacr: toNumber(params.uacr),
    hba1c: toNumber(params.hba1c),
    sdi: toNumber(params.sdi),
  });

  const emptyResult = () => ({
    cvd10: null,
    cvd30: null,
    ascvd10: null,
    ascvd30: null,
    hf10: null,
    hf30: null,
  });

  const mmolConversion = (cholesterol) => 0.02586 * cholesterol;
  const adjust = (uacr) => {
    if (isMissing(uacr)) {
      return null;
    }

    if (uacr >= 0.1) {
      return uacr;
    }

    if (uacr >= 0) {
      return 0.1;
    }

    return uacr;
  };
  const sdiCat = (sdi) => {
    if (isMissing(sdi)) {
      return null;
    }

    if (sdi > 0 && sdi < 4) {
      return 0;
    }

    if (sdi >= 4 && sdi < 7) {
      return 1;
    }

    if (sdi >= 7 && sdi <= 10) {
      return 2;
    }

    return null;
  };
  const logistic = (logOdds) => (100 * Math.exp(logOdds)) / (1 + Math.exp(logOdds));
  const roundRisk = (value) => (isMissing(value) ? null : Number(value.toFixed(6)));

  const hasFatalBaseError = (values) =>
    !isBinary(values.sex) ||
    !Number.isFinite(values.age) ||
    values.age < 30 ||
    values.age > 79 ||
    !inRange(values.sbp, 90, 200) ||
    !isBinary(values.dm) ||
    !isBinary(values.smoking) ||
    !Number.isFinite(values.egfr) ||
    values.egfr <= 0 ||
    !isBinary(values.bptreat);

  const hasInvalidOptionalValue = (model, values) => {
    if ((model === 'uacr' || model === 'full') && !isMissing(values.uacr) && values.uacr < 0) {
      return true;
    }

    if ((model === 'hba1c' || model === 'full') && !isMissing(values.hba1c) && values.hba1c <= 0) {
      return true;
    }

    if ((model === 'sdi' || model === 'full') && !isMissing(values.sdi) && !inRange(values.sdi, 1, 10)) {
      return true;
    }

    return false;
  };

  const canCalculateAthero = (values) =>
    inRange(values.tc, 130, 320) &&
    inRange(values.hdl, 20, 100) &&
    isBinary(values.statin);

  const canCalculateHeartFailure = (values) =>
    Number.isFinite(values.bmi) && values.bmi >= 18.5 && values.bmi < 40;

  const resolveModel = (values) => {
    const present = MODEL_OPTIONAL_FIELDS.filter((field) => !isMissing(values[field]));

    if (present.length === 0) {
      return 'base';
    }

    if (present.length > 1) {
      return 'full';
    }

    return present[0];
  };

  const setAtheroNulls = (result) => {
    result.cvd10 = null;
    result.cvd30 = null;
    result.ascvd10 = null;
    result.ascvd30 = null;
  };

  const setHeartFailureNulls = (result) => {
    result.hf10 = null;
    result.hf30 = null;
  };

  const computeOutcome = (formula, values) => roundRisk(logistic(formula(values)));

  const runModel = (model, rawParams = {}) => {
    const values = normalizeParams(rawParams);
    const result = emptyResult();

    if (hasFatalBaseError(values) || hasInvalidOptionalValue(model, values)) {
      return result;
    }

    const formulas = MODEL_FORMULAS[model][values.sex];

    if (canCalculateAthero(values)) {
      result.cvd10 = computeOutcome(formulas.cvd10, values);
      result.cvd30 = computeOutcome(formulas.cvd30, values);
      result.ascvd10 = computeOutcome(formulas.ascvd10, values);
      result.ascvd30 = computeOutcome(formulas.ascvd30, values);
    } else {
      setAtheroNulls(result);
    }

    if (canCalculateHeartFailure(values)) {
      result.hf10 = computeOutcome(formulas.hf10, values);
      result.hf30 = computeOutcome(formulas.hf30, values);
    } else {
      setHeartFailureNulls(result);
    }

    if (values.age > 59) {
      result.cvd30 = null;
      result.ascvd30 = null;
      result.hf30 = null;
    }

    return result;
  };

  const validate = (rawParams = {}) => {
    const values = normalizeParams(rawParams);
    const model = resolveModel(values);
    const errors = [];
    let fatal = false;

    const pushError = (field, message, isFatal = false) => {
      errors.push({ field, message, fatal: isFatal });
      fatal = fatal || isFatal;
    };

    if (!isBinary(values.sex)) {
      pushError('sex', '性別請填 0(男性) 或 1(女性)。', true);
    }

    if (!Number.isFinite(values.age) || values.age < 30 || values.age > 79) {
      pushError('age', '年齡需介於 30 到 79 歲。', true);
    }

    if (!inRange(values.sbp, 90, 200)) {
      pushError('sbp', '收縮壓(SBP)需介於 90 到 200 mmHg。', true);
    }

    if (!isBinary(values.dm)) {
      pushError('dm', '糖尿病(Diabetes)請填 0 或 1。', true);
    }

    if (!isBinary(values.smoking)) {
      pushError('smoking', '吸菸(Smoking)請填 0 或 1。', true);
    }

    if (!Number.isFinite(values.egfr) || values.egfr <= 0) {
      pushError('egfr', '腎絲球過濾率(eGFR)需大於 0。', true);
    }

    if (!isBinary(values.bptreat)) {
      pushError('bptreat', '血壓藥物治療(BP Treatment)請填 0 或 1。', true);
    }

    if (!isMissing(values.tc) && !inRange(values.tc, 130, 320)) {
      pushError('tc', '總膽固醇(Total Cholesterol)超出 130 到 320 mg/dL 範圍，CVD 與 ASCVD 風險將無法計算。');
    }

    if (!isMissing(values.hdl) && !inRange(values.hdl, 20, 100)) {
      pushError('hdl', '高密度脂蛋白膽固醇(HDL-C)超出 20 到 100 mg/dL 範圍，CVD 與 ASCVD 風險將無法計算。');
    }

    if (!isMissing(values.statin) && !isBinary(values.statin)) {
      pushError('statin', '降血脂藥物(Statin)請填 0 或 1，否則 CVD 與 ASCVD 風險將無法計算。');
    }

    if (!isMissing(values.bmi) && !(values.bmi >= 18.5 && values.bmi < 40)) {
      pushError('bmi', '身體質量指數(BMI)需介於 18.5 到 39.9，否則心臟衰竭(HF)風險將無法計算。');
    }

    if ((model === 'uacr' || model === 'full') && !isMissing(values.uacr) && values.uacr < 0) {
      pushError('uacr', '尿液白蛋白與肌酸酐比值(UACR)不可小於 0。', true);
    }

    if ((model === 'hba1c' || model === 'full') && !isMissing(values.hba1c) && values.hba1c <= 0) {
      pushError('hba1c', '醣化血色素(HbA1c)需大於 0。', true);
    }

    if ((model === 'sdi' || model === 'full') && !isMissing(values.sdi) && !inRange(values.sdi, 1, 10)) {
      pushError('sdi', '社會剝奪指數(SDI)需介於 1 到 10。', true);
    }

    return {
      valid: !fatal,
      errors,
    };
  };

  const calculate = (rawParams = {}) => {
    const values = normalizeParams(rawParams);
    const model = resolveModel(values);
    const result = runModel(model, values);

    return {
      model,
      cvd10: result.cvd10,
      cvd30: result.cvd30,
      ascvd10: result.ascvd10,
      ascvd30: result.ascvd30,
      hf10: result.hf10,
      hf30: result.hf30,
    };
  };

  const calcEgfr = (creatinine, age, sex) => {
    const scr = toNumber(creatinine);
    const years = toNumber(age);
    const normalizedSex = toNumber(sex);

    if (!Number.isFinite(scr) || scr <= 0 || !Number.isFinite(years) || !isBinary(normalizedSex)) {
      return null;
    }

    const kappa = normalizedSex === 1 ? 0.7 : 0.9;
    const alpha = normalizedSex === 1 ? -0.241 : -0.302;
    const femaleFactor = normalizedSex === 1 ? 1.012 : 1;
    const ratio = scr / kappa;

    return Number(
      (
        142 *
        Math.min(ratio, 1) ** alpha *
        Math.max(ratio, 1) ** -1.2 *
        0.9938 ** years *
        femaleFactor
      ).toFixed(2)
    );
  };

  const PREVENT = {
    calculate,
    validate,
    calcEgfr,
    preventBase: (params) => runModel('base', params),
    preventUacr: (params) => runModel('uacr', params),
    preventHba1c: (params) => runModel('hba1c', params),
    preventSdi: (params) => runModel('sdi', params),
    preventFull: (params) => runModel('full', params),
    mmolConversion,
    adjust,
    sdiCat,
    logistic,
  };

  return PREVENT;
});
`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, output);
console.log(`Generated ${path.relative(repoRoot, outputPath)}`);
