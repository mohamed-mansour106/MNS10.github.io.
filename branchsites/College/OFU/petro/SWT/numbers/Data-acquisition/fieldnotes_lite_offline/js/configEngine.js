(function () {
  "use strict";

  class ConfigEngine {
    constructor() {
      this.defaults = {
        sampleIntervalSec: 5,
        noiseLevel: 0.3,
        smoothing: 3,
        downsample: 1,
        timeUnit: "min",
        unitSystem: "field",
        enableAi: true,
        enableSolver: true,
        logScale: false,
        overlayWells: true,
        pressureDropR: 0.025,
        initialReservoirPressure: 3300,
        materialBalanceCtV: 80000,
        bo: 1.2,
        testType: "auto",
        oilRateBasis: "stocktank",
        eurLimit: 1,
        eurHorizon: 100000,
        simSeed: null,
        gasSG: null,
        gasLineId: null,
        orificeCd: 0.6,
        gasZ: 1,
        gasK: 1.3,
        knownPr: null,
        h: null,
        mu: null,
        rw: null,
        phi: null,
        ct: null,
        simulationConfigured: true,
        simulationProfiles: {}
      };
    }

    ensure(project) {
      project.config = Object.assign({}, this.defaults, project.config || {});
      this.validate(project.config);
      return project.config;
    }

    updateFromUi(config, el) {
      config.sampleIntervalSec = AppUtils.clamp(AppUtils.num(el.cfgSampleInterval.value, 5), 1, 3600);
      config.noiseLevel = AppUtils.clamp(AppUtils.num(el.cfgNoiseLevel.value, 0.3), 0, 5);
      config.smoothing = AppUtils.clamp(Math.round(AppUtils.num(el.cfgSmoothing.value, 3)), 1, 50);
      config.downsample = AppUtils.clamp(Math.round(AppUtils.num(el.cfgDownsample.value, 1)), 1, 200);
      config.timeUnit = el.cfgTimeUnit.value;
      config.unitSystem = el.cfgUnitSystem.value;
      config.enableAi = el.cfgEnableAi.checked;
      config.enableSolver = el.cfgEnableSolver.checked;
      config.logScale = el.cfgLogScale.checked;
      config.overlayWells = el.cfgOverlayWells.checked;
      const nv = (e) => { if (!e || e.value === "" || e.value == null) return null; const n = Number(e.value); return Number.isFinite(n) && n > 0 ? n : null; };
      if (el.cfgTestType) config.testType = ["auto", "flow", "buildup"].indexOf(el.cfgTestType.value) >= 0 ? el.cfgTestType.value : "auto";
      if (el.cfgOilBasis) { config.oilRateBasis = el.cfgOilBasis.value === "separator" ? "separator" : "stocktank"; config.gasSG = nv(el.cfgGasSG); config.gasLineId = nv(el.cfgLineId); config.orificeCd = nv(el.cfgCd) || 0.6; config.gasZ = nv(el.cfgGasZ) || 1; config.gasK = nv(el.cfgGasK) || 1.3; }
      if (el.cfgEurLimit) { config.eurLimit = nv(el.cfgEurLimit) > 0 ? nv(el.cfgEurLimit) : 1; config.eurHorizon = nv(el.cfgEurHorizon) > 0 ? nv(el.cfgEurHorizon) : 100000; config.simSeed = el.cfgSimSeed.value === "" ? null : Number(el.cfgSimSeed.value); }
      if (el.cfgKnownPr) { config.knownPr = nv(el.cfgKnownPr); config.h = nv(el.cfgH); config.mu = nv(el.cfgMu); config.rw = nv(el.cfgRw); config.phi = nv(el.cfgPhi); config.ct = nv(el.cfgCt); const b = nv(el.cfgBo); if (b) config.bo = b; }
      this.validate(config);
      return config;
    }

    applyToUi(config, el) {
      el.cfgSampleInterval.value = config.sampleIntervalSec;
      el.cfgNoiseLevel.value = config.noiseLevel;
      el.cfgSmoothing.value = config.smoothing;
      el.cfgDownsample.value = config.downsample;
      el.cfgTimeUnit.value = config.timeUnit;
      el.cfgUnitSystem.value = config.unitSystem;
      el.cfgEnableAi.checked = !!config.enableAi;
      el.cfgEnableSolver.checked = !!config.enableSolver;
      el.cfgLogScale.checked = !!config.logScale;
      el.cfgOverlayWells.checked = !!config.overlayWells;
      if (el.cfgTestType) el.cfgTestType.value = config.testType || "auto";
      if (el.cfgOilBasis) { const sv2 = (e, v) => { e.value = v == null ? "" : v; }; el.cfgOilBasis.value = config.oilRateBasis || "stocktank"; sv2(el.cfgGasSG, config.gasSG); sv2(el.cfgLineId, config.gasLineId); sv2(el.cfgCd, config.orificeCd); sv2(el.cfgGasZ, config.gasZ); sv2(el.cfgGasK, config.gasK); }
      if (el.cfgEurLimit) { el.cfgEurLimit.value = config.eurLimit == null ? 1 : config.eurLimit; el.cfgEurHorizon.value = config.eurHorizon == null ? 100000 : config.eurHorizon; el.cfgSimSeed.value = config.simSeed == null ? "" : config.simSeed; }
      if (el.cfgKnownPr) { const sv = (e, v) => { e.value = v == null ? "" : v; }; sv(el.cfgKnownPr, config.knownPr); sv(el.cfgH, config.h); sv(el.cfgMu, config.mu); sv(el.cfgRw, config.rw); sv(el.cfgPhi, config.phi); sv(el.cfgCt, config.ct); sv(el.cfgBo, config.bo); }
    }

    validate(config) {
      if (!Number.isFinite(config.sampleIntervalSec) || config.sampleIntervalSec <= 0) throw new Error("Invalid sample interval.");
      if (!Number.isFinite(config.noiseLevel) || config.noiseLevel < 0) throw new Error("Invalid noise level.");
      if (!["min", "hr", "day"].includes(config.timeUnit)) throw new Error("Invalid time unit.");
      if (!["field", "metric"].includes(config.unitSystem)) throw new Error("Invalid unit system.");
    }
  }

  window.ConfigEngine = ConfigEngine;
})();
