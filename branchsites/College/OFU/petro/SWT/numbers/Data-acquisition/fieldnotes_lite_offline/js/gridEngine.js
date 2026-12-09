(function () {
  "use strict";

  // Display decimals per column (stored values keep full precision).
  const DISPLAY_DECIMALS = { choke_size: 0, wellhead_pressure_psia: 1, pressure_psia: 1, wellhead_temp_f: 0, temperature_f: 0, separator_pressure: 0, separator_temperature: 0,
    sepline_pressure: 1, differential_pressure_dp: 1, orifice_plate_size: 3,
    oil_rate_bopd: 2, oil_rate_60f: 2, combined_oil_rate_interval: 2,
    api_gravity: 2, api_temperature: 0, api_60f: 2,
    shrinkage_factor: 3, water_rate: 2, water_rate_bopd: 2 };
  // Display-only transforms: stored values never change, only what the grid shows.
  const DISPLAY_TRANSFORM = { gas_rate_mscfd: (v) => v / 1000, water_cut: (v) => v * 100, gor1: (v) => v * 1000, gor2: (v) => v * 1000, total_gor: (v) => v * 1000 };
  const DISPLAY_TRANSFORM_DECIMALS = { gas_rate_mscfd: 3, water_cut: 2, gor1: 0, gor2: 0, total_gor: 0 };
  const DISPLAY_SUFFIX = { water_cut: "%" };
  const ORIG_DECIMALS = Object.assign({}, DISPLAY_DECIMALS);
  const LABEL_OVERRIDES = {};
  window.GridFieldConfig = {
    setDecimals: function (k, d) {
      if (d == null || d === "") {
        if (ORIG_DECIMALS[k] != null) DISPLAY_DECIMALS[k] = ORIG_DECIMALS[k]; else delete DISPLAY_DECIMALS[k];
      } else {
        DISPLAY_DECIMALS[k] = Math.max(0, Math.min(6, parseInt(d, 10) || 0));
      }
    },
    setLabel: function (k, l) {
      if (!l) delete LABEL_OVERRIDES[k]; else LABEL_OVERRIDES[k] = l;
    }
  };
  function fmtCell(key, val) {
    if ((key === "pi" || key === "material_balance_pr") && val == null) return "-";
    const n = AppUtils.num(val, 0);
    const t = DISPLAY_TRANSFORM[key] ? DISPLAY_TRANSFORM[key](n) : n;
    const d = DISPLAY_DECIMALS[key] != null ? DISPLAY_DECIMALS[key] : DISPLAY_TRANSFORM_DECIMALS[key];
    const s = d != null ? t.toFixed(d) : String(AppUtils.round(t, 5));
    return DISPLAY_SUFFIX[key] ? s + DISPLAY_SUFFIX[key] : s;
  }

  class GridEngine {
    constructor(container, pager, columnPanel, filterInput) {
      this.container = container;
      this.pager = pager;
      this.columnPanel = columnPanel;
      this.filterInput = filterInput;
      this.rows = [];
      this.page = 1;
      this.pageSize = 50;
      this.sortKey = "time_min";
      this.sortDir = "asc";
      this.columns = [];
      this.visible = new Set();
      this.onEdit = null;
      this.onError = null;
      this.validator = null;
      this.settingsHidden = new Set();

      this.filterInput.addEventListener("input", () => {
        this.page = 1;
        this.render();
      });
    }

    setValidator(fn) {
      this.validator = fn;
    }

    refreshLabels() {
      this.columns.forEach((c) => { c.label = this.formatLabel(c.key); });
      this.buildColumnPanel();
      this.render();
    }

    setSettingsHidden(set) {
      this.settingsHidden = set || new Set();
      this.render();
    }

    inferColumns(rows) {
      if (!rows.length) return;
      const preferred = [
        "time_min", "choke_size", "wellhead_pressure_psia", "wellhead_temp_f", "sepline_pressure", "separator_pressure", "separator_temperature",
        "differential_pressure_dp", "orifice_plate_size", "gas_rate_mscfd", "gas_rate_60f", "gas_cumulative", "total_gas_rate", "total_gas_cumulative",
        "oil_rate_bopd", "oil_rate_60f", "combined_oil_rate_interval", "api_gravity", "api_temperature", "api_60f", "shrinkage_factor",
        "water_rate", "water_cut", "gor1", "gor2", "total_gor", "ogr", "pi", "cum_oil_bbl", "cum_gas_mscf", "cum_water_bbl"
      ];
      const all = Object.keys(rows[0]);
      const ordered = preferred.filter((k) => all.includes(k)).concat(all.filter((k) => !preferred.includes(k)));
      this.columns = ordered.map((k) => ({ key: k, label: this.formatLabel(k), editable: !this.isDerived(k) }));
      if (!this.visible.size) this.columns.forEach((c) => this.visible.add(c.key));
      this.buildColumnPanel();
    }

    isDerived(k) {
      const derived = new Set(["water_cut", "gor1", "gor2", "total_gor", "ogr", "pi", "cum_oil_bbl", "cum_gas_mscf", "cum_water_bbl", "gas_cumulative", "total_gas_cumulative", "oil_rate_60f", "gas_rate_60f", "api_60f"]);
      return derived.has(k);
    }

    formatLabel(k) {
      if (LABEL_OVERRIDES[k]) return LABEL_OVERRIDES[k];
      if (k === "choke_size") return "Choke Size (/64\")";
      if (k === "sepline_pressure") return "Sealine Pressure";
      if (k === "gas_rate_mscfd") return "Gas Rate (Mscf/d)";
      if (k === "water_cut") return "Water Cut (%)";
      if (k === "gor1") return "GOR1 (scf/stb)";
      if (k === "gor2") return "GOR2 (scf/stb)";
      if (k === "total_gor") return "Total GOR (scf/stb)";
      if (k === "ogr") return "OGR (stb/Mscf)";
      return k.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
    }

    buildColumnPanel() {
      if (this.columnPanel.querySelector("#fieldSettings")) return;
      this.columnPanel.innerHTML = "";
      this.columns.forEach((c) => {
        const label = document.createElement("label");
        label.className = "row-check";
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = this.visible.has(c.key);
        cb.addEventListener("change", () => {
          if (cb.checked) this.visible.add(c.key); else this.visible.delete(c.key);
          this.render();
        });
        label.appendChild(cb);
        label.append(` ${c.label}`);
        this.columnPanel.appendChild(label);
      });
    }

    setRows(rows) {
      this.rows = Array.isArray(rows) ? rows : [];
      this.inferColumns(this.rows);
      this.page = 1;
      this.render();
    }

    setPageSize(size) {
      this.pageSize = Math.max(5, Number(size) || 50);
      this.page = 1;
      this.render();
    }

    getVisibleColumns() {
      return this.columns.filter((c) => this.visible.has(c.key) && !this.settingsHidden.has(c.key));
    }

    getFilteredSortedRows() {
      const text = (this.filterInput.value || "").trim().toLowerCase();
      let list = this.rows;
      if (text) {
        list = this.rows.filter((r) => {
          for (const c of this.columns) {
            if (!this.visible.has(c.key) || this.settingsHidden.has(c.key)) continue;
            const v = String(r[c.key] == null ? "" : r[c.key]).toLowerCase();
            if (v.includes(text)) return true;
          }
          return false;
        });
      }
      const dir = this.sortDir === "asc" ? 1 : -1;
      list = list.slice().sort((a, b) => (AppUtils.num(a[this.sortKey], 0) - AppUtils.num(b[this.sortKey], 0)) * dir);
      return list;
    }

    render() {
      const cols = this.getVisibleColumns();
      const rows = this.getFilteredSortedRows();
      const totalPages = Math.max(1, Math.ceil(rows.length / this.pageSize));
      this.page = AppUtils.clamp(this.page, 1, totalPages);
      const start = (this.page - 1) * this.pageSize;
      const pageRows = rows.slice(start, start + this.pageSize);

      const table = document.createElement("table");
      const thead = document.createElement("thead");
      const hr = document.createElement("tr");
      cols.forEach((c) => {
        const th = document.createElement("th");
        th.textContent = (c.key === "time_min" ? "Time (hh:mm:ss)" : c.label) + (this.sortKey === c.key ? (this.sortDir === "asc" ? " ?" : " ?") : "");
        th.addEventListener("click", () => {
          if (this.sortKey === c.key) this.sortDir = this.sortDir === "asc" ? "desc" : "asc";
          else { this.sortKey = c.key; this.sortDir = "asc"; }
          this.render();
        });
        hr.appendChild(th);
      });
      thead.appendChild(hr);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");
      pageRows.forEach((row, localIndex) => {
        const tr = document.createElement("tr");
        cols.forEach((c) => {
          const td = document.createElement("td");
          td.textContent = c.key === "time_min" ? AppUtils.fmtHM(row[c.key]) : fmtCell(c.key, row[c.key]);
          if (this.validator && !this.validator(row, c.key)) td.classList.add("invalid-cell");
          if (c.editable) td.addEventListener("dblclick", () => this.editCell(td, c.key, rows[start + localIndex]));
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);

      this.container.innerHTML = "";
      this.container.appendChild(table);

      this.pager.innerHTML = "";
      const prev = document.createElement("button");
      prev.textContent = "Prev";
      prev.disabled = this.page <= 1;
      prev.addEventListener("click", () => { this.page -= 1; this.render(); });
      const next = document.createElement("button");
      next.textContent = "Next";
      next.disabled = this.page >= totalPages;
      next.addEventListener("click", () => { this.page += 1; this.render(); });
      const info = document.createElement("span");
      info.textContent = `Page ${this.page}/${totalPages} | Rows ${rows.length}`;
      this.pager.appendChild(prev);
      this.pager.appendChild(next);
      this.pager.appendChild(info);
    }

    editCell(td, key, row) {
      const input = document.createElement("input");
      const isT = key === "time_min";
      input.type = isT ? "text" : "number";
      if (isT) input.placeholder = "hh:mm:ss";
      input.value = isT ? AppUtils.fmtHM(row[key]) : (DISPLAY_TRANSFORM[key] ? String(row[key]) : (DISPLAY_DECIMALS[key] != null ? Number(row[key]).toFixed(DISPLAY_DECIMALS[key]) : String(row[key])));
      if (key === "choke_size") { input.step = "1"; input.min = "1"; }
      if (key === "wellhead_pressure_psia") input.step = "0.1";
      if (key === "wellhead_temp_f") input.step = "1";
      input.className = "cell-edit";
      td.innerHTML = "";
      td.appendChild(input);
      input.focus();

      const commit = () => {
        let v = String(input.value).trim() === "" ? NaN : (isT ? AppUtils.parseHM(input.value, NaN) : AppUtils.num(input.value, NaN)); // empty or non-numeric text is rejected, never stored as 0
        if (key === "choke_size" && Number.isFinite(v)) v = Math.round(v);
        if (!Number.isFinite(v)) {
          if (this.onError) this.onError(isT ? "Invalid time. Use hh:mm:ss, for example 00:30:00. The old value was kept." : `Invalid number for ${String(key).replace(/_/g, " ")}. Type digits only. The old value was kept.`);
          this.render();
          return;
        }
        if (this.onEdit) this.onEdit(row, key, v);
        this.render();
      };

      input.addEventListener("blur", commit);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") this.render();
      });
    }
  }

  window.GridEngine = GridEngine;
})();
