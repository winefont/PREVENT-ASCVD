# 'AHAprevent' Package: AHA PREVENT equations for R
#### Vaishnavi Krishnan, Lucia C. Petito, Xiaoning Huang, and Sadiya S. Khan
#### April 2024 (Package Version 1.0.0)

## Introduction

The 'AHAprevent' package implements the American Heart Association's
Predicting Risk of Cardiovascular Disease EVENTs ("PREVENT") equations.
The PREVENT equations predict 10-year and 30-year risk for total CVD,
ASCVD, and HF. These equations reflect the interplay between the
cardiovascular system, chronic kidney disease, and metabolic health
(Khan et al., 2024; Khan et al., 2023).  

This package includes five functions that each output 10-year and
30-year risks for total CVD, ASCVD, and HF (absolute risks, percent):

-   prevent_base: Base equation
-   prevent_uacr: Base + UACR equation
-   prevent_hba1c: Base + HbA1c equation
-   prevent_sdi: Base + SDI equation
-   prevent_full: Full equation (Base + UACR + HbA1c + SDI)

## Functions

prevent_base(sex, age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat,
statin)

prevent_uacr(sex, age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat,
statin, uacr)

prevent_hba1c(sex, age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat,
statin, hba1c)

prevent_sdi(sex, age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat,
statin, sdi)

prevent_full(sex, age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat,
statin, uacr, hba1c, sdi)

### Arguments

**sex:** Sex, numeric.

-   0 = male
-   1 = female

**age:** Age (30-79 yrs for 10-year risk, 30-59 yrs for 30-year risk),
numeric.

**tc:** Total cholesterol (130-320 mg/dL), numeric.

> *Used in the calculation of non-HDL cholesterol for input into equations, where non-HDL = TC - HDL.*

**hdl:** High density lipoprotein cholesterol (20-100 mg/dL), numeric.

**sbp:** Systolic blood pressure (90-200 mmHg), numeric.

**dm:** Diabetes status (0 or 1), numeric.

-   0 = no history of diabetes
-   1 = any history of diabetes

**smoking:** Smoking status (0 or 1), numeric.

-   0 = non-smoking individual
-   1 = current smoking

**bmi:** Body mass index (18.5-39.9 kg/m\^2), numeric.

**egfr:** Estimated glomerular filtration rate (\>0
mL/min/1.73m\^2),numeric.

> *Calculated using the 2021 CKD-EPI creatinine equation (Inker et al., 2021).*

**bptreat:** Treatment for hypertension (0 or 1), numeric.

-   0 = no treatment
-   1 = any treatment

**statin:** Statin use (0 or 1), numeric.

-   0 = no statin use
-   1 = any statin use

**uacr:** Urine albumin-creatinine ratio (≥0 mg/g), numeric. If uacr =
NA, missing coefficient will be used for uacr.

**hba1c:** Hemoglobin A1c (\>0 percent), numeric. If hba1c = NA, missing
coefficient will be used for hba1c.

**sdi:** Social deprivation index decile (integer 1-10), numeric. The original zip code-based SDI must be recoded as a decile for input into these equations, please see crosswalk below. If sdi = NA, missing coefficient will be used for sdi. 

> *From 2015-2019 American Community Survey Data ("Social deprivation index", 2018).*
> | Zip-code based SDI value | Input for PREVENT sdi variable |
> | --- | --- |
> | SDI 1-10 | 1 |
> | SDI 11-20 | 2 |
> | SDI 21-30 | 3 |
> | SDI 31-40 | 4 |
> | SDI 41-50 | 5 |
> | SDI 51-60 | 6 |
> | SDI 61-70 | 7 |
> | SDI 71-80 | 8 |
> | SDI 81-90 | 9 |
> | SDI 91-100 | 10 |

#### Missing arguments

Individuals missing any required input variables (sex, age, sbp, dm,
smoking, egfr, bptreat) will return "NA" since these are required
variables to calculate risk estimates. Cholesterol variables (tc, hdl,
statin) are required for total CVD and ASCVD risk calculations while bmi
is required for HF risk calculation; individuals missing these variables
will return "NA" only for the calculation of risks requiring the input.
For the optional add-on equations that incorporate uacr, hba1c, or sdi,
a missing coefficient is available and may be used when using this
package. If risk factor levels are out of range based on how this was
defined in the development of the equations (Khan et al., 2024), a risk
estimate will not be calculated and the function will return "NA".

### Value

The 'AHAprevent' functions return a data frame containing six variables
(where "model" refers to "base", "uacr", "hba1c", "sdi", or "full"):

-   **prevent_model_10yr_CVD:** Predicted 10-year Total CVD risk
-   **prevent_model_30yr_CVD:** Predicted 30-year Total CVD risk
-   **prevent_model_10yr_ASCVD:** Predicted 10-year ASCVD risk
-   **prevent_model_30yr_ASCVD:** Predicted 30-year ASCVD risk
-   **prevent_model_10yr_HF:** Predicted 10-year HF risk
-   **prevent_model_30yr_HF:** Predicted 30-year HF risk

### Examples

Calculate predicted risks for a 45-year-old woman with a TC of 200 mg/dL
and HDL-C of 60 mg/dL (not on statin therapy), a systolic blood pressure
of 120 mm Hg (not on anti-hypertensive treatment), has diabetes, does
not smoke, with a BMI of 25 kg/m\^2 and eGFR of 95 mL/min/1.73m\^2.

```{r}
prevent_base(sex = 1, age = 45, tc = 200, hdl = 60, sbp = 120, dm = 1, smoking = 0, bmi = 25, egfr = 95, bptreat = 0, statin = 0)
```

Calculate predicted 10-year risks only for 75-year old man with UACR =
10 mg/g (no 30-year risks calculated due to age \> 75).

```{r}
prevent_uacr(sex = 0, age = 75, tc = 240, hdl = 90, sbp = 130, dm = 0, smoking = 0, bmi = 30, egfr= 105, bptreat = 1, statin = 1, uacr = 10)
```

Calculate predicted total CVD and ASCVD risks only for 39-year old woman
with diabetes and an HbA1c = 8% (no HF risks calculated due to missing
BMI).

```{r}
prevent_hba1c(sex = 1, age = 39, tc = 190, hdl = 50, sbp = 110, dm = 1, smoking = 0, bmi = NA, egfr = 120, bptreat = 0, statin = 0, hba1c = 8)
```

Calculate predicted HF risks only for 58-year old man with SDI = 8th
decile (no CVD/ASCVD risks calculated due to missing cholesterol/statin
variables).

```{r}
prevent_sdi(sex = 0, age = 58, tc = 267, hdl = NA, sbp = 150, dm = 0, smoking = 0, bmi = 35, egfr = 45, bptreat = 1, statin = NA, sdi = 8)
```

Calculate predicted risks for an existing data frame.

```{r}
## Create data frame
yourdata <- data.frame(sex = c(1, 0, 1, 0),
            age = c(45, 75, 39, 58),
            tc = c(200, 240, 190, 267),
            hdl = c(60, 90, 50, NA),
            sbp = c(120, 130, 110, 150),
            dm  = c(1, 0, 1, 0),
            smoking = c(1, 0, 0, 0),
            bmi = c(25, 30, NA, 35),
            egfr = c(95, 105, 120, 45),
            bptreat = c(0, 1, 0, 1),
            statin = c(0, 1, 0, NA),
            uacr = c(150, 10, 500, 45),
            hba1c = c(8.5, 4, 6, 10.5),
            sdi = c(10, 3, 8, 5))

## Calculate risk scores for data frame    
riskscores <- prevent_full(yourdata$sex, yourdata$age, yourdata$tc, yourdata$hdl,yourdata$sbp, yourdata$dm, yourdata$smoking, yourdata$bmi, yourdata$egfr, yourdata$bptreat, yourdata$statin, yourdata$uacr, yourdata$hba1c, yourdata$sdi)

## Append generated risk scores to original data frame
yourdata_riskscores <- cbind(yourdata, riskscores)

## The final data frame
print(yourdata_riskscores)
```

## Citation

After using the 'AHAprevent' package, please cite the package as:

Krishnan, V., Petito, L. C., Huang, X., & Khan, S. S. (2024). 'AHAprevent': AHA PREVENT equations for R. R package version 1.0.0. *[Open source access available at https://professional.heart.org/en/guidelines-and-statements/about-prevent-calculator]*


## References

Inker, L. A., Eneanya, N. D., Coresh, J., Tighiouart, H., Wang, D.,
Sang, Y., Crews, D. C., Doria, A., Estrella, M. M., Froissart, M.,
Grams, M. E., Greene, T., Grubb, A., Gudnason, V., Gutiérrez, O. M.,
Kalil, R., Karger, A. B., Mauer, M., Navis, G., Nelson, R. G., Poggio,
E. D., Rodby, R., Rossing, P., Rule, A. D., Selvin, E., Seegmiller, J.
C., Shlipak, M. G., Torres, V. E., Yang, W., Ballew, S. H., Couture, S.
J., Powe, N. R., & Levey, A. S., for the Chronic Kidney Disease
Epidemiology Collaboration (2021). New Creatinine- and Cystatin C-Based
Equations to Estimate GFR without Race. *The New England journal of
medicine*, 385(19), 1737-1749. <https://doi.org/10.1056/NEJMoa2102953>

Khan, S. S., Coresh, J., Pencina, M. J., Ndumele, C. E., Rangaswami, J.,
Chow, S. L., Palaniappan, L. P., Sperling, L. S., Virani, S. S., Ho, J.
E., Neeland, I. J., Tuttle, K. R., Rajgopal Singh, R., Elkind, M. S. V.,
Lloyd-Jones, D. M., & American Heart Association (2023). Novel
Prediction Equations for Absolute Risk Assessment of Total
Cardiovascular Disease Incorporating Cardiovascular-Kidney-Metabolic
Health: A Scientific Statement From the American Heart Association.
*Circulation, 148(24)*, 1982--2004.
<https://doi.org/10.1161/CIR.0000000000001191>

Khan, S. S., Matsushita, K., Sang, Y., Ballew, S. H., Grams, M. E.,
Surapaneni, A., Blaha, M. J., Carson, A. P., Chang, A. R., Ciemins, E.,
Go, A. S., Gutierrez, O. M., Hwang, S. J., Jassal, S. K., Kovesdy, C.
P., Lloyd-Jones, D. M., Shlipak, M. G., Palaniappan, L. P., Sperling,
L., Virani, S. S., Tuttle, K., Neeland, I. J., Chow, S. L., Rangaswami,
J., Pencina, M. J., Ndumele, C. E., & Coresh, J., for the Chronic Kidney
Disease Prognosis Consortium and the American Heart Association
Cardiovascular-Kidney-Metabolic Science Advisory Group (2024).
Development and Validation of the American Heart Association Predicting
Risk of Cardiovascular Disease EVENTs (PREVENT) Equations.
*Circulation*, 149(6), 430-449.
<https://doi.org/10.1161/CIRCULATIONAHA.123.067626>

*Social deprivation index (SDI)*. (2018, November 5). Robert Graham
Center - Policy Studies in Family Medicine & Primary Care.
<https://www.graham-center.org/rgc/maps-data-tools/sdi/social-deprivation-index.html>
