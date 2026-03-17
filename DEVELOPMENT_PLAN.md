# PREVENT-ASCVD 心血管風險計算器 開發計畫

## 1. 專案目標

建立一個線上心血管疾病風險計算器，讓台灣民眾能輸入健康數據，使用美國心臟協會(AHA)的 PREVENT 公式計算未來 10 年及 30 年的心血管疾病風險。

---

## 2. 技術架構建議

### 為什麼選擇「純前端」方案？

| 方案 | 優點 | 缺點 |
|------|------|------|
| **純前端 JavaScript (推薦)** | 零伺服器成本、即時計算、可直接嵌入 WordPress、離線可用 | 公式暴露在前端（但本身是公開發表的學術公式） |
| PHP WordPress Plugin | 與 WP 整合度高 | 需伺服器運算、需額外開發外掛 |
| Python/Node.js API | 可保護計算邏輯 | 需額外伺服器、增加延遲、增加維護成本 |

**結論：純前端 JavaScript 是最佳選擇。** PREVENT 公式是已公開發表的邏輯迴歸方程式，計算量極小，完全適合在瀏覽器端執行。

---

## 3. 檔案結構（2-File 架構）

考量 WordPress 伺服器效能，將計算引擎與前端 UI 分離為兩個檔案：

```
PREVENT-ASCVD/
├── CLAUDE.md                          # 開發指引
├── DEVELOPMENT_PLAN.md                # 本文件
├── PREVENT/                           # AHA 原始 R/STATA 套件（參考用）
├── Docs/                              # AHA FAQ 文件
└── web/
    ├── prevent-engine.js              # 計算引擎（純 JS，無 UI，託管於 GitHub Pages）
    ├── prevent-calculator.html         # 前端介面（內嵌 CSS + 少量 UI JS）
    └── test/
        └── test-calculations.html      # 驗證計算結果的測試頁面
```

### 分離策略
| 檔案 | 內容 | 託管位置 |
|------|------|----------|
| `prevent-engine.js` | 所有 PREVENT 方程式、eGFR 計算器、輸入驗證、單位轉換 | GitHub Pages (免費 CDN) |
| `prevent-calculator.html` | 繁中介面、表單、結果顯示、內嵌 CSS | WordPress 自訂 HTML 區塊 |

前端 HTML 透過 `<script src="https://<username>.github.io/PREVENT-ASCVD/web/prevent-engine.js">` 載入計算引擎。

---

## 4. 開發階段

### Phase 1: JavaScript 計算引擎 → `web/prevent-engine.js`
**目標：** 將 R 程式碼 (`AHA_prevent_equations.R`) 完整移植為獨立的 JavaScript 模組

**匯出為全域 `PREVENT` 物件，包含：**
- `PREVENT.preventBase(params)` — 基本方程式
- `PREVENT.preventUacr(params)` — 基本 + UACR
- `PREVENT.preventHba1c(params)` — 基本 + HbA1c
- `PREVENT.preventSdi(params)` — 基本 + SDI
- `PREVENT.preventFull(params)` — 完整方程式
- `PREVENT.calculate(params)` — 自動選擇最佳方程式
- `PREVENT.calcEgfr(creatinine, age, sex)` — CKD-EPI 2021 eGFR 計算器
- `PREVENT.validate(params)` — 輸入驗證
- 內部工具函數：`mmolConversion`, `sdiCat`, `adjust`, `logistic`

**此檔案不包含任何 DOM 操作或 UI 程式碼。**

**驗證：** 使用 R 套件 vignette 中的範例資料比對計算結果

### Phase 2: 前端介面 → `web/prevent-calculator.html`
**目標：** 建立美觀、易用的繁體中文使用者介面（內嵌 CSS + 少量 UI JS，透過 `<script src>` 載入計算引擎）

**頁面結構：**

#### A. 介紹區塊
- PREVENT 是什麼？（白話文說明）
- 為什麼要評估心血管風險？
- 這個計算器能告訴你什麼？
- 重要聲明（非醫療診斷工具）

#### B. 輸入表單
分三個區塊：

**必填 — 基本資料：**
- 性別(Sex)：男/女 切換按鈕
- 年齡(Age)：數字輸入 (30-79)

**必填 — 健康檢查數據：**
- 總膽固醇(Total Cholesterol)：數字輸入 (130-320 mg/dL)
- 高密度脂蛋白膽固醇(HDL-C)：數字輸入 (20-100 mg/dL)
- 收縮壓(Systolic Blood Pressure)：數字輸入 (90-200 mmHg)
- 身體質量指數(BMI)：數字輸入 (18.5-39.9 kg/m²)
- 腎絲球過濾率(eGFR)：數字輸入 或 由肌酸酐(Creatinine)計算
  - 提供切換：「直接輸入 eGFR」/「由肌酸酐計算」
  - 肌酸酐計算需要：肌酸酐值 + 年齡 + 性別（自動帶入）

**必填 — 病史及用藥：**
- 糖尿病(Diabetes)：是/否
- 吸菸(Smoking)：是/否（目前是否吸菸）
- 血壓藥物治療(BP Treatment)：是/否
- 降血脂藥物(Statin)：是/否

**選填 — 進階檢驗：**
- 尿液白蛋白與肌酸酐比值(UACR)：數字輸入 (≥0 mg/g)
- 醣化血色素(HbA1c)：數字輸入 (>0%)
- 社會剝奪指數(SDI)：數字輸入 (1-10)，標註「僅適用於美國居民」

#### C. 計算結果區塊
- 顯示使用的方程式版本（依填入的選填欄位自動選擇）
- 以表格呈現 6 項風險值：
  | | 10年風險 | 30年風險 |
  |---|---|---|
  | 心血管疾病(CVD) | X% | X% |
  | 動脈粥狀硬化性心血管疾病(ASCVD) | X% | X% |
  | 心臟衰竭(HF) | X% | X% |
- 風險等級色彩標示：
  - 低風險 (< 5%)：綠色
  - 中低風險 (5-7.5%)：黃色
  - 中高風險 (7.5-10%)：橙色
  - 高風險 (≥ 10%)：紅色
- 以橫條圖視覺化呈現風險百分比
- 「這代表什麼？」白話文說明
- 風險因子改善建議（通用衛教資訊）

#### D. 頁尾
- 資料來源與參考文獻
- 免責聲明
- AHA PREVENT 官方連結

### Phase 3: 響應式設計與無障礙
- 手機/平板/桌面自適應
- ARIA 標籤
- 鍵盤操作支援
- 高對比度色彩

### Phase 4: 測試與驗證
- 建立測試頁面，比對 R 套件範例輸出
- 邊界值測試
- 行動裝置測試

---

## 5. 關鍵設計決策

### 5.1 自動選擇方程式版本
根據使用者填入的選填欄位，自動選擇最適合的方程式：
- 僅填必填 → `prevent_base`
- 填了 UACR → `prevent_uacr`
- 填了 HbA1c → `prevent_hba1c`
- 填了 SDI → `prevent_sdi`
- 填了 UACR + HbA1c + SDI → `prevent_full`
- 混合填入 → 使用包含所有已填選填欄位的方程式

### 5.2 eGFR 計算器
提供兩種輸入方式：
1. 直接輸入 eGFR 值
2. 輸入血清肌酸酐(Serum Creatinine)值，自動以 CKD-EPI 2021 公式計算

CKD-EPI 2021 公式（無種族係數版本）：
```
eGFR = 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^(-1.200) × 0.9938^Age × (1.012 if female)
其中：κ = 0.7 (女) / 0.9 (男)，α = -0.241 (女) / -0.302 (男)
```

### 5.3 SDI 處理
- 標記為選填，附註「社會剝奪指數(SDI)僅適用於美國居民，台灣民眾可略過此欄位」
- 如未填入，使用 base/uacr/hba1c 方程式（不含 SDI 變數）

### 5.4 單位系統
- 預設使用 mg/dL（台灣醫療機構常用單位）
- 可考慮未來加入 mmol/L 切換（國際單位）

---

## 6. 繁體中文醫學術語對照表

| 英文 | 繁體中文（台灣用法） | 顯示格式 |
|------|----------------------|----------|
| PREVENT | PREVENT 心血管風險預測 | PREVENT 心血管風險預測 |
| CVD | 心血管疾病 | 心血管疾病(CVD) |
| ASCVD | 動脈粥狀硬化性心血管疾病 | 動脈粥狀硬化性心血管疾病(ASCVD) |
| Heart Failure | 心臟衰竭 | 心臟衰竭(HF) |
| Total Cholesterol | 總膽固醇 | 總膽固醇(Total Cholesterol) |
| HDL Cholesterol | 高密度脂蛋白膽固醇 | 高密度脂蛋白膽固醇(HDL-C) |
| Systolic Blood Pressure | 收縮壓 | 收縮壓(SBP) |
| BMI | 身體質量指數 | 身體質量指數(BMI) |
| eGFR | 腎絲球過濾率 | 腎絲球過濾率(eGFR) |
| Diabetes | 糖尿病 | 糖尿病(Diabetes) |
| Smoking | 吸菸 | 吸菸(Smoking) |
| BP Treatment | 血壓藥物治療 | 血壓藥物治療(BP Treatment) |
| Statin | 降血脂藥物 | 降血脂藥物(Statin) |
| UACR | 尿液白蛋白與肌酸酐比值 | 尿液白蛋白與肌酸酐比值(UACR) |
| HbA1c | 醣化血色素 | 醣化血色素(HbA1c) |
| SDI | 社會剝奪指數 | 社會剝奪指數(SDI) |
| Creatinine | 肌酸酐 | 肌酸酐(Creatinine) |
| Serum Creatinine | 血清肌酸酐 | 血清肌酸酐(Serum Creatinine) |

---

## 7. 部署方式

### 步驟一：啟用 GitHub Pages 託管計算引擎
1. 在 GitHub 儲存庫設定中，啟用 GitHub Pages（選擇 `main` 分支 / `root` 目錄）
2. 確認 `web/prevent-engine.js` 可透過以下網址存取：
   `https://<username>.github.io/PREVENT-ASCVD/web/prevent-engine.js`

### 步驟二：在 WordPress 嵌入前端頁面
1. 開啟 `web/prevent-calculator.html`
2. 複製其中的內容（去除 `<html>`, `<head>`, `<body>` 標籤）
3. 在 WordPress 後台新增文章或頁面
4. 加入「自訂 HTML」區塊
5. 將複製的內容貼入
6. 確認 `<script src="...">` 指向正確的 GitHub Pages 網址
7. 發布即可

### 更新流程
- 修改計算邏輯 → 更新 `prevent-engine.js` 並推送到 GitHub → GitHub Pages 自動更新
- 修改 UI → 更新 `prevent-calculator.html` 並重新貼入 WordPress
- 前端與引擎分離，可獨立更新，不互相影響

---

## 8. 參考資源

- **PREVENT 論文：** Khan SS, et al. Circulation. 2024. DOI: 10.1161/CIRCULATIONAHA.123.067626
- **R 套件原始碼：** `PREVENT/R/AHAprevent/R/AHA_prevent_equations.R`
- **AHA 官方資源：** heart.org/prevent
- **CKD-EPI 2021：** Inker LA, et al. NEJM. 2021
