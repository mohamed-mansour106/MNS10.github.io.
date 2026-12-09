(function () {
  "use strict";

  class AIEngine {
    run(rows) {
      if (!Array.isArray(rows) || rows.length < 8) {
        return { ok: false, message: "Insufficient data for AI." };
      }

      const t = rows.map((r) => r.time_min / 1440);
      const oil = rows.map((r) => r.oil_rate_bopd);
      const pressure = rows.map((r) => r.pressure_psia);
      const gor = rows.map((r) => r.gor);

      const oilReg = this.linearRegression(t, oil);
      const pReg = this.linearRegression(t, pressure);
      const gorReg = this.linearRegression(t, gor);

      const avgOil = AppUtils.movingAverage(oil, Math.min(15, Math.max(3, Math.floor(rows.length / 20))));
      const lastT = t[t.length - 1];
      const spanDays = lastT - t[0];
      const forecastValid = Number.isFinite(spanDays) && spanDays >= 1;
      const lim = {
        oilMax: Math.max.apply(null, oil.filter(Number.isFinite)) * 1.5,
        pMax: Math.max.apply(null, pressure.filter(Number.isFinite)) * 1.5,
        gorMax: Math.max.apply(null, gor.filter(Number.isFinite)) * 1.5
      };
      const f30 = this.forecast(lastT, 30, oilReg, pReg, gorReg, lim);
      const f90 = this.forecast(lastT, 90, oilReg, pReg, gorReg, lim);

      const pressureAlerts = this.detectPressureAnomaly(pressure);
      const outliers = this.detectOutliers(oil);
      const declineClass = this.classifyTrend(oil);
      const accel = this.declineAcceleration(oil);

      return {
        ok: true,
        oilReg,
        pressureReg: pReg,
        gorReg,
        movingAvgOil: avgOil,
        forecastValid,
        spanMinutes: spanDays * 1440,
        forecast30: f30,
        forecast90: f90,
        pressureAlerts,
        outliers,
        declineClass,
        declineAcceleration: accel,
        message: "AI analytics complete."
      };
    }

    forecast(startT, days, oilReg, pReg, gorReg, lim) {
      lim = lim || {};
      const cl = (v, lo, hi) => (Number.isFinite(hi) ? Math.min(hi, Math.max(lo, v)) : Math.max(lo, v));
      const out = [];
      for (let i = 1; i <= days; i++) {
        const tx = startT + i;
        out.push({
          day: i,
          oil: cl(oilReg.intercept + oilReg.slope * tx, 0, lim.oilMax),
          pressure: cl(pReg.intercept + pReg.slope * tx, 0, lim.pMax),
          gor: cl(gorReg.intercept + gorReg.slope * tx, 0, lim.gorMax)
        });
      }
      return out;
    }

    detectPressureAnomaly(values) {
      if (values.length < 10) return [];
      const mu = AppUtils.average(values);
      const sd = AppUtils.stdDev(values, mu);
      if (sd < 1e-9) return [];
      const idx = [];
      for (let i = 0; i < values.length; i++) {
        const z = Math.abs((values[i] - mu) / sd);
        if (z > 2.8) idx.push(i);
      }
      return idx;
    }

    detectOutliers(values) {
      if (values.length < 8) return [];
      const sorted = values.slice().sort((a, b) => a - b);
      const q1 = AppUtils.quantile(sorted, 0.25);
      const q3 = AppUtils.quantile(sorted, 0.75);
      const iqr = q3 - q1;
      const lo = q1 - 1.5 * iqr;
      const hi = q3 + 1.5 * iqr;
      const out = [];
      for (let i = 0; i < values.length; i++) {
        if (values[i] < lo || values[i] > hi) out.push(i);
      }
      return out;
    }

    classifyTrend(values) {
      if (values.length < 8) return "Unknown";
      const k = Math.min(50, values.length - 1);
      let neg = 0;
      let pos = 0;
      for (let i = values.length - k; i < values.length; i++) {
        const d = values[i] - values[i - 1];
        if (d < 0) neg++; else if (d > 0) pos++;
      }
      if (neg > pos * 3) return "Normal Decline";
      if (neg > pos) return "Declining";
      if (pos > neg) return "Rising";
      return "Stable";
    }

    // Compares the recent slope with the earlier slope (per sample). Rates fall when slope < 0.
    // Decline is "Accelerating" when the recent slope is clearly steeper (more negative) than before.
    declineAcceleration(values) {
      if (values.length < 12) return "Insufficient";
      const n = values.length;
      const mid = Math.floor(n * 0.65);
      const s1 = this.simpleSlope(values.slice(0, mid));
      const s2 = this.simpleSlope(values.slice(mid));
      const scale = Math.max(1e-9, Math.abs(AppUtils.average(values)));
      const tol = 0.0005 * scale; // slopes within 0.05% of mean rate per sample count as equal
      if (Math.abs(s1) < tol && Math.abs(s2) < tol) return "Steady";
      if (s1 >= 0 && s2 >= 0) return s2 > s1 + tol ? "Rising faster" : (s2 < s1 - tol ? "Rise slowing" : "Steady");
      if (s1 < 0 && s2 >= 0) return "Flattening / recovering";
      if (s1 >= 0 && s2 < 0) return "Declining (turned down)";
      // Compare fractional decline (slope / mean rate) so a normal exponential decline reads "Steady".
      const m1 = Math.max(1e-9, Math.abs(AppUtils.average(values.slice(0, mid))));
      const m2 = Math.max(1e-9, Math.abs(AppUtils.average(values.slice(mid))));
      const r1 = s1 / m1, r2 = s2 / m2;
      if (r2 < r1 * 1.15) return "Accelerating decline";
      if (r2 > r1 * 0.85) return "Flattening decline";
      return "Steady decline";
    }

    simpleSlope(values) {
      const n = values.length;
      if (n < 3) return 0;
      const x = new Array(n);
      for (let i = 0; i < n; i++) x[i] = i;
      return this.linearRegression(x, values).slope;
    }

    linearRegression(x, y) {
      const n = Math.min(x.length, y.length);
      if (n === 0) return { slope: 0, intercept: 0 };
      let sx = 0; let sy = 0; let sxy = 0; let sxx = 0;
      for (let i = 0; i < n; i++) {
        sx += x[i]; sy += y[i]; sxy += x[i] * y[i]; sxx += x[i] * x[i];
      }
      const den = n * sxx - sx * sx;
      const slope = Math.abs(den) < 1e-12 ? 0 : (n * sxy - sx * sy) / den;
      const intercept = (sy - slope * sx) / n;
      return { slope, intercept };
    }
  }

  window.AIEngine = AIEngine;
})();
