(function () {
  "use strict";

  class ChartEngine {
    constructor() {
      this.states = new Map();
    }

    attach(canvas) {
      const st = { zoom: null, cross: null, dragStart: null, dragCurrent: null, seriesCache: null };
      this.states.set(canvas, st);

      canvas.addEventListener("mousemove", (e) => {
        const p = this.getPos(canvas, e);
        st.cross = p;
        if (st.dragStart) st.dragCurrent = p;
        if (st.seriesCache) this.draw(canvas, st.seriesCache, st.options || {});
      });
      canvas.addEventListener("mouseleave", () => {
        st.cross = null;
        if (st.seriesCache) this.draw(canvas, st.seriesCache, st.options || {});
      });
      canvas.addEventListener("mousedown", (e) => {
        st.dragStart = this.getPos(canvas, e);
        st.dragCurrent = st.dragStart;
      });
      canvas.addEventListener("mouseup", (e) => {
        const end = this.getPos(canvas, e);
        if (st.dragStart && Math.abs(end.x - st.dragStart.x) > 8 && st.seriesCache) {
          const xr = this.selectX(st.seriesCache, st.view ? st.view.w : canvas.width, st.dragStart.x, end.x, !!(st.options && st.options.logX));
          if (xr) st.zoom = xr;
        }
        st.dragStart = null;
        st.dragCurrent = null;
        if (st.seriesCache) this.draw(canvas, st.seriesCache, st.options || {});
      });
      // Touch: one finger = crosshair + tooltip (tap or drag), two fingers = pinch zoom / pan, double-tap = reset zoom
      canvas.style.touchAction = "pan-y";
      const redraw = () => { if (st.seriesCache) this.draw(canvas, st.seriesCache, st.options || {}); };
      const tpos = (t) => this.getPos(canvas, t);
      let lastTap = 0; let pinch = null; let moved = false;
      canvas.addEventListener("touchstart", (e) => {
        if (e.touches.length === 2 && st.full && st.pad) {
          const a = tpos(e.touches[0]); const b = tpos(e.touches[1]);
          const mid = (a.x + b.x) / 2; const lx = st.lx || ((x) => x); const ix = st.ix || ((x) => x);
          const r0 = st.curRange;
          const plotW = st.view.w - st.pad.l - st.pad.r;
          pinch = { d0: Math.max(10, Math.abs(a.x - b.x)), r0: r0, midData: ix(lx(r0[0]) + ((mid - st.pad.l) / plotW) * (lx(r0[1]) - lx(r0[0]))) };
          st.cross = null; e.preventDefault();
        } else if (e.touches.length === 1) {
          moved = false; st.cross = tpos(e.touches[0]); redraw();
        }
      }, { passive: false });
      canvas.addEventListener("touchmove", (e) => {
        if (pinch && e.touches.length === 2) {
          e.preventDefault();
          const a = tpos(e.touches[0]); const b = tpos(e.touches[1]);
          const d = Math.max(10, Math.abs(a.x - b.x)); const mid = (a.x + b.x) / 2;
          const lx = st.lx || ((x) => x); const ix = st.ix || ((x) => x);
          const plotW = st.view.w - st.pad.l - st.pad.r;
          const w0 = lx(pinch.r0[1]) - lx(pinch.r0[0]);
          const w = Math.max(w0 * (pinch.d0 / d), (st.full[1] - st.full[0]) * 1e-4 || 1e-9);
          const m = lx(pinch.midData);
          let lo = m - ((mid - st.pad.l) / plotW) * w; let hi = lo + w;
          const fl = lx(st.full[0]); const fh = lx(st.full[1]);
          if (hi - lo >= fh - fl) { st.zoom = null; } else {
            if (lo < fl) { hi += fl - lo; lo = fl; } if (hi > fh) { lo -= hi - fh; hi = fh; }
            st.zoom = { x0: ix(lo), x1: ix(hi) };
          }
          redraw();
        } else if (e.touches.length === 1 && !pinch) {
          moved = true; st.cross = tpos(e.touches[0]);
          redraw();
        }
      }, { passive: false });
      canvas.addEventListener("touchend", (e) => {
        if (e.touches.length < 2) pinch = null;
        if (e.touches.length === 0 && !moved) {
          const now = Date.now();
          if (now - lastTap < 320) { st.zoom = null; st.cross = null; redraw(); }
          lastTap = now;
        }
      });
      canvas.addEventListener("click", (e) => {
        if (!st.legendHits || !st.legendHits.length || !st.seriesCache) return;
        const p = this.getPos(canvas, e);
        const hit = st.legendHits.find((h) => p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h);
        if (!hit) return;
        if (st.hidden.has(hit.name)) st.hidden.delete(hit.name);
        else if (st.legendHits.length - st.hidden.size > 1) st.hidden.add(hit.name);
        this.draw(canvas, st.seriesCache, st.options || {});
      });
      canvas.addEventListener("dblclick", () => {
        st.zoom = null;
        if (st.seriesCache) this.draw(canvas, st.seriesCache, st.options || {});
      });
    }

    render(canvas, payload, options) {
      const st = this.states.get(canvas);
      if (!st) return;
      st.seriesCache = payload;
      st.options = options || {};
      this.draw(canvas, payload, st.options);
    }

    export(canvas, filename) {
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    draw(canvas, payload, options) {
      const st = this.states.get(canvas);
      const ctx = canvas.getContext("2d");
      const dpr = window.devicePixelRatio || 1;
      if (options.tall) {
        const cw = canvas.getBoundingClientRect().width || 600;
        canvas.style.height = (cw < 600 ? 380 : 320) + "px";
      }
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(280, Math.round(rect.width || canvas.width));
      const H = Math.max(160, Math.round(rect.height || canvas.height));
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      st.view = { w: W, h: H };
      const small = W < 560;
      const pad = { l: small ? 50 : 58, r: small ? 50 : 58, t: 18, b: 40 };
      const hasTwo = payload && payload.series && payload.series.some((s) => s.axis === "right") && payload.series.some((s) => s.axis !== "right");
      if (!hasTwo) { pad.r = Math.min(pad.r, 20); }
      st.pad = pad;
      this._lastPad = pad;
      let legendRows = 0;
      if (options.legendOutside !== false && payload && payload.series && payload.series.length > 1) {
        ctx.font = (small ? "11px" : "11px") + " sans-serif";
        const maxW = W - 16;
        let x = 0;
        legendRows = 1;
        payload.series.forEach((s) => {
          const w = ctx.measureText(s.name + (hasTwo ? (s.axis === "right" ? " (R)" : " (L)") : "")).width + 28;
          if (x + w > maxW) { legendRows++; x = 0; }
          x += w;
        });
        pad.t = 22 + legendRows * 16;
      }
      if (payload && payload.axisLabels) pad.t += 14;
      const plotW = W - pad.l - pad.r;
      const plotH = H - pad.t - pad.b;
      const logScale = !!options.logScale;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#0f1627";
      ctx.fillRect(0, 0, W, H);

      if (!payload || !payload.series || !payload.series.length) {
        ctx.fillStyle = "#8fa2c6";
        ctx.fillText("No data", 8, 16);
        return;
      }

      if (!st.hidden) st.hidden = new Set();
      let series = payload.series.map((s) => ({
        name: s.name,
        axis: s.axis || "left",
        color: s.color || "#7ad0cc",
        dashed: !!s.dashed,
        points: AppUtils.downsampleStride(s.points || [], 2200)
      }));
      // Legend toggle: click a legend entry to hide/show that curve (the last visible curve cannot be hidden).
      const legendSeries = series;
      { const vis = series.filter((s) => !st.hidden.has(s.name)); if (vis.length) series = vis; else st.hidden.clear(); }
      st.legendHits = [];

      const logX = !!options.logX;
      const xAll = [];
      series.forEach((s) => s.points.forEach((p) => { if (!logX || p.x > 0) xAll.push(p.x); }));
      if (!xAll.length) return;
      const lx = logX ? ((x) => Math.log10(Math.max(x, 1e-12))) : ((x) => x);
      const ix = logX ? ((x) => Math.pow(10, x)) : ((x) => x);

      let xMin = Math.min.apply(null, xAll);
      let xMax = Math.max.apply(null, xAll);
      if (st.zoom) {
        xMin = st.zoom.x0;
        xMax = st.zoom.x1;
      }
      st.full = [Math.min.apply(null, xAll), Math.max.apply(null, xAll)];
      st.lx = lx; st.ix = ix;
      if (xMax - xMin < 1e-9) xMax = logX ? xMin * 10 : xMin + 1;
      st.curRange = [xMin, xMax];

      const leftValues = [];
      const rightValues = [];
      series.forEach((s) => {
        for (let i = 0; i < s.points.length; i++) {
          const p = s.points[i];
          if (p.x < xMin || p.x > xMax || (logX && p.x <= 0)) continue;
          if (!Number.isFinite(p.y) || (logScale && p.y <= 0)) continue;
          if (s.axis === "right") rightValues.push(p.y);
          else leftValues.push(p.y);
        }
      });
      if (!leftValues.length) leftValues.push(0, 1);
      if (!rightValues.length) rightValues.push(0, 1);

      const lRange = this.range(leftValues, logScale);
      const rRange = this.range(rightValues, logScale);
      if (!logScale) { this.nice(lRange); this.nice(rRange); }
      const xToPx = (x) => pad.l + ((lx(x) - lx(xMin)) / (lx(xMax) - lx(xMin))) * plotW;
      const yToPx = (y, axis) => {
        const range = axis === "right" ? rRange : lRange;
        const v = logScale ? Math.log10(Math.max(y, 1e-6)) : y;
        return H - pad.b - ((v - range.min) / (range.max - range.min || 1)) * plotH;
      };

      ctx.strokeStyle = "#273451";
      const lTicks = logScale ? this.logTicks(lRange.rawMin, lRange.rawMax) : null;
      const xTicks = logX ? this.logTicks(xMin, xMax) : null;
      if (lTicks) {
        lTicks.forEach((v) => { const y = yToPx(v, "left"); ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke(); });
      } else {
        for (let i = 0; i <= 5; i++) {
          const y = pad.t + (i / 5) * plotH;
          ctx.beginPath();
          ctx.moveTo(pad.l, y);
          ctx.lineTo(W - pad.r, y);
          ctx.stroke();
        }
      }
      if (xTicks) xTicks.forEach((v) => { const x = xToPx(v); ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, H - pad.b); ctx.stroke(); });

      ctx.strokeStyle = "#4a5b82";
      ctx.strokeRect(pad.l, pad.t, plotW, plotH);

      for (let s = 0; s < series.length; s++) {
        const sr = series[s];
        ctx.strokeStyle = sr.color;
        ctx.lineWidth = 1.8;
        ctx.setLineDash(sr.dashed ? [6, 4] : []);
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < sr.points.length; i++) {
          const p = sr.points[i];
          if (p.x < xMin || p.x > xMax || !Number.isFinite(p.y) || (logX && p.x <= 0) || (logScale && p.y <= 0)) continue;
          const px = xToPx(p.x);
          const py = yToPx(p.y, sr.axis);
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      if (legendRows) this.legendTop(ctx, legendSeries, W, hasTwo, small, st);
      else this.legend(ctx, series, W - pad.r - 180, pad.t + 12);
      const xFmt = options.xFormat === "hm" ? AppUtils.fmtMS : null;
      const lc = payload.axisLabels ? payload.axisLabels.leftColor : null;
      const rc = payload.axisLabels ? payload.axisLabels.rightColor : null;
      if (xTicks) this.drawLogTicks(ctx, xTicks, xToPx, H - pad.b + 25, true, "#91a3c8", xTicks.length > 6 ? 2 : 1);
      else this.axisTicks(ctx, xMin, xMax, pad.l, W - pad.r, H - pad.b, true, xFmt);
      if (lTicks) this.drawLogTicks(ctx, lTicks, (v) => yToPx(v, "left"), small ? 4 : 6, false, lc || "#91a3c8", 1);
      else this.axisTicks(ctx, lRange.rawMin, lRange.rawMax, pad.t, H - pad.b, small ? 4 : 6, false, null, lc);
      if (hasTwo) {
        const rTicks = logScale ? this.logTicks(rRange.rawMin, rRange.rawMax) : null;
        if (rTicks) this.drawLogTicks(ctx, rTicks, (v) => yToPx(v, "right"), W - pad.r + 4, false, rc || "#91a3c8", 1);
        else this.axisTicks(ctx, rRange.rawMin, rRange.rawMax, pad.t, H - pad.b, W - pad.r + 4, false, null, rc);
      }
      if (payload.axisLabels) {
        ctx.font = "bold 11px sans-serif";
        ctx.fillStyle = lc || "#a6b6d8";
        ctx.fillText(payload.axisLabels.left || "", 6, pad.t - 8);
        if (hasTwo) {
          ctx.fillStyle = rc || "#a6b6d8";
          const t = payload.axisLabels.right || "";
          ctx.fillText(t, W - 6 - ctx.measureText(t).width, pad.t - 8);
        }
      }

      ctx.font = "11px sans-serif";
      ctx.fillStyle = "#a6b6d8";
      const xu = this.xUnit;
      ctx.fillText((payload.title || "") + ((xu === "hr" || xu === "day") ? "  (x axis: " + (xu === "hr" ? "hours" : "days") + ")" : ""), 8, 14);

      if (st.cross) {
        const x = AppUtils.clamp(st.cross.x, pad.l, W - pad.r);
        const y = AppUtils.clamp(st.cross.y, pad.t, H - pad.b);
        ctx.strokeStyle = "rgba(100,220,210,0.35)";
        ctx.beginPath();
        ctx.moveTo(x, pad.t); ctx.lineTo(x, H - pad.b);
        ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y);
        ctx.stroke();

        const tx = ix(lx(xMin) + ((x - pad.l) / plotW) * (lx(xMax) - lx(xMin)));
        const nearest = this.findNearest(series, tx);
        if (nearest) {
          const xs = options.xFormat === "hm" ? AppUtils.fmtHM(nearest.p.x) : AppUtils.round(nearest.p.x, 3);
          const box = `${nearest.name}: x=${xs} y=${AppUtils.round(nearest.p.y, 3)}`;
          ctx.fillStyle = "rgba(20,26,43,0.92)";
          ctx.fillRect(12, H - 26, Math.min(W - 20, box.length * 6.4), 18);
          ctx.strokeStyle = "#4e6aa3";
          ctx.strokeRect(12, H - 26, Math.min(W - 20, box.length * 6.4), 18);
          ctx.fillStyle = "#d3def6";
          ctx.fillText(box, 16, H - 13);
        }
      }

      if (st.dragStart && st.dragCurrent) {
        const x0 = st.dragStart.x;
        const x1 = st.dragCurrent.x;
        ctx.fillStyle = "rgba(79,130,230,0.25)";
        ctx.fillRect(Math.min(x0, x1), pad.t, Math.abs(x1 - x0), plotH);
      }
    }

    // Decade ticks (1, 2, 5 x 10^k when the span is short) for a log axis, values in data units.
    logTicks(min, max) {
      const lo = Math.max(min, 1e-12); const hi = Math.max(max, lo * 1.0001);
      const k0 = Math.floor(Math.log10(lo)); const k1 = Math.ceil(Math.log10(hi));
      const out = [];
      const mults = (k1 - k0) <= 2 ? [1, 2, 5] : [1];
      for (let k = k0; k <= k1; k++) mults.forEach((m) => { const v = m * Math.pow(10, k); if (v >= lo * 0.9999 && v <= hi * 1.0001) out.push(v); });
      if (out.length < 2) { for (let k = k0; k <= k1; k++) for (let m = 1; m < 10; m++) { const v = m * Math.pow(10, k); if (v >= lo * 0.9999 && v <= hi * 1.0001) out.push(v); } }
      return out;
    }

    fmtLog(v) {
      if (v >= 1e6 || v < 1e-3) return v.toExponential(0).replace("e+", "e");
      if (v >= 100) return String(Math.round(v));
      return String(+v.toPrecision(2));
    }

    drawLogTicks(ctx, ticks, toPx, fixed, horizontal, color, every) {
      ctx.fillStyle = color; ctx.font = "11px Consolas, monospace";
      ticks.forEach((v, i) => {
        if (every > 1 && i % every) return;
        const txt = this.fmtLog(v); const p = toPx(v);
        if (horizontal) ctx.fillText(txt, p - ctx.measureText(txt).width / 2, fixed);
        else ctx.fillText(txt, fixed, p + 4);
      });
    }

    range(values, logScale) {
      let rawMin = Math.min.apply(null, values);
      let rawMax = Math.max.apply(null, values);
      if (rawMax - rawMin < 1e-9) {
        const padDeg = Math.max(1, Math.abs(rawMin) * 0.001);
        rawMin -= padDeg;
        rawMax += padDeg;
      }
      let min = rawMin;
      let max = rawMax;
      if (logScale) {
        min = Math.log10(Math.max(1e-6, rawMin));
        max = Math.log10(Math.max(1e-6, rawMax));
      }
      if (max - min < 1e-9) max = min + 1;
      return { min, max, rawMin, rawMax };
    }

    nice(r) {
      const span = r.rawMax - r.rawMin;
      if (!(span > 0)) return;
      const raw = span / 5;
      const mag = Math.pow(10, Math.floor(Math.log10(raw)));
      const f = raw / mag;
      const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag;
      const lo = Math.floor(r.rawMin / step) * step;
      r.rawMin = lo;
      r.rawMax = lo + step * 5;
      if (r.rawMax < r.min + span - 1e-9) r.rawMax += step;
      r.min = r.rawMin;
      r.max = r.rawMax;
      r.step = step;
    }

    legendTop(ctx, series, W, hasTwo, small, st) {
      ctx.font = "11px sans-serif";
      let x = 8;
      let y = 32;
      const maxW = W - 16;
      series.forEach((s) => {
        const label = s.name + (hasTwo ? (s.axis === "right" ? " (R)" : " (L)") : "");
        const w = ctx.measureText(label).width + 28;
        if (x - 8 + w > maxW && x > 8) { x = 8; y += 16; }
        const off = !!(st && st.hidden && st.hidden.has(s.name));
        if (st && st.legendHits) st.legendHits.push({ x: x - 2, y: y - 13, w: w - 6, h: 17, name: s.name });
        ctx.globalAlpha = off ? 0.35 : 1;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.5;
        ctx.setLineDash(s.dashed ? [4, 3] : []);
        ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x + 16, y - 4); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#cdd8f0";
        ctx.fillText(label, x + 20, y);
        if (off) { const tw = ctx.measureText(label).width; ctx.fillRect(x + 20, y - 4, tw, 1); }
        ctx.globalAlpha = 1;
        x += w;
      });
    }

    axisTicks(ctx, min, max, p0, p1, fixed, horizontal, fmt, color) {
      ctx.fillStyle = color || "#91a3c8";
      ctx.font = "11px Consolas, monospace";
      let count = 5;
      if (horizontal && fmt) {
        // adaptive: mm:ss labels ~32px at 10px Consolas; keep at least ~20px spacing
        count = Math.max(2, Math.min(5, Math.floor((p1 - p0) / 55) - 1));
      }
      for (let i = 0; i <= count; i++) {
        const v = min + (i / count) * (max - min);
        const txt = fmt ? fmt(v) : (Math.abs(max - min) >= 20 ? String(Math.round(v)) : String(AppUtils.round(v, 2)));
        if (horizontal) {
          const x = p0 + (i / count) * (p1 - p0);
          const half = fmt ? ctx.measureText(txt).width / 2 : 10;
          ctx.fillText(txt, x - half, fixed + 25);
        } else {
          const y = p1 - (i / 5) * (p1 - p0);
          const tw = ctx.measureText(txt).width;
          ctx.fillText(txt, fixed, i === 0 ? y : y + 4);
        }
      }
    }

    legend(ctx, series, x, y) {
      for (let i = 0; i < series.length; i++) {
        const s = series[i];
        const yy = y + i * 14;
        ctx.fillStyle = s.color;
        ctx.fillRect(x, yy - 8, 10, 10);
        ctx.fillStyle = "#bcc8e5";
        ctx.fillText(s.name, x + 14, yy);
      }
    }

    findNearest(series, x) {
      let best = null;
      let bestDist = Infinity;
      for (let s = 0; s < series.length; s++) {
        for (let i = 0; i < series[s].points.length; i++) {
          const p = series[s].points[i];
          const d = Math.abs(p.x - x);
          if (d < bestDist) {
            bestDist = d;
            best = { name: series[s].name, p: p };
          }
        }
      }
      return best;
    }

    selectX(payload, width, x0, x1, logX) {
      const all = [];
      payload.series.forEach((s) => s.points.forEach((p) => { if (!logX || p.x > 0) all.push(p.x); }));
      if (!all.length) return null;
      const min = Math.min.apply(null, all);
      const max = Math.max.apply(null, all);
      const pd = (this.states.get ? null : null);
      const left = this._lastPad ? this._lastPad.l : 58;
      const right = this._lastPad ? this._lastPad.r : 58;
      const toData = logX
        ? (px) => Math.pow(10, Math.log10(min) + ((px - left) / (width - left - right)) * (Math.log10(max) - Math.log10(min)))
        : (px) => min + ((px - left) / (width - left - right)) * (max - min);
      const a = AppUtils.clamp(toData(Math.min(x0, x1)), min, max);
      const b = AppUtils.clamp(toData(Math.max(x0, x1)), min, max);
      if (Math.abs(b - a) < 1e-6) return null;
      return { x0: a, x1: b };
    }

    getPos(canvas, evt) {
      const r = canvas.getBoundingClientRect();
      const st = this.states.get(canvas);
      const vw = st && st.view ? st.view.w : canvas.width;
      const vh = st && st.view ? st.view.h : canvas.height;
      return {
        x: ((evt.clientX - r.left) / r.width) * vw,
        y: ((evt.clientY - r.top) / r.height) * vh
      };
    }
  }

  window.ChartEngine = ChartEngine;
})();
