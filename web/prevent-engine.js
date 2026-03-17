/* eslint-disable no-mixed-operators */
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
    base: {
      0: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.031168 + 0.7688528*(age - 55)/10 + 0.0736174*(mmolConversion(tc - hdl) - 3.5) - 0.0954431*(mmolConversion(hdl) - 1.3)/(0.3) - 0.4347345*(Math.min(sbp, 110) - 110)/20 + 0.3362658*(Math.max(sbp, 110) - 130)/20 + 0.7692857*(dm) + 0.4386871*(smoking) + 0.5378979*(Math.min(egfr, 60) - 60)/(-15) + 0.0164827*(Math.max(egfr, 60) - 90)/(-15) + 0.288879*(bptreat) - 0.1337349*(statin) - 0.0475924*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.150273*(statin)*(mmolConversion(tc - hdl) - 3.5) - 0.0517874*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.0191169*(age - 55)/10*(mmolConversion(hdl) - 1.3)/(0.3) - 0.1049477*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2251948*(age - 55)/10*(dm) - 0.0895067*(age - 55)/10*(smoking) - 0.1543702*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.500655 + 0.7099847*(age - 55)/10 + 0.1658663*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1144285*(mmolConversion(hdl) - 1.3)/0.3 - 0.2837212*(Math.min(sbp, 110) - 110)/20 + 0.3239977*(Math.max(sbp, 110) - 130)/20 + 0.7189597*(dm) + 0.3956973*(smoking) + 0.3690075*(Math.min(egfr, 60) - 60)/(-15) + 0.0203619*(Math.max(egfr, 60) - 90)/(-15) + 0.2036522*(bptreat) - 0.0865581*(statin) - 0.0322916*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.114563*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0300005*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0232747*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0927024*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2018525*(age - 55)/10*(dm) - 0.0970527*(age - 55)/10*(smoking) - 0.1217081*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.946391 + 0.8972642*(age - 55)/10 - 0.6811466*(Math.min(sbp, 110) - 110)/20 + 0.3634461*(Math.max(sbp, 110) - 130)/20 + 0.923776*(dm) + 0.5023736*(smoking) - 0.0485841*(Math.min(bmi, 30) - 25)/5 + 0.3726929*(Math.max(bmi, 30) - 30)/5 + 0.6926917*(Math.min(egfr, 60) - 60)/(-15) + 0.0251827*(Math.max(egfr, 60) - 90)/(-15) + 0.2980922*(bptreat) - 0.0497731*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1289201*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3040924*(age - 55)/10*(dm) - 0.1401688*(age - 55)/10*(smoking) + 0.0068126*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1797778*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.148204 + 0.4627309*(age - 55)/10 - 0.0984281*(((age - 55)/10)**2) + 0.0836088*(mmolConversion(tc - hdl) - 3.5) + (-0.1029824)*(mmolConversion(hdl) - 1.3)/(0.3) + (-0.2140352)*(Math.min(sbp, 110) - 110)/20 + 0.2904325*(Math.max(sbp, 110) - 130)/20 + 0.5331276*(dm) + 0.2141914*(smoking) + 0.1155556*(Math.min(egfr, 60) - 60)/(-15) + 0.0603775*(Math.max(egfr, 60) - 90)/(-15) + 0.232714*(bptreat) + (-0.0272112)*(statin) + (-0.0384488)*(bptreat)*(Math.max(sbp, 110) - 130)/20 + (0.134192)*(statin)*(mmolConversion(tc - hdl) - 3.5) + (-0.0511759)*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.0165865*(age - 55)/10*(mmolConversion(hdl) - 1.3)/(0.3) + (-0.1101437)*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 + (-0.2585943)*(age - 55)/10*(dm) + (-0.1566406)*(age - 55)/10*(smoking) + (-0.1166776)*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.736444 + 0.3994099*((age - 55)/10) - 0.0937484*((age - 55)/10) ** 2 + 0.1744643*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.120203*(mmolConversion(hdl)- 1.3)/0.3 - 0.0665117*(Math.min(sbp, 110) - 110)/20 + 0.2753037*(Math.max(sbp, 110) - 130)/20 + 0.4790257*(dm) + 0.1782635*(smoking) - 0.0218789*(Math.min(egfr, 60) - 60)/(-15) + 0.0602553*(Math.max(egfr, 60) - 90)/(-15) + 0.1421182*(bptreat) + 0.0135996*(statin) - 0.0218265*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1013148*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0312619*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.020673*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0920935*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2159947*(age - 55)/10*(dm) - 0.1548811*(age - 55)/10*(smoking) - 0.0712547*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.95751 + 0.5681541*((age - 55)/10) - 0.1048388*((age - 55)/10) ** 2 - 0.4761564*(Math.min(sbp, 110) - 110)/20 + 0.30324*(Math.max(sbp, 110) - 130)/20 + 0.6840338*(dm) + 0.2656273*(smoking) + 0.0833107*(Math.min(bmi, 30) - 25)/5 + 0.26999*(Math.max(bmi, 30) - 30)/5 + 0.2541805*(Math.min(egfr, 60) - 60)/(-15) + 0.0638923*(Math.max(egfr, 60) - 90)/(-15) + 0.2583631*(bptreat) - 0.0391938*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1269124*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3273572*(age - 55)/10*(dm) - 0.2043019*(age - 55)/10*(smoking) - 0.0182831*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1342618*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15)
      },
      1: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.307728 + 0.7939329*(age - 55)/10 + 0.0305239*(mmolConversion(tc - hdl) - 3.5) - 0.1606857*(mmolConversion(hdl) - 1.3)/(0.3) - 0.2394003*(Math.min(sbp, 110) - 110)/20 + 0.360078*(Math.max(sbp, 110) - 130)/20 + 0.8667604*(dm) + 0.5360739*(smoking) + 0.6045917*(Math.min(egfr, 60) - 60)/(-15) + 0.0433769*(Math.max(egfr, 60) - 90)/(-15) + 0.3151672*(bptreat) - 0.1477655*(statin) - 0.0663612*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1197879*(statin)*(mmolConversion(tc - hdl) - 3.5) - 0.0819715*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.0306769*(age - 55)/10*(mmolConversion(hdl) - 1.3)/(0.3) - 0.0946348*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.27057*(age - 55)/10*(dm) - 0.078715*(age - 55)/10*(smoking) - 0.1637806*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.819975 + 0.719883*(age - 55)/10 + 0.1176967*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.151185*(mmolConversion(hdl) - 1.3)/0.3 - 0.0835358*(Math.min(sbp, 110) - 110)/20 + 0.3592852*(Math.max(sbp, 110) - 130)/20 + 0.8348585*(dm) + 0.4831078*(smoking) + 0.4864619*(Math.min(egfr, 60) - 60)/(-15) + 0.0397779*(Math.max(egfr, 60) - 90)/(-15) + 0.2265309*(bptreat) - 0.0592374*(statin) - 0.0395762*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0844423*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0567839*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0325692*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.1035985*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2417542*(age - 55)/10*(dm) - 0.0791142*(age - 55)/10*(smoking) - 0.1671492*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.310409 + 0.8998235*(age - 55)/10 - 0.4559771*(Math.min(sbp, 110) - 110)/20 + 0.3576505*(Math.max(sbp, 110) - 130)/20 + 1.038346*(dm) + 0.583916*(smoking) - 0.0072294*(Math.min(bmi, 30) - 25)/5 + 0.2997706*(Math.max(bmi, 30) - 30)/5 + 0.7451638*(Math.min(egfr, 60) - 60)/(-15) + 0.0557087*(Math.max(egfr, 60) - 90)/(-15) + 0.3534442*(bptreat) - 0.0981511*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0946663*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3581041*(age - 55)/10*(dm) - 0.1159453*(age - 55)/10*(smoking) - 0.003878*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1884289*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.318827 + 0.5503079*(age - 55)/10 - 0.0928369*(((age - 55)/10)**2) + 0.0409794*(mmolConversion(tc - hdl) - 3.5) + (-0.1663306)*(mmolConversion(hdl) - 1.3)/(0.3) + (-0.1628654)*(Math.min(sbp, 110) - 110)/20 + 0.3299505*(Math.max(sbp, 110) - 130)/20 + 0.6793894*(dm) + 0.3196112*(smoking) + 0.1857101*(Math.min(egfr, 60) - 60)/(-15) + 0.0553528*(Math.max(egfr, 60) - 90)/(-15) + 0.2894*(bptreat) + (-0.075688)*(statin) + (-0.056367)*(bptreat)*(Math.max(sbp, 110) - 130)/20 + (0.1071019)*(statin)*(mmolConversion(tc - hdl) - 3.5) + (-0.0751438)*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + (0.0301786)*(age - 55)/10*(mmolConversion(hdl) - 1.3)/(0.3) + (-0.0998776)*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 + (-0.3206166)*(age - 55)/10*(dm) + (-0.1607862)*(age - 55)/10*(smoking) + (-0.1450788)*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.974074 + 0.4669202*((age - 55)/10) - 0.0893118*((age - 55)/10) ** 2 + 0.1256901*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1542255*(mmolConversion(hdl)- 1.3)/0.3 - 0.0018093*(Math.min(sbp, 110) - 110)/20 + 0.322949*(Math.max(sbp, 110) - 130)/20 + 0.6296707*(dm) + 0.268292*(smoking) + 0.100106*(Math.min(egfr, 60) - 60)/(-15) + 0.0499663*(Math.max(egfr, 60) - 90)/(-15) + 0.1875292*(bptreat) + 0.0152476*(statin) - 0.0276123*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0736147*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0521962*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0316918*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1046101*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2727793*(age - 55)/10*(dm) - 0.1530907*(age - 55)/10*(smoking) - 0.1299149*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.205379 + 0.6254374*((age - 55)/10) - 0.0983038*((age - 55)/10) ** 2 - 0.3919241*(Math.min(sbp, 110) - 110)/20 + 0.3142295*(Math.max(sbp, 110) - 130)/20 + 0.8330787*(dm) + 0.3438651*(smoking) + 0.0594874*(Math.min(bmi, 30) - 25)/5 + 0.2525536*(Math.max(bmi, 30) - 30)/5 + 0.2981642*(Math.min(egfr, 60) - 60)/(-15) + 0.0667159*(Math.max(egfr, 60) - 90)/(-15) + 0.333921*(bptreat) - 0.0893177*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0974299*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.404855*(age - 55)/10*(dm) - 0.1982991*(age - 55)/10*(smoking) - 0.0035619*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1564215*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15)
      }
    },
    full: {
      0: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.631387 + 0.7847578*((age - 55)/10) + 0.0534485*(mmolConversion(tc - hdl) - 3.5) - 0.0911282*(mmolConversion(hdl) - 1.3)/0.3 - 0.4921973*(Math.min(sbp, 110) - 110)/20 + 0.2972415*(Math.max(sbp, 110) - 130)/20 + 0.4527054*(dm) + 0.3726641*(smoking) + 0.3886854*(Math.min(egfr, 60) - 60)/(-15) + 0.0081661*(Math.max(egfr, 60) - 90)/(-15) + 0.2508052*(bptreat) - 0.1538484*(statin) - 0.0474695*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1415382*(statin)*(mmolConversion(tc - hdl) - 3.5) - 0.0436455*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.0199549*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.1022686*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1762507*(age - 55)/10*(dm) - 0.0715873*(age - 55)/10*(smoking) - 0.1428668*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.0802431*(2-sdiCat(sdi))*(sdiCat(sdi)) + 0.275073*(sdiCat(sdi)-1)*(0.5*sdiCat(sdi))) : (0.144759))) + (((uacr != null) ? (0.1772853*Math.log(adjust(uacr))) : (0.1095674))) + (((hba1c != null) ? (0.1165698*(hba1c-5.3)*(dm) + 0.1048297*(hba1c-5.3)*(1 - dm)) : (-0.0230072))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.969788 + 0.7128741*((age - 55)/10) + 0.1465201*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1125794*(mmolConversion(hdl) - 1.3)/0.3 - 0.3387216*(Math.min(sbp, 110) - 110)/20 + 0.2980252*(Math.max(sbp, 110) - 130)/20 + 0.399583*(dm) + 0.3379111*(smoking) + 0.2582604*(Math.min(egfr, 60) - 60)/(-15) + 0.0147769*(Math.max(egfr, 60) - 90)/(-15) + 0.1686621*(bptreat) - 0.1073619*(statin) - 0.0381038*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1034169*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0228755*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0267453*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0897449*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1497464*(age - 55)/10*(dm) - 0.077206*(age - 55)/10*(smoking) - 0.1198368*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.0651121*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2676683*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1388492))) + (((uacr != null) ? (0.1375837*Math.log(adjust(uacr))) : (0.0652944))) + (((hba1c != null) ? (0.101282*(hba1c-5.3)*(dm) + 0.1092726*(hba1c-5.3)*(1-dm)) : (-0.0112852))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.663513 + 0.9095703*((age - 55)/10) - 0.6765184*(Math.min(sbp, 110) - 110)/20 + 0.3111651*(Math.max(sbp, 110) - 130)/20 + 0.5535052*(dm) + 0.4326811*(smoking) - 0.0854286*(Math.min(bmi, 30) - 25)/5 + 0.3551736*(Math.max(bmi, 30) - 30)/5 + 0.5102245*(Math.min(egfr, 60) - 60)/(-15) + 0.015472*(Math.max(egfr, 60) - 90)/(-15) + 0.2570964*(bptreat) - 0.0591177*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1219056*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2437577*(age - 55)/10*(dm) - 0.105363*(age - 55)/10*(smoking) + 0.0037907*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1660207*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.1106372*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.3371204*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1694628))) + (((uacr != null) ? (0.2164607*Math.log(adjust(uacr))) : (0.1702805))) + (((hba1c != null) ? (0.148297*(hba1c-5.3)*(dm) + 0.1234088*(hba1c-5.3)*(1-dm)) : (-0.0234637))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.504558 + 0.4427595*((age - 55)/10) - 0.1064108*(((age - 55)/10)**2) + 0.0629381*(mmolConversion(tc - hdl) - 3.5) - 0.1015427*(mmolConversion(hdl) - 1.3)/0.3 - 0.2542326*(Math.min(sbp, 110) - 110)/20 + 0.2549679*(Math.max(sbp, 110) - 130)/20 + 0.333835*(dm) + 0.1873833*(smoking) + 0.0246102*(Math.min(egfr, 60) - 60)/(-15) + 0.0552014*(Math.max(egfr, 60) - 90)/(-15) + 0.1979729*(bptreat) - 0.0407714*(statin) - 0.0365522*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1232822*(statin)*(mmolConversion(tc - hdl) - 3.5) - 0.0441334*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.0177865*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.1046657*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2116113*(age - 55)/10*(dm) - 0.1277905*(age - 55)/10*(smoking) - 0.0955922*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.0256704*(2 - sdiCat(sdi))*(sdiCat(sdi)) + 0.1887637*(sdiCat(sdi)-1)*(0.5*sdiCat(sdi))) : (0.089241))) + (((uacr != null) ? (0.0894596*Math.log(adjust(uacr))) : (0.0710124))) + (((hba1c != null) ? (0.0676202*(hba1c-5.3)*(dm) + 0.063409*(hba1c-5.3)*(1 - dm)) : (0.0038783))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.985368 + 0.3743566*((age - 55)/10) - 0.0995499*((age - 55)/10) ** 2 + 0.1544808*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1215297*(mmolConversion(hdl)- 1.3)/0.3 - 0.1083968*(Math.min(sbp, 110) - 110)/20 + 0.2555179*(Math.max(sbp, 110) - 130)/20 + 0.2696998*(dm) + 0.1628432*(smoking) - 0.077507*(Math.min(egfr, 60) - 60)/(-15) + 0.0583407*(Math.max(egfr, 60) - 90)/(-15) + 0.1120322*(bptreat) - 0.0025063*(statin) - 0.0256116*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0886745*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0254507*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0244639*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0869146*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.165745*(age - 55)/10*(dm) - 0.1244714*(age - 55)/10*(smoking) - 0.0624552*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.015675*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.1864231*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.0845697))) + (((uacr != null) ? (0.0560171*Math.log(adjust(uacr))) : (0.0252244))) + (((hba1c != null) ? (0.0501422*(hba1c-5.3)*(dm) + 0.0722905*(hba1c-5.3)*(1-dm)) : (0.0114945))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.425439 + 0.5478829*((age - 55)/10) - 0.1111928*((age - 55)/10) ** 2 - 0.4547346*(Math.min(sbp, 110) - 110)/20 + 0.2527602*(Math.max(sbp, 110) - 130)/20 + 0.4385384*(dm) + 0.2397952*(smoking) + 0.0640931*(Math.min(bmi, 30) - 25)/5 + 0.2643081*(Math.max(bmi, 30) - 30)/5 + 0.1354588*(Math.min(egfr, 60) - 60)/(-15) + 0.0570689*(Math.max(egfr, 60) - 90)/(-15) + 0.220666*(bptreat) - 0.0436769*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1168376*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2730055*(age - 55)/10*(dm) - 0.1573691*(age - 55)/10*(smoking) - 0.0174998*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1128676*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.057746*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2446441*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1076782))) + (((uacr != null) ? (0.1233486*Math.log(adjust(uacr))) : (0.1274796))) + (((hba1c != null) ? (0.0985062*(hba1c-5.3)*(dm) + 0.0804844*(hba1c-5.3)*(1-dm)) : (0.0022806)))
      },
      1: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.860385 + 0.7716794*((age - 55)/10) + 0.0062109*(mmolConversion(tc - hdl) - 3.5) - 0.1547756*(mmolConversion(hdl) - 1.3)/0.3 - 0.1933123*(Math.min(sbp, 110) - 110)/20 + 0.3071217*(Math.max(sbp, 110) - 130)/20 + 0.496753*(dm) + 0.466605*(smoking) + 0.4780697*(Math.min(egfr, 60) - 60)/(-15) + 0.0529077*(Math.max(egfr, 60) - 90)/(-15) + 0.3034892*(bptreat) - 0.1556524*(statin) - 0.0667026*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1061825*(statin)*(mmolConversion(tc - hdl) - 3.5) - 0.0742271*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.0288245*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0875188*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2267102*(age - 55)/10*(dm) - 0.0676125*(age - 55)/10*(smoking) - 0.1493231*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.1361989*(2-sdiCat(sdi))*(sdiCat(sdi)) + 0.2261596*(sdiCat(sdi)-1)*(0.5*sdiCat(sdi))) : (0.1804508))) + (((uacr != null) ? (0.1645922*Math.log(adjust(uacr))) : (0.0198413))) + (((hba1c != null) ? (0.1298513*(hba1c-5.3)*(dm) + 0.1412555*(hba1c-5.3)*(1 - dm)) : (-0.0031658))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.291503 + 0.7023067*((age - 55)/10) + 0.0898765*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1407316*(mmolConversion(hdl) - 1.3)/0.3 - 0.0256648*(Math.min(sbp, 110) - 110)/20 + 0.314511*(Math.max(sbp, 110) - 130)/20 + 0.4799217*(dm) + 0.4062049*(smoking) + 0.3847744*(Math.min(egfr, 60) - 60)/(-15) + 0.0495174*(Math.max(egfr, 60) - 90)/(-15) + 0.2133861*(bptreat) - 0.0678552*(statin) - 0.0451416*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0788187*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0535985*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0291762*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0961839*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2001466*(age - 55)/10*(dm) - 0.0586472*(age - 55)/10*(smoking) - 0.1537791*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.1413965*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.228136*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1588908))) + (((uacr != null) ? (0.1371824*Math.log(adjust(uacr))) : (0.0061613))) + (((hba1c != null) ? (0.123192*(hba1c-5.3)*(dm) + 0.1410572*(hba1c-5.3)*(1-dm)) : (0.005866))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.896524 + 0.884209*((age - 55)/10) - 0.421474*(Math.min(sbp, 110) - 110)/20 + 0.3002919*(Math.max(sbp, 110) - 130)/20 + 0.6170359*(dm) + 0.5380269*(smoking) - 0.0191335*(Math.min(bmi, 30) - 25)/5 + 0.2764302*(Math.max(bmi, 30) - 30)/5 + 0.5975847*(Math.min(egfr, 60) - 60)/(-15) + 0.0654197*(Math.max(egfr, 60) - 90)/(-15) + 0.3313614*(bptreat) - 0.1002304*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0845363*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2989062*(age - 55)/10*(dm) - 0.1111354*(age - 55)/10*(smoking) + 0.0008104*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1666635*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.1213034*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2314147*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1819138))) + (((uacr != null) ? (0.1948135*Math.log(adjust(uacr))) : (0.0395368))) + (((hba1c != null) ? (0.176668*(hba1c-5.3)*(dm) + 0.1614911*(hba1c-5.3)*(1-dm)) : (-0.0010583))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.748475 + 0.5073749*((age - 55)/10) - 0.0981751*(((age - 55)/10)**2) + 0.0162303*(mmolConversion(tc - hdl) - 3.5) - 0.1617147*(mmolConversion(hdl) - 1.3)/0.3 - 0.1111241*(Math.min(sbp, 110) - 110)/20 + 0.282946*(Math.max(sbp, 110) - 130)/20 + 0.4004069*(dm) + 0.2918701*(smoking) + 0.1017102*(Math.min(egfr, 60) - 60)/(-15) + 0.0622643*(Math.max(egfr, 60) - 90)/(-15) + 0.2872416*(bptreat) - 0.0768135*(statin) - 0.0557282*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0917585*(statin)*(mmolConversion(tc - hdl) - 3.5) - 0.0679131*(age - 55)/10*(mmolConversion(tc - hdl) - 3.5) + 0.029076*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0907755*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2702118*(age - 55)/10*(dm) - 0.1373216*(age - 55)/10*(smoking) - 0.1255864*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.1067741*(2 - sdiCat(sdi))*( sdiCat(sdi)) + 0.1853138*(sdiCat(sdi)-1)*(0.5*sdiCat(sdi))) : (0.1567115))) + (((uacr != null) ? (0.1028065*Math.log(adjust(uacr))) : (-0.0006181))) + (((hba1c != null) ? (0.0925285*(hba1c-5.3)*(dm) + 0.0975598*(hba1c-5.3)*(1 - dm)) : (0.0101713))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.314066 + 0.4386739*((age - 55)/10) - 0.0921956*((age - 55)/10) ** 2 + 0.0977728*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1453525*(mmolConversion(hdl)- 1.3)/0.3 + 0.0590925*(Math.min(sbp, 110) - 110)/20 + 0.2862862*(Math.max(sbp, 110) - 130)/20 + 0.3669136*(dm) + 0.2354695*(smoking) + 0.0354338*(Math.min(egfr, 60) - 60)/(-15) + 0.0573093*(Math.max(egfr, 60) - 90)/(-15) + 0.1840085*(bptreat) + 0.0117504*(statin) - 0.0331945*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0664311*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0492826*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0288888*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0964709*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2279648*(age - 55)/10*(dm) - 0.120405*(age - 55)/10*(smoking) - 0.1157635*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.1107632*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.1840367*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1308962))) + (((uacr != null) ? (0.0810739*Math.log(adjust(uacr))) : (-0.0147785))) + (((hba1c != null) ? (0.0794709*(hba1c-5.3)*(dm) + 0.1002615*(hba1c-5.3)*(1-dm)) : (0.017301))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.642208 + 0.5927507*((age - 55)/10) - 0.1028754*((age - 55)/10) ** 2 - 0.3593781*(Math.min(sbp, 110) - 110)/20 + 0.2628556*(Math.max(sbp, 110) - 130)/20 + 0.5113472*(dm) + 0.347344*(smoking) + 0.0564656*(Math.min(bmi, 30) - 25)/5 + 0.2363857*(Math.max(bmi, 30) - 30)/5 + 0.1971295*(Math.min(egfr, 60) - 60)/(-15) + 0.0735227*(Math.max(egfr, 60) - 90)/(-15) + 0.3219386*(bptreat) - 0.0880321*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0863132*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3425359*(age - 55)/10*(dm) - 0.181405*(age - 55)/10*(smoking) + 0.0031285*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1356989*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) + (((sdi != null) ? (0.0847634*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.18397*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1485802))) + (((uacr != null) ? (0.1273306*Math.log(adjust(uacr))) : (0.0167008))) + (((hba1c != null) ? (0.1378342*(hba1c-5.3)*(dm) + 0.1138832*(hba1c-5.3)*(1-dm)) : (0.0138979)))
      }
    },
    uacr: {
      0: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.510705 + 0.7768655*((age - 55)/10) + 0.0659949*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0951111*(mmolConversion(hdl) - 1.3)/0.3 - 0.420667*(Math.min(sbp, 110) - 110)/20 + 0.3120151*(Math.max(sbp, 110) - 130)/20 + 0.698521*(dm) + 0.4314669*(smoking) + 0.3841364*(Math.min(egfr, 60) - 60)/(-15) + 0.009384*(Math.max(egfr, 60) - 90)/(-15) + 0.2676494*(bptreat) - 0.1390966*(statin) - 0.0579315*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1383719*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0488332*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0200406*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.102454*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2236355*(age - 55)/10*(dm) - 0.089485*(age - 55)/10*(smoking) - 0.1321848*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1887974*Math.log(adjust(uacr))) : (0.0916979))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.85146 + 0.7141718*((age - 55)/10) + 0.1602194*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1139086*(mmolConversion(hdl) - 1.3)/0.3 - 0.2719456*(Math.min(sbp, 110) - 110)/20 + 0.3058719*(Math.max(sbp, 110) - 130)/20 + 0.6600631*(dm) + 0.3884022*(smoking) + 0.2466316*(Math.min(egfr, 60) - 60)/(-15) + 0.0151852*(Math.max(egfr, 60) - 90)/(-15) + 0.186167*(bptreat) - 0.0894395*(statin) - 0.0411884*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1058212*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.028089*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0240427*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0912325*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2004894*(age - 55)/10*(dm) - 0.096936*(age - 55)/10*(smoking) - 0.1022867*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1510073*Math.log(adjust(uacr))) : (0.0556))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.556907 + 0.9111795*((age - 55)/10) - 0.6693649*(Math.min(sbp, 110) - 110)/20 + 0.3290082*(Math.max(sbp, 110) - 130)/20 + 0.8377655*(dm) + 0.4978917*(smoking) - 0.042749*(Math.min(bmi, 30) - 25)/5 + 0.3624165*(Math.max(bmi, 30) - 30)/5 + 0.5075796*(Math.min(egfr, 60) - 60)/(-15) + 0.0137716*(Math.max(egfr, 60) - 90)/(-15) + 0.2739963*(bptreat) - 0.0645712*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1230039*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3013297*(age - 55)/10*(dm) - 0.1410318*(age - 55)/10*(smoking) + 0.0021531*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1548018*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.2306299*Math.log(adjust(uacr))) : (0.1472194))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.398727 + 0.464491*((age - 55)/10) - 0.0998895*((age - 55)/10) ** 2 + 0.0757606*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1031778*(mmolConversion(hdl)- 1.3)/0.3 - 0.1990714*(Math.min(sbp, 110) - 110)/20 + 0.2715816*(Math.max(sbp, 110) - 130)/20 + 0.4754637*(dm) + 0.2069672*(smoking) + 0.0331103*(Math.min(egfr, 60) - 60)/(-15) + 0.0540474*(Math.max(egfr, 60) - 90)/(-15) + 0.2189911*(bptreat) - 0.0331044*(statin) - 0.04534*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1214535*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0483995*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0178997*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1059324*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2492861*(age - 55)/10*(dm) - 0.1561543*(age - 55)/10*(smoking) - 0.1012429*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1007571*Math.log(adjust(uacr))) : (0.0572456))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.873449 + 0.3995607*((age - 55)/10) - 0.094557*((age - 55)/10) ** 2 + 0.1686692*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1202145*(mmolConversion(hdl)- 1.3)/0.3 - 0.0555561*(Math.min(sbp, 110) - 110)/20 + 0.2633566*(Math.max(sbp, 110) - 130)/20 + 0.4362036*(dm) + 0.1716233*(smoking) - 0.0775282*(Math.min(egfr, 60) - 60)/(-15) + 0.0561236*(Math.max(egfr, 60) - 90)/(-15) + 0.1319331*(bptreat) + 0.0102428*(statin) - 0.0269294*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0920557*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0297021*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0217935*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0893347*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2081467*(age - 55)/10*(dm) - 0.1542716*(age - 55)/10*(smoking) - 0.0597254*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.0684872*Math.log(adjust(uacr))) : (0.0193962))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.314872 + 0.5750236*((age - 55)/10) - 0.1062268*((age - 55)/10) ** 2 - 0.4633994*(Math.min(sbp, 110) - 110)/20 + 0.2742874*(Math.max(sbp, 110) - 130)/20 + 0.612208*(dm) + 0.2614987*(smoking) + 0.0895459*(Math.min(bmi, 30) - 25)/5 + 0.2632424*(Math.max(bmi, 30) - 30)/5 + 0.1430472*(Math.min(egfr, 60) - 60)/(-15) + 0.0535184*(Math.max(egfr, 60) - 90)/(-15) + 0.2417468*(bptreat) - 0.0498574*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1193827*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.316651*(age - 55)/10*(dm) - 0.2046122*(age - 55)/10*(smoking) - 0.0216878*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1165637*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1366452*Math.log(adjust(uacr))) : (0.1078355)))
      },
      1: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.738341 + 0.7969249*((age - 55)/10) + 0.0256635*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1588107*(mmolConversion(hdl) - 1.3)/0.3 - 0.2255701*(Math.min(sbp, 110) - 110)/20 + 0.3396649*(Math.max(sbp, 110) - 130)/20 + 0.8047515*(dm) + 0.5285338*(smoking) + 0.4803511*(Math.min(egfr, 60) - 60)/(-15) + 0.0434472*(Math.max(egfr, 60) - 90)/(-15) + 0.2985207*(bptreat) - 0.1497787*(statin) - 0.0742889*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.106756*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0778126*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0306768*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0907168*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2705122*(age - 55)/10*(dm) - 0.0830564*(age - 55)/10*(smoking) - 0.1389249*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1793037*Math.log(adjust(uacr))) : (0.0132073))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.174614 + 0.7201999*((age - 55)/10) + 0.1135771*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1493506*(mmolConversion(hdl) - 1.3)/0.3 - 0.0726677*(Math.min(sbp, 110) - 110)/20 + 0.3436259*(Math.max(sbp, 110) - 130)/20 + 0.7773094*(dm) + 0.4746662*(smoking) + 0.3824646*(Math.min(egfr, 60) - 60)/(-15) + 0.0394178*(Math.max(egfr, 60) - 90)/(-15) + 0.2125182*(bptreat) - 0.0603046*(statin) - 0.0466053*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0733118*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0534262*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0325689*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0999887*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2411762*(age - 55)/10*(dm) - 0.0826941*(age - 55)/10*(smoking) - 0.1444737*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1501217*Math.log(adjust(uacr))) : (0.0050257))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.841506 + 0.9145975*((age - 55)/10) - 0.4441346*(Math.min(sbp, 110) - 110)/20 + 0.3260323*(Math.max(sbp, 110) - 130)/20 + 0.9611365*(dm) + 0.5755787*(smoking) + 0.0008831*(Math.min(bmi, 30) - 25)/5 + 0.2988964*(Math.max(bmi, 30) - 30)/5 + 0.5915291*(Math.min(egfr, 60) - 60)/(-15) + 0.0556823*(Math.max(egfr, 60) - 90)/(-15) + 0.3314097*(bptreat) - 0.1078596*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0875231*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.356859*(age - 55)/10*(dm) - 0.1220248*(age - 55)/10*(smoking) - 0.0053637*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1610389*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.2197281*Math.log(adjust(uacr))) : (0.0326667))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.583738 + 0.5491768*((age - 55)/10) - 0.0937311*((age - 55)/10) ** 2 + 0.0359847*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1642965*(mmolConversion(hdl)- 1.3)/0.3 - 0.1483404*(Math.min(sbp, 110) - 110)/20 + 0.313353*(Math.max(sbp, 110) - 130)/20 + 0.6253766*(dm) + 0.3147172*(smoking) + 0.1094663*(Math.min(egfr, 60) - 60)/(-15) + 0.0550705*(Math.max(egfr, 60) - 90)/(-15) + 0.2782433*(bptreat) - 0.0786239*(statin) - 0.0628947*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.093204*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0710685*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0306363*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0951455*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3168231*(age - 55)/10*(dm) - 0.1636391*(age - 55)/10*(smoking) - 0.1265483*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1142251*Math.log(adjust(uacr))) : (-0.0055863))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.178888 + 0.4629669*((age - 55)/10) - 0.0902777*((age - 55)/10) ** 2 + 0.1215214*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1522069*(mmolConversion(hdl)- 1.3)/0.3 + 0.0092679*(Math.min(sbp, 110) - 110)/20 + 0.3113609*(Math.max(sbp, 110) - 130)/20 + 0.581256*(dm) + 0.263167*(smoking) + 0.0391726*(Math.min(egfr, 60) - 60)/(-15) + 0.0492959*(Math.max(egfr, 60) - 90)/(-15) + 0.1786178*(bptreat) + 0.0131058*(statin) - 0.0325135*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0617093*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0489189*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0321079*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1003185*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2684574*(age - 55)/10*(dm) - 0.1547301*(age - 55)/10*(smoking) - 0.1130703*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.0903471*Math.log(adjust(uacr))) : (-0.0145818))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.538952 + 0.6319513*((age - 55)/10) - 0.1009284*((age - 55)/10) ** 2 - 0.3787175*(Math.min(sbp, 110) - 110)/20 + 0.2863393*(Math.max(sbp, 110) - 130)/20 + 0.7631221*(dm) + 0.3355843*(smoking) + 0.0677084*(Math.min(bmi, 30) - 25)/5 + 0.2517238*(Math.max(bmi, 30) - 30)/5 + 0.1940067*(Math.min(egfr, 60) - 60)/(-15) + 0.0664006*(Math.max(egfr, 60) - 90)/(-15) + 0.3171436*(bptreat) - 0.0970661*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0896239*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.400743*(age - 55)/10*(dm) - 0.2042041*(age - 55)/10*(smoking) - 0.0054699*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.13602*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((uacr != null) ? (0.1486028*Math.log(adjust(uacr))) : (0.011608)))
      }
    },
    hba1c: {
      0: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.040901 + 0.7699177*((age - 55)/10) + 0.0605093*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0888525*(mmolConversion(hdl) - 1.3)/0.3 - 0.417713*(Math.min(sbp, 110) - 110)/20 + 0.3288657*(Math.max(sbp, 110) - 130)/20 + 0.4759471*(dm) + 0.4385663*(smoking) + 0.5334616*(Math.min(egfr, 60) - 60)/(-15) + 0.0206431*(Math.max(egfr, 60) - 90)/(-15) + 0.2917524*(bptreat) - 0.1383313*(statin) - 0.0482622*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1393796*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0463501*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0205926*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.1037717*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1737697*(age - 55)/10*(dm) - 0.0915839*(age - 55)/10*(smoking) - 0.1637039*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.13159*(hba1c-5.3)*(dm) + 0.1295185*(hba1c-5.3)*(1-dm)) : (-0.0128373))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.51835 + 0.7064146*((age - 55)/10) + 0.1532267*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1082166*(mmolConversion(hdl) - 1.3)/0.3 - 0.2675288*(Math.min(sbp, 110) - 110)/20 + 0.3173809*(Math.max(sbp, 110) - 130)/20 + 0.432604*(dm) + 0.3958842*(smoking) + 0.3665014*(Math.min(egfr, 60) - 60)/(-15) + 0.0250243*(Math.max(egfr, 60) - 90)/(-15) + 0.2061158*(bptreat) - 0.0899988*(statin) - 0.0334959*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1034168*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0255406*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0247538*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0917441*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1499195*(age - 55)/10*(dm) - 0.098089*(age - 55)/10*(smoking) - 0.1305231*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1157161*(hba1c-5.3)*(dm) + 0.1288303*(hba1c-5.3)*(1-dm)) : (-0.0010001))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.961954 + 0.911787*((age - 55)/10) - 0.6568071*(Math.min(sbp, 110) - 110)/20 + 0.3524645*(Math.max(sbp, 110) - 130)/20 + 0.5849752*(dm) + 0.5014014*(smoking) - 0.0512352*(Math.min(bmi, 30) - 25)/5 + 0.365294*(Math.max(bmi, 30) - 30)/5 + 0.6892219*(Math.min(egfr, 60) - 60)/(-15) + 0.0292377*(Math.max(egfr, 60) - 90)/(-15) + 0.3038296*(bptreat) - 0.0515032*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1262343*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2449514*(age - 55)/10*(dm) - 0.1392217*(age - 55)/10*(smoking) + 0.0009592*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1917105*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1652857*(hba1c-5.3)*(dm) + 0.1505859*(hba1c-5.3)*(1-dm)) : (-0.0113444))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.180767 + 0.4519873*((age - 55)/10) - 0.101624*((age - 55)/10) ** 2 + 0.0700456*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0968005*(mmolConversion(hdl)- 1.3)/0.3 - 0.1923527*(Math.min(sbp, 110) - 110)/20 + 0.2827043*(Math.max(sbp, 110) - 130)/20 + 0.3417152*(dm) + 0.2105272*(smoking) + 0.1113291*(Math.min(egfr, 60) - 60)/(-15) + 0.0640135*(Math.max(egfr, 60) - 90)/(-15) + 0.2334248*(bptreat) - 0.0299421*(statin) - 0.0393204*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1228854*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0463737*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0184599*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1085744*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2208049*(age - 55)/10*(dm) - 0.1577978*(age - 55)/10*(smoking) - 0.1179375*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.0768169*(hba1c-5.3)*(dm) + 0.0777295*(hba1c-5.3)*(1-dm)) : (0.0092204))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.777708 + 0.3883267*((age - 55)/10) - 0.0958114*((age - 55)/10) ** 2 + 0.1613374*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1144418*(mmolConversion(hdl)- 1.3)/0.3 - 0.0474338*(Math.min(sbp, 110) - 110)/20 + 0.2691281*(Math.max(sbp, 110) - 130)/20 + 0.2859773*(dm) + 0.1759553*(smoking) - 0.0242898*(Math.min(egfr, 60) - 60)/(-15) + 0.0644523*(Math.max(egfr, 60) - 90)/(-15) + 0.142874*(bptreat) + 0.0115062*(statin) - 0.02333*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0899664*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0275478*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.022573*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.090802*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1771894*(age - 55)/10*(dm) - 0.1548847*(age - 55)/10*(smoking) - 0.0732754*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.0591089*(hba1c-5.3)*(dm) + 0.0821158*(hba1c-5.3)*(1-dm)) : (0.0179755))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.974999 + 0.5703729*((age - 55)/10) - 0.1084544*((age - 55)/10) ** 2 - 0.4471767*(Math.min(sbp, 110) - 110)/20 + 0.2910152*(Math.max(sbp, 110) - 130)/20 + 0.4507242*(dm) + 0.259585*(smoking) + 0.0850676*(Math.min(bmi, 30) - 25)/5 + 0.2637222*(Math.max(bmi, 30) - 30)/5 + 0.2454706*(Math.min(egfr, 60) - 60)/(-15) + 0.0675649*(Math.max(egfr, 60) - 90)/(-15) + 0.2611991*(bptreat) - 0.0408908*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1241051*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2849461*(age - 55)/10*(dm) - 0.2032308*(age - 55)/10*(smoking) - 0.0239714*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.138301*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1101184*(hba1c-5.3)*(dm) + 0.0949198*(hba1c-5.3)*(1-dm)) : (0.0084192)))
      },
      1: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.306162 + 0.7858178*((age - 55)/10) + 0.0194438*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1521964*(mmolConversion(hdl) - 1.3)/0.3 - 0.2296681*(Math.min(sbp, 110) - 110)/20 + 0.3465777*(Math.max(sbp, 110) - 130)/20 + 0.5366241*(dm) + 0.5411682*(smoking) + 0.5931898*(Math.min(egfr, 60) - 60)/(-15) + 0.0472458*(Math.max(egfr, 60) - 90)/(-15) + 0.3158567*(bptreat) - 0.1535174*(statin) - 0.0687752*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1054746*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0761119*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0307469*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0905966*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2241857*(age - 55)/10*(dm) - 0.080186*(age - 55)/10*(smoking) - 0.1667286*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1338348*(hba1c-5.3)*(dm) + 0.1622409*(hba1c-5.3)*(1-dm)) : (-0.0142496))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.838746 + 0.7111831*((age - 55)/10) + 0.106797*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1425745*(mmolConversion(hdl) - 1.3)/0.3 - 0.0736824*(Math.min(sbp, 110) - 110)/20 + 0.3480844*(Math.max(sbp, 110) - 130)/20 + 0.5112951*(dm) + 0.4880292*(smoking) + 0.4754997*(Math.min(egfr, 60) - 60)/(-15) + 0.0438132*(Math.max(egfr, 60) - 90)/(-15) + 0.2259093*(bptreat) - 0.0648872*(statin) - 0.0437645*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0697082*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0506382*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0327475*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0996442*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1924338*(age - 55)/10*(dm) - 0.0803539*(age - 55)/10*(smoking) - 0.1682586*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1339055*(hba1c-5.3)*(dm) + 0.1596461*(hba1c-5.3)*(1-dm)) : (0.0015678))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.288225 + 0.8997391*((age - 55)/10) - 0.4422749*(Math.min(sbp, 110) - 110)/20 + 0.3378691*(Math.max(sbp, 110) - 130)/20 + 0.681284*(dm) + 0.5886005*(smoking) - 0.0148657*(Math.min(bmi, 30) - 25)/5 + 0.2958374*(Math.max(bmi, 30) - 30)/5 + 0.73447*(Math.min(egfr, 60) - 60)/(-15) + 0.05926*(Math.max(egfr, 60) - 90)/(-15) + 0.3543475*(bptreat) - 0.1002139*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0878765*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.303684*(age - 55)/10*(dm) - 0.1178943*(age - 55)/10*(smoking) - 0.008345*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1912183*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1856442*(hba1c-5.3)*(dm) + 0.1833083*(hba1c-5.3)*(1-dm)) : (-0.0143112))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.341059 + 0.5343493*((age - 55)/10) - 0.0952314*((age - 55)/10) ** 2 + 0.0298124*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1578451*(mmolConversion(hdl)- 1.3)/0.3 - 0.1504488*(Math.min(sbp, 110) - 110)/20 + 0.3173368*(Math.max(sbp, 110) - 130)/20 + 0.4314738*(dm) + 0.3209399*(smoking) + 0.1771435*(Math.min(egfr, 60) - 60)/(-15) + 0.0582828*(Math.max(egfr, 60) - 90)/(-15) + 0.2888947*(bptreat) - 0.0795886*(statin) - 0.0600438*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0920598*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0696108*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0308807*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0954051*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2763408*(age - 55)/10*(dm) - 0.1623944*(age - 55)/10*(smoking) - 0.1430514*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.0940543*(hba1c-5.3)*(dm) + 0.1116486*(hba1c-5.3)*(1-dm)) : (-0.0024798))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.011533 + 0.4555574*((age - 55)/10) - 0.0903501*((age - 55)/10) ** 2 + 0.1148321*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1458754*(mmolConversion(hdl)- 1.3)/0.3 + 0.0089323*(Math.min(sbp, 110) - 110)/20 + 0.3139029*(Math.max(sbp, 110) - 130)/20 + 0.386281*(dm) + 0.2714309*(smoking) + 0.0930987*(Math.min(egfr, 60) - 60)/(-15) + 0.0532216*(Math.max(egfr, 60) - 90)/(-15) + 0.1862181*(bptreat) + 0.0106964*(statin) - 0.0329713*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0583609*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0463273*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0324717*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1004777*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2266944*(age - 55)/10*(dm) - 0.1541859*(age - 55)/10*(smoking) - 0.1286005*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.0875827*(hba1c-5.3)*(dm) + 0.1126417*(hba1c-5.3)*(1-dm)) : (0.0124356))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.193553 + 0.6210856*((age - 55)/10) - 0.1000972*((age - 55)/10) ** 2 - 0.3773697*(Math.min(sbp, 110) - 110)/20 + 0.295316*(Math.max(sbp, 110) - 130)/20 + 0.5681692*(dm) + 0.3449139*(smoking) + 0.0540094*(Math.min(bmi, 30) - 25)/5 + 0.249767*(Math.max(bmi, 30) - 30)/5 + 0.2875781*(Math.min(egfr, 60) - 60)/(-15) + 0.0692013*(Math.max(egfr, 60) - 90)/(-15) + 0.3334936*(bptreat) - 0.0922339*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0907885*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3554646*(age - 55)/10*(dm) - 0.2008846*(age - 55)/10*(smoking) - 0.0079611*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.156803*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((hba1c != null) ? (0.1448336*(hba1c-5.3)*(dm) + 0.1277838*(hba1c-5.3)*(1-dm)) : (-0.0022589)))
      }
    },
    sdi: {
      0: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.159572 + 0.7756377*((age - 55)/10) + 0.0715325*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0976775*(mmolConversion(hdl) - 1.3)/0.3 - 0.5186614*(Math.min(sbp, 110) - 110)/20 + 0.3235653*(Math.max(sbp, 110) - 130)/20 + 0.7722496*(dm) + 0.3761129*(smoking) + 0.5180893*(Math.min(egfr, 60) - 60)/(-15) + 0.0118451*(Math.max(egfr, 60) - 90)/(-15) + 0.2634094*(bptreat) - 0.1455263*(statin) - 0.0367013*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1617785*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0507669*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0178356*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.1059337*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2236755*(age - 55)/10*(dm) - 0.0723216*(age - 55)/10*(smoking) - 0.1548205*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.0889119*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.291897*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1508151))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.624712 + 0.7150087*((age - 55)/10) + 0.1627339*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1194988*(mmolConversion(hdl) - 1.3)/0.3 - 0.363659*(Math.min(sbp, 110) - 110)/20 + 0.3179476*(Math.max(sbp, 110) - 130)/20 + 0.7156422*(dm) + 0.3404477*(smoking) + 0.3545754*(Math.min(egfr, 60) - 60)/(-15) + 0.0157875*(Math.max(egfr, 60) - 90)/(-15) + 0.1786233*(bptreat) - 0.1018269*(statin) - 0.028313*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1209467*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.0285806*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0247348*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0919494*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.1981491*(age - 55)/10*(dm) - 0.0776891*(age - 55)/10*(smoking) - 0.1284899*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.0728242*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2824453*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1437348))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.058977 + 0.894179*((age - 55)/10) - 0.7067398*(Math.min(sbp, 110) - 110)/20 + 0.350241*(Math.max(sbp, 110) - 130)/20 + 0.9252453*(dm) + 0.4364765*(smoking) - 0.0866297*(Math.min(bmi, 30) - 25)/5 + 0.3706765*(Math.max(bmi, 30) - 30)/5 + 0.6696768*(Math.min(egfr, 60) - 60)/(-15) + 0.0237374*(Math.max(egfr, 60) - 90)/(-15) + 0.2688352*(bptreat) - 0.0434892*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1297155*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.299086*(age - 55)/10*(dm) - 0.1079522*(age - 55)/10*(smoking) + 0.0130483*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1797791*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.1235632*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.3592212*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.17924))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.251031 + 0.437377*((age - 55)/10) - 0.104443*((age - 55)/10) ** 2 + 0.0812573*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1069199*(mmolConversion(hdl)- 1.3)/0.3 - 0.2786727*(Math.min(sbp, 110) - 110)/20 + 0.2729256*(Math.max(sbp, 110) - 130)/20 + 0.5279006*(dm) + 0.1878949*(smoking) + 0.0866569*(Math.min(egfr, 60) - 60)/(-15) + 0.0594948*(Math.max(egfr, 60) - 90)/(-15) + 0.2028246*(bptreat) - 0.0308404*(statin) - 0.0283679*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1439353*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0510854*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0150236*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1095448*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2561109*(age - 55)/10*(dm) - 0.1282945*(age - 55)/10*(smoking) - 0.1011023*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.0314626*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2003953*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.0927451))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.836632 + 0.3749788*((age - 55)/10) - 0.0990063*((age - 55)/10) ** 2 + 0.1708505*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1272841*(mmolConversion(hdl)- 1.3)/0.3 - 0.1275555*(Math.min(sbp, 110) - 110)/20 + 0.2659339*(Math.max(sbp, 110) - 130)/20 + 0.4676531*(dm) + 0.1610104*(smoking) - 0.0465144*(Math.min(egfr, 60) - 60)/(-15) + 0.0596996*(Math.max(egfr, 60) - 90)/(-15) + 0.1147096*(bptreat) + 0.0052906*(statin) - 0.0186687*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1063151*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0307797*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0218126*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0898242*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.210054*(age - 55)/10*(dm) - 0.1246327*(age - 55)/10*(smoking) - 0.0629358*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.0199201*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.194949*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.0863835))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.060187 + 0.5387527*((age - 55)/10) - 0.1090333*((age - 55)/10) ** 2 - 0.4829094*(Math.min(sbp, 110) - 110)/20 + 0.2843569*(Math.max(sbp, 110) - 130)/20 + 0.6827667*(dm) + 0.2406677*(smoking) + 0.0618028*(Math.min(bmi, 30) - 25)/5 + 0.2705615*(Math.max(bmi, 30) - 30)/5 + 0.2255837*(Math.min(egfr, 60) - 60)/(-15) + 0.0653632*(Math.max(egfr, 60) - 90)/(-15) + 0.2263243*(bptreat) - 0.0316851*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.1258716*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3243709*(age - 55)/10*(dm) - 0.1596172*(age - 55)/10*(smoking) - 0.0103092*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1204785*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.0680528*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2619865*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1151424)))
      },
      1: {
        cvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.461564 + 0.7754083*((age - 55)/10) + 0.0221756*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1650828*(mmolConversion(hdl) - 1.3)/0.3 - 0.2180808*(Math.min(sbp, 110) - 110)/20 + 0.3381188*(Math.max(sbp, 110) - 130)/20 + 0.8624372*(dm) + 0.4663953*(smoking) + 0.5919004*(Math.min(egfr, 60) - 60)/(-15) + 0.0516821*(Math.max(egfr, 60) - 90)/(-15) + 0.3182166*(bptreat) - 0.1460816*(statin) - 0.0574455*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1302287*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.083509*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0282181*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.0952647*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2718966*(age - 55)/10*(dm) - 0.0641738*(age - 55)/10*(smoking) - 0.1717026*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.1442776*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2421409*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1885076))),
        ascvd10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -3.955898 + 0.7028123*((age - 55)/10) + 0.1056078*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.1502263*(mmolConversion(hdl) - 1.3)/0.3 - 0.0488757*(Math.min(sbp, 110) - 110)/20 + 0.3402681*(Math.max(sbp, 110) - 130)/20 + 0.838022*(dm) + 0.4064592*(smoking) + 0.4838394*(Math.min(egfr, 60) - 60)/(-15) + 0.0480415*(Math.max(egfr, 60) - 90)/(-15) + 0.2270648*(bptreat) - 0.0585626*(statin) - 0.0349485*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1017299*(statin)*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) - 0.062389*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl)) - 3.5) + 0.0285106*(age - 55)/10*(mmolConversion(hdl) - 1.3)/0.3 - 0.1033711*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2477845*(age - 55)/10*(dm) - 0.0544326*(age - 55)/10*(smoking) - 0.1735372*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.1473705*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2451878*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1691593))),
        hf10: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -4.409382 + 0.8819156*((age - 55)/10) - 0.4495491*(Math.min(sbp, 110) - 110)/20 + 0.3457405*(Math.max(sbp, 110) - 130)/20 + 1.02632*(dm) + 0.5371646*(smoking) - 0.0168447*(Math.min(bmi, 30) - 25)/5 + 0.2805126*(Math.max(bmi, 30) - 30)/5 + 0.7315223*(Math.min(egfr, 60) - 60)/(-15) + 0.0651679*(Math.max(egfr, 60) - 90)/(-15) + 0.3491487*(bptreat) - 0.0890335*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0971028*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3528078*(age - 55)/10*(dm) - 0.106216*(age - 55)/10*(smoking) + 0.0064998*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.1899413*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.1343318*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.2496522*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1915023))),
        cvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -1.493211 + 0.5124233*((age - 55)/10) - 0.0978159*((age - 55)/10) ** 2 + 0.0322131*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1717884*(mmolConversion(hdl)- 1.3)/0.3 - 0.1364536*(Math.min(sbp, 110) - 110)/20 + 0.3074443*(Math.max(sbp, 110) - 130)/20 + 0.6709275*(dm) + 0.2897728*(smoking) + 0.1670658*(Math.min(egfr, 60) - 60)/(-15) + 0.0618439*(Math.max(egfr, 60) - 90)/(-15) + 0.2969806*(bptreat) - 0.0665514*(statin) - 0.0458917*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.1168505*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0770419*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.027634*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.0992045*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.3208137*(age - 55)/10*(dm) - 0.134847*(age - 55)/10*(smoking) - 0.1399842*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.1129725*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.1975843*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1627381))),
        ascvd30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.116951 + 0.4396545*((age - 55)/10) - 0.0918489*((age - 55)/10) ** 2 + 0.1132729*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.1544977*(mmolConversion(hdl)- 1.3)/0.3 + 0.036315*(Math.min(sbp, 110) - 110)/20 + 0.3049229*(Math.max(sbp, 110) - 130)/20 + 0.6344794*(dm) + 0.234514*(smoking) + 0.0898312*(Math.min(egfr, 60) - 60)/(-15) + 0.0564502*(Math.max(egfr, 60) - 90)/(-15) + 0.1933487*(bptreat) + 0.0220467*(statin) - 0.0229229*(bptreat)*(Math.max(sbp, 110) - 130)/20 + 0.0903326*(statin)*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) - 0.0579383*(age - 55)/10*((mmolConversion(tc) - mmolConversion(hdl))- 3.5) + 0.0274011*(age - 55)/10*(mmolConversion(hdl)- 1.3)/0.3 - 0.1039749*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.2785102*(age - 55)/10*(dm) - 0.1167267*(age - 55)/10*(smoking) - 0.1269382*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.1149139*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.1976537*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1391241))),
        hf30: ({ age, tc, hdl, sbp, dm, smoking, bmi, egfr, bptreat, statin, uacr, hba1c, sdi }) => -2.317899 + 0.5919097*((age - 55)/10) - 0.1023133*((age - 55)/10) ** 2 - 0.3864727*(Math.min(sbp, 110) - 110)/20 + 0.301876*(Math.max(sbp, 110) - 130)/20 + 0.8162909*(dm) + 0.3449647*(smoking) + 0.0574975*(Math.min(bmi, 30) - 25)/5 + 0.2367826*(Math.max(bmi, 30) - 30)/5 + 0.2790347*(Math.min(egfr, 60) - 60)/(-15) + 0.0742645*(Math.max(egfr, 60) - 90)/(-15) + 0.3352935*(bptreat) - 0.0772532*(bptreat)*(Math.max(sbp, 110) - 130)/20 - 0.0995144*(age - 55)/10*(Math.max(sbp, 110) - 130)/20 - 0.4000423*(age - 55)/10*(dm) - 0.1770335*(age - 55)/10*(smoking) + 0.0083046*(age - 55)/10*(Math.max(bmi, 30) - 30)/5 - 0.149585*(age - 55)/10*(Math.min(egfr, 60) - 60)/(-15) +(((sdi != null) ? (0.0960646*((2 - sdiCat(sdi))*(sdiCat(sdi))) + 0.1987543*((sdiCat(sdi)-1)*(0.5*sdiCat(sdi)))) : (0.1562214)))
      }
    }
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
