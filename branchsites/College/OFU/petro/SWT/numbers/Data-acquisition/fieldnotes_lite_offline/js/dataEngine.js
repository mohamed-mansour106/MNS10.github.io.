(function () {
  "use strict";

  class DataEngine {
    constructor() {
      this.fieldDefs = [
        { key: "choke_size", label: "Choke Size (/64\")", min: 8, max: 64 },
        { key: "wellhead_pressure_psia", label: "Wellhead Pressure (psia)", min: 500, max: 5000 },
        { key: "wellhead_temp_f", label: "Wellhead Temperature (F)", min: 40, max: 260 },
        { key: "sepline_pressure", label: "Sealine Pressure", min: 50, max: 2000 },
        { key: "separator_pressure", label: "Separator Pressure", min: 20, max: 1500 },
        { key: "separator_temperature", label: "Separator Temperature", min: 40, max: 200 },
        { key: "differential_pressure_dp", label: "Differential Pressure (DP)", min: 0.1, max: 800 },
        { key: "orifice_plate_size", label: "Orifice Plate Size", min: 0.5, max: 8 },
        { key: "gas_rate_mscfd", label: "Gas Rate (mscf/d)", min: 10, max: 5000 },
        { key: "gas_rate_60f", label: "Gas Rate @60F", min: 10, max: 5000 },
        { key: "gas_cumulative", label: "Gas Cumulative", min: 0, max: 1e7 },
        { key: "total_gas_rate", label: "Total Gas Rate", min: 10, max: 10000 },
        { key: "total_gas_cumulative", label: "Total Gas Cumulative", min: 0, max: 2e7 },
        { key: "oil_rate_bopd", label: "Oil Rate (bopd)", min: 5, max: 5000 },
        { key: "oil_rate_60f", label: "Oil Rate @60F", min: 5, max: 5000 },
        { key: "combined_oil_rate_interval", label: "Combined Oil Rate Interval", min: 5, max: 5000 },
        { key: "api_gravity", label: "API Gravity", min: 8, max: 60 },
        { key: "api_temperature", label: "API Temperature", min: 40, max: 220 },
        { key: "api_60f", label: "API @60F", min: 8, max: 60 },
        { key: "shrinkage_factor", label: "Shrinkage Factor", min: 0.6, max: 1.2 },
        { key: "water_rate", label: "Water Rate", min: 0, max: 5000 },
        { key: "water_cut", label: "Water Cut", min: 0, max: 1 },
        { key: "gor1", label: "GOR1", min: 0, max: 20000 },
        { key: "gor2", label: "GOR2", min: 0, max: 20000 },
        { key: "total_gor", label: "Total GOR", min: 0, max: 20000 },
        { key: "ogr", label: "OGR", min: 0, max: 10 }
      ];
    }

    getSimulationFieldDefinitions() {
      return this.fieldDefs.slice();
    }

    defaultProfile(def) {
      return {
        mode: "range",
        min: def.min,
        max: def.max,
        avg: (def.min + def.max) / 2,
        std: Math.max(1e-6, (def.max - def.min) / 8),
        trend: "static",
        noise: 0.2,
        correlation: 0.5
      };
    }

    ensureProfiles(config) {
      if (!config.simulationProfiles) config.simulationProfiles = {};
      this.fieldDefs.forEach((def) => {
        if (!config.simulationProfiles[def.key]) config.simulationProfiles[def.key] = this.defaultProfile(def);
      });
    }

    // Realistic, deterministic Demo test: 4-rate flow test (stable steps) followed by a shut-in buildup.
    // Physics: Pr 3600, PI 2 bopd/psi, GOR rising 800 to 920 scf/stb with rate, buildup follows Horner with kh=1000 md-ft.
    // Same numbers every time (seeded). Only a tiny measurement noise (0.2% pressure, 0.5% rate).
    buildDemoSeries(config) {
      let seed = 20260101;
      const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const noise = (amp) => (rnd() * 2 - 1) * amp;
      const Pr = 3600, PI = 2, B = 1.2, MU = 0.8, KH = 1000;
      const steps = [{ q: 800, ck: 24, gor: 800 }, { q: 1200, ck: 32, gor: 830 }, { q: 1600, ck: 40, gor: 870 }, { q: 2000, ck: 48, gor: 920 }]; // GOR (scf/stb) rises a little with drawdown
      const STEP_PTS = 14, SHUT_PTS = 35, DT = 1; // minutes: 4 x 14 min flow + 35 min buildup = 90 min (1.5 h), 1 reading per minute
      const dp2 = (pw) => Pr * Pr - pw * pw;
      const rows = [];
      let t = 0; let prevP = Pr; let cumGas = 0; let np = 0; let lastQ = 0;
      const mk = (ex) => Object.assign({
        time_min: t, choke_size: 0, wellhead_pressure_psia: Pr, wellhead_temp_f: 0, sepline_pressure: 0, separator_pressure: 0, separator_temperature: 0,
        differential_pressure_dp: 0, orifice_plate_size: 2.5, gas_rate_mscfd: 0, gas_rate_60f: 0, gas_cumulative: 0, total_gas_rate: 0, total_gas_cumulative: 0,
        oil_rate_bopd: 0, oil_rate_60f: 0, combined_oil_rate_interval: 0, api_gravity: 38, api_temperature: 110, api_60f: this.api60(38, 110), shrinkage_factor: 0.92,
        water_rate: 0, water_cut: 0, gor1: 0, gor2: 0, total_gor: 0, ogr: 0
      }, ex);
      steps.forEach((s, si) => {
        const target = Pr - s.q / PI;
        const wc = 0.02 + 0.01 * si;
        for (let k = 0; k < STEP_PTS; k++) {
          const pw = target + (prevP - target) * Math.exp(-k / 2.5);
          const pr = pw * (1 + noise(0.002));
          const q = s.q * (1 + noise(0.005));
          const gas = s.q * s.gor / 1000 * (1 + noise(0.005));
          const water = q * wc / (1 - wc);
          const temp = 150 + 25 * (1 - Math.exp(-(rows.length) / 30)) + noise(0.3);
          const demoCfg = Object.assign({ gasSG: 0.7, gasLineId: 6.065 }, config);
          const dpv = this.orificeDpFromRate({ gas_rate_mscfd: gas, orifice_plate_size: 2.5, sepline_pressure: 260 + 0.01 * (Pr - pw), separator_temperature: 105 + 0.004 * temp, wellhead_temp_f: temp }, demoCfg) || 0;
          if (rows.length) { const dtd = DT / 1440; cumGas += gas * dtd; np += q * dtd; }
          rows.push(mk({
            time_min: t, choke_size: s.ck, wellhead_pressure_psia: AppUtils.round(pr, 3), wellhead_temp_f: AppUtils.round(temp, 2),
            sepline_pressure: AppUtils.round(260 + 0.01 * (Pr - pr), 2), separator_pressure: AppUtils.round(180, 2), separator_temperature: AppUtils.round(105 + 0.004 * temp, 2),
            differential_pressure_dp: AppUtils.round(dpv, 3), gas_rate_mscfd: AppUtils.round(gas, 3), gas_rate_60f: AppUtils.round(this.gasTo60F(gas, temp), 3),
            gas_cumulative: cumGas, total_gas_rate: AppUtils.round(gas, 3), total_gas_cumulative: cumGas,
            oil_rate_bopd: AppUtils.round(q, 3), oil_rate_60f: AppUtils.round(q * 0.92, 3), combined_oil_rate_interval: AppUtils.round(q, 3),
            water_rate: AppUtils.round(water, 3), water_cut: AppUtils.round(water / (q + water), 6),
            gor1: AppUtils.round(gas * 1000 / q, 3), gor2: AppUtils.round(gas * 1000 / q, 3), total_gor: AppUtils.round(gas * 1000 / q, 3), ogr: AppUtils.round(q / (gas * 1000), 8)
          }));
          lastQ = s.q;
          t += DT; prevP = pw;
        }
      });
      // buildup: Horner with tp from the app's own definition (Np / last rate)
      const m = 162.6 * lastQ * B * MU / KH;
      const tpMin = (np / lastQ) * 1440;
      const tShut = t - DT;
      for (let k = 1; k <= SHUT_PTS; k++) {
        const dt = k * DT;
        const pws = (Pr - m * Math.log10((tpMin + dt) / dt)) * (1 + noise(0.001));
        t = tShut + dt;
        const temp = 175 - 8 * (1 - Math.exp(-k / 20));
        rows.push(mk({
          time_min: t, choke_size: 0, wellhead_pressure_psia: AppUtils.round(pws, 3), wellhead_temp_f: AppUtils.round(temp, 2),
          sepline_pressure: 0, separator_pressure: 0, separator_temperature: 0, gas_cumulative: cumGas, total_gas_cumulative: cumGas
        }));
      }
      return rows;
    }

    // Extra illustrative scenarios (synthetic, seeded, not real wells): decline, gas, water, faults.
    scenarioList() {
      return [["decline", "Oil well, decline (1.5 h demo)"], ["gas", "Gas-condensate (high GOR)"], ["water", "High water-cut well"], ["faults", "Data with deliberate faults"]];
    }

    buildScenarioSeries(name, config) {
      let seed = 777 + name.length * 131;
      const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      const noise = (a) => (rnd() * 2 - 1) * a;
      const P = { decline: { n: 91, dt: 1, days: 60 }, gas: { n: 91, dt: 1, days: 12.4 }, water: { n: 91, dt: 1, days: 30 }, faults: { n: 80, dt: 1, days: 0 } }[name];
      if (!P) return [];
      const demoCfg = Object.assign({ gasSG: 0.7, gasLineId: 6.065 }, config);
      const rows = []; let cumGas = 0;
      for (let i = 0; i < P.n; i++) {
        const tMin = i * P.dt, f = i / (P.n - 1), d = f * P.days; // demo spans 1.5 h of readings; the decline shape is kept by mapping the span onto P.days
        let q, gor, wc, whp, temp, ck;
        if (name === "decline") { const b = 0.4, di = 0.02; q = 1500 / Math.pow(1 + b * di * d, 1 / b); gor = 700 + 200 * f; wc = 0.03 + 0.09 * f; whp = 2800 - 500 * f; temp = 170; ck = 32; }
        else if (name === "gas") { q = 640 * Math.exp(-0.012 * d); gor = 8000 + 300 * f; wc = 0.005; whp = 4200 - 300 * f; temp = 190; ck = 24; }
        else if (name === "water") { q = 900 - 500 * f; gor = 450; wc = 0.4 + 0.45 * f; whp = 1800 - 250 * f; temp = 150; ck = 40; }
        else { q = 1000 + 20 * Math.sin(i / 9); gor = 600; wc = 0.05; whp = 2500 - 0.5 * i; temp = 160; ck = 32; }
        q *= 1 + noise(0.01); whp *= 1 + noise(0.002); temp += noise(0.5);
        let gas = q * gor / 1000; const water = q * wc / (1 - wc);
        if (name === "faults") {
          if (i >= 8 && i < 30) gas = 600; // stuck gas sensor
          if (i === 20) whp *= 3;            // pressure spike
          if (i === 38) q = -20;             // negative oil rate
          if (i === 55) gas = NaN;           // missing gas reading
        }
        let tm = tMin;
        if (name === "faults") { if (i === 48) tm = (i - 1) * P.dt; if (i > 62) tm += 10; } // duplicate time, then a 10 min gap
        const seplineP = 260 + 0.01 * (3600 - whp);
        const dpv = Number.isFinite(gas) ? (this.orificeDpFromRate({ gas_rate_mscfd: gas, orifice_plate_size: 2.5, sepline_pressure: seplineP, separator_temperature: 105, wellhead_temp_f: temp }, demoCfg) || 0) : 0;
        if (Number.isFinite(gas)) cumGas += gas * P.dt / 1440;
        rows.push({
          time_min: tm, choke_size: ck, wellhead_pressure_psia: AppUtils.round(whp, 3), wellhead_temp_f: AppUtils.round(temp, 2),
          sepline_pressure: AppUtils.round(seplineP, 2), separator_pressure: 180, separator_temperature: 105,
          differential_pressure_dp: AppUtils.round(dpv, 3), orifice_plate_size: 2.5, gas_rate_mscfd: Number.isFinite(gas) ? AppUtils.round(gas, 3) : "",
          gas_rate_60f: Number.isFinite(gas) ? AppUtils.round(this.gasTo60F(gas, temp), 3) : 0, gas_cumulative: cumGas, total_gas_rate: Number.isFinite(gas) ? AppUtils.round(gas, 3) : 0, total_gas_cumulative: cumGas,
          oil_rate_bopd: AppUtils.round(q, 3), oil_rate_60f: AppUtils.round(q * 0.92, 3), combined_oil_rate_interval: AppUtils.round(q, 3),
          api_gravity: name === "gas" ? 52 : 36, api_temperature: 110, api_60f: this.api60(name === "gas" ? 52 : 36, 110), shrinkage_factor: 0.92,
          water_rate: AppUtils.round(water, 3), water_cut: AppUtils.round(wc, 6),
          gor1: AppUtils.round(gor, 3), gor2: AppUtils.round(gor, 3), total_gor: AppUtils.round(gor, 3), ogr: AppUtils.round(1 / (gor * 1000), 8)
        });
      }
      return rows;
    }

    // Gas volume at flowing temperature -> 60F base (520 R): V60 = V x 520/(T+460). Pressure assumed already at base.
    gasTo60F(rate, tF) {
      const t = Number(tF);
      return Number(rate) * 520 / ((Number.isFinite(t) ? t : 60) + 460);
    }

    // Corrected API gravity at 60F, using the same equation as the API Gravity Correction calculator (calcEngine).
    api60(api, tF) {
      const a = Number(api);
      if (!(a > 0)) return Number.isFinite(a) ? a : 0;
      const calc = window.fieldnotesCalc && window.fieldnotesCalc.apiCorrection;
      const r = calc ? calc(a, Number.isFinite(Number(tF)) ? Number(tF) : 60) : null;
      return r && Number.isFinite(r.api60) ? r.api60 : a;
    }

    // ---- Orifice gas meter (ISO 5167-2 / AGA-3 equation form, constant discharge coefficient) ----
    // Inputs per row: sepline_pressure (psia, static pressure upstream of the plate), separator_temperature or wellhead_temp_f (F),
    // orifice_plate_size d (in), gas line ID D (in), gas SG, and config: orificeCd, gasZ, gasK.
    orificeInputs(row, config) {
      const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : null; };
      const calc = window.fieldnotesCalc;
      const d = num(row.orifice_plate_size);
      let D = null;
      if (row.gas_line_pipe_size != null && calc && calc.PIPE_ID && calc.PIPE_ID[String(row.gas_line_pipe_size)]) D = calc.PIPE_ID[String(row.gas_line_pipe_size)];
      if (!(D > 0)) D = num(config.gasLineId);
      let sg = num(row.gas_specific_gravity);
      if (!(sg > 0)) sg = num(config.gasSG);
      const P1 = num(row.sepline_pressure);
      let T = num(row.separator_temperature);
      if (!(T > 0)) T = num(row.wellhead_temp_f);
      if (!(d > 0 && D > d && sg > 0 && P1 > 0 && T != null)) return null;
      return { d: d, D: D, sg: sg, P1: P1, T: T, Cd: num(config.orificeCd) > 0 ? Number(config.orificeCd) : 0.6, Z: num(config.gasZ) > 0 ? Number(config.gasZ) : 1, k: num(config.gasK) > 1 ? Number(config.gasK) : 1.3 };
    }

    // DP in inches of water (60F) -> standard gas rate in Mscf/d.
    orificeRateFromDp(dpIn, inp) {
      const IN = 0.0254, PSI = 6894.757, INH2O = 248.84;
      const d = inp.d * IN; const D = inp.D * IN; const beta = d / D;
      const P1 = inp.P1 * PSI; const dp = dpIn * INH2O;
      if (!(dp > 0) || dp >= P1) return 0;
      const T = (inp.T - 32) / 1.8 + 273.15;
      const M = 28.9625 * inp.sg; const R = 8314.46;
      const rho1 = P1 * M / (inp.Z * R * T);
      const b4 = Math.pow(beta, 4);
      const eps = 1 - (0.351 + 0.256 * b4 + 0.93 * b4 * b4) * (1 - Math.pow(1 - dp / P1, 1 / inp.k));
      const qm = inp.Cd / Math.sqrt(1 - b4) * eps * Math.PI / 4 * d * d * Math.sqrt(2 * dp * rho1);
      const rhoStd = 101325 * (14.696 / 14.696) * M / (R * 288.706); // 14.696 psia, 60F, Z = 1
      return qm / rhoStd * 86400 / 0.0283168466 / 1000;
    }

    // Gas rate (Mscf/d, as recorded) -> DP (in H2O) by bisection. Returns null when inputs are missing.
    orificeDpFromRate(row, config) {
      const inp = this.orificeInputs(row, config);
      const q = Number(row.gas_rate_mscfd);
      if (!inp || !(q > 0)) return null;
      let lo = 1e-6; let hi = inp.P1 * 6894.757 / 248.84 * 0.5; // up to half of the static pressure
      if (this.orificeRateFromDp(hi, inp) < q) return null;
      for (let i = 0; i < 80; i++) { const mid = 0.5 * (lo + hi); if (this.orificeRateFromDp(mid, inp) < q) lo = mid; else hi = mid; }
      return 0.5 * (lo + hi);
    }

    simulateNextPoint(well, config) {
      this.ensureProfiles(config);
      const idx = well.timeSeries.length;
      const last = idx ? well.timeSeries[idx - 1] : null;
      const tMin = last ? last.time_min + config.sampleIntervalSec / 60 : 0;

      // Trends use elapsed time (expressed in reference-sample units), not the row number.
      if (!(config.simRefSec > 0)) config.simRefSec = Math.max(1, Number(config.sampleIntervalSec) || 1);
      const ie = tMin * 60 / config.simRefSec;
      if (idx === 0 || this._seedKey !== String(config.simSeed)) this.applySeed(config.simSeed);
      const g = (k) => this.generateField(config.simulationProfiles[k], ie);

      const choke = Math.max(1, Math.round(g("choke_size"))); // whole 64ths of an inch
      const orifice = Number.isFinite(Number(well.orifice_plate_size)) && Number(well.orifice_plate_size) > 0 ? Number(well.orifice_plate_size) : Math.max(0.1, g("orifice_plate_size"));

      let oil = Math.max(0.1, g("oil_rate_bopd"));
      let gas = Math.max(0.1, g("gas_rate_mscfd"));
      let water = Math.max(0, g("water_rate"));

      const chokeFactor = 0.6 + 0.4 * (choke / 64);
      const gasCorr = config.simulationProfiles.gas_rate_mscfd.correlation;
      gas = Math.max(0.1, gas * (1 + gasCorr * (chokeFactor - 0.5)));

      const baseWellheadP = Math.max(50, g("wellhead_pressure_psia"));
      const declineP = Math.max(20, baseWellheadP - 0.08 * idx - 0.02 * oil);

      const wellheadTemp = Math.max(1, g("wellhead_temp_f"));
      const sepP = Math.max(10, Math.min(declineP - 5, g("separator_pressure")));
      const sepT = Math.max(1, g("separator_temperature"));
      const seplineP = Math.max(10, Math.min(declineP - 2, g("sepline_pressure")));

      const dpBase = g("differential_pressure_dp");
      const dpFromOrifice = Math.max(0, 0.008 * gas / (orifice * orifice));
      const dp = Math.max(0, dpBase * 0.5 + dpFromOrifice * 0.5);

      const shrink = AppUtils.clamp(g("shrinkage_factor"), 0.4, 1.5);
      const oil60 = oil * shrink;
      const gas60 = this.gasTo60F(gas, wellheadTemp);

      const api = Math.max(1, g("api_gravity"));
      const apiTemp = g("api_temperature");
      const api60 = this.api60(api, apiTemp);

      const waterCut = water / Math.max(1e-6, oil + water);
      const gor = gas / Math.max(1e-6, oil);
      const ogr = oil / Math.max(1e-6, gas);

      const point = {
        time_min: AppUtils.round(tMin, 5),
        choke_size: choke,
        wellhead_pressure_psia: AppUtils.round(declineP, 5),
        wellhead_temp_f: AppUtils.round(wellheadTemp, 5),
        sepline_pressure: AppUtils.round(seplineP, 5),
        separator_pressure: AppUtils.round(sepP, 5),
        separator_temperature: AppUtils.round(sepT, 5),
        differential_pressure_dp: AppUtils.round(dp, 5),
        orifice_plate_size: AppUtils.round(orifice, 5),

        gas_rate_mscfd: AppUtils.round(gas, 5),
        gas_rate_60f: AppUtils.round(gas60, 5),
        gas_cumulative: last ? last.gas_cumulative : 0,
        total_gas_rate: AppUtils.round(gas, 5),
        total_gas_cumulative: last ? last.total_gas_cumulative : 0,

        oil_rate_bopd: AppUtils.round(oil, 5),
        oil_rate_60f: AppUtils.round(oil60, 5),
        combined_oil_rate_interval: AppUtils.round(oil, 5),
        api_gravity: AppUtils.round(api, 5),
        api_temperature: AppUtils.round(apiTemp, 5),
        api_60f: AppUtils.round(api60, 5),
        shrinkage_factor: AppUtils.round(shrink, 5),

        water_rate: AppUtils.round(water, 5),
        water_cut: AppUtils.round(waterCut, 8),

        gor1: AppUtils.round(gor, 8),
        gor2: AppUtils.round(gor, 8),
        total_gor: AppUtils.round(gor, 8),
        ogr: AppUtils.round(ogr, 8)
      };

      if (last) {
        const dtDay = Math.max(0, (point.time_min - last.time_min) / 1440);
        point.gas_cumulative = last.gas_cumulative + 0.5 * (point.gas_rate_mscfd + last.gas_rate_mscfd) * dtDay;
        point.total_gas_cumulative = last.total_gas_cumulative + 0.5 * (point.total_gas_rate + last.total_gas_rate) * dtDay;
      }

      return point;
    }

    // Seed: a number gives a repeatable simulation; blank/0 uses true random numbers.
    applySeed(seedVal) {
      this._seedKey = String(seedVal);
      const n = Number(seedVal);
      if (!Number.isFinite(n) || seedVal === "" || seedVal == null || n === 0) { AppUtils.rng = Math.random; return; }
      let s = (n | 0);
      AppUtils.rng = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }

    // Data quality check: reports problems, never edits the data.
    dataQuality(rows) {
      const out = [];
      if (!Array.isArray(rows) || rows.length < 3) return out;
      const num = (v) => (v === "" || v == null ? NaN : Number(v));
      const t = rows.map((r) => num(r.time_min));
      const badT = t.filter((x) => !Number.isFinite(x)).length;
      if (badT) out.push(badT + " row(s) have no valid time.");
      let dup = 0; const dts = [];
      for (let i = 1; i < t.length; i++) { const d = t[i] - t[i - 1]; if (Number.isFinite(d)) { if (d <= 0) dup++; else dts.push(d); } }
      if (dup) out.push(dup + " row(s) have a repeated or out-of-order time.");
      if (dts.length) {
        const s = dts.slice().sort((a, b) => a - b); const med = s[Math.floor(s.length / 2)];
        const gaps = dts.filter((d) => d > 5 * med).length;
        if (gaps) out.push(gaps + " time gap(s) longer than 5x the normal interval (" + AppUtils.round(med, 2) + " min).");
      }
      const cols = [
        { k: "wellhead_pressure_psia", n: "wellhead pressure", lo: 0, hi: 20000 },
        { k: "wellhead_temp_f", n: "wellhead temperature", lo: -40, hi: 500 },
        { k: "oil_rate_bopd", n: "oil rate", lo: 0, hi: 1e6 },
        { k: "gas_rate_mscfd", n: "gas rate", lo: 0, hi: 1e6 },
        { k: "water_rate", n: "water rate", lo: 0, hi: 1e6 },
        { k: "choke_size", n: "choke size", lo: 0, hi: 128 }
      ];
      cols.forEach((c) => {
        const v = rows.map((r) => num(r[c.k]));
        const have = v.filter((x) => Number.isFinite(x));
        if (!have.length) return;
        const missing = rows.length - have.length;
        if (missing > 0 && missing < rows.length) out.push(c.n + ": " + missing + " missing value(s).");
        const neg = have.filter((x) => x < c.lo).length, big = have.filter((x) => x > c.hi).length;
        if (neg) out.push(c.n + ": " + neg + " value(s) below " + c.lo + " (check sign/units).");
        if (big) out.push(c.n + ": " + big + " value(s) above " + c.hi + " (check units).");
        // spikes: far from the local median (window of 5), judged against the series' own scatter
        let spikes = 0;
        if (have.length >= 12) {
          const dev = []; const med = (a) => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
          for (let i = 2; i < v.length - 2; i++) { const w = v.slice(i - 2, i + 3).filter(Number.isFinite); if (w.length >= 4 && Number.isFinite(v[i])) dev.push({ i, d: Math.abs(v[i] - med(w)) }); }
          const mad = med(dev.map((x) => x.d)) || 0;
          const rng = Math.max.apply(null, have) - Math.min.apply(null, have);
          const thr = Math.max(8 * mad, 0.25 * rng, 1e-9);
          spikes = dev.filter((x) => x.d > thr).length;
        }
        if (spikes) out.push(c.n + ": " + spikes + " isolated spike(s) (far from neighbours), possible bad reading.");
        // flat-lined sensor
        if (have.length >= 20 && c.k !== "choke_size") {
          let run = 1, mx = 1; for (let i = 1; i < v.length; i++) { if (v[i] === v[i - 1] && Number.isFinite(v[i]) && v[i] !== 0) { run++; if (run > mx) mx = run; } else run = 1; }
          if (mx >= Math.max(20, Math.floor(rows.length * 0.15))) out.push(c.n + ": " + mx + " identical readings in a row (stuck sensor or copied value?).");
        }
      });
      const wc = rows.map((r) => num(r.water_cut)).filter(Number.isFinite).filter((x) => x < 0 || x > 1).length;
      if (wc) out.push("water cut: " + wc + " value(s) outside 0 to 1 (fraction expected).");
      return out;
    }

    generateField(profile, i) {
      const p = profile || { mode: "range", min: 0, max: 1, avg: 0.5, std: 0.1, trend: "static", noise: 0.2 };
      let base;
      if (p.mode === "avgstd") base = AppUtils.num(p.avg, 0) + AppUtils.num(p.std, 1) * AppUtils.gaussian();
      else {
        const mn = AppUtils.num(p.min, 0);
        const mx = AppUtils.num(p.max, mn + 1);
        base = mn + (AppUtils.rng ? AppUtils.rng() : Math.random()) * (mx - mn);
      }

      const trend = p.trend || "static";
      if (trend === "declining") base *= Math.max(0.01, 1 - 0.0015 * i);
      else if (trend === "increasing") base *= (1 + 0.0015 * i);
      else if (trend === "step") {
        const step = i > (Number(p.stepAfter) > 0 ? Number(p.stepAfter) : 120) ? 1.25 : 1; // elapsed, in reference samples
        base *= step;
      } else if (trend === "random") {
        base += AppUtils.num(p.std, Math.max(1, Math.abs(base * 0.1))) * AppUtils.gaussian();
      }

      const noiseSigma = Math.max(0, AppUtils.num(p.noise, 0.2));
      base += noiseSigma * Math.max(1, Math.abs(base)) * 0.04 * AppUtils.gaussian();

      if (p.mode === "range") {
        const mn = AppUtils.num(p.min, -Infinity);
        const mx = AppUtils.num(p.max, Infinity);
        base = AppUtils.clamp(base, mn, mx);
      }

      return base;
    }

    processWell(well, config) {
      const raw = well.timeSeries || [];
      if (!raw.length) return this.emptyResult();
      const rows = raw.slice().sort((a, b) => a.time_min - b.time_min);

      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        r.pressure_psia = r.wellhead_pressure_psia;
        if (Number.isFinite(Number(r.choke_size))) r.choke_size = Math.max(1, Math.round(Number(r.choke_size)));
        r.gas_rate_mscfd = AppUtils.num(r.gas_rate_mscfd, 0);
        r.water_rate_bopd = AppUtils.num(r.water_rate, 0);
      }

      const p = AppUtils.movingAverage(rows.map((r) => AppUtils.num(r.wellhead_pressure_psia, 0)), config.smoothing);
      const qo = AppUtils.movingAverage(rows.map((r) => AppUtils.num(r.oil_rate_bopd, 0)), config.smoothing);
      const qg = AppUtils.movingAverage(rows.map((r) => AppUtils.num(r.gas_rate_mscfd, 0)), config.smoothing);
      const qw = AppUtils.movingAverage(rows.map((r) => AppUtils.num(r.water_rate, 0)), config.smoothing);

      const out = [];
      const step = Math.max(1, config.downsample);
      let cumOil = 0;
      let cumGas = 0;
      let cumWater = 0;

      for (let i = 0; i < rows.length; i += step) {
        const src = Object.assign({}, rows[i]);
        src.wellhead_pressure_psia = p[i];
        src.oil_rate_bopd = qo[i];
        src.gas_rate_mscfd = qg[i];
        src.water_rate = qw[i];
        src.water_rate_bopd = qw[i];

        src.water_cut = src.water_rate / Math.max(1e-6, src.oil_rate_bopd + src.water_rate);
        src.gor1 = src.gas_rate_mscfd / Math.max(1e-6, src.oil_rate_bopd);
        src.gor2 = src.gor1;
        src.total_gor = src.gor1;
        src.ogr = src.oil_rate_bopd / Math.max(1e-6, src.gas_rate_mscfd);
        src.oil_rate_60f = src.oil_rate_bopd * (config.oilRateBasis === "separator" ? AppUtils.num(src.shrinkage_factor, 1) : 1); // ENGINEERING CHANGE: shrinkage only if the rate is a separator-condition rate
        src.gas_rate_60f = this.gasTo60F(src.gas_rate_mscfd, AppUtils.num(src.wellhead_temp_f, 60)); // ENGINEERING CHANGE: x 520/(T+460)
        src.api_60f = this.api60(src.api_gravity, src.api_temperature); // ENGINEERING CHANGE: full API correction (calcEngine)
        {
          // ENGINEERING CHANGE: a recorded DP is kept as measured. When it is missing (0) and the orifice inputs are
          // entered, DP is computed from the gas rate with the orifice equation (ISO 5167 / AGA-3 form, constant Cd).
          const dpRec = AppUtils.num(src.differential_pressure_dp, 0);
          if (!(dpRec > 0) && src.gas_rate_mscfd > 0) {
            const dpc = this.orificeDpFromRate(src, config);
            if (dpc != null) { src.differential_pressure_dp = dpc; src.dp_source = "calculated"; }
          } else src.dp_source = "recorded";
        }

        src.delta_p = src.oil_rate_bopd * (config.unitSystem === "field" ? config.pressureDropR : 0.0042);
        src.time_display = config.timeUnit === "hr" ? src.time_min / 60 : (config.timeUnit === "day" ? src.time_min / 1440 : src.time_min);

        if (out.length) {
          const prev = out[out.length - 1];
          const dtDay = Math.max(0, (src.time_min - prev.time_min) / 1440);
          cumOil += 0.5 * (src.oil_rate_bopd + prev.oil_rate_bopd) * dtDay;
          cumGas += 0.5 * (src.gas_rate_mscfd + prev.gas_rate_mscfd) * dtDay;
          cumWater += 0.5 * (src.water_rate + prev.water_rate) * dtDay;
        }

        src.cum_oil_bbl = cumOil;
        src.cum_gas_mscf = cumGas;
        src.cum_water_bbl = cumWater;
        src.gas_cumulative = cumGas;
        src.total_gas_cumulative = cumGas;

        out.push(src);
      }

      const prInfo = this.estimateReservoirPressure(rows, out, config);
      const knownPr = Number(config.knownPr);
      if (prInfo.pr == null && Number.isFinite(knownPr) && knownPr > 0) {
        prInfo.pr = knownPr;
        prInfo.status = (prInfo.pwf != null && knownPr < prInfo.pwf) ? "unreliable" : "input";
        prInfo.message = prInfo.status === "input" ? "Pr entered by user" : "Entered Pr is below measured pressure (unreliable)";
      }
      const pr = prInfo.pr;
      this.applyDerived(out, pr, config);
      this.applyRta(out);
      const analysis = this.analyzeTest(rows, config, prInfo);

      const res = this.packSummary(out, pr, prInfo);
      res.analysis = analysis;
      res.summary.testMode = analysis.mode;
      return res;
    }

    emptyResult() {
      return { rows: [], summary: null, horner: { points: [] }, diagnostic: [] };
    }

    // Horner analysis, only on a real shut-in (buildup) period.
    // raw = sorted raw records, out = processed rows (get horner_x inside the buildup).
    // Returns { pr, status, message, pwf, tp, shutinStart, points }.
    //   status: "ok" | "unreliable" | "needs_shutin"
    estimateReservoirPressure(raw, out, config) {
      const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
      const P = (r) => num(r.wellhead_pressure_psia);
      const q = (r) => num(r.oil_rate_bopd);
      const g = (r) => num(r.gas_rate_mscfd);
      const median = (a) => { const s = a.slice().sort((x, y) => x - y); const m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
      const res = { pr: null, status: "needs_shutin", message: "Needs shut-in (buildup) data", pwf: null, tp: null, shutinStart: null, points: 0 };
      if (!raw || raw.length < 5) { res.message = "Needs shut-in (buildup) data (too few records)"; return res; }
      const qmax = Math.max.apply(null, raw.map(q));
      const gmax = Math.max.apply(null, raw.map(g));
      const shut = raw.map((r) => q(r) <= Math.max(0.01 * qmax, 1e-6) && g(r) <= Math.max(0.01 * gmax, 1e-6));

      // last stable flowing Pwf: median of up to 5 flowing points (before the last shut-in if any, else at the end)
      const flowIdx = [];
      for (let i = 0; i < raw.length; i++) if (!shut[i]) flowIdx.push(i);
      if (!(qmax > 0) || !flowIdx.length) { res.message = "Needs shut-in (buildup) data (no flow recorded)"; return res; }

      // find last shut-in segment (>= 4 points) preceded by >= 3 flowing points
      let seg = null;
      let i = raw.length - 1;
      while (i >= 0) {
        if (!shut[i]) { i--; continue; }
        let e = i;
        while (i >= 0 && shut[i]) i--;
        const s = i + 1;
        const flowBefore = flowIdx.filter((k) => k < s).length;
        if (e - s + 1 >= 4 && flowBefore >= 3) { seg = { s: s, e: e }; break; }
      }
      const lastFlow = seg ? flowIdx.filter((k) => k < seg.s) : flowIdx;
      const lf = lastFlow.slice(-5).map((k) => P(raw[k]));
      res.pwf = median(lf);
      if (config && config.testType === "flow") { res.message = "Flow test mode (Pr is not computed from a shut-in)"; return res; }
      if (!seg) return res;

      const iFlow = seg.s - 1;
      const tLastFlow = num(raw[iFlow].time_min);
      let np = 0;
      for (let k = 1; k <= iFlow; k++) {
        const dt = Math.max(0, num(raw[k].time_min) - num(raw[k - 1].time_min)) / 1440;
        np += 0.5 * (q(raw[k]) + q(raw[k - 1])) * dt;
      }
      const qLast = AppUtils.average(lastFlow.slice(-5).map((k) => q(raw[k])));
      let tp = (np > 0 && qLast > 0) ? (np / qLast) * 1440 : (tLastFlow - num(raw[0].time_min));
      if (!(tp > 0)) { res.message = "Needs shut-in (buildup) data (flow time before shut-in is zero)"; return res; }
      res.tp = tp;
      res.shutinStart = tLastFlow;

      const pts = [];
      let pwsMax = -Infinity;
      for (let k = seg.s; k <= seg.e; k++) {
        const dt = num(raw[k].time_min) - tLastFlow;
        if (dt <= 1e-9) continue;
        pts.push([Math.log10((tp + dt) / dt), P(raw[k]), num(raw[k].time_min)]);
        pwsMax = Math.max(pwsMax, P(raw[k]));
      }
      if (pts.length < 3) { res.message = "Needs shut-in (buildup) data (shut-in too short)"; return res; }
      const reg = this.linearRegression(pts.map((p) => [p[0], p[1]]));
      const rise = pts[pts.length - 1][1] - pts[0][1];
      if (!Number.isFinite(reg.intercept) || !(reg.slope < 0) || !(rise > 0.002 * Math.max(1, pts[0][1]))) {
        res.message = "Needs shut-in (buildup) data (pressure is not rising after shut-in)";
        return res;
      }
      res.points = pts.length;
      res.pr = reg.intercept;
      res.build = { slope: reg.slope, intercept: reg.intercept, tp: tp, qLast: qLast, pwfShut: P(raw[iFlow]), pts: pts, tShut: tLastFlow };
      const pwsLast = pts[pts.length - 1][1];
      // mark Horner x on processed rows that fall inside the buildup
      const tFirst = pts[0][2];
      const tEnd = pts[pts.length - 1][2];
      out.forEach((r) => {
        if (r.time_min >= tFirst && r.time_min <= tEnd) {
          const dt = r.time_min - tLastFlow;
          if (dt > 1e-9) r.horner_x = Math.log10((tp + dt) / dt);
        }
      });
      if (res.pr < pwsMax || (res.pwf != null && res.pr < res.pwf)) {
        res.status = "unreliable";
        res.message = "Horner Pr is below measured pressure (unreliable)";
      } else {
        res.status = "ok";
        res.message = "Horner buildup (" + pts.length + " points)";
      }
      return res;
    }

    // Test analysis: buildup (Horner, derivative, kh/k/skin) and flow (steps, PI, Vogel, back-pressure).
    // Pressure used = the recorded pressure column (wellhead). kh/skin from wellhead pressure are indicative only.
    analyzeTest(raw, config, prInfo) {
      const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
      const median = (a) => { const s = a.slice().sort((x, y) => x - y); const m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
      const hasBuild = !!(prInfo && prInfo.build && (prInfo.status === "ok" || prInfo.status === "unreliable"));
      const want = config.testType || "auto";
      const mode = want === "flow" ? "flow" : (want === "buildup" ? "buildup" : (hasBuild ? "buildup+flow" : "flow"));
      const A = { mode: mode, build: null, flow: null, notes: [] };

      if (mode.indexOf("buildup") === 0) {
        if (!hasBuild) {
          A.notes.push("Buildup mode selected but no usable shut-in period was found.");
        } else {
          const b = prInfo.build;
          const m = -b.slope;
          const B = {
            m: m, pwfShut: b.pwfShut, tpHr: b.tp / 60, q: b.qLast, missing: [],
            horner: b.pts.map((p) => [p[0], p[1]]),
            line: [[Math.min.apply(null, b.pts.map((p) => p[0])), b.intercept + b.slope * Math.min.apply(null, b.pts.map((p) => p[0]))], [0, b.intercept]]
          };
          // Bourdet derivative dP/d ln(dt) on the buildup points
          const dts = b.pts.map((p) => p[2] - b.tShut);
          const dP = b.pts.map((p) => p[1] - b.pwfShut);
          const lx = dts.map((t) => Math.log(t));
          const der = [];
          for (let i = 1; i < dts.length - 1; i++) {
            const dx1 = lx[i] - lx[i - 1]; const dx2 = lx[i + 1] - lx[i];
            if (dx1 <= 0 || dx2 <= 0) continue;
            const s1 = (dP[i] - dP[i - 1]) / dx1; const s2 = (dP[i + 1] - dP[i]) / dx2;
            der.push([dts[i] / 60, Math.max(1e-6, (s1 * dx2 + s2 * dx1) / (dx1 + dx2))]);
          }
          B.deltaP = dts.map((t, i) => [t / 60, Math.max(1e-6, dP[i])]);
          B.derivative = der;
          const mu = Number(config.mu); const h = Number(config.h); const rw = Number(config.rw);
          const phi = Number(config.phi); const ct = Number(config.ct); const bo = Number(config.bo);
          if (!(m > 0)) B.missing.push("valid Horner slope");
          if (!(mu > 0)) B.missing.push("viscosity mu (cp)");
          if (!(h > 0)) B.missing.push("thickness h (ft)");
          if (!(bo > 0)) B.missing.push("Bo");
          if (!(b.qLast > 0)) B.missing.push("flow rate before shut-in");
          if (m > 0 && mu > 0 && bo > 0 && b.qLast > 0) {
            B.kh = 162.6 * b.qLast * bo * mu / m;
            if (h > 0) {
              B.k = B.kh / h;
              if (rw > 0 && phi > 0 && ct > 0) {
                const p1 = b.intercept + b.slope * Math.log10((B.tpHr + 1) / 1);
                B.p1hr = p1;
                B.skin = 1.1513 * ((p1 - b.pwfShut) / m - Math.log10(B.k / (phi * mu * ct * rw * rw)) + 3.2275);
              } else B.missing.push("rw (ft), porosity, ct (1/psi) for skin");
            }
          }
          A.build = B;
        }
      }

      if (mode === "flow" || mode === "buildup+flow") {
        // flow steps: consecutive flowing points with similar oil rate and same choke
        const qmax = Math.max.apply(null, raw.map((r) => num(r.oil_rate_bopd)).concat([0]));
        const gmax = Math.max.apply(null, raw.map((r) => num(r.gas_rate_mscfd)).concat([0]));
        const isShut = (r) => num(r.oil_rate_bopd) <= Math.max(0.01 * qmax, 1e-6) && num(r.gas_rate_mscfd) <= Math.max(0.01 * gmax, 1e-6);
        const steps = []; let cur = null;
        for (let i = 0; i < raw.length; i++) {
          const r = raw[i];
          if (isShut(r)) { cur = null; continue; }
          const q = num(r.oil_rate_bopd);
          if (!cur || Math.abs(q - cur.qm) > 0.15 * Math.max(cur.qm, 1e-6) || num(r.choke_size) !== cur.choke) {
            cur = { choke: num(r.choke_size), qm: q, idx: [] }; steps.push(cur);
          }
          cur.idx.push(i);
          cur.qm = cur.idx.reduce((a, k) => a + num(raw[k].oil_rate_bopd), 0) / cur.idx.length;
        }
        const good = steps.filter((s) => s.idx.length >= 5).map((s) => {
          const tail = s.idx.slice(Math.floor(s.idx.length / 2));
          return {
            q: median(tail.map((k) => num(raw[k].oil_rate_bopd))),
            qg: median(tail.map((k) => num(raw[k].gas_rate_mscfd))),
            pwf: median(tail.map((k) => num(raw[k].wellhead_pressure_psia))),
            choke: s.choke, n: s.idx.length
          };
        }).slice(-12);
        const F = { steps: good, pr: prInfo.pr, notes: [] };
        const pr = prInfo.pr;
        if (!good.length) F.notes.push("No stable flow step found (needs 5+ flowing points at a steady rate).");
        if (good.length && !(pr > 0)) F.notes.push("PI / IPR / deliverability need Pr: run a buildup or enter Pr in Test settings.");
        if (good.length && pr > 0) {
          good.forEach((s) => { s.dd = pr - s.pwf; s.pi = s.dd > 0 ? s.q / s.dd : null; });
          const last = good[good.length - 1];
          F.drawdown = last.dd;
          F.pi = last.pi;
          if (last.pwf > 0 && last.pwf < pr && last.q > 0) {
            const r = last.pwf / pr;
            F.vogelQmax = last.q / (1 - 0.2 * r - 0.8 * r * r);
            F.ipr = [];
            for (let k = 0; k <= 20; k++) { const pw = pr * (1 - k / 20); const rr = pw / pr; F.ipr.push([F.vogelQmax * (1 - 0.2 * rr - 0.8 * rr * rr), pw]); }
          } else F.notes.push("Vogel IPR not computed: last Pwf is not below Pr.");
          // back-pressure (gas): q = C (Pr^2 - Pwf^2)^n, needs 3+ distinct rates, all Pwf < Pr
          const bp = good.filter((s) => s.qg > 0 && s.pwf > 0 && s.pwf < pr);
          const distinct = [];
          bp.slice().sort((a, b) => a.qg - b.qg).forEach((s) => { if (!distinct.length || s.qg > distinct[distinct.length - 1].qg * 1.1) distinct.push(s); });
          if (distinct.length >= 3) {
            const reg = this.linearRegression(distinct.map((s) => [Math.log10(pr * pr - s.pwf * s.pwf), Math.log10(s.qg)]));
            const n = reg.slope;
            if (n >= 0.4 && n <= 1.1) {
              const C = Math.pow(10, reg.intercept);
              F.bp = { n: n, C: C, aof: C * Math.pow(pr * pr - 14.7 * 14.7, n) };
            } else F.notes.push("Gas back-pressure deliverability not reported: exponent n=" + n.toFixed(2) + " is outside 0.4-1.1 (typical of an oil well whose gas is solution gas; use the oil Vogel AOF).");
          } else F.notes.push("Back-pressure deliverability (C, n, AOF) needs 3+ stable steps with different gas rates (found " + distinct.length + ").");
        }
        A.flow = F;
      }
      return A;
    }

    applyDerived(rows, pr, config) {
      const ctv = Math.max(1, config.materialBalanceCtV);
      const bo = Math.max(0.1, config.bo);
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        r.reservoir_pressure_est = Number.isFinite(pr) ? pr : null;
        const okPr = Number.isFinite(pr) && pr > r.wellhead_pressure_psia;
        r.pi = okPr ? r.oil_rate_bopd / (pr - r.wellhead_pressure_psia) : null;
        r.material_balance_pr = Number.isFinite(pr) ? pr - (r.cum_oil_bbl * bo / ctv) * pr : null;
        r.pressure_psia = r.wellhead_pressure_psia;
      }
    }

    applyRta(rows) {
      if (rows.length < 2) return;
      rows[0].rta_t = Math.max(1e-6, rows[0].time_min / 1440);
      rows[0].rta_dqdt = 1e-6;
      for (let i = 1; i < rows.length; i++) {
        const t0 = Math.max(1e-6, rows[i - 1].time_min / 1440);
        const t1 = Math.max(1e-6, rows[i].time_min / 1440);
        const q0 = Math.max(1e-6, rows[i - 1].oil_rate_bopd);
        const q1 = Math.max(1e-6, rows[i].oil_rate_bopd);
        rows[i].rta_t = t1;
        rows[i].rta_dqdt = Math.abs((Math.log(q1) - Math.log(q0)) / Math.max(1e-6, Math.log(t1) - Math.log(t0)));
      }
    }

    packSummary(rows, pr, prInfo) {
      prInfo = prInfo || { status: "needs_shutin", message: "Needs shut-in (buildup) data", pwf: null };
      const s = {
        records: rows.length,
        pAvg: AppUtils.average(rows.map((r) => r.wellhead_pressure_psia)),
        pMin: Math.min.apply(null, rows.map((r) => r.wellhead_pressure_psia)),
        pMax: Math.max.apply(null, rows.map((r) => r.wellhead_pressure_psia)),
        qoAvg: AppUtils.average(rows.map((r) => r.oil_rate_bopd)),
        gorAvg: AppUtils.average(rows.map((r) => r.total_gor)),
        wcAvg: AppUtils.average(rows.map((r) => r.water_cut)),
        cumulativeOil: rows[rows.length - 1].cum_oil_bbl,
        cumulativeGas: rows[rows.length - 1].cum_gas_mscf,
        cumulativeWater: rows[rows.length - 1].cum_water_bbl,
        reservoirPressure: Number.isFinite(pr) ? pr : null,
        prStatus: prInfo.status,
        prMessage: prInfo.message,
        pwfLast: prInfo.pwf
      };
      return {
        rows,
        summary: s,
        horner: { points: rows.filter((r) => r.horner_x != null).map((r) => [r.horner_x, r.wellhead_pressure_psia]) },
        diagnostic: rows.map((r) => [Math.max(1e-6, r.rta_t), Math.max(1e-6, r.rta_dqdt)])
      };
    }

    linearRegression(points) {
      const n = points.length;
      let sx = 0; let sy = 0; let sxx = 0; let sxy = 0;
      for (let i = 0; i < n; i++) {
        const x = points[i][0];
        const y = points[i][1];
        sx += x; sy += y; sxx += x * x; sxy += x * y;
      }
      const den = n * sxx - sx * sx;
      const slope = Math.abs(den) < 1e-12 ? 0 : (n * sxy - sx * sy) / den;
      const intercept = (sy - slope * sx) / n;
      return { slope, intercept };
    }
  }

  window.DataEngine = DataEngine;
})();
