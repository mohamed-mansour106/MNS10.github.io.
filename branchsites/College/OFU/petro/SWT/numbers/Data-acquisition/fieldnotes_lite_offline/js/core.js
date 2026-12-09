(function () {
  "use strict";

  class AppController {
    constructor() {
      this.bus = new AppUtils.EventBus();
      this.projectManager = new ProjectManager("fieldnotes_pro_autosave_v2");
      this.configEngine = new ConfigEngine();
      this.dataEngine = new DataEngine();
      this.solverEngine = new SolverEngine();
      this.aiEngine = new AIEngine();
      this.chartEngine = new ChartEngine();
      this.ui = this.mapUi();
      this.grid = new GridEngine(this.ui.gridContainer, this.ui.gridPager, this.ui.columnPanel, this.ui.gridFilter);
      this.timer = null;
      this.currentProcessed = null;
      this.currentSolver = null;
      this.currentAi = null;
      this.activeTab = "fieldTab";
      this.activeChartTab = "pressure";
      this.activeSummaryChart = "rates";
      this.activeSummaryStab = "main";
      this.autosave = AppUtils.debounce(() => this.safe(() => this.projectManager.saveToLocalStorage()), 400);
      this._dbgEl = null;
    }

    on(node, eventName, handler, label) {
      if (!node) {
        const msg = `⚠ UI element missing: ${label || "unknown"}`;
        console.warn(msg);
        this._writeDebug(msg);
        return;
      }
      node.addEventListener(eventName, handler);
      if (node.id) {
        this._boundIds = this._boundIds || new Set();
        this._boundIds.add(node.id);
      }
      const msg = `✓ Wired: ${label || eventName}`;
      console.log(msg);
      this._writeDebug(msg);
    }

    _createDebugPanel() {
      if (this._dbgEl) return;
      const d = document.createElement('div');
      d.id = 'app-debug-panel';
      d.style.position = 'fixed';
      d.style.right = '8px';
      d.style.bottom = '8px';
      d.style.width = 'auto';
      d.style.maxWidth = 'calc(100vw - 16px)';
      d.style.maxHeight = 'none';
      d.style.overflow = 'auto';
      d.style.fontFamily = 'Segoe UI, Tahoma, sans-serif';
      d.style.fontSize = '12px';
      d.style.background = 'rgba(10,12,18,0.85)';
      d.style.color = '#cfe8ff';
      d.style.border = '1px solid #345';
      d.style.padding = '4px 8px';
      d.style.zIndex = 99999;
      d.innerHTML = '<div id="app-debug-head" style="cursor:pointer;user-select:none;">Debug &#9656;</div><div id="app-debug-log" style="display:none;margin-top:4px;"></div>';
      document.body.appendChild(d);
      const head = d.querySelector('#app-debug-head');
      const log = d.querySelector('#app-debug-log');
      head.addEventListener('click', () => {
        const open = log.style.display !== 'none';
        log.style.display = open ? 'none' : 'block';
        head.textContent = open ? 'Debug \u25B8' : 'Debug \u25BE';
        d.style.width = open ? 'auto' : '340px';
        d.style.maxHeight = open ? 'none' : '240px';
        d.style.padding = open ? '4px 8px' : '8px';
      });
      this._dbgEl = document.getElementById('app-debug-log');
    }

    _writeDebug(msg) {
      try {
        if (!this._dbgEl) this._createDebugPanel();
        const line = document.createElement('div');
        line.textContent = msg;
        this._dbgEl.appendChild(line);
        while (this._dbgEl.childElementCount > 100) this._dbgEl.removeChild(this._dbgEl.firstChild);
      } catch (e) { console.warn('debug write failed', e); }
    }

    _polishPipeSizes() {
      const sel = document.getElementById("mPipeSize");
      if (!sel || sel.options.length > 2) return;
      sel.innerHTML = ["2", "3", "4", "6", "8", "10", "12"].map((v) => '<option value="' + v + '"' + (v === "6" ? " selected" : "") + ">" + v + " in (sch 40)</option>").join("");
    }

    _polishProjectTab() {
      try { this._polishPipeSizes(); } catch (e) { /* cosmetic */ }
      const lab = (id, txt) => { const el = document.getElementById(id); const l = el && el.parentElement; if (l && l.firstChild && l.firstChild.nodeType === 3) l.firstChild.nodeValue = txt; };
      lab("projectFile", "Open project file (.json)");
      lab("csvFile", "Import CSV file (preview first)");
      lab("expTimeMin", "Export filter: time from (min)");
      lab("expTimeMax", "Export filter: time to (min)");
      lab("expPressureMin", "Export filter: pressure from (psia)");
      lab("expPressureMax", "Export filter: pressure to (psia)");
      lab("expOilMin", "Export filter: oil from (bopd)");
      lab("expOilMax", "Export filter: oil to (bopd)");
      const t = document.getElementById("expTimeMin");
      const row = t && t.parentElement && t.parentElement.parentElement;
      if (row && !document.getElementById("fnExportHint")) {
        const h = document.createElement("div");
        h.id = "fnExportHint";
        h.style.cssText = "font-size:11px;color:#9fb3c8;margin:2px 0 6px;";
        h.textContent = "The Export filter boxes only limit what Export CSV writes. Leave them empty to export all rows.";
        const first = t.parentElement;
        row.insertBefore(h, first);
      }
    }

    injectTestUi() {
      try { this._polishProjectTab(); } catch (e) { /* cosmetic */ }
      if (!document.getElementById("fnMobileCss")) {
        const st = document.createElement("style");
        st.id = "fnMobileCss";
        st.textContent = "@media (max-width: 900px) {" +
          " .menubar { flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden; gap: 2px; -webkit-overflow-scrolling: touch; }" +
          " .menubar button { flex: 0 0 auto; white-space: nowrap; }" +
          " #app-debug-panel { opacity: 0.7; font-size: 10px !important; padding: 2px 6px !important; }" +
          " .menubar button { padding: 5px 9px; font-size: 13px; }" +
          " .tabs { flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; scrollbar-width: thin; }" +
          " .tab { flex: 0 0 auto; white-space: nowrap; padding: 6px 10px; font-size: 12px; text-align: center; }" +
          " .title-actions { display: none; }" +
          " .app-title { text-overflow: clip; white-space: normal; font-size: 14px; }" +
          " .center-area { min-height: 0; }" +
          " .tab-panel { min-height: 0; }" +
          " #diagnosticChart, #declineChart, #forecastChart, #hornerChart { height: 340px; }" +
          " .report-scroll, .grid-wrap { background: linear-gradient(to right, #0f1627 30%, rgba(15,22,39,0)) 0 0 / 28px 100% no-repeat local, linear-gradient(to left, #0f1627 30%, rgba(15,22,39,0)) 100% 0 / 28px 100% no-repeat local, linear-gradient(to right, rgba(110,150,230,0.45), rgba(110,150,230,0)) 0 0 / 10px 100% no-repeat scroll, linear-gradient(to left, rgba(110,150,230,0.45), rgba(110,150,230,0)) 100% 0 / 10px 100% no-repeat scroll; }" +
          " .report-scroll::before, .grid-wrap::before { content: 'Swipe sideways for more columns \\203A'; display: block; position: sticky; left: 0; font-size: 10px; color: #8fa2c6; padding: 2px 6px; }" +
          "}";
        document.head.appendChild(st);
      }
      const form = document.querySelector(".config-form");
      if (form && !document.getElementById("cfgTestType")) {
        const box = document.createElement("div");
        box.id = "testSettings";
        box.style.cssText = "grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;border-top:1px solid #2c3b4a;padding-top:6px;margin-top:4px";
        box.innerHTML = '<div style="grid-column:1/-1;font-weight:600">Test analysis (flow / buildup)</div>' +
          '<label>Test type<select id="cfgTestType"><option value="auto">Auto-detect</option><option value="flow">Flow test</option><option value="buildup">Buildup test</option></select></label>' +
          '<label>Known Pr (psia, optional)<input id="cfgKnownPr" type="number" min="0" step="any"></label>' +
          '<label>Thickness h (ft)<input id="cfgH" type="number" min="0" step="any"></label>' +
          '<label>Viscosity mu (cp)<input id="cfgMu" type="number" min="0" step="any"></label>' +
          '<label>Bo (rb/stb)<input id="cfgBo" type="number" min="0" step="any"></label>' +
          '<label>Wellbore rw (ft)<input id="cfgRw" type="number" min="0" step="any"></label>' +
          '<label>Porosity (fraction)<input id="cfgPhi" type="number" min="0" step="any"></label>' +
          '<label>Total compress. ct (1/psi)<input id="cfgCt" type="number" min="0" step="any"></label>' +
          '<div style="grid-column:1/-1;font-weight:600;margin-top:4px">Gas meter and oil basis</div>' +
          '<label>Oil rate basis<select id="cfgOilBasis"><option value="stocktank">Stock-tank (no shrinkage)</option><option value="separator">Separator (apply shrinkage)</option></select></label>' +
          '<label>Gas SG (air = 1)<input id="cfgGasSG" type="number" min="0" step="any"></label>' +
          '<label>Gas line ID (in)<input id="cfgLineId" type="number" min="0" step="any"></label>' +
          '<label>Orifice Cd (assumed 0.6)<input id="cfgCd" type="number" min="0" step="any"></label>' +
          '<label>Gas Z (assumed 1.0)<input id="cfgGasZ" type="number" min="0" step="any"></label>' +
          '<label>Gas cp/cv k (assumed 1.3)<input id="cfgGasK" type="number" min="0" step="any"></label>' +
          '<div style="grid-column:1/-1;font-weight:600;margin-top:4px">Decline limits and simulation</div>' +
          '<label>EUR economic limit (bopd)<input id="cfgEurLimit" type="number" min="0" step="any"></label>' +
          '<label>EUR horizon (days)<input id="cfgEurHorizon" type="number" min="0" step="any"></label>' +
          '<label>Simulation seed (blank = random)<input id="cfgSimSeed" type="number" step="1"></label>';
        form.appendChild(box);
      }
      const tabs = document.getElementById("summaryChartTabs");
      if (tabs && !tabs.querySelector('[data-schart="horner"]')) {
        [["horner", "Horner"], ["deriv", "Derivative"], ["ipr", "IPR"]].forEach((p) => {
          const b = document.createElement("button");
          b.type = "button"; b.dataset.schart = p[0]; b.textContent = p[1];
          tabs.appendChild(b);
        });
      }
    }

    mapUi() {
      this.injectTestUi();
      const byId = (id) => document.getElementById(id);
      const ui = {
        tabs: Array.from(document.querySelectorAll(".tab")),
        panels: Array.from(document.querySelectorAll(".tab-panel")),
        menuButtons: Array.from(document.querySelectorAll(".menubar button")),
        chartTabButtons: Array.from(document.querySelectorAll("#chartTabs button")),
        summaryChartButtons: Array.from(document.querySelectorAll("#summaryChartTabs button")),
        summaryStabButtons: Array.from(document.querySelectorAll("#summarySubTabs button")),
        winMin: document.querySelector('.title-actions .win-control'),
        winMax: document.querySelectorAll('.title-actions .win-control')[1],
        winClose: document.querySelector('.title-actions .win-control.close'),
        btnNew: byId("btnNew"),
        btnOpen: byId("btnOpen"),
        btnSave: byId("btnSave"),
        btnImportCsv: byId("btnImportCsv"),
        btnExportCsv: byId("btnExportCsv"),
        btnExportChart: byId("btnExportChart"),
        btnSimSetup: byId("btnSimSetup"),
        btnStart: byId("btnStart"),
        btnStop: byId("btnStop"),
        btnManual: byId("btnManual"),
        manualDialog: byId("manualDialog"),
        mTime: byId("mTime"),
        mPressure: byId("mPressure"),
        mOil: byId("mOil"),
        mGas: byId("mGas"),
        mWater: byId("mWater"),
        mTemp: byId("mTemp"),
        mChoke: byId("mChoke"),
        mSealine: byId("mSealine"),
        mH2S: byId("mH2S"),
        mCO2: byId("mCO2"),
        mAPI: byId("mAPI"),
        mAPITemp: byId("mAPITemp"),
        mBSW: byId("mBSW"),
        mGasSG: byId("mGasSG"),
        mOrifice: byId("mOrifice"),
        mPipeSize: byId("mPipeSize"),
        mDerived: byId("mDerived"),
        wellOrifice: byId("wellOrifice"),
        btnManualAdd: byId("btnManualAdd"),
        btnSolve: byId("btnSolve"),
        btnForecast: byId("btnForecast"),
        btnDemo: byId("btnDemo"),
        btnAddWell: byId("btnAddWell"),
        btnRemoveWell: byId("btnRemoveWell"),
        wellSelector: byId("wellSelector"),
        cfgSampleInterval: byId("cfgSampleInterval"),
        cfgNoiseLevel: byId("cfgNoiseLevel"),
        cfgSmoothing: byId("cfgSmoothing"),
        cfgDownsample: byId("cfgDownsample"),
        cfgTimeUnit: byId("cfgTimeUnit"),
        cfgUnitSystem: byId("cfgUnitSystem"),
        cfgEnableAi: byId("cfgEnableAi"),
        cfgEnableSolver: byId("cfgEnableSolver"),
        cfgLogScale: byId("cfgLogScale"),
        cfgOverlayWells: byId("cfgOverlayWells"),
        cfgTestType: byId("cfgTestType"), cfgKnownPr: byId("cfgKnownPr"), cfgH: byId("cfgH"), cfgMu: byId("cfgMu"),
        cfgOilBasis: byId("cfgOilBasis"), cfgGasSG: byId("cfgGasSG"), cfgLineId: byId("cfgLineId"), cfgCd: byId("cfgCd"), cfgGasZ: byId("cfgGasZ"), cfgGasK: byId("cfgGasK"), cfgEurLimit: byId("cfgEurLimit"), cfgEurHorizon: byId("cfgEurHorizon"), cfgSimSeed: byId("cfgSimSeed"),
        cfgBo: byId("cfgBo"), cfgRw: byId("cfgRw"), cfgPhi: byId("cfgPhi"), cfgCt: byId("cfgCt"),
        quickStats: byId("quickStats"),
        gridContainer: byId("gridContainer"),
        gridPager: byId("gridPager"),
        gridFilter: byId("gridFilter"),
        gridPageSize: byId("gridPageSize"),
        btnToggleColumns: byId("btnToggleColumns"),
        columnPanel: byId("columnPanel"),
        mainChart: byId("mainChart"),
        plotChart: byId("plotChart"),
        hornerChart: byId("hornerChart"),
        diagnosticChart: byId("diagnosticChart"),
        declineChart: byId("declineChart"),
        forecastChart: byId("forecastChart"),
        productionSummary: byId("productionSummary"),
        solverSummary: byId("solverSummary"),
        aiSummary: byId("aiSummary"),
        aiPanelSummary: byId("aiPanelSummary"),
        activityLog: byId("activityLog"),
        errorLog: byId("errorLog"),
        projectNotes: byId("projectNotes"),
        projectFile: byId("projectFile"),
        csvFile: byId("csvFile"),
        btnLoadProject: byId("btnLoadProject"),
        btnResetProject: byId("btnResetProject"),
        btnApplySolver: byId("btnApplySolver"),
        btnResetSolver: byId("btnResetSolver"),
        expTimeMin: byId("expTimeMin"),
        expTimeMax: byId("expTimeMax"),
        expPressureMin: byId("expPressureMin"),
        expPressureMax: byId("expPressureMax"),
        expOilMin: byId("expOilMin"),
        expOilMax: byId("expOilMax"),
        statusMain: byId("statusMain"),
        statusUnit: byId("statusUnit"),
        statusPerf: byId("statusPerf"),
        simWizard: byId("simWizard"),
        wizardBody: byId("wizardBody"),
        btnWizardApply: byId("btnWizardApply"),
        btnWizardCancel: byId("btnWizardCancel")
      };
      console.log("✓ UI elements mapped:", Object.keys(ui).length, "items found");
      const missing = Object.keys(ui).filter(k => !ui[k]);
      if (missing.length > 0) console.warn("⚠ Missing UI elements:", missing);
      return ui;
    }

    init() {
      this.safe(() => {
        this._initUndoCompare();
        // Honest labels: this tab extrapolates trends, it is not a trained AI model.
        const ren = { "AI Forecast": "Trend Extrapolation", "AI Forecast Curves": "Trend Extrapolation Curves", "AI Insights": "Trend Insights", "AI Prediction Panel": "Trend Extrapolation Panel" };
        document.querySelectorAll(".tab,.panel-title,.dock-header").forEach((el) => { const t = el.textContent.trim(); if (ren[t]) el.textContent = ren[t]; });
        document.querySelectorAll("label").forEach((el) => { if (el.textContent.trim() === "Enable AI Prediction") { const n = Array.from(el.childNodes).find((c) => c.nodeType === 3 && /AI Prediction/.test(c.nodeValue)); if (n) n.nodeValue = " Enable trend extrapolation"; } });
        window.addEventListener("error", (e) => {
          this.pushError(`Runtime error: ${e.message}`);
        });
        window.addEventListener("unhandledrejection", (e) => {
          this.pushError(`Unhandled promise: ${e.reason}`);
        });

        // create on-screen debug panel so user can see wiring status without opening devtools
        try { this._createDebugPanel(); this._writeDebug('Debug panel initialized'); } catch (e) { console.warn('debug panel init failed'); }
        // log button clicks to debug panel
        document.body.addEventListener('click', (ev) => {
          try {
            const t = ev.target;
            if (!t) return;
            if (t.tagName === 'BUTTON' || t.closest && t.closest('button')) {
              const b = t.tagName === 'BUTTON' ? t : t.closest('button');
              const id = b.id || b.className || b.textContent.trim().slice(0, 24);
              this._writeDebug(`Click -> ${id}`);
            }
          } catch (e) { /* ignore */ }
        }, true);

        this.mountEvents();
        this.mountFallbackDelegates();
        this.chartEngine.attach(this.ui.mainChart);
        this.chartEngine.attach(this.ui.plotChart);
        this.chartEngine.attach(this.ui.hornerChart);
        this.chartEngine.attach(this.ui.diagnosticChart);
        this.chartEngine.attach(this.ui.declineChart);
        this.chartEngine.attach(this.ui.forecastChart);

        this.grid.onEdit = (row, key, value) => this.onGridEdit(row, key, value);
        this.grid.onError = (msg) => this.pushError(msg);
        this.grid.setValidator((row, key) => this.validateEngineeringCell(row, key));

        const loaded = this.projectManager.loadFromLocalStorage();
        this.configEngine.ensure(this.projectManager.project);
        this.dataEngine.ensureProfiles(this.projectManager.project.config);
        this.configEngine.applyToUi(this.projectManager.project.config, this.ui);
        this.buildSimulationWizard();
        if (loaded) this.log("Auto-saved project restored.");
        this.projectManager.onWarn = (m) => this.log(m);
        if (loaded) this.projectManager.restoreFullFromIdb().then((ok) => {
          if (!ok) return;
          this.safe(() => {
            this.configEngine.ensure(this.projectManager.project);
            this.dataEngine.ensureProfiles(this.projectManager.project.config);
            this.configEngine.applyToUi(this.projectManager.project.config, this.ui);
            this.refreshWellSelector();
            this.recomputeAll("Ready");
            this.renderAll();
            this.log("Full autosaved project restored from browser database.");
          });
        });

        this.refreshWellSelector();
        this.recomputeAll("Ready");
        this.renderAll();
        this.log("UI event bindings initialized.");
      });
    }

    mountFallbackDelegates() {
      document.addEventListener("click", (evt) => {
        const t = evt.target;
        if (!t || !t.id) return;
        if (this._boundIds && this._boundIds.has(t.id)) return;
        this.ui.statusMain.textContent = `Click: ${t.id}`;
        const map = {
          btnNew: () => this.resetProject(),
          btnOpen: () => this.switchTab("projectTab"),
          btnSave: () => this.saveProject(),
          btnImportCsv: () => this.ui.csvFile && this.ui.csvFile.click(),
          btnExportCsv: () => this.exportCsvFiltered(),
          btnExportChart: () => this.exportActiveChart(),
          btnSimSetup: () => this.openSimulationWizard(),
          btnStart: () => this.startAcquisition(),
          btnStop: () => this.stopAcquisition(),
          btnManual: () => this.manualInput(),
          btnSolve: () => this.runSolverOnly(),
          btnForecast: () => this.runAiOnly(),
          btnDemo: () => this.loadDemo(),
          btnAddWell: () => {
            const w = this.projectManager.addWell();
            this.log(`Added ${w.name}.`);
            this.refreshWellSelector();
            this.recomputeAll("Ready");
            this.renderAll();
          },
          btnRemoveWell: () => {
            this.projectManager.removeActiveWell();
            this.log("Active well removed.");
            this.refreshWellSelector();
            this.recomputeAll("Ready");
            this.renderAll();
          },
          btnLoadProject: () => this.loadProjectFromFile(),
          btnResetProject: () => this.resetProject(),
          btnApplySolver: () => this.runSolverOnly(),
          btnResetSolver: () => {
            const id = this.projectManager.getActiveWell().id;
            delete this.projectManager.project.results[id];
            this.currentSolver = null;
            this.renderSolverPanel();
          },
          btnWizardApply: () => this.applySimulationWizard(),
          btnWizardCancel: () => this.ui.simWizard && this.ui.simWizard.close()
        };
        if (map[t.id]) {
          this.safe(() => map[t.id]());
        }
      }, true);
    }

    mountEvents() {
      console.log("🔧 Starting mountEvents...");
      this.ui.tabs.forEach((tab) => this.on(tab, "click", () => this.switchTab(tab.dataset.tab), `tab:${tab.dataset.tab}`));
      this.ui.menuButtons.forEach((b) => this.on(b, "click", () => this.onMenu(b.dataset.menu, b), `menu:${b.dataset.menu}`));
      this.ui.chartTabButtons.forEach((b) => this.on(b, "click", () => {
        this.activeChartTab = b.dataset.chart;
        this.ui.chartTabButtons.forEach((x) => x.classList.toggle("active", x === b));
        this.renderCharts();
      }, `chartTab:${b.dataset.chart}`));
      this.ui.summaryChartButtons.forEach((b) => this.on(b, "click", () => {
        this.activeSummaryChart = b.dataset.schart;
        this.ui.summaryChartButtons.forEach((x) => x.classList.toggle("active", x === b));
        this.renderCharts();
      }, `summaryChart:${b.dataset.schart}`));
      this.ui.summaryStabButtons.forEach((b) => this.on(b, "click", () => {
        this.activeSummaryStab = b.dataset.stab;
        this.ui.summaryStabButtons.forEach((x) => x.classList.toggle("active", x === b));
        ["main", "oil", "gas", "charts"].forEach((k) => {
          const panel = document.getElementById("stab" + k.charAt(0).toUpperCase() + k.slice(1));
          if (panel) panel.classList.toggle("hidden", k !== this.activeSummaryStab);
        });
        if (this.activeSummaryStab === "charts") this.renderCharts();
      }, `summaryStab:${b.dataset.stab}`));

      // Window controls
      if (this.ui.winMin) this.ui.winMin.addEventListener("click", () => this.safe(() => this.toggleMinimize()));
      if (this.ui.winMax) this.ui.winMax.addEventListener("click", () => this.safe(() => this.toggleFullscreen()));
      if (this.ui.winClose) this.ui.winClose.addEventListener("click", () => this.safe(() => this.closeWindow()));

      const cfgInputs = [
        this.ui.cfgSampleInterval, this.ui.cfgNoiseLevel, this.ui.cfgSmoothing, this.ui.cfgDownsample,
        this.ui.cfgTimeUnit, this.ui.cfgUnitSystem, this.ui.cfgEnableAi, this.ui.cfgEnableSolver,
        this.ui.cfgLogScale, this.ui.cfgOverlayWells,
        this.ui.cfgTestType, this.ui.cfgKnownPr, this.ui.cfgH, this.ui.cfgMu, this.ui.cfgBo, this.ui.cfgRw, this.ui.cfgPhi, this.ui.cfgCt,
        this.ui.cfgOilBasis, this.ui.cfgGasSG, this.ui.cfgLineId, this.ui.cfgCd, this.ui.cfgGasZ, this.ui.cfgGasK, this.ui.cfgEurLimit, this.ui.cfgEurHorizon, this.ui.cfgSimSeed
      ].filter(Boolean);
      cfgInputs.forEach((el, idx) => this.on(el, "change", () => this.safe(() => {
        this.configEngine.updateFromUi(this.projectManager.project.config, this.ui);
        this.ui.statusUnit.textContent = this.projectManager.project.config.unitSystem === "field" ? "Field" : "Metric";
        this.recomputeAll("Ready");
        this.renderAll();
      }), `config:${idx}`));

      this.on(this.ui.btnNew, "click", () => this.safe(() => this.resetProject()), "btnNew");
      this.on(this.ui.btnOpen, "click", () => { this.switchTab("projectTab"); if (this.ui.projectFile) this.ui.projectFile.click(); }, "btnOpen");
      if (this.ui.projectFile) this.on(this.ui.projectFile, "change", () => this.safe(() => { if (this.ui.projectFile.files && this.ui.projectFile.files[0]) this.loadProjectFromFile(); }), "projectFile");
      this.on(this.ui.btnSave, "click", () => this.safe(() => this.saveProject()), "btnSave");
      this.on(this.ui.btnImportCsv, "click", () => this.ui.csvFile && this.ui.csvFile.click(), "btnImportCsv");
      this.on(this.ui.btnExportCsv, "click", () => this.safe(() => this.exportCsvFiltered()), "btnExportCsv");
      this.on(this.ui.btnExportChart, "click", () => this.safe(() => this.exportActiveChart()), "btnExportChart");
      this.on(this.ui.btnSimSetup, "click", () => this.safe(() => this.openSimulationWizard()), "btnSimSetup");
      this.on(this.ui.btnStart, "click", () => this.safe(() => this.startAcquisition()), "btnStart");
      this.on(this.ui.btnStop, "click", () => this.safe(() => this.stopAcquisition()), "btnStop");
      this.on(this.ui.btnManual, "click", () => this.safe(() => this.manualInput()), "btnManual");
      this.on(this.ui.btnManualAdd, "click", (e) => {
        e.preventDefault();
        this.safe(() => this.addManualRow());
      });
      ["mChoke", "mPressure", "mSealine", "mH2S", "mCO2", "mAPI", "mAPITemp", "mBSW", "mGasSG", "mOrifice", "mPipeSize"].forEach((k) => {
        const el = this.ui[k];
        if (el) el.addEventListener("input", () => this.updateManualDerived());
      });
      this.on(this.ui.btnSolve, "click", () => this.safe(() => this.runSolverOnly()), "btnSolve");
      this.on(this.ui.btnForecast, "click", () => this.safe(() => this.runAiOnly()), "btnForecast");
      this.on(this.ui.btnDemo, "click", () => this.safe(() => this.loadDemo()), "btnDemo");

      this.on(this.ui.btnAddWell, "click", () => this.safe(() => {
        const w = this.projectManager.addWell();
        this.log(`Added ${w.name}.`);
        this.refreshWellSelector();
        this.recomputeAll("Ready");
        this.renderAll();
      }), "btnAddWell");
      this.on(this.ui.btnRemoveWell, "click", () => this.safe(() => {
        this.projectManager.removeActiveWell();
        this.log("Active well removed.");
        this.refreshWellSelector();
        this.recomputeAll("Ready");
        this.renderAll();
      }), "btnRemoveWell");
      this.on(this.ui.wellOrifice, "change", () => this.safe(() => {
        const w = this.projectManager.getActiveWell();
        const v = AppUtils.num(this.ui.wellOrifice.value, NaN);
        if (w && Number.isFinite(v) && v > 0) {
          w.orifice_plate_size = Math.round(v * 1000) / 1000;
          this.log(`Orifice plate size set to ${w.orifice_plate_size} in for ${w.name}.`);
          this.autosave();
          this.renderCharts();
        }
      }), "wellOrifice");
      this._rhKeys = ["company", "field", "country", "wellNo", "tower", "date", "flowPeriod", "orificeType", "orificeSize", "recorderType", "gasSG", "shrinkage", "api", "bsw", "sepSize", "ptb"].concat(["mps", "flangeTaps", "diffRange", "calibBy", "calibDate", "om2", "om1", "wm2", "shVol", "shTime", "shTemp", "shRec", "shPct", "liqCap", "gasCap", "liqMeter", "gFn", "gFpb", "gFtb", "gFgr", "gFtf", "gFpv", "gY", "gFcFb", "gFslFr", "gC"]);
      this._rhKeys.forEach((k) => {
        const el = document.getElementById("rh_" + k);
        if (!el) return;
        this.on(el, "change", () => this.safe(() => {
          if (!this.projectManager.project.header) this.projectManager.project.header = {};
          this.projectManager.project.header[k] = el.value.trim();
          this.autosave();
          this.renderCharts();
        }), "rh_" + k);
      });
      this.on(this.ui.wellSelector, "change", () => this.safe(() => {
        this.projectManager.setActiveWell(this.ui.wellSelector.value);
        this.recomputeAll("Ready");
        this.renderAll();
      }), "wellSelector");

      this.on(this.ui.gridPageSize, "change", () => this.grid.setPageSize(this.ui.gridPageSize.value), "gridPageSize");
      this.on(this.ui.btnToggleColumns, "click", () => this.ui.columnPanel && this.ui.columnPanel.classList.toggle("hidden"), "btnToggleColumns");

      this.on(this.ui.csvFile, "change", (e) => this.safe(() => this.importCsv(e)), "csvFile");
      this.on(this.ui.btnLoadProject, "click", () => this.safe(() => this.loadProjectFromFile()), "btnLoadProject");
      this.on(this.ui.btnResetProject, "click", () => this.safe(() => this.resetProject()), "btnResetProject");
      this.on(this.ui.projectNotes, "input", () => {
        this.projectManager.project.notes = this.ui.projectNotes.value;
        this.autosave();
      }, "projectNotes");

      this.on(this.ui.btnApplySolver, "click", () => this.safe(() => this.runSolverOnly()), "btnApplySolver");
      this.on(this.ui.btnResetSolver, "click", () => this.safe(() => {
        const id = this.projectManager.getActiveWell().id;
        delete this.projectManager.project.results[id];
        this.currentSolver = null;
        this.renderSolverPanel();
      }), "btnResetSolver");

      this.on(this.ui.btnWizardApply, "click", (e) => this.safe(() => {
        e.preventDefault();
        this.applySimulationWizard();
      }), "btnWizardApply");
      this.on(this.ui.btnWizardCancel, "click", () => this.ui.simWizard && this.ui.simWizard.close(), "btnWizardCancel");
      this.on(this.ui.winMin, "click", () => this.toggleMinimize(), "winMin");
      this.on(this.ui.winMax, "click", () => this.toggleFullscreen(), "winMax");
      this.on(this.ui.winClose, "click", () => this.closeWindow(), "winClose");
      console.log("✓ All event handlers mounted");
    }

    toggleMinimize() {
      const root = document.querySelector('.desktop-window');
      if (!root) return;
      root.classList.toggle('minimized');
    }

    toggleFullscreen() {
      const root = document.querySelector('.desktop-window');
      if (!root) return;
      root.classList.toggle('fullscreen');
    }

    closeWindow() {
      if (confirm('Close application?')) {
        try { window.close(); } catch (e) { /* ignore */ }
        document.querySelector('.desktop-window').style.display = 'none';
      }
    }

    switchTab(id) {
      this.activeTab = id;
      this.ui.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === id));
      this.ui.panels.forEach((p) => p.classList.toggle("active", p.id === id));
      this.renderCharts();
    }

    onMenu(name, btn) {
      if (this._measureMenu && this._measureMenuName === name) { this._closeMeasureMenu(); return; }
      this._closeMeasureMenu();
      const click = (id) => () => { const el = document.getElementById(id); if (el && !el.disabled) el.click(); };
      const tab = (id) => () => this.switchTab(id);
      const chart = (c) => () => { this.switchTab("plotTab"); const el = document.querySelector('#chartTabs [data-chart="' + c + '"]'); if (el) el.click(); };
      const menus = {
        file: [["New project", click("btnNew")], ["Open project", click("btnOpen")], ["Save project", click("btnSave")], ["Import CSV", click("btnImportCsv")], ["Export CSV", click("btnExportCsv")], ["Export Excel report", click("btnExportXlsx")], ["Export chart", click("btnExportChart")], ["Project settings", tab("projectTab")]],
        data: [["Field measurement", tab("fieldTab")], ["Load demo data", click("btnDemo")], ["Import CSV", click("btnImportCsv")], ["Export CSV", click("btnExportCsv")], ["Undo", click("btnUndo")], ["Redo", click("btnRedo")]],
        measurement: [["\u25B6 Start acquisition", () => this.startAcquisition()], ["\u23F8 Stop acquisition", () => this.stopAcquisition()], ["\u270F Manual entry", () => this.manualInput()], ["\u2699 Simulation setup", () => this.openSimulationWizard()]],
        analysis: [["Production summary", tab("summaryTab")], ["Rate transient analysis", tab("rtaTab")], ["Decline curve", tab("declineTab")]],
        plot: [["Pressure / Rate", chart("pressure")], ["GOR", chart("gor")], ["Oil rate", chart("oil")], ["Gas rate", chart("gas")], ["Water rate", chart("water")], ["Water cut", chart("watercut")]],
        grid: [["Field measurement grid", tab("fieldTab")], ["Field settings (columns)", () => { this.switchTab("fieldTab"); click("btnToggleColumns")(); }]],
        solver: [["Solve", click("btnSolve")], ["Forecast", click("btnForecast")], ["Decline curve", tab("declineTab")]],
        ai: [["AI forecast", tab("aiTab")]],
        report: [["Export Excel report", click("btnExportXlsx")], ["PDF report", click("btnPdfReport")], ["Production summary", tab("summaryTab")]],
        help: [["Activity log", () => { this.switchTab("logTab"); this.log("Help: Use Start or Demo, then Solve/Forecast."); }]]
      };
      this._openMenu(name, btn, menus[name] || []);
    }

    _openMenu(name, anchor, items) {
      const drop = document.createElement("div");
      drop.className = "menu-drop";
      items.forEach((pair) => {
        const it = document.createElement("button");
        it.type = "button";
        it.textContent = pair[0];
        it.addEventListener("click", () => {
          this._closeMeasureMenu();
          this.safe(pair[1]);
        });
        drop.appendChild(it);
      });
      document.body.appendChild(drop);
      const r = anchor.getBoundingClientRect();
      drop.style.left = Math.max(4, Math.min(r.left, window.innerWidth - 200)) + "px";
      drop.style.top = (r.bottom + 4) + "px";
      this._measureMenu = drop;
      this._measureMenuName = name;
      const bar = anchor.parentNode;
      if (bar) { this._menuScrollBar = bar; this._menuScrollFn = () => this._closeMeasureMenu(); bar.addEventListener("scroll", this._menuScrollFn, { passive: true }); }
      setTimeout(() => {
        this._measureOutside = (e) => {
          if (!drop.contains(e.target) && !anchor.contains(e.target)) this._closeMeasureMenu();
        };
        document.addEventListener("click", this._measureOutside);
      }, 0);
    }

    _closeMeasureMenu() {
      if (this._measureMenu) {
        this._measureMenu.remove();
        this._measureMenu = null;
        this._measureMenuName = null;
        if (this._menuScrollBar) { this._menuScrollBar.removeEventListener("scroll", this._menuScrollFn); this._menuScrollBar = null; }
      }
      if (this._measureOutside) {
        document.removeEventListener("click", this._measureOutside);
        this._measureOutside = null;
      }
    }

    recomputeAll(status) {
      const t0 = performance.now();
      const project = this.projectManager.project;
      const active = this.projectManager.getActiveWell();
      if (!active) throw new Error("No active well.");

      const cfg = this.configEngine.ensure(project);
      const result = this.dataEngine.processWell(active, cfg);
      this.currentProcessed = result;

      this.solverEngine.eurLimit = cfg.eurLimit; this.solverEngine.eurHorizon = cfg.eurHorizon;
      if (cfg.enableSolver) {
        this.currentSolver = this.solverEngine.solve(result.rows);
        project.results[active.id] = this.currentSolver;
      } else {
        this.currentSolver = { ok: false, message: "Solver disabled." };
      }

      if (cfg.enableAi) {
        this.currentAi = this.aiEngine.run(result.rows);
        project.aiResults[active.id] = this.currentAi;
      } else {
        this.currentAi = { ok: false, message: "AI disabled." };
      }

      const dt = performance.now() - t0;
      this.setStatus(status || "Ready", dt);
      this.autosave();
    }

    renderAll() {
      this.refreshWellSelector();
      this.renderGrid();
      this.renderStats();
      this.renderSummaryPanels();
      this.renderSolverPanel();
      this.renderAiPanel();
      this.renderLogs();
      this.renderCharts();
      this.ui.projectNotes.value = this.projectManager.project.notes || "";
    }

    renderGrid() {
      this.grid.setRows(this.currentProcessed ? this.currentProcessed.rows : []);
    }

    renderStats() {
      const s = this.currentProcessed && this.currentProcessed.summary;
      if (!s) {
        this.ui.quickStats.textContent = "No data.";
        this.ui.productionSummary.textContent = "No summary.";
        return;
      }

      this.ui.quickStats.textContent = [
        `Records: ${s.records}`,
        `Pwf (last flowing): ${s.pwfLast == null ? "n/a" : AppUtils.round(s.pwfLast, 2) + " psia"}`,
        `Pavg: ${AppUtils.round(s.pAvg, 2)} psia`,
        `Pmin: ${AppUtils.round(s.pMin, 2)} psia`,
        `Pmax: ${AppUtils.round(s.pMax, 2)} psia`,
        `Qo avg: ${AppUtils.round(s.qoAvg, 2)} bopd`,
        `GOR avg: ${AppUtils.round(s.gorAvg * 1000, 0)} scf/stb`,
        `WC avg: ${AppUtils.round(100 * s.wcAvg, 2)}%`,
        `Cum Oil: ${AppUtils.round(s.cumulativeOil, 2)} bbl`,
        `Cum Gas: ${AppUtils.round(s.cumulativeGas, 2)} mscf`,
        this._prLine(s)
      ].join("\n");

      this._renderCompare();
      this.ui.productionSummary.textContent = [
        "Production Summary",
        `Active Well: ${this.projectManager.getActiveWell().name}`,
        this._prLine(s, true),
        `Cumulative Oil: ${AppUtils.round(s.cumulativeOil, 2)} bbl`,
        `Cumulative Water: ${AppUtils.round(s.cumulativeWater, 2)} bbl`,
        `Cumulative Gas: ${AppUtils.round(s.cumulativeGas, 2)} mscf`,
        "Material Balance model active.",
        "Rate transient diagnostics updated.",
        ...this._analysisLines(this.currentProcessed.analysis),
        ...this._qualityLines(),
        ...this._formulaNotes()
      ].join("\n");
    }

    // ---------- Undo / Redo (data edits: cell edit, manual row, CSV import, Demo) ----------
    _snap() {
      const w = this.projectManager.getActiveWell();
      return w ? { wid: w.id, ts: JSON.stringify(w.timeSeries || []) } : null;
    }

    _undoPush() {
      const s = this._snap(); if (!s) return;
      (this._undoStack = this._undoStack || []).push(s);
      if (this._undoStack.length > 30) this._undoStack.shift();
      this._redoStack = [];
      this._undoBtns();
    }

    _undoRestore(s) {
      const w = (this.projectManager.project.wells || []).find((x) => x.id === s.wid);
      if (!w) return false;
      this.stopAcquisition();
      w.timeSeries = JSON.parse(s.ts);
      this.recomputeAll("Ready");
      this.renderAll();
      return true;
    }

    undo() {
      const st = this._undoStack || [];
      if (!st.length) { this.log("Nothing to undo."); return; }
      const cur = this._snap(); const s = st.pop();
      if (this._undoRestore(s)) { (this._redoStack = this._redoStack || []).push(cur); this.log("Undo."); }
      this._undoBtns();
    }

    redo() {
      const st = this._redoStack || [];
      if (!st.length) { this.log("Nothing to redo."); return; }
      const cur = this._snap(); const s = st.pop();
      if (this._undoRestore(s)) { (this._undoStack = this._undoStack || []).push(cur); this.log("Redo."); }
      this._undoBtns();
    }

    _undoBtns() {
      const u = document.getElementById("btnUndo"), r = document.getElementById("btnRedo");
      if (u) u.disabled = !(this._undoStack && this._undoStack.length);
      if (r) r.disabled = !(this._redoStack && this._redoStack.length);
    }

    // ---------- One-click report (opens a print-ready page: use Print > Save as PDF) ----------
    buildReportHtml() {
      const esc = (v) => String(v == null ? "" : v).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
      const prevTab = this.activeTab;
      const charts = [];
      [["plotTab", this.ui.mainChart, "Plots"], ["rtaTab", this.ui.diagnosticChart, "Rate transient diagnostic"], ["declineTab", this.ui.declineChart, "Decline curve"], ["aiTab", this.ui.forecastChart, "Trend extrapolation"]].forEach((c) => {
        try { this.switchTab(c[0]); if (c[1] && c[1].width > 0) charts.push({ title: c[2], img: c[1].toDataURL("image/png") }); } catch (e) { /* skip chart */ }
      });
      try { this.switchTab(prevTab); } catch (e) { /* ignore */ }
      const w = this.projectManager.getActiveWell();
      const cols = this._compareCols(); const data = this._compareData();
      const table = '<table><thead><tr>' + cols.map((c) => "<th>" + esc(c[1]) + "</th>").join("") + "</tr></thead><tbody>" +
        data.map((r) => "<tr>" + cols.map((c) => "<td>" + esc(r[c[0]] == null ? "n/a" : r[c[0]]) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
      const summary = esc(this.ui.productionSummary.textContent);
      const stats = esc(this.ui.quickStats.textContent);
      const ai = esc(this.ui.aiSummary ? this.ui.aiSummary.textContent : "");
      const sol = esc(this.ui.solverSummary ? this.ui.solverSummary.textContent : "");
      return '<!doctype html><html><head><meta charset="utf-8"><title>FieldNotes report - ' + esc(w ? w.name : "") + '</title><style>' +
        'body{font-family:Arial,Helvetica,sans-serif;color:#111;background:#fff;margin:24px;max-width:900px}h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;border-bottom:1px solid #999;padding-bottom:3px;margin:22px 0 8px}' +
        'pre{font-family:Consolas,monospace;font-size:11.5px;white-space:pre-wrap;background:#f4f4f4;padding:8px;border:1px solid #ddd}table{border-collapse:collapse;font-size:11px;width:100%}th,td{border:1px solid #bbb;padding:3px 6px;text-align:left}th{background:#eee}' +
        'img{max-width:100%;border:1px solid #bbb;margin:6px 0;page-break-inside:avoid}.note{color:#555;font-size:11px}@media print{h2{page-break-after:avoid}}</style></head><body>' +
        '<h1>FieldNotes Pro report</h1><div class="note">Well: ' + esc(w ? w.name : "") + ' | Generated: ' + esc(new Date().toLocaleString()) + ' | Indicative analysis, see assumptions below.</div>' +
        '<h2>Production summary and calculation basis</h2><pre>' + summary + '</pre>' +
        '<h2>Quick stats</h2><pre>' + stats + '</pre>' +
        '<h2>Well comparison</h2>' + table +
        '<h2>Decline fit</h2><pre>' + sol + '</pre>' +
        '<h2>Trend extrapolation</h2><pre>' + ai + '</pre>' +
        '<h2>Charts</h2>' + (charts.length ? charts.map((c) => "<div><b>" + esc(c.title) + '</b><br><img src="' + c.img + '"></div>').join("") : "<div>No chart data.</div>") +
        "</body></html>";
    }

    openReport() {
      this.requireData("report on");
      const html = this.buildReportHtml();
      const win = window.open("", "_blank");
      if (win && win.document) {
        win.document.open(); win.document.write(html); win.document.close();
        setTimeout(() => { try { win.focus(); win.print(); } catch (e) { /* user can print manually */ } }, 500);
        this.log("Report opened (choose Save as PDF in the print dialog).");
      } else {
        AppUtils.downloadText("fieldnotes_report.html", html, "text/html");
        this.log("Pop-up blocked: report downloaded as HTML (open it, then Print > Save as PDF).");
      }
    }

    // ---------- Well comparison ----------
    _compareData() {
      const cfg = this.projectManager.project.config;
      const active = this.projectManager.getActiveWell();
      const rowsOut = [];
      (this.projectManager.project.wells || []).forEach((w) => {
        let res = null;
        if (active && w.id === active.id && this.currentProcessed) res = this.currentProcessed;
        else { try { res = this.dataEngine.processWell(w, cfg); } catch (e) { res = null; } }
        const s = res && res.summary;
        if (!s) { rowsOut.push({ well: w.name, records: (w.timeSeries || []).length }); return; }
        const r = res.rows || [];
        const a = res.analysis || {};
        rowsOut.push({
          well: w.name, records: s.records,
          hours: r.length ? AppUtils.round((r[r.length - 1].time_min - r[0].time_min) / 60, 2) : 0,
          qo_avg: AppUtils.round(s.qoAvg, 1), qo_last: r.length ? AppUtils.round(r[r.length - 1].oil_rate_bopd, 1) : null,
          pwf_last: s.pwfLast == null ? null : AppUtils.round(s.pwfLast, 1), p_avg: AppUtils.round(s.pAvg, 1),
          gor_scf_stb: AppUtils.round(s.gorAvg * 1000, 0), wc_pct: AppUtils.round(100 * s.wcAvg, 2),
          cum_oil_bbl: AppUtils.round(s.cumulativeOil, 1), cum_gas_mscf: AppUtils.round(s.cumulativeGas, 1),
          pi_bopd_psi: a.flow && a.flow.pi != null ? AppUtils.round(a.flow.pi, 3) : null,
          skin: a.build && a.build.skin != null ? AppUtils.round(a.build.skin, 2) : null
        });
      });
      return rowsOut;
    }

    _compareCols() {
      return [["well", "Well"], ["records", "Records"], ["hours", "Span (h)"], ["qo_avg", "Qo avg (bopd)"], ["qo_last", "Qo last (bopd)"], ["pwf_last", "Pwf last (psia)"], ["p_avg", "P avg (psia)"], ["gor_scf_stb", "GOR (scf/stb)"], ["wc_pct", "WC (%)"], ["cum_oil_bbl", "Cum oil (bbl)"], ["cum_gas_mscf", "Cum gas (mscf)"], ["pi_bopd_psi", "PI (bopd/psi)"], ["skin", "Skin"]];
    }

    _renderCompare() {
      const box = document.getElementById("compareBox");
      if (!box) return;
      const cols = this._compareCols(); const data = this._compareData();
      const esc = (v) => String(v == null ? "n/a" : v).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
      box.innerHTML = '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;width:100%"><thead><tr>' +
        cols.map((c) => '<th style="text-align:left;padding:4px 8px;border-bottom:1px solid #3a4a70;white-space:nowrap">' + c[1] + "</th>").join("") + "</tr></thead><tbody>" +
        data.map((r) => "<tr>" + cols.map((c) => '<td style="padding:4px 8px;border-bottom:1px solid #26314f;white-space:nowrap">' + esc(r[c[0]]) + "</td>").join("") + "</tr>").join("") +
        "</tbody></table></div>" + (data.length < 2 ? '<div style="margin-top:6px;color:#8fa2c6;font-size:12px">Add more wells (Well Manager) to compare them side by side. PI and skin appear when the well has a flow test / buildup.</div>' : "");
    }

    exportCompareCsv() {
      const cols = this._compareCols(); const data = this._compareData();
      AppUtils.downloadText("well_comparison.csv", AppUtils.toCSV(data, cols.map((c) => c[0])), "text/csv");
      this.log("Exported well comparison (" + data.length + " well(s)).");
    }

    _initUndoCompare() {
      const demo = document.getElementById("btnDemo");
      if (demo && !document.getElementById("btnUndo")) {
        const mk = (id, txt, fn) => { const b = document.createElement("button"); b.id = id; b.textContent = txt; b.disabled = true; b.addEventListener("click", () => this.safe(fn)); demo.parentNode.insertBefore(b, demo.nextSibling); return b; };
        { const b = document.createElement("button"); b.id = "btnExportXlsx"; b.textContent = "Export Excel"; b.addEventListener("click", () => this.safe(() => this.exportExcel())); demo.parentNode.insertBefore(b, demo.nextSibling); }
        { const b = document.createElement("button"); b.id = "btnPdfReport"; b.textContent = "PDF Report"; b.addEventListener("click", () => this.safe(() => this.openReport())); demo.parentNode.insertBefore(b, demo.nextSibling); }
        mk("btnRedo", "Redo", () => this.redo());
        mk("btnUndo", "Undo", () => this.undo());
      }
      if (demo && !document.getElementById("scenarioSel")) {
        const sel = document.createElement("select"); sel.id = "scenarioSel"; sel.title = "Load an extra illustrative scenario";
        sel.innerHTML = '<option value="">Scenarios...</option>' + this.dataEngine.scenarioList().map((x) => '<option value="' + x[0] + '">' + x[1] + "</option>").join("");
        sel.addEventListener("change", () => { const v = sel.value; sel.value = ""; if (v) this.safe(() => this.loadScenario(v)); });
        demo.parentNode.insertBefore(sel, demo.nextSibling);
      }
      document.addEventListener("keydown", (e) => {
        const t = e.target && e.target.tagName;
        if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || (e.target && e.target.isContentEditable)) return;
        if (!(e.ctrlKey || e.metaKey)) return;
        const k = String(e.key).toLowerCase();
        if (k === "z" && !e.shiftKey) { e.preventDefault(); this.safe(() => this.undo()); }
        else if (k === "y" || (k === "z" && e.shiftKey)) { e.preventDefault(); this.safe(() => this.redo()); }
      });
      const ps = document.getElementById("productionSummary");
      const panel = ps && ps.closest ? ps.closest(".panel") : null;
      if (panel && !document.getElementById("compareBox")) {
        const d = document.createElement("div"); d.className = "panel";
        d.innerHTML = '<div class="panel-title">Well Comparison</div><div id="compareBox"></div><div class="mini-actions" style="margin-top:8px"><button id="btnCompareCsv">Export comparison CSV</button></div>';
        panel.parentNode.insertBefore(d, panel.nextSibling);
        document.getElementById("btnCompareCsv").addEventListener("click", () => this.safe(() => this.exportCompareCsv()));
      }
    }

    _qualityLines() {
      const w = this.projectManager.getActiveWell();
      const rows = (w && w.timeSeries) || [];
      const q = this.dataEngine.dataQuality(rows);
      return ["", "Data quality check (" + rows.length + " raw rows; nothing is changed):"].concat(q.length ? q.map((x) => "- " + x) : ["No problems found."]);
    }

    _formulaNotes() {
      const cfg = this.projectManager.project.config;
      const rows = (this.currentProcessed && this.currentProcessed.rows) || [];
      const calc = rows.filter((r) => r.dp_source === "calculated").length;
      const L = ["", "Calculation basis (engineering assumptions, edit in Test settings):"];
      L.push("Gas @60F = recorded gas rate x 520/(T+460), T = wellhead temperature; pressure assumed already at base.");
      L.push("API @60F = full API gravity correction (same equation as the API Gravity Correction calculator).");
      L.push("Oil @60F: rate basis = " + (cfg.oilRateBasis === "separator" ? "separator condition (shrinkage applied)" : "stock-tank (shrinkage NOT applied)") + "; no temperature (VCF) correction is applied.");
      L.push("Differential pressure: recorded DP is kept. " + (calc ? calc + " missing DP value(s) computed with the orifice equation (ISO 5167 / AGA-3 form), Cd " + (cfg.orificeCd || 0.6) + ", Z " + (cfg.gasZ || 1) + ", k " + (cfg.gasK || 1.3) + ", static pressure = sealine pressure (psia), T = separator or wellhead temperature." : "Missing DP is computed only if gas SG, gas line ID and orifice size are entered."));
      return L;
    }

    _analysisLines(a) {
      if (!a) return [];
      const R = (v, d) => (v == null || !Number.isFinite(v) ? "n/a" : String(AppUtils.round(v, d)));
      const L = ["", "Test analysis (mode: " + a.mode + ")", (a.pressureBasis ? "Pressure used = estimated bottom-hole pressure from the wellhead reading (" + a.pressureBasis + " estimate, static, no friction); kh/skin are indicative." : "Pressure used = recorded pressure column (wellhead); kh/skin are indicative, bottom-hole pressure is needed for design values.")];
      if (a.build) {
        const b = a.build;
        L.push("Buildup: Horner slope m = " + R(b.m, 2) + " psi/cycle, tp = " + R(b.tpHr, 2) + " hr, q before shut-in = " + R(b.q, 1) + " bopd");
        L.push("kh = " + (b.kh == null ? "needs inputs" : R(b.kh, 1) + " md-ft") + ", k = " + (b.k == null ? "needs h" : R(b.k, 2) + " md") + ", skin = " + (b.skin == null ? "needs inputs" : R(b.skin, 2)));
        if (b.missing.length) L.push("Enter in Test settings: " + b.missing.join(", "));
      } else if (a.notes.length) a.notes.forEach((n) => L.push(n));
      if (a.flow) {
        const f = a.flow;
        L.push("Flow: " + f.steps.length + " stable step(s)" + (f.steps.length ? " (last: q " + R(f.steps[f.steps.length - 1].q, 1) + " bopd at Pwf " + R(f.steps[f.steps.length - 1].pwf, 1) + " psia)" : ""));
        if (f.pi != null) L.push("Drawdown = " + R(f.drawdown, 1) + " psi, PI = " + R(f.pi, 4) + " bopd/psi");
        if (f.vogelQmax != null) L.push("Vogel AOF (oil IPR) = " + R(f.vogelQmax, 1) + " bopd");
        if (f.bp) L.push("Back-pressure: n = " + R(f.bp.n, 3) + ", C = " + R(f.bp.C, 6) + ", AOF = " + R(f.bp.aof, 0) + " mscf/d");
        f.notes.forEach((n) => L.push(n));
      }
      return L;
    }

    _prLine(s, long) {
      const label = long ? "Reservoir Pressure (Pr)" : "Pr";
      if (s.reservoirPressure == null || s.prStatus === "needs_shutin") return `${label}: ${s.prMessage && /^Flow test/.test(s.prMessage) ? "not computed (flow test mode)" : "needs shut-in (buildup) data"}`;
      const v = `${AppUtils.round(s.reservoirPressure, 2)} psia`;
      if (s.prStatus === "input") return `${label}: ${v} (entered by user)`;
      return s.prStatus === "unreliable" ? `${label}: ${v} (UNRELIABLE: below measured pressure)` : `${label}: ${v} (Horner, shut-in)`;
    }

    renderSummaryPanels() {
      const ai = this.currentAi;
      if (!ai || !ai.ok) {
        this.ui.aiSummary.textContent = ai ? ai.message : "No AI output.";
        return;
      }
      const f30 = ai.forecast30[ai.forecast30.length - 1];
      const f90 = ai.forecast90[ai.forecast90.length - 1];
      if (ai.forecastValid === false) {
        this.ui.aiSummary.textContent = [
          ai.message,
          "Forecast: insufficient data (records cover only " + AppUtils.round(ai.spanMinutes, 1) + " min; need at least 1 day).",
          `Pressure anomalies: ${ai.pressureAlerts.length}`,
          `Outliers: ${ai.outliers.length}`,
          `Trend: ${ai.declineClass}`
        ].join("\n");
        return;
      }
      this.ui.aiSummary.textContent = [
        ai.message,
        `Trend extrapolation (not a reservoir model). Oil basis: ${this._oilForecast(30).src}; pressure/GOR: linear trend.`,
        `30-day Oil: ${AppUtils.round(this._oilForecast(30).pts.slice(-1)[0].oil, 2)}`,
        `90-day Oil: ${AppUtils.round(this._oilForecast(90).pts.slice(-1)[0].oil, 2)}`,
        `30-day Pressure (linear): ${AppUtils.round(f30.pressure, 2)}`,
        `90-day Pressure (linear): ${AppUtils.round(f90.pressure, 2)}`,
        `Pressure anomalies: ${ai.pressureAlerts.length}`,
        `Outliers: ${ai.outliers.length}`,
        `Trend: ${ai.declineClass}`,
        `Decline Acceleration: ${ai.declineAcceleration}`
      ].join("\n");
    }

    renderSolverPanel() {
      const s = this.currentSolver;
      if (!s || !s.ok) {
        this.ui.solverSummary.textContent = s ? s.message : "Solver idle.";
        return;
      }

      this.ui.solverSummary.textContent = [
        `Decline Model: ${s.model}`,
        `R2: ${AppUtils.round(s.r2, 4)}`,
        `RMSE: ${AppUtils.round(s.rmse, 4)}`,
        `qi: ${AppUtils.round(s.qi, 4)}`,
        `Di: ${AppUtils.round(s.di, 6)}`,
        `b: ${AppUtils.round(s.b, 4)}`,
        `EUR (remaining, to ${this.solverEngine.eurLimit || 1} bopd limit, horizon ${this.solverEngine.eurHorizon || 100000} d): ${AppUtils.round(s.eur, 2)} bbl`,
        "Note: fits run on moving-average smoothed rates (window = Smoothing setting).",
        `Pressure Trend: ${s.pressureBuild}`
      ].join("\n");
    }

    // Oil forecast for the trend tab: uses the decline-curve fit when it exists, else the linear trend.
    _oilForecast(days) {
      const s = this.currentSolver, ai = this.currentAi;
      if (s && s.ok && Array.isArray(s.forecast) && s.forecast.length >= days) return { src: "decline fit (" + s.model + ")", pts: s.forecast.slice(0, days).map((p) => ({ day: p.day, oil: p.q })) };
      return { src: "linear trend (no decline fit)", pts: ai.forecast90.slice(0, days).map((f) => ({ day: f.day, oil: f.oil })) };
    }

    renderAiPanel() {
      const ai = this.currentAi;
      if (!ai || !ai.ok) {
        this.ui.aiPanelSummary.textContent = ai ? ai.message : "AI idle.";
        return;
      }
      const last90 = ai.forecast90[ai.forecast90.length - 1];
      if (ai.forecastValid === false) {
        this.ui.aiPanelSummary.textContent = [
          "90-Day Forecast: insufficient data",
          "(records cover only " + AppUtils.round(ai.spanMinutes, 1) + " min, need at least 1 day)",
          `Trend: ${ai.declineClass}`,
          `Pressure alerts: ${ai.pressureAlerts.length}`
        ].join("\n");
        return;
      }
      this.ui.aiPanelSummary.textContent = [
        `90-Day Oil: ${AppUtils.round(this._oilForecast(90).pts.slice(-1)[0].oil, 2)} bbl/d [${this._oilForecast(90).src}]`,
        `Trend: ${ai.declineClass}`,
        `GOR slope: ${AppUtils.round(ai.gorReg.slope, 6)} (GOR in Mscf/bbl per time unit)`,
        `Pressure projection: ${AppUtils.round(last90.pressure, 2)} psia`,
        `Pressure alerts: ${ai.pressureAlerts.length}`
      ].join("\n");
    }

    _fsDefaults(key) {
      const colors = {
        wellhead_pressure_psia: "#45c0ba", pressure_psia: "#45c0ba",
        oil_rate_bopd: "#22c55e", gas_rate_mscfd: "#ef4444",
        water_rate: "#3b82f6", water_cut: "#d47ceb", total_gor: "#f3c96b"
      };
      const axes = { oil_rate_bopd: "right", gas_rate_mscfd: "right" };
      return { decimals: null, label: null, visible: true, color: colors[key] || "#9fb0d8", axis: axes[key] || "left" };
    }

    _fs(key) {
      const all = (this.projectManager.project.config && this.projectManager.project.config.fieldSettings) || {};
      return Object.assign(this._fsDefaults(key), all[key] || {});
    }

    _updateFieldSetting(key, prop, value) {
      const cfg = this.projectManager.project.config;
      cfg.fieldSettings = cfg.fieldSettings || {};
      cfg.fieldSettings[key] = cfg.fieldSettings[key] || {};
      if (value === null) delete cfg.fieldSettings[key][prop];
      else cfg.fieldSettings[key][prop] = value;
      if (!Object.keys(cfg.fieldSettings[key]).length) delete cfg.fieldSettings[key];
      this._applyFieldSettings();
      this.autosave();
    }

    _resetFieldSetting(key) {
      const cfg = this.projectManager.project.config;
      if (cfg.fieldSettings && cfg.fieldSettings[key]) delete cfg.fieldSettings[key];
      this._buildFieldSettings(true);
      this._applyFieldSettings();
      this.autosave();
    }

    _applyFieldSettings() {
      this._applyGridSettings();
      this.renderCharts();
    }

    _applyGridSettings() {
      if (!this.grid || !window.GridFieldConfig) return;
      const hidden = new Set();
      this.grid.columns.forEach((c) => {
        const st = this._fs(c.key);
        window.GridFieldConfig.setDecimals(c.key, st.decimals);
        window.GridFieldConfig.setLabel(c.key, st.label);
        if (!st.visible) hidden.add(c.key);
      });
      this.grid.refreshLabels();
      this.grid.setSettingsHidden(hidden);
      const mm = { mPressure: "wellhead_pressure_psia", mOil: "oil_rate_bopd", mGas: "gas_rate_mscfd", mWater: "water_rate", mTemp: "wellhead_temp_f", mChoke: "choke_size" };
      Object.keys(mm).forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.parentElement && el.parentElement.firstChild) {
          el.parentElement.firstChild.nodeValue = this._fs(mm[id]).label || this.grid.formatLabel(mm[id]);
        }
      });
    }

    _buildFieldSettings(force) {
      const host = document.getElementById("fieldSettings");
      if (!host || !this.grid || !this.grid.columns.length) return;
      if (!force && host.childElementCount === this.grid.columns.length) return;
      host.innerHTML = "";
      this.grid.columns.forEach((c) => {
        const key = c.key;
        const st = this._fs(key);
        const det = document.createElement("details");
        det.className = "fs-item";
        const sum = document.createElement("summary");
        sum.textContent = st.label || c.label;
        det.appendChild(sum);
        const body = document.createElement("div");
        body.className = "fs-body";
        const mkRow = (name, input) => {
          const row = document.createElement("div");
          row.className = "fs-row";
          const sp = document.createElement("span");
          sp.textContent = name;
          row.appendChild(sp);
          row.appendChild(input);
          body.appendChild(row);
        };
        const lbl = document.createElement("input");
        lbl.type = "text";
        lbl.placeholder = c.label;
        lbl.value = st.label || "";
        lbl.addEventListener("change", () => this._updateFieldSetting(key, "label", lbl.value.trim() || null));
        mkRow("Label", lbl);
        const dec = document.createElement("input");
        dec.type = "number";
        dec.min = "0";
        dec.max = "6";
        dec.step = "1";
        dec.placeholder = "default";
        dec.value = st.decimals == null ? "" : st.decimals;
        dec.addEventListener("change", () => this._updateFieldSetting(key, "decimals", dec.value === "" ? null : dec.value));
        mkRow("Decimals", dec);
        const vis = document.createElement("input");
        vis.type = "checkbox";
        vis.checked = st.visible;
        vis.addEventListener("change", () => this._updateFieldSetting(key, "visible", vis.checked ? null : false));
        mkRow("Show", vis);
        const col = document.createElement("input");
        col.type = "color";
        col.value = st.color;
        col.addEventListener("change", () => this._updateFieldSetting(key, "color", col.value));
        mkRow("Color", col);
        const ax = document.createElement("select");
        ["left", "right"].forEach((a) => {
          const o = document.createElement("option");
          o.value = a;
          o.textContent = a === "left" ? "Left axis" : "Right axis";
          ax.appendChild(o);
        });
        ax.value = st.axis;
        ax.addEventListener("change", () => this._updateFieldSetting(key, "axis", ax.value === this._fsDefaults(key).axis ? null : ax.value));
        mkRow("Axis", ax);
        const rst = document.createElement("button");
        rst.type = "button";
        rst.className = "fs-reset";
        rst.textContent = "Reset";
        rst.addEventListener("click", () => this._resetFieldSetting(key));
        body.appendChild(rst);
        det.appendChild(body);
        host.appendChild(det);
      });
    }

    renderLogs() {
      this._renderActivityLog();
      this.ui.errorLog.textContent = this.projectManager.project.errors.slice(-300).join("\n");
    }

    _fmtLogTime(stamp) {
      const m = /(\d{1,2}):(\d{2}):(\d{2})\s*(AM|PM)?/i.exec(stamp || "");
      if (!m) return "--:--:--";
      let h = parseInt(m[1], 10);
      const ap = (m[4] || "").toUpperCase();
      if (ap === "PM" && h < 12) h += 12;
      if (ap === "AM" && h === 12) h = 0;
      return String(h).padStart(2, "0") + ":" + m[2] + ":" + m[3];
    }

    _logIcon(msg) {
      const s = msg.toLowerCase();
      if (s.indexOf("error") >= 0 || s.indexOf("failed") >= 0) return "\u26A0";
      if (s.indexOf("auto-saved") >= 0 || s.indexOf("saved") >= 0 || s.indexOf("restored") >= 0 || s.indexOf("loaded") >= 0) return "\uD83D\uDCBE";
      if (s.indexOf("ui event") >= 0 || s.indexOf("wired") >= 0) return "\uD83D\uDDA5";
      if (s.indexOf("acquisition started") >= 0) return "\u25B6";
      if (s.indexOf("acquisition stopped") >= 0) return "\u23F8";
      if (s.indexOf("demo") >= 0) return "\uD83E\uDDEA";
      if (s.indexOf("solver") >= 0) return "\uD83E\uDDEE";
      if (s.indexOf("ai") >= 0 || s.indexOf("forecast") >= 0) return "\uD83E\uDD16";
      if (s.indexOf("import") >= 0) return "\uD83D\uDCE5";
      if (s.indexOf("export") >= 0) return "\uD83D\uDCE4";
      if (s.indexOf("well") >= 0) return "\uD83D\uDEE2";
      return "\u2022";
    }

    _renderActivityLog() {
      const el = this.ui.activityLog;
      if (!el) return;
      const entries = this.projectManager.project.activity.slice(-300);
      if (!entries.length) {
        el.innerHTML = '<div class="log-empty">No activity yet.</div>';
        return;
      }
      const groups = [];
      for (let i = 0; i < entries.length; i++) {
        const raw = entries[i];
        const sep = raw.indexOf(" | ");
        const stamp = sep >= 0 ? raw.slice(0, sep) : "";
        const msg = sep >= 0 ? raw.slice(sep + 3) : raw;
        let hit = null;
        for (let g = groups.length - 1; g >= 0 && g >= groups.length - 3; g--) {
          if (groups[g].msg === msg) { hit = groups[g]; break; }
        }
        if (hit) {
          hit.count++;
          hit.time = this._fmtLogTime(stamp);
        } else {
          groups.push({ msg: msg, time: this._fmtLogTime(stamp), count: 1 });
        }
      }
      const html = [];
      for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        const row = document.createElement("div");
        row.className = "log-row";
        const tm = document.createElement("span");
        tm.className = "log-time";
        tm.textContent = g.time;
        const ic = document.createElement("span");
        ic.className = "log-ico";
        ic.textContent = this._logIcon(g.msg);
        const ms = document.createElement("span");
        ms.className = "log-msg";
        ms.textContent = g.msg;
        row.appendChild(tm);
        row.appendChild(ic);
        row.appendChild(ms);
        if (g.count > 1) {
          const ct = document.createElement("span");
          ct.className = "log-count";
          ct.textContent = "\u00D7" + g.count;
          row.appendChild(ct);
        }
        html.push(row);
      }
      el.innerHTML = "";
      for (let i = 0; i < html.length; i++) el.appendChild(html[i]);
    }

    renderCharts() {
      const cfg = this.projectManager.project.config;
      this.chartEngine.xUnit = cfg.timeUnit;
      const activeWell = this.projectManager.getActiveWell();
      const rows = (this.currentProcessed && this.currentProcessed.rows) ? this.currentProcessed.rows : [];
      const allWells = cfg.overlayWells ? this.projectManager.project.wells : [activeWell];

      const overlayPressureSeries = [];
      const overlayRateSeries = [];
      allWells.forEach((w, idx) => {
        const processed = w.id === activeWell.id ? this.currentProcessed : this.dataEngine.processWell(w, cfg);
        const isActive = w.id === activeWell.id;
        const colorP = isActive ? this._fs("wellhead_pressure_psia").color : ["#45c0ba", "#f3c96b", "#7bb2f7", "#d47ceb"][idx % 4];
        const colorR = isActive ? this._fs("oil_rate_bopd").color : colorP;
        overlayPressureSeries.push({ name: `${w.name} P`, axis: "left", color: colorP, points: processed.rows.map((r) => ({ x: r.time_display, y: r.pressure_psia })) });
        overlayRateSeries.push({ name: `${w.name} Oil`, axis: "left", color: colorR, dashed: idx > 0, points: processed.rows.map((r) => ({ x: r.time_display, y: r.oil_rate_bopd })) });
      });

      if (this.activeTab === "fieldTab") this.chartEngine.render(this.ui.mainChart, {
        title: "Pressure and Rate vs Time",
        axisLabels: { left: "Pressure (psia)", right: "Oil rate (bopd)", leftColor: "#45c0ba", rightColor: "#f3c96b" },
        series: overlayPressureSeries.concat(overlayRateSeries.map((s) => ({
          name: s.name,
          axis: this._fs("oil_rate_bopd").axis,
          color: s.color,
          dashed: true,
          points: s.points
        })))
      }, { logScale: cfg.logScale, xFormat: (!cfg.timeUnit || cfg.timeUnit === "min") ? "hm" : null, tall: true });

      if (this.activeTab === "plotTab") {
        const hm = (!cfg.timeUnit || cfg.timeUnit === "min") ? "hm" : null;
        const one = (name, color, yFn) => [{ name: name, axis: "left", color: color, points: rows.map((r) => ({ x: r.time_display, y: yFn(r) })) }];
        const ctab = this.activeChartTab || "pressure";
        let payload = null;
        let popts = { logScale: cfg.logScale, xFormat: hm };
        if (ctab === "pressure") {
          popts.tall = true;
          payload = {
            title: "Pressure and Rate vs Time",
            axisLabels: { left: "Pressure (psia)", right: "Oil rate (bopd)", leftColor: "#45c0ba", rightColor: "#f3c96b" },
            series: overlayPressureSeries.concat(overlayRateSeries.map((s) => ({
              name: s.name,
              axis: "right",
              color: s.color,
              dashed: true,
              points: s.points
            })))
          };
        } else if (ctab === "gor") {
          payload = { title: "Total GOR vs Time (scf/stb)", axisLabels: { left: "GOR (scf/stb)" }, series: [{ name: "GOR", axis: "left", color: this._fs("total_gor").color, points: rows.filter((r) => r.oil_rate_bopd > 0).map((r) => ({ x: r.time_display, y: r.total_gor * 1000 })) }] };
        } else if (ctab === "oil") {
          payload = { title: "Oil Rate vs Time (bopd)", series: one("Oil Rate", this._fs("oil_rate_bopd").color, (r) => r.oil_rate_bopd) };
        } else if (ctab === "gas") {
          payload = { title: "Gas Rate vs Time (MMscfd)", series: one("Gas Rate", this._fs("gas_rate_mscfd").color, (r) => (r.gas_rate_mscfd || 0) / 1000) };
        } else if (ctab === "water") {
          payload = { title: "Water Rate vs Time", series: one("Water Rate", this._fs("water_rate").color, (r) => r.water_rate) };
        } else if (ctab === "watercut") {
          payload = { title: "Water Cut vs Time (%)", series: one("Water Cut", this._fs("water_cut").color, (r) => (r.water_cut || 0) * 100) };
          popts = { logScale: false, xFormat: hm };
        }
        if (payload) this.chartEngine.render(this.ui.plotChart, payload, popts);
      }

      if (this.activeTab === "summaryTab" && !(document.getElementById("stabCharts") || { classList: { contains: () => false } }).classList.contains("hidden")) {
        const shm = (!cfg.timeUnit || cfg.timeUnit === "min") ? "hm" : null;
        const sc = this.activeSummaryChart || "rates";
        const an = this.currentProcessed && this.currentProcessed.analysis;
        if (sc === "horner" || sc === "deriv" || sc === "ipr") {
          let payload;
          if (sc === "horner" && an && an.build) {
            payload = { title: "Horner plot: P vs log10((tp+dt)/dt)", axisLabels: { left: "Pressure (psia)" }, series: [
              { name: "Buildup", axis: "left", color: "#45c0ba", points: an.build.horner.map((p) => ({ x: p[0], y: p[1] })) },
              { name: "Horner line", axis: "left", color: "#f3c96b", dashed: true, points: an.build.line.map((p) => ({ x: p[0], y: p[1] })) }] };
          } else if (sc === "deriv" && an && an.build && an.build.derivative.length) {
            payload = { title: "Buildup: dP and derivative vs dt (hr)", axisLabels: { left: "psi" }, series: [
              { name: "dP", axis: "left", color: "#45c0ba", points: an.build.deltaP.map((p) => ({ x: p[0], y: p[1] })) },
              { name: "dP/dln(dt)", axis: "left", color: "#f3c96b", points: an.build.derivative.map((p) => ({ x: p[0], y: p[1] })) }] };
          } else if (sc === "ipr" && an && an.flow && an.flow.ipr) {
            payload = { title: "Vogel IPR: Pwf vs oil rate", axisLabels: { left: "Pwf (psia)" }, series: [
              { name: "IPR", axis: "left", color: "#45c0ba", points: an.flow.ipr.map((p) => ({ x: p[0], y: p[1] })) },
              { name: "Test steps", axis: "left", color: "#f3c96b", points: an.flow.steps.map((s) => ({ x: s.q, y: s.pwf })) }] };
          } else {
            const msg = sc === "ipr" ? "IPR needs flow steps and Pr (run a buildup or enter Pr)" : "Needs shut-in (buildup) data";
            payload = { title: msg, series: [{ name: "-", axis: "left", color: "#888", points: [{ x: 0, y: 0 }, { x: 1, y: 0 }] }] };
          }
          this.chartEngine.render(this.ui.hornerChart, payload, { logScale: sc === "deriv" });
        } else if (sc === "gor") {
          this.chartEngine.render(this.ui.hornerChart, {
            title: "GOR vs Time (scf/stb)",
            axisLabels: { left: "GOR (scf/stb)" },
            series: [{ name: "GOR", axis: "left", color: this._fs("total_gor").color, points: rows.filter((r) => r.oil_rate_bopd > 0).map((r) => ({ x: r.time_display, y: r.total_gor * 1000 })) }]
          }, { logScale: cfg.logScale, xFormat: shm });
        } else {
          this.chartEngine.render(this.ui.hornerChart, {
            title: "Oil + Gas + Water Rate vs Time",
            series: [
              { name: "Water", axis: "left", color: this._fs("water_rate").color, points: rows.map((r) => ({ x: r.time_display, y: r.water_rate })) },
              { name: "Oil", axis: this._fs("oil_rate_bopd").axis, color: this._fs("oil_rate_bopd").color, points: rows.map((r) => ({ x: r.time_display, y: r.oil_rate_bopd })) },
              { name: "Gas (MMscfd)", axis: this._fs("gas_rate_mscfd").axis, color: this._fs("gas_rate_mscfd").color, points: rows.map((r) => ({ x: r.time_display, y: (r.gas_rate_mscfd || 0) / 1000 })) }
            ]
          }, { logScale: false, xFormat: shm });
        }
      }

      if (this.activeTab === "rtaTab") this.chartEngine.render(this.ui.diagnosticChart, {
        title: "Diagnostic Log-Log (t in days, |d ln q / d ln t|)",
        series: [{ name: "RTA", axis: "left", color: "#f3c96b", points: rows.slice(1).filter((r) => r.oil_rate_bopd > 0 && r.rta_dqdt > 1e-5).map((r) => ({ x: Math.max(1e-6, r.rta_t), y: r.rta_dqdt })) }]
      }, { logScale: true, logX: true });

      const declineSeries = [{ name: "Actual Oil", axis: "left", color: "#22c55e", points: rows.map((r) => ({ x: r.time_min / 1440, y: r.oil_rate_bopd })) }];
      if (this.currentSolver && this.currentSolver.ok) {
        declineSeries.push({ name: "Decline Fit", axis: "left", color: "#f3c96b", dashed: true, points: this.currentSolver.fitSeries.map((p) => ({ x: p.t, y: p.q })) });
        declineSeries.push({ name: "Forecast", axis: "left", color: "#7bb2f7", dashed: true, points: this.currentSolver.forecast.map((p) => ({ x: p.t, y: p.q })) });
      }
      if (this.activeTab === "declineTab") this.chartEngine.render(this.ui.declineChart, { title: "Decline Curve", series: declineSeries }, { logScale: cfg.logScale });

      const aiSeries = [];
      if (this.currentAi && this.currentAi.ok && this.currentAi.forecastValid !== false) {
        const o30 = this._oilForecast(30), o90 = this._oilForecast(90);
        aiSeries.push({ name: "Oil 30d (" + o30.src + ")", axis: "left", color: "#f3c96b", points: o30.pts.map((f) => ({ x: f.day, y: f.oil })) });
        aiSeries.push({ name: "Oil 90d (" + o90.src + ")", axis: "left", color: "#22c55e", points: o90.pts.map((f) => ({ x: f.day, y: f.oil })) });
        aiSeries.push({ name: "Pressure (linear trend)", axis: "right", color: "#b08eff", points: this.currentAi.forecast90.map((f) => ({ x: f.day, y: f.pressure })) });
      }
      if (this.activeTab === "aiTab") this.chartEngine.render(this.ui.forecastChart, { title: "Trend Extrapolation", series: aiSeries }, { logScale: false });

      if (this.activeTab === "summaryTab") this._renderReportTables(rows);
      this._buildFieldSettings();
      this._applyGridSettings();
    }

    _xlTable(container, headers, bodyRows) {
      if (!container) return;
      container.innerHTML = "";
      if (!bodyRows.length) {
        const d = document.createElement("div");
        d.className = "xl-note";
        d.textContent = "No data recorded yet.";
        container.appendChild(d);
        return;
      }
      const table = document.createElement("table");
      table.className = "xl-table";
      const thead = document.createElement("thead");
      const hr = document.createElement("tr");
      headers.forEach((h) => {
        const th = document.createElement("th");
        th.textContent = h;
        hr.appendChild(th);
      });
      thead.appendChild(hr);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      bodyRows.forEach((cells) => {
        const tr = document.createElement("tr");
        cells.forEach((c, i) => {
          const td = document.createElement("td");
          if (i === 0) td.className = "lbl";
          td.textContent = c;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      container.appendChild(table);
    }

    _renderReportTables(rows) {
      const byIdLocal = (id) => (this._modelOnly ? null : document.getElementById(id));
      const well = this.projectManager.getActiveWell();
      const allRows = rows || [];
      const data = (this._modelOnly || allRows.length <= 200) ? allRows : allRows.slice(-200);
      const tdata = this._modelOnly ? this._bucketRows(allRows, this._xlBucketN || 15) : data;
      const NA = "N/A";
      const num = (v, d) => (v == null || !Number.isFinite(v)) ? "" : String(AppUtils.round(v, d == null ? 2 : d));
      const last = data.length ? data[data.length - 1] : null;

      const whpVals = data.map((r) => r.wellhead_pressure_psia).filter(Number.isFinite);
      const sepVals = data.map((r) => r.separator_pressure).filter(Number.isFinite);
      const range = (arr, unit) => arr.length ? AppUtils.round(Math.min.apply(null, arr), 1) + " - " + AppUtils.round(Math.max.apply(null, arr), 1) + " " + unit : NA;

      const ph = this.projectManager.project.header || {};
      const hv = (k, fallback) => (ph[k] != null && String(ph[k]).trim() !== "") ? String(ph[k]).trim() : fallback;
      const headerRows = [
        ["COMPANY", hv("company", NA), "WELL NO.", hv("wellNo", well ? well.name : NA)],
        ["FIELD", hv("field", NA), "TOWER", hv("tower", NA)],
        ["COUNTRY", hv("country", NA), "FLOW PERIOD", hv("flowPeriod", last ? AppUtils.fmtHM(last.time_min || 0) : NA)],
        ["DATE", hv("date", last && last.date_display ? last.date_display : NA), "WELL HEAD PRESSURE RANGE", range(whpVals, "psia")],
        ["ORIFICE FITTING TYPE", hv("orificeType", NA), "ORIFICE PLATE SIZE", hv("orificeSize", last ? num(last.orifice_plate_size, 3) : NA)],
        ["GAS FLOW RECORDER TYPE", hv("recorderType", NA), "GAS SPECIFIC GRAVITY", hv("gasSG", NA)],
        ["OIL SHRINKAGE", hv("shrinkage", last ? num(last.shrinkage_factor, 3) : NA), "SEPARATOR PRESSURE RANGE", range(sepVals, "psia")],
        ["OIL GRAVITY OBSERVED API", hv("api", last ? num(last.api_gravity, 2) : NA), "CORRECTED API @60F", last ? num(last.api_60f, 2) : NA],
        ["BS&W %", hv("bsw", last ? num((last.water_cut || 0) * 100, 2) : NA), "SEPARATOR SIZE / W.P.", hv("sepSize", NA)],
        ["PTB", hv("ptb", NA), "CO2 / H2S", hv("ptb", NA)]
      ];
      const hc = byIdLocal("reportHeader");
      if (hc) {
        hc.innerHTML = "";
        const table = document.createElement("table");
        table.className = "xl-table";
        const tbody = document.createElement("tbody");
        headerRows.forEach((cells) => {
          const tr = document.createElement("tr");
          cells.forEach((c, i) => {
            const td = document.createElement("td");
            if (i % 2 === 0) td.className = "lbl";
            else td.style.textAlign = "left";
            td.textContent = c;
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        hc.appendChild(table);
      }

      const mainRows = tdata.map((r) => [
        r.date_display || NA, AppUtils.fmtHM(r.time_min || 0), num(r.choke_size, 0),
        num(r.wellhead_pressure_psia, 1), num(r.wellhead_temp_f, 0),
        num(r.sepline_pressure, 1), num(r.separator_pressure, 0), num(r.separator_temperature, 0),
        num(r.differential_pressure_dp, 1), num(r.orifice_plate_size, 3),
        num((r.gas_rate_mscfd || 0) / 1000, 3), num((r.gas_rate_60f || 0) / 1000, 3), num((r.total_gas_cumulative || 0) / 1000, 3),
        num(r.oil_rate_bopd, 2), num(r.oil_rate_60f, 2), num(r.water_rate, 2), num((r.water_cut || 0) * 100, 2),
        num(r.gor1 * 1000, 0), num(r.gor2 * 1000, 0), num(r.total_gor * 1000, 0), num(r.ogr, 3),
        num(r.api_gravity, 2), num(r.api_60f, 2), num(r.shrinkage_factor, 3), NA, NA
      ]);
      const mainHead = [
        "Date", "Time", "Choke", "WHP psia", "WHT F", "SL Press", "Sep Press", "Sep Temp",
        "D.P.", "Plate Size", "Gas Rate MMscfd", "Gas @60F MMscfd", "Total Gas MMscf",
        "Oil Rate bbl/d", "Oil @60F", "Water Rate bbl/d", "BS&W %",
        "GOR1 scf/stb", "GOR2 scf/stb", "Total GOR scf/stb", "OGR stb/Mscf", "API", "API @60F", "Shrinkage", "VCF", "Meter Factors"
      ];
      this._xlTable(byIdLocal("reportMainTable"), mainHead, mainRows);

      const oilRows = tdata.map((r) => [
        r.date_display || NA, AppUtils.fmtHM(r.time_min || 0), num(r.choke_size, 0),
        num(r.separator_pressure, 0), num(r.separator_temperature, 0),
        NA, NA, num(r.combined_oil_rate_interval, 2),
        num(r.oil_rate_bopd, 2), num(r.oil_rate_60f, 2), NA,
        num(r.shrinkage_factor, 3), num(r.api_60f, 2), num((r.water_cut || 0) * 100, 2), num(r.water_rate, 2)
      ]);
      this._xlTable(byIdLocal("reportOilTable"), [
        "Date", "Time", "Choke", "Sep Press PSIG", "Sep Temp F",
        "Oil 1st Meter bbl", "Oil 2nd Meter bbl", "Oil Interval",
        "Oil Rate BBL/d", "Oil @60F", "VCF", "Shrinkage", "API @60", "BS&W %", "Water Rate bbl/d"
      ], oilRows);

      const gasRows = tdata.map((r) => [
        r.date_display || NA, AppUtils.fmtHM(r.time_min || 0), num(r.choke_size, 0),
        num(r.separator_pressure, 0), num(r.differential_pressure_dp, 1), num(r.orifice_plate_size, 3),
        NA, NA, NA, NA, NA, NA, NA, NA, NA, NA,
        num((r.gas_rate_60f || 0) / 1000, 3), num((r.total_gas_cumulative || 0) / 1000, 3)
      ]);
      this._xlTable(byIdLocal("reportGasTable"), [
        "Date", "Time", "Choke", "Sep Press", "Diff Press", "Plate Size",
        "Fn", "Fpb", "Ftb", "Fqr", "Ftf", "Fpv", "Y", "FcFb", "FslFr", "C",
        "Gas rate @60F MMscfd", "Total Gas MMscf"
      ], gasRows);

      // Model for the Excel export (layout follows the user's well test workbook).
      const coOk = /CO2\s*([\d.]+)\s*%/i.exec(hv("ptb", "")), h2Ok = /H2S\s*([\d.]+)\s*ppm/i.exec(hv("ptb", ""));
      const blank = (v) => (v === NA ? "" : v);
      this._rm = {
        H: {
          company: blank(hv("company", "")), field: blank(hv("field", "")), country: blank(hv("country", "")),
          date: blank(hv("date", last && last.date_display ? last.date_display : "")), wellNo: hv("wellNo", well ? well.name : ""), tower: hv("tower", ""),
          flowPeriod: hv("flowPeriod", last ? AppUtils.fmtHM(last.time_min || 0) : ""), orificeType: hv("orificeType", ""),
          orificeSize: hv("orificeSize", last ? num(last.orifice_plate_size, 3) : ""), recorderType: hv("recorderType", ""), gasSG: hv("gasSG", ""),
          shrinkage: hv("shrinkage", last ? num(last.shrinkage_factor, 3) : ""), api: hv("api", last ? num(last.api_gravity, 2) : ""),
          apiCorr: last ? num(last.api_60f, 2) : "", bsw: hv("bsw", last ? num((last.water_cut || 0) * 100, 2) : ""), sepSize: hv("sepSize", ""),
          whpRange: blank(range(whpVals, "psia")), sepRange: blank(range(sepVals, "psia")),
          ...this._calH(ph), ptb: (coOk || h2Ok) ? "" : hv("ptb", ""), co2: coOk ? coOk[1] + " %" : "", h2s: h2Ok ? h2Ok[1] + " ppm" : ""
        },
        mainHead: mainHead, mainRows: mainRows,
        oilHead: ["Date", "Time", "Choke Size", "Sep Press (PSIG)", "Sep Temp (F)", "Oil 1\" meter volume (bbl)", "Oil 2\" meter volume (bbl)", "Oil interval (bbl)", "VCF", "Shrinkage", "API @60", "BS&W (%)", "Oil Rate @60F (BBL/d)", "Water Rate (bbl/d)"],
        oilRows: tdata.map((r) => [r.date_display || NA, AppUtils.fmtHM(r.time_min || 0), num(r.choke_size, 0), num(r.separator_pressure, 0), num(r.separator_temperature, 0), NA, NA, num(r.combined_oil_rate_interval, 2), NA, num(r.shrinkage_factor, 3), num(r.api_60f, 2), num((r.water_cut || 0) * 100, 2), num(r.oil_rate_60f, 2), num(r.water_rate, 2)]),
        gasHead: ["Date", "Time", "Choke Size", "Sep Press", "Diff Press", "Fn", "Fpb", "Ftb", "Fgr", "Ftf", "Fpv", "Y", "Fc/Fb", "Fsl/Fr", "C", "Gas rate @60F (MMscfd)", "Total Gas rate (MMscfd)"],
        gasRows: tdata.map((r) => [r.date_display || NA, AppUtils.fmtHM(r.time_min || 0), num(r.choke_size, 0), num(r.separator_pressure, 0), num(r.differential_pressure_dp, 1), ...this._gasConst(ph, r), num((r.gas_rate_60f || 0) / 1000, 3), num((r.total_gas_rate || 0) / 1000, 3)])
      };
    }

    _bucketRows(rows, size) {
      // Average every numeric column over each block of `size` consecutive readings (default 15).
      // The block is labelled with its last reading (time/date). Cumulative columns keep the last value.
      const list = (rows || []).filter((r) => Number.isFinite(Number(r.time_min)));
      const out = [];
      for (let i = 0; i < list.length; i += size) {
        const blk = list.slice(i, i + size), last = blk[blk.length - 1];
        const o = Object.assign({}, last);
        Object.keys(last).forEach((f) => {
          if (typeof last[f] !== "number") return;
          if (/cumulative/i.test(f) || f === "time_min") return;
          const vs = blk.map((r) => r[f]).filter((v) => typeof v === "number" && Number.isFinite(v));
          if (vs.length) o[f] = vs.reduce((a, b) => a + b, 0) / vs.length;
        });
        out.push(o);
      }
      return out;
    }

    _calH(ph) {
      const g = (k) => (ph[k] != null ? String(ph[k]).trim() : "");
      const o = {};
      ["mps", "flangeTaps", "diffRange", "calibBy", "calibDate", "om2", "om1", "wm2", "shVol", "shTime", "shTemp", "shRec", "shPct", "liqCap", "gasCap", "liqMeter"].forEach((k) => { o[k] = g(k); });
      ["om2", "om1", "wm2"].forEach((k) => { if (!o[k]) o[k] = "1.000"; });
      o.calNote = "Typical placeholders when left empty (verify): meter factors 1.000; gas factors Fpb/Ftb 1 (14.73 psia, 60F base), Fgr=1/sqrt(G) (G 0.65 if empty), Ftf from separator temp, Fn=338.196*d^2 (AGA-3), Fpv 1.000, Y 0.998, Fc 0.60, Fsl 0. C and shrinkage test values are not defaulted.";
      const vol = Number(o.shVol), rec = Number(o.shRec);
      if (!o.shPct && o.shVol && o.shRec && Number.isFinite(vol) && Number.isFinite(rec) && vol > 0) o.shPct = (Math.round(rec / vol * 10000) / 100) + " %";
      return o;
    }

    _gasConst(ph, r) {
      // Typical placeholders (AGA-3 conventions) used only when the field is left empty; editable in Calibration Constants.
      const g = (k) => (ph[k] != null ? String(ph[k]).trim() : "");
      const sg = Number(g("gasSG")) > 0 ? Number(g("gasSG")) : 0.65;
      const d = Number(r && r.orifice_plate_size);
      const tf = Number(r && r.separator_temperature);
      const def = {
        gFn: Number.isFinite(d) && d > 0 ? (Math.round(338.196 * d * d * 10) / 10) : "",
        gFpb: "1.0000", gFtb: "1.0000",
        gFgr: (Math.round(Math.sqrt(1 / sg) * 10000) / 10000).toFixed(4),
        gFtf: Number.isFinite(tf) ? Math.sqrt(519.67 / (tf + 459.67)).toFixed(4) : "",
        gFpv: "1.0000", gY: "0.9980", gFcFb: "0.6000", gFslFr: "0.0000", gC: ""
      };
      const out = [];
      ["gFn", "gFpb", "gFtb", "gFgr", "gFtf", "gFpv", "gY", "gFcFb", "gFslFr", "gC"].forEach((k) => {
        const s = g(k) !== "" ? g(k) : def[k];
        const n = Number(s);
        out.push(s === "" ? "N/A" : (g(k) === "" && Number.isFinite(n) ? n : s));
      });
      return out;
    }

    _panelsPng(panels, panelH) {
      const dpr = window.devicePixelRatio || 1;
      const W = 1200;
      const out = document.createElement("canvas");
      out.width = Math.round(W * dpr); out.height = Math.round(panelH * panels.length * dpr);
      const octx = out.getContext("2d");
      octx.fillStyle = "#0f1424"; octx.fillRect(0, 0, out.width, out.height);
      panels.forEach((p, i) => {
        const cv = document.createElement("canvas");
        cv.width = W; cv.height = panelH;
        this.chartEngine.attach(cv);
        try { this.chartEngine.render(cv, p.payload, p.opts); } finally { this.chartEngine.states.delete(cv); }
        octx.drawImage(cv, 0, i * panelH * dpr, out.width, panelH * dpr);
      });
      const url = out.toDataURL("image/png");
      const bin = atob(url.slice(url.indexOf(",") + 1));
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return { png: u8, w: W, h: panelH * panels.length };
    }

    _xlChartSets(rows) {
      const cfg = this.projectManager.project.config;
      const hm = (!cfg.timeUnit || cfg.timeUnit === "min") ? "hm" : null;
      const opts = { logScale: false, xFormat: hm };
      const col = (k, d) => { try { return this._fs(k).color || d; } catch (e) { return d; } };
      const ser = (name, axis, color, fn) => ({ name: name, axis: axis, color: color, points: rows.map((r) => ({ x: r.time_display, y: fn(r) })).filter((p) => Number.isFinite(p.y)) });
      const wn = (this.projectManager.getActiveWell() || {}).name || "";
      const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : NaN);
      return [
        { name: "chart1-pressure-rate", title: "Pressure and Rate vs Time - " + wn, h: 520, panels: [{ opts: opts, payload: { title: "Pressure and Rate vs Time", axisLabels: { left: "Pressure (psia)", right: "Rate (bopd)", leftColor: "#45c0ba", rightColor: "#f3c96b" }, series: [ser("Wellhead pressure", "left", "#45c0ba", (r) => num(r.wellhead_pressure_psia)), ser("Oil rate", "right", col("oil_rate_bopd", "#f3c96b"), (r) => num(r.oil_rate_bopd))] } }] },
        { name: "chart2-GOR-BSW", title: "GOR and BS&W vs Time - " + wn, h: 520, panels: [{ opts: opts, payload: { title: "GOR and BS&W vs Time", axisLabels: { left: "GOR (scf/stb)", right: "BS&W (%)", leftColor: "#f3c96b", rightColor: "#d47ceb" }, series: [ser("Total GOR", "left", col("total_gor", "#f3c96b"), (r) => num(r.total_gor) * 1000), ser("BS&W %", "right", col("water_cut", "#d47ceb"), (r) => num(r.water_cut) * 100)] } }] },
        { name: "chart3-separator", title: "Separator pressure, temperature and differential pressure vs Time - " + wn, h: 300, panels: [
          { opts: opts, payload: { title: "Separator pressure vs Time", axisLabels: { left: "Separator pressure (psia)" }, series: [ser("Separator pressure", "left", "#45c0ba", (r) => num(r.separator_pressure))] } },
          { opts: opts, payload: { title: "Separator temperature vs Time", axisLabels: { left: "Separator temperature (F)" }, series: [ser("Separator temperature", "left", "#f08a5d", (r) => num(r.separator_temperature))] } },
          { opts: opts, payload: { title: "Differential pressure vs Time", axisLabels: { left: "Differential pressure (D.P.)" }, series: [ser("Differential pressure", "left", "#9b8cff", (r) => num(r.differential_pressure_dp))] } }] },
        { name: "chart4-gas-oil-water", title: "Gas, oil and water rate vs Time - " + wn, h: 520, panels: [{ opts: opts, payload: { title: "Gas, oil and water rate vs Time", axisLabels: { left: "Oil / water rate (bopd)", right: "Gas rate (MMscfd)", leftColor: "#f3c96b", rightColor: "#e06666" }, series: [ser("Oil rate", "left", col("oil_rate_bopd", "#f3c96b"), (r) => num(r.oil_rate_bopd)), ser("Water rate", "left", col("water_rate", "#3b82f6"), (r) => num(r.water_rate)), ser("Gas rate", "right", col("gas_rate_mscfd", "#e06666"), (r) => num(r.gas_rate_mscfd) / 1000)] } }] }
      ];
    }

    exportExcel() {
      if (!window.XlsxExport) throw new Error("Excel export module did not load.");
      const rows = this.currentProcessed ? this.currentProcessed.rows : [];
      if (!rows || !rows.length) throw new Error("No data to export yet. Add or import readings first.");
      this._modelOnly = true;
      try { this._renderReportTables(rows); } finally { this._modelOnly = false; }
      const m = this._rm;
      const X = window.XlsxExport;
      const sheets = [
        X.reportSheet("main-report", m.H, m.mainHead, m.mainRows, m.mainHead.length),
        X.reportSheet("oil calc", m.H, m.oilHead, m.oilRows, m.oilHead.length),
        X.reportSheet("gas calc", m.H, m.gasHead, m.gasRows, m.gasHead.length)
      ];
      this._xlChartSets(rows).forEach((s) => {
        const img = this._panelsPng(s.panels, s.h / s.panels.length);
        sheets.push(X.chartSheet(s.name, s.title, img.png, img.w, img.h));
      });
      const wellName = (this.projectManager.getActiveWell() || {}).name || "well";
      const bytes = X.buildWorkbook(sheets);
      this._lastXlsx = bytes;
      const safe = String(wellName).replace(/[^A-Za-z0-9_-]+/g, "_");
      AppUtils.downloadText("well_test_" + safe + "_" + AppUtils.todayStr() + ".xlsx", bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      this.log("Excel report exported: " + rows.length + " rows, 7 sheets.");
    }

    exportActiveChart() {
      this.requireData("export a chart for");
      const map = {
        fieldTab: this.ui.mainChart,
        plotTab: this.ui.plotChart,
        summaryTab: this.ui.hornerChart,
        rtaTab: this.ui.diagnosticChart,
        declineTab: this.ui.declineChart,
        aiTab: this.ui.forecastChart
      };
      const canvas = map[this.activeTab] || this.ui.mainChart;
      this.chartEngine.export(canvas, `${this.activeTab}.png`);
      this.log(`Chart exported: ${this.activeTab}.png`);
    }

    onGridEdit(row, key, value) {
      const well = this.projectManager.getActiveWell();
      const idx = well.timeSeries.findIndex((r) => Math.abs(r.time_min - row.time_min) < 1e-9);
      if (idx < 0) return;
      if (!this.validateCell(key, value)) {
        this.pushError(`Validation failed for ${key}: ${value}`);
        return;
      }
      this._undoPush();
      well.timeSeries[idx][key] = key === "choke_size" ? Math.max(1, Math.round(value)) : value;
      this.recomputeAll("Ready");
      this.renderAll();
    }

    validateCell(key, value) {
      if (!Number.isFinite(value)) return false;
      if (key === "time_min") return value >= 0;
      if (key.indexOf("pressure") >= 0) return value >= 0 && value < 20000;
      if (key.indexOf("rate") >= 0) return value >= 0 && value < 100000;
      return true;
    }

    startAcquisition() {
      if (this.timer) return;
      if (!this.projectManager.project.config.simulationConfigured) {
        this.projectManager.project.config.simulationConfigured = true;
        this.dataEngine.ensureProfiles(this.projectManager.project.config);
      }
      this.configEngine.updateFromUi(this.projectManager.project.config, this.ui);
      const interval = Math.max(200, this.projectManager.project.config.sampleIntervalSec * 1000);
      this._tickN = 0;
      const tick = () => {
        this.safe(() => {
          const well = this.projectManager.getActiveWell();
          const point = this.dataEngine.simulateNextPoint(well, this.projectManager.project.config);
          point.date_display = AppUtils.todayStr();
          well.timeSeries.push(point);
          const n = well.timeSeries.length;
          if (n >= 100000) {
            this.stopAcquisition();
            this.log("Acquisition stopped automatically at 100,000 rows. Save the project, then start a new well or project to continue.");
            return;
          }
          // Full recompute reprocesses every row, so on long runs do it every few ticks only.
          const every = n <= 3000 ? 1 : Math.min(12, Math.ceil(n / 3000));
          this._tickN = (this._tickN || 0) + 1;
          if (this._tickN % every !== 0 && this._tickN > 1) {
            this.setStatus("Acquiring (" + n + " rows, display refresh every " + every + " ticks)", 0);
            return;
          }
          this.recomputeAll("Acquiring");
          this.renderAll();
        });
      };
      tick();
      this.timer = setInterval(tick, interval);
      this.ui.btnStart.disabled = true;
      this.ui.btnStop.disabled = false;
      this.setStatus("Acquiring", 0);
      this.log(`Acquisition started (interval: ${this.projectManager.project.config.sampleIntervalSec}s).`);
    }

    stopAcquisition() {
      if (!this.timer) return;
      clearInterval(this.timer);
      this.timer = null;
      this.ui.btnStart.disabled = false;
      this.ui.btnStop.disabled = true;
      try { this.recomputeAll("Ready"); this.renderAll(); } catch (e) { /* keep stopping */ }
      this.setStatus("Ready", 0);
      this.log("Acquisition stopped.");
    }

    manualInput() {
      const u = this.ui;
      if (!u.manualDialog) return;
      u.mTime.value = "00:00:00";
      u.mPressure.value = "3200";
      u.mOil.value = "";
      u.mGas.value = "";
      u.mWater.value = "";
      u.mTemp.value = "166";
      u.manualDialog.showModal();
      this.updateManualDerived();
      this._updateFlowPeriod();
      this._syncHeaderFromInputs();
    }

    manualInputs() {
      const u = this.ui;
      const wellSpec = this.projectManager.getActiveWell();
      const wellOrifice = wellSpec && Number.isFinite(Number(wellSpec.orifice_plate_size)) ? Number(wellSpec.orifice_plate_size) : null;
      const n = (el) => (el && el.value !== "" && Number.isFinite(Number(el.value))) ? Number(el.value) : null;
      return {
        choke: n(u.mChoke) != null ? n(u.mChoke) : 24,
        whp: n(u.mPressure),
        sealine: n(u.mSealine),
        h2s: n(u.mH2S),
        co2: n(u.mCO2),
        api: n(u.mAPI),
        apiTemp: n(u.mAPITemp) != null ? n(u.mAPITemp) : n(u.mTemp),
        bsw: n(u.mBSW) != null ? n(u.mBSW) : 0,
        gasSG: n(u.mGasSG) != null ? n(u.mGasSG) : 0.65,
        orifice: n(u.mOrifice) != null ? n(u.mOrifice) : wellOrifice,
        pipeSize: u.mPipeSize ? u.mPipeSize.value : "6"
      };
    }

    _updateFlowPeriod() {
      const el = document.getElementById("rh_flowPeriod");
      const well = this.projectManager.getActiveWell();
      if (!el || !well || !well.timeSeries || !well.timeSeries.length) return;
      const ts = well.timeSeries.map((r) => Number(r.time_min)).filter((x) => Number.isFinite(x));
      if (!ts.length) return;
      const span = Math.max.apply(null, ts) - Math.min.apply(null, ts);
      const totalMin = Math.round(span);
      const h = Math.floor(totalMin / 60), m = totalMin % 60;
      const txt = h > 0 ? h + " hr " + m + " min" : m + " min";
      el.value = txt;
      if (!this.projectManager.project.header) this.projectManager.project.header = {};
      this.projectManager.project.header.flowPeriod = txt;
      this.autosave();
    }

    _syncHeaderFromInputs() {
      const u = this.ui;
      if (!this.projectManager.project.header) this.projectManager.project.header = {};
      const hdr = this.projectManager.project.header;
      const setHdr = (id, key, val) => {
        if (val == null || val === "") return;
        const el = document.getElementById(id);
        if (el) el.value = String(val);
        hdr[key] = String(val);
      };
      setHdr("rh_gasSG", "gasSG", u.mGasSG && u.mGasSG.value !== "" ? u.mGasSG.value : "0.65");
      if (u.mAPI && u.mAPI.value !== "") setHdr("rh_api", "api", u.mAPI.value);
      setHdr("rh_bsw", "bsw", u.mBSW && u.mBSW.value !== "" ? u.mBSW.value : "0");
      const sepEl = document.getElementById("rh_sepSize");
      if (sepEl && sepEl.value.trim() === "") { sepEl.value = "1440 psi"; hdr.sepSize = "1440 psi"; }
      const co2 = u.mCO2 && u.mCO2.value !== "" ? u.mCO2.value : null;
      const h2s = u.mH2S && u.mH2S.value !== "" ? u.mH2S.value : null;
      const ptbEl = document.getElementById("rh_ptb");
      if (ptbEl && ptbEl.value.trim() === "" && (co2 != null || h2s != null)) {
        const parts = [];
        if (co2 != null) parts.push("CO2 " + co2 + "%");
        if (h2s != null) parts.push("H2S " + h2s + " ppm");
        ptbEl.value = parts.join(" / ");
        hdr.ptb = ptbEl.value;
      }
    }

    updateManualDerived() {
      const u = this.ui;
      if (!window.fieldnotesCalc || !u.mDerived) return;
      const res = window.fieldnotesCalc.derive(this.manualInputs());
      const d = res.derived;
      if (d.gasRate != null && u.mGas) u.mGas.value = Math.round(d.gasRate);
      if (d.oilRate != null && u.mOil) u.mOil.value = d.oilRate.toFixed(1);
      if (d.waterRate != null && u.mWater) u.mWater.value = d.waterRate.toFixed(1);
      const lines = [];
      if (d.gasRate != null) lines.push("Gas rate ~ " + Math.round(d.gasRate) + " Mscf/d (Gas_Flow_Rate_Estimation)");
      if (d.oilRate != null) lines.push("Oil rate ~ " + d.oilRate.toFixed(1) + " bbl/d (Gilbert, solved with GOR = gas/oil)");
      if (d.waterRate != null) lines.push("Water rate ~ " + d.waterRate.toFixed(1) + " bbl/d (from BS&W)");
      if (d.api60 != null && this.manualInputs().api != null) lines.push("API @60F = " + d.api60.toFixed(1) + " (API_Gravity_Correction)");
      if (d.beta != null) lines.push("Beta ratio = " + d.beta.toFixed(4) + " (pipe ID " + d.pipeID + ' in, sch 40)');
      if (d.shrinkage != null) lines.push("Shrinkage (1-Shr) = " + d.shrinkage.toFixed(4) + " (Estimate_of_Shrinkage_Factor)");
      u.mDerived.textContent = lines.length ? "Derived from well test inputs:\n" + lines.join("\n") : "";
      this._syncHeaderFromInputs();
    }

    addManualRow() {
      const u = this.ui;
      const p = [
        AppUtils.parseHM(u.mTime.value.trim(), NaN),
        AppUtils.num(u.mPressure.value, NaN),
        AppUtils.num(u.mOil.value, NaN),
        AppUtils.num(u.mGas.value, NaN),
        AppUtils.num(u.mWater.value, NaN),
        AppUtils.num(u.mTemp.value, NaN)
      ];
      { // validate before anything is added: name each problem field, keep the dialog open
        const names = ["Time (use hh:mm:ss, e.g. 00:30:00)", "Pressure", "Oil", "Gas", "Water", "Temperature"];
        const fields = [u.mTime, u.mPressure, u.mOil, u.mGas, u.mWater, u.mTemp];
        const bad = [];
        p.forEach((x, i) => {
          const raw = String(fields[i].value == null ? "" : fields[i].value).trim();
          if (raw === "" || !Number.isFinite(x)) bad.push(names[i] + (raw === "" ? " is empty" : " is not valid"));
        });
        if (bad.length) throw new Error("Row not added: " + bad.join("; ") + ".");
        const neg = [];
        if (p[0] < 0) neg.push("Time");
        if (p[1] <= 0) neg.push("Pressure (must be above 0)");
        if (p[2] < 0) neg.push("Oil");
        if (p[3] < 0) neg.push("Gas");
        if (p[4] < 0) neg.push("Water");
        if (neg.length) throw new Error("Row not added: " + neg.join(", ") + " cannot be negative.");
      }
      const chokeIn = AppUtils.num(this.ui.mChoke ? this.ui.mChoke.value : "", NaN);
      const inp = this.manualInputs();
      const calc = window.fieldnotesCalc ? window.fieldnotesCalc.derive(inp) : { derived: {} };
      const cd = calc.derived || {};
      const wellSpec = this.projectManager.getActiveWell();
      const wellOrifice = inp.orifice != null ? inp.orifice : (wellSpec && Number.isFinite(Number(wellSpec.orifice_plate_size)) ? Number(wellSpec.orifice_plate_size) : 2.5);
      const row = {
        time_min: p[0],
        wellhead_pressure_psia: p[1],
        pressure_psia: p[1],
        oil_rate_bopd: p[2],
        gas_rate_mscfd: p[3],
        water_rate: p[4],
        water_rate_bopd: p[4],
        wellhead_temp_f: p[5],
        temperature_f: p[5],
        choke_size: Number.isFinite(chokeIn) ? Math.max(1, Math.round(chokeIn)) : 24,
        sepline_pressure: inp.sealine != null ? inp.sealine : Math.max(5, p[1] * 0.65),
        separator_pressure: Math.max(5, p[1] * 0.4),
        separator_temperature: Math.max(1, p[5] - 8),
        differential_pressure_dp: Math.max(0.1, p[3] / 20),
        orifice_plate_size: wellOrifice,
        shrinkage_factor: cd.shrinkage != null ? cd.shrinkage : 0.92,
        api_gravity: inp.api != null ? inp.api : 35,
        api_temperature: inp.apiTemp != null ? inp.apiTemp : p[5],
        h2s_ppm: inp.h2s,
        co2_percent: inp.co2,
        bsw_percent: inp.bsw,
        gas_specific_gravity: inp.gasSG,
        gas_line_pipe_size: inp.pipeSize,
        api_60f: cd.api60 != null ? cd.api60 : null,
        beta_ratio: cd.beta != null ? cd.beta : null,
        choke_coefficient: cd.chokeCoefficient != null ? cd.chokeCoefficient : null,
        date_display: AppUtils.todayStr()
      };
      this._undoPush();
      this.projectManager.getActiveWell().timeSeries.push(row);
      this.projectManager.getActiveWell().timeSeries.sort((a, b) => a.time_min - b.time_min);
      this.ui.manualDialog.close();
      this.recomputeAll("Ready");
      this.renderAll();
      this._updateFlowPeriod();
      this.log("Manual data row added.");
    }

    runSolverOnly() {
      this.requireData("solve");
      this.setStatus("Solving", 0);
      const t0 = performance.now();
      { const c2 = this.configEngine.ensure(this.projectManager.project); this.solverEngine.eurLimit = c2.eurLimit; this.solverEngine.eurHorizon = c2.eurHorizon; }
      this.currentSolver = this.solverEngine.solve(this.currentProcessed ? this.currentProcessed.rows : []);
      if (this.currentSolver.ok) this.log("Solver executed.");
      const dt = performance.now() - t0;
      this.setStatus("Ready", dt);
      this.renderSolverPanel();
      this.renderCharts();
      this.autosave();
    }

    runAiOnly() {
      this.requireData("forecast");
      this.setStatus("Forecasting", 0);
      const t0 = performance.now();
      this.currentAi = this.aiEngine.run(this.currentProcessed ? this.currentProcessed.rows : []);
      if (this.currentAi.ok) this.log("AI forecast executed.");
      const dt = performance.now() - t0;
      this.setStatus("Ready", dt);
      this.renderSummaryPanels();
      this.renderAiPanel();
      this.renderCharts();
      this.autosave();
    }

    loadScenario(name) {
      this.stopAcquisition();
      const cfg = this.projectManager.project.config;
      if (!cfg.simulationConfigured) { cfg.simulationConfigured = true; this.dataEngine.ensureProfiles(cfg); }
      Object.assign(cfg, { gasSG: name === "gas" ? 0.75 : 0.7, gasLineId: 6.065, orificeCd: 0.6, gasZ: 1, gasK: 1.3, oilRateBasis: "stocktank" });
      const series = this.dataEngine.buildScenarioSeries(name, cfg);
      if (!series.length) return;
      this._undoPush();
      const well = this.projectManager.getActiveWell();
      const last = series.length ? series[series.length - 1].time_min : 0;
      series.forEach((pt) => { pt.date_display = AppUtils.dateDaysBack(Math.floor(Math.max(0, last - pt.time_min) / 1440)); });
      well.timeSeries = series;
      Object.assign(cfg, { testType: "auto", knownPr: null, h: 20, mu: 0.8, bo: 1.2, rw: 0.35, phi: 0.15, ct: 0.00001, smoothing: 3, sampleIntervalSec: 60 }); // demo data is 1 reading/min, so Start continues at 1 min, not 5 s
      this.configEngine.applyToUi(cfg, this.ui);
      this.recomputeAll("Ready");
      this.renderAll();
      const label = (this.dataEngine.scenarioList().find((x) => x[0] === name) || [0, name])[1];
      this.log("Scenario loaded: " + label + " (" + series.length + " rows). Synthetic, illustrative data, not a real well.");
    }

    loadDemo() {
      this.stopAcquisition();
      this._undoPush();
      const cfg = this.projectManager.project.config;
      if (!cfg.simulationConfigured) {
        cfg.simulationConfigured = true;
        this.dataEngine.ensureProfiles(cfg);
      }
      const well = this.projectManager.getActiveWell();
      Object.assign(cfg, { gasSG: 0.7, gasLineId: 6.065, orificeCd: 0.6, gasZ: 1, gasK: 1.3, oilRateBasis: "stocktank" });
      const series = this.dataEngine.buildDemoSeries(cfg);
      series.forEach((pt, i) => { pt.date_display = AppUtils.dateDaysBack(Math.floor((series.length - 1 - i) * 1 / 1440)); });
      well.timeSeries = series;
      // Demo reservoir inputs (so kh / k / skin show) and a fresh analysis mode
      Object.assign(cfg, { testType: "auto", knownPr: null, h: 20, mu: 0.8, bo: 1.2, rw: 0.35, phi: 0.15, ct: 0.00001, smoothing: 1, sampleIntervalSec: 60 }); // demo data is 1 reading/min, so Start continues at 1 min, not 5 s
      this.configEngine.applyToUi(cfg, this.ui);
      this.recomputeAll("Ready");
      this.renderAll();
      this.log("Demo loaded (" + series.length + " rows): synthetic 4-rate flow test + buildup. Illustrative data, not a real well.");
    }

    buildSimulationWizard() {
      this.ui.wizardBody.innerHTML = "";
      const defs = this.dataEngine.getSimulationFieldDefinitions();
      const cfg = this.projectManager.project.config;
      this.dataEngine.ensureProfiles(cfg);
      defs.forEach((d) => {
        const p = cfg.simulationProfiles[d.key] || this.dataEngine.defaultProfile(d);
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${d.label}</td>
          <td><select data-k="${d.key}" data-f="mode"><option value="range"${p.mode === "range" ? " selected" : ""}>Range</option><option value="avgstd"${p.mode === "avgstd" ? " selected" : ""}>Avg/Std</option></select></td>
          <td><input data-k="${d.key}" data-f="min" type="number" value="${p.min}"></td>
          <td><input data-k="${d.key}" data-f="max" type="number" value="${p.max}"></td>
          <td><input data-k="${d.key}" data-f="avg" type="number" value="${p.avg}"></td>
          <td><input data-k="${d.key}" data-f="std" type="number" value="${p.std}"></td>
          <td><select data-k="${d.key}" data-f="trend"><option value="static"${p.trend === "static" ? " selected" : ""}>Static</option><option value="declining"${p.trend === "declining" ? " selected" : ""}>Declining</option><option value="increasing"${p.trend === "increasing" ? " selected" : ""}>Increasing</option><option value="random"${p.trend === "random" ? " selected" : ""}>Random</option><option value="step"${p.trend === "step" ? " selected" : ""}>Step</option></select></td>
          <td><input data-k="${d.key}" data-f="noise" type="number" step="0.01" value="${p.noise}"></td>
          <td><input data-k="${d.key}" data-f="correlation" type="number" step="0.01" value="${p.correlation}"></td>
        `;
        this.ui.wizardBody.appendChild(tr);
      });
    }

    openSimulationWizard(pendingAction) {
      this.pendingAction = pendingAction || null;
      this.buildSimulationWizard();
      this.ui.simWizard.showModal();
    }

    applySimulationWizard() {
      const cfg = this.projectManager.project.config;
      cfg.simulationProfiles = cfg.simulationProfiles || {};
      const inputs = this.ui.wizardBody.querySelectorAll("[data-k][data-f]");
      inputs.forEach((el) => {
        const k = el.dataset.k;
        const f = el.dataset.f;
        if (!cfg.simulationProfiles[k]) cfg.simulationProfiles[k] = {};
        cfg.simulationProfiles[k][f] = (el.tagName === "SELECT") ? el.value : AppUtils.num(el.value, 0);
      });
      cfg.simulationConfigured = true;
      this.ui.simWizard.close();
      this.log("Simulation setup applied.");
      this.autosave();
      if (this.pendingAction === "start") this.startAcquisition();
      if (this.pendingAction === "demo") this.loadDemo();
      this.pendingAction = null;
    }

    validateEngineeringCell(row, key) {
      const v = AppUtils.num(row[key], 0);
      if (key.includes("pressure") || key === "wellhead_pressure_psia") return v >= 0;
      if (key.includes("rate") || key.includes("cumulative")) return v >= 0;
      if (key === "water_cut") return v >= 0 && v <= 1;
      if (key === "ogr") return v >= 0;
      const oil = AppUtils.num(row.oil_rate_bopd, 0);
      const gas = AppUtils.num(row.gas_rate_mscfd, 0);
      if (key === "total_gor") {
        const expected = gas / Math.max(1e-6, oil);
        return Math.abs(v - expected) < Math.max(0.05, Math.abs(expected) * 0.2);
      }
      return true;
    }

    refreshWellSelector() {
      const activeId = this.projectManager.project.activeWell;
      this.ui.wellSelector.innerHTML = "";
      this.projectManager.project.wells.forEach((w) => {
        const opt = document.createElement("option");
        opt.value = w.id;
        opt.textContent = `${w.name} (${w.timeSeries.length})`;
        if (w.id === activeId) opt.selected = true;
        this.ui.wellSelector.appendChild(opt);
      });
      const aw = this.projectManager.getActiveWell();
      if (this.ui.wellOrifice) this.ui.wellOrifice.value = aw && Number.isFinite(Number(aw.orifice_plate_size)) ? Number(aw.orifice_plate_size).toFixed(3) : "";
      const hdr = this.projectManager.project.header || {};
      (this._rhKeys || []).forEach((k) => {
        const el = document.getElementById("rh_" + k);
        if (el && document.activeElement !== el) el.value = hdr[k] || "";
      });
    }

    _csvSplit(line, d) {
      const out = []; let cur = "", q = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line.charAt(i);
        if (q) {
          if (ch === '"') { if (line.charAt(i + 1) === '"') { cur += '"'; i++; } else q = false; } else cur += ch;
        } else if (ch === '"') q = true;
        else if (ch === d) { out.push(cur.trim()); cur = ""; } else cur += ch;
      }
      out.push(cur.trim());
      return out;
    }

    _csvNum(s) {
      let t = String(s == null ? "" : s).trim().replace(/^\uFEFF/, "").replace(/\s+/g, "");
      if (t === "") return NaN;
      if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, "");
      else if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");
      else if (/^-?\d*,\d+$/.test(t)) t = t.replace(",", ".");
      t = t.replace(/%$/, "");
      return /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(t) ? Number(t) : NaN;
    }

    parseCsvDetailed(text) {
      const info = { delimiter: ",", total: 0, accepted: 0, rejected: [], recognized: [], ignored: [], badCells: 0, noTime: false, error: "" };
      const lines = [];
      String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/).forEach((l) => {
        const s = l.trim();
        if (!s) return;
        if (s.indexOf("#fieldnotes-header ") === 0) {
          try { this.projectManager.project.header = JSON.parse(s.slice(19)) || {}; } catch (e) {}
          return;
        }
        if (s.charAt(0) === "#") return;
        lines.push(s);
      });
      if (lines.length < 2) { info.error = "The file needs a header line and at least one data row."; return { rows: [], info }; }
      const cnt = (s, d) => this._csvSplit(s, d).length;
      let best = ",", bestN = 0;
      [",", ";", "\t", "|"].forEach((d) => { const n = cnt(lines[0], d); if (n > bestN) { bestN = n; best = d; } });
      info.delimiter = best;
      const norm = (h) => String(h).toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]/g, " ").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
      const rawHeaders = this._csvSplit(lines[0], best);
      const headers = rawHeaders.map((h) => String(h).replace(/^\uFEFF/, "").toLowerCase().trim());
      const nheaders = rawHeaders.map(norm);
      const keyMap = {
        date: ["date", "day"],
        time_min: ["time_min", "time", "minutes", "t", "elapsed_time", "elapsed", "min"],
        pressure_psia: ["pressure_psia", "pressure", "pwf", "p", "wellhead_pressure_psia", "wellhead_pressure", "whp", "fwhp", "wh_pressure"],
        oil_rate_bopd: ["oil_rate_bopd", "oil", "oil_bopd", "qo", "oil_rate"],
        gas_rate_mscfd: ["gas_rate_mscfd", "gas", "gas_mscfd", "qg", "gas_rate"],
        water_rate_bopd: ["water_rate_bopd", "water", "water_bopd", "qw", "water_rate"],
        temperature_f: ["temperature_f", "temp_f", "temp", "temperature", "wellhead_temp_f", "wellhead_temp", "wellhead_temperature", "fwht"],
        choke_size: ["choke_size", "choke", "choke_64", "choke_size_64"],
        orifice_plate_size: ["orifice_plate_size", "orifice", "plate_size"],
        sepline_pressure: ["sepline_pressure", "sealine_pressure", "sealine", "sealine_pressure_psia"],
        h2s_ppm: ["h2s_ppm", "h2s"],
        co2_percent: ["co2_percent", "co2"],
        bsw_percent: ["bsw_percent", "bsw", "bs_w", "bs_and_w", "bsandw"],
        gas_specific_gravity: ["gas_specific_gravity", "gas_sg", "sg"],
        gas_line_pipe_size: ["gas_line_pipe_size", "pipe_size"],
        api_gravity: ["api_gravity", "api"],
        api_temperature: ["api_temperature", "api_temp"],
        api_60f: ["api_60f", "api60"],
        beta_ratio: ["beta_ratio", "beta"],
        shrinkage_factor: ["shrinkage_factor", "shrinkage"]
      };
      const idx = {};
      const used = {};
      Object.keys(keyMap).forEach((k) => {
        let i = headers.findIndex((h) => keyMap[k].includes(h));
        if (i < 0) i = nheaders.findIndex((h) => keyMap[k].includes(h));
        idx[k] = i;
        if (i >= 0) { used[i] = true; info.recognized.push(rawHeaders[i] + " \u2192 " + k); }
      });
      rawHeaders.forEach((h, i) => { if (!used[i] && String(h).trim()) info.ignored.push(h); });
      const meas = ["pressure_psia", "oil_rate_bopd", "gas_rate_mscfd", "water_rate_bopd", "temperature_f"];
      if (!meas.some((k) => idx[k] >= 0)) {
        info.error = "No known columns found in the header (" + rawHeaders.join(" | ") + "). Expected names like time, pressure, oil, gas, water, temp.";
        return { rows: [], info };
      }
      info.noTime = idx.time_min < 0;
      const out = [];
      const numCols = ["orifice_plate_size", "sepline_pressure", "h2s_ppm", "co2_percent", "bsw_percent", "gas_specific_gravity", "api_gravity", "api_temperature", "api_60f", "beta_ratio", "shrinkage_factor"];
      for (let i = 1; i < lines.length; i++) {
        info.total++;
        const c = this._csvSplit(lines[i], best);
        const get = (k) => (idx[k] >= 0 ? c[idx[k]] : undefined);
        const v = {};
        let good = 0;
        meas.forEach((k) => {
          const raw = get(k);
          if (raw === undefined || raw === "") { v[k] = 0; return; }
          const n = this._csvNum(raw);
          if (Number.isFinite(n)) { v[k] = n; good++; } else { v[k] = 0; info.badCells++; }
        });
        if (!good) { info.rejected.push({ line: i + 1, text: lines[i].slice(0, 60) }); continue; }
        const tRaw = get("time_min");
        let tm = i - 1;
        if (tRaw !== undefined && tRaw !== "") { const tn = AppUtils.parseHM(tRaw, NaN); const tc = Number.isFinite(tn) ? tn : this._csvNum(tRaw); tm = Number.isFinite(tc) ? tc : i - 1; }
        const row = {
          date_display: idx.date >= 0 && c[idx.date] ? c[idx.date] : "",
          time_min: tm,
          pressure_psia: v.pressure_psia,
          wellhead_pressure_psia: v.pressure_psia,
          oil_rate_bopd: v.oil_rate_bopd,
          gas_rate_mscfd: v.gas_rate_mscfd,
          water_rate_bopd: v.water_rate_bopd,
          water_rate: v.water_rate_bopd,
          temperature_f: v.temperature_f,
          wellhead_temp_f: v.temperature_f,
          choke_size: (() => { const n = this._csvNum(get("choke_size")); return Number.isFinite(n) ? Math.max(1, Math.round(n)) : 24; })()
        };
        numCols.forEach((k) => { const n = this._csvNum(get(k)); if (Number.isFinite(n)) row[k] = n; });
        if (idx.gas_line_pipe_size >= 0 && c[idx.gas_line_pipe_size]) row.gas_line_pipe_size = c[idx.gas_line_pipe_size];
        out.push(row);
        info.accepted++;
      }
      return { rows: out, info };
    }

    parseCsv(text) {
      return this.parseCsvDetailed(text).rows;
    }

    _csvDialog(info, rows, hasData, done) {
      const old = document.getElementById("fnCsvPrev");
      if (old) old.remove();
      const ov = document.createElement("div");
      ov.id = "fnCsvPrev";
      ov.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:10px;";
      const box = document.createElement("div");
      box.style.cssText = "background:#1f2840;color:#d3def6;border:1px solid #445278;border-radius:6px;max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:14px;font-size:13px;";
      const esc = (s) => String(s).replace(/[&<>]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
      const dn = { ",": "comma", ";": "semicolon", "\t": "tab", "|": "pipe" }[info.delimiter] || info.delimiter;
      let h = '<div style="font-weight:700;margin-bottom:6px;">Import CSV preview</div>';
      h += "<div>Separator detected: " + dn + "<br>Rows found: " + info.total + " | accepted: <b>" + info.accepted + "</b> | skipped: <b>" + info.rejected.length + "</b></div>";
      if (info.recognized.length) h += '<div style="margin-top:6px;">Columns used:<br>' + info.recognized.map(esc).join("<br>") + "</div>";
      if (info.ignored.length) h += '<div style="margin-top:6px;color:#9fb3c8;">Ignored columns: ' + info.ignored.map(esc).join(", ") + "</div>";
      if (info.noTime) h += '<div style="margin-top:6px;color:#ffcc66;">No time column found: rows are numbered 0,1,2... in file order.</div>';
      if (info.badCells) h += '<div style="margin-top:6px;color:#ffcc66;">' + info.badCells + " cell(s) were not numbers and were set to 0.</div>";
      if (info.rejected.length) h += '<div style="margin-top:6px;color:#ff9b9b;">Skipped rows (no numeric values): ' + info.rejected.slice(0, 5).map((r) => "line " + r.line + ' "' + esc(r.text) + '"').join("; ") + (info.rejected.length > 5 ? " ..." : "") + "</div>";
      if (info.error) h += '<div style="margin-top:8px;color:#ff9b9b;">' + esc(info.error) + "</div>";
      h += '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;"></div>';
      box.innerHTML = h;
      const bar = box.lastChild;
      const mk = (txt, mode) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.style.cssText = "padding:7px 12px;background:#2d3754;color:#fff;border:1px solid #445278;border-radius:4px;cursor:pointer;"; b.addEventListener("click", () => { ov.remove(); done(mode); }); bar.appendChild(b); };
      if (rows.length) {
        if (hasData) { mk("Add to existing data", "append"); mk("Replace existing data", "replace"); } else mk("Import " + rows.length + " rows", "append");
      }
      mk("Cancel", null);
      ov.appendChild(box);
      document.body.appendChild(ov);
    }

    importCsv(evt) {
      const file = evt.target.files && evt.target.files[0];
      if (!file) return;
      const input = evt.target;
      const reader = new FileReader();
      reader.onload = () => {
        this.safe(() => {
          const res = this.parseCsvDetailed(String(reader.result || ""));
          input.value = "";
          const well = this.projectManager.getActiveWell();
          const hasData = !!(well.timeSeries && well.timeSeries.length);
          this._csvDialog(res.info, res.rows, hasData, (mode) => {
            this.safe(() => {
              if (!mode) { this.log("CSV import cancelled."); return; }
              this._undoPush();
              if (mode === "replace") well.timeSeries.length = 0;
              Array.prototype.push.apply(well.timeSeries, res.rows);
              well.timeSeries.sort((a, b) => a.time_min - b.time_min);
              this.recomputeAll("Ready");
              this.renderAll();
              this.log(`Imported CSV rows: ${res.rows.length} (${mode === "replace" ? "replaced existing" : "added"}), skipped: ${res.info.rejected.length}.`);
            });
          });
        });
      };
      reader.readAsText(file);
    }

    exportCsvFiltered() {
      this.requireData("export");
      const rows = this.currentProcessed ? this.currentProcessed.rows : [];
      const f = {
        tMin: AppUtils.optNum(this.ui.expTimeMin.value),
        tMax: AppUtils.optNum(this.ui.expTimeMax.value),
        pMin: AppUtils.optNum(this.ui.expPressureMin.value),
        pMax: AppUtils.optNum(this.ui.expPressureMax.value),
        oMin: AppUtils.optNum(this.ui.expOilMin.value),
        oMax: AppUtils.optNum(this.ui.expOilMax.value)
      };
      const filtered = rows.filter((r) => {
        if (f.tMin != null && r.time_min < f.tMin) return false;
        if (f.tMax != null && r.time_min > f.tMax) return false;
        if (f.pMin != null && r.pressure_psia < f.pMin) return false;
        if (f.pMax != null && r.pressure_psia > f.pMax) return false;
        if (f.oMin != null && r.oil_rate_bopd < f.oMin) return false;
        if (f.oMax != null && r.oil_rate_bopd > f.oMax) return false;
        return true;
      });

      const cols = [
        "date", "time_min", "choke_size", "orifice_plate_size", "pressure_psia", "sepline_pressure", "h2s_ppm", "co2_percent", "bsw_percent", "gas_specific_gravity", "gas_line_pipe_size", "api_gravity", "api_temperature", "api_60f", "beta_ratio", "shrinkage_factor", "oil_rate_bopd", "gas_rate_mscfd", "water_rate_bopd", "temperature_f",
        "water_cut", "gor", "delta_p", "pi", "cum_oil_bbl", "cum_gas_mscf", "cum_water_bbl"
      ];
      const dec = { pressure_psia: 1, temperature_f: 0 };
      const shown = filtered.map((r) => {
        const o = Object.assign({}, r);
        o.date = r.date_display || "";
        Object.keys(dec).forEach((k) => { if (Number.isFinite(Number(o[k]))) o[k] = Number(o[k]).toFixed(dec[k]); });
        if (Number.isFinite(Number(o.gas_rate_mscfd))) o.gas_rate_mmscfd = (Number(o.gas_rate_mscfd) / 1000).toFixed(3);
        cols.forEach((k) => {
          const d = this._fs(k).decimals;
          if (d != null && Number.isFinite(Number(o[k]))) o[k] = Number(o[k]).toFixed(d);
        });
        return o;
      });
      const outCols = cols.slice();
      outCols.splice(outCols.indexOf("gas_rate_mscfd") + 1, 0, "gas_rate_mmscfd");
      const hdrLine = "#fieldnotes-header " + JSON.stringify(this.projectManager.project.header || {});
      AppUtils.downloadText("filtered_export.csv", hdrLine + "\n" + AppUtils.toCSV(shown, outCols), "text/csv");
      this.log(`Exported CSV rows: ${filtered.length}`);
    }

    saveProject() {
      this.projectManager.project.notes = this.ui.projectNotes.value;
      AppUtils.downloadText("project_fieldnotes_pro.json", this.projectManager.exportJSON(), "application/json");
      this.log("Project saved.");
      this.autosave();
    }

    loadProjectFromFile() {
      const f = this.ui.projectFile.files && this.ui.projectFile.files[0];
      if (!f) throw new Error("Select project file first.");
      const reader = new FileReader();
      reader.onload = () => {
        this.safe(() => {
          this.stopAcquisition();
          this.projectManager.importJSON(String(reader.result || "{}"));
          this.configEngine.ensure(this.projectManager.project);
          this.dataEngine.ensureProfiles(this.projectManager.project.config);
          this.configEngine.applyToUi(this.projectManager.project.config, this.ui);
          this.buildSimulationWizard();
          this.refreshWellSelector();
          this.recomputeAll("Ready");
          this.renderAll();
          this.log("Project loaded.");
        });
      };
      reader.readAsText(f);
    }

    resetProject() {
      this.stopAcquisition();
      this.projectManager.project = this.projectManager.createNewProject();
      this.configEngine.ensure(this.projectManager.project);
      this.dataEngine.ensureProfiles(this.projectManager.project.config);
      this.configEngine.applyToUi(this.projectManager.project.config, this.ui);
      this.buildSimulationWizard();
      this.recomputeAll("Ready");
      this.renderAll();
      this.log("Project reset.");
      this.autosave();
    }

    setStatus(text, perfMs) {
      this.ui.statusMain.textContent = text;
      this.ui.statusMain.classList.remove("ready", "solving", "error");
      if (text === "Ready") this.ui.statusMain.classList.add("ready");
      if (text === "Solving" || text === "Forecasting") this.ui.statusMain.classList.add("solving");
      this.ui.statusPerf.textContent = `${AppUtils.round(perfMs || 0, 2)} ms`;
    }

    log(msg) {
      const stamp = new Date().toLocaleString();
      this.projectManager.project.activity.push(`${stamp} | ${msg}`);
      if (this.projectManager.project.activity.length > 500) {
        this.projectManager.project.activity = this.projectManager.project.activity.slice(-500);
      }
      this.renderLogs();
    }

    notify(msg, kind) {
      try {
        const now = Date.now();
        if (this._lastToast && this._lastToast.msg === msg && now - this._lastToast.t < 1500) return;
        this._lastToast = { msg: msg, t: now };
        const host = document.querySelector("dialog[open]") || document.body;
        if (this._toastEl && this._toastEl.parentNode) this._toastEl.parentNode.removeChild(this._toastEl);
        const el = document.createElement("div");
        el.setAttribute("role", "alert");
        el.textContent = msg;
        el.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:56px;max-width:min(92vw,520px);z-index:2147483000;padding:10px 14px;border-radius:8px;font:14px/1.35 Arial,sans-serif;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.45);background:" + (kind === "info" ? "#1f5f8b" : "#b3261e") + ";";
        host.appendChild(el);
        this._toastEl = el;
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 5000);
      } catch (e) { /* toast is best effort */ }
    }

    hasData() {
      const rows = this.currentProcessed ? this.currentProcessed.rows : null;
      return !!(rows && rows.length);
    }

    requireData(what) {
      if (!this.hasData()) throw new Error("No data to " + what + " yet. Load Demo, press Start, import a CSV or add a row first.");
    }

    pushError(msg) {
      this.notify(msg, "error");
      const stamp = new Date().toLocaleString();
      this.projectManager.project.errors.push(`${stamp} | ${msg}`);
      if (this.projectManager.project.errors.length > 500) {
        this.projectManager.project.errors = this.projectManager.project.errors.slice(-500);
      }
      this.ui.statusMain.textContent = "Error";
      this.ui.statusMain.classList.add("error");
      this.renderLogs();
    }

    safe(fn) {
      try { fn(); }
      catch (err) { this.pushError(err && err.message ? err.message : String(err)); }
    }
  }

  window.addEventListener("DOMContentLoaded", function () {
    console.log("✓ DOMContentLoaded fired");
    // If ProjectManager script failed to load, provide a minimal fallback so UI can still initialize
    if (typeof window.ProjectManager === 'undefined') {
      console.warn('ProjectManager is not defined — injecting fallback stub to allow app to run');
      // Minimal fallback implementation
      window.ProjectManager = class {
        constructor() { this.project = this.createNewProject(); }
        createNewProject() { return { config: { unitSystem: 'field', sampleIntervalSec: 5, enableAi: false, enableSolver: false, overlayWells: false, logScale: false }, wells: [{ id: 'well_stub', name: 'WellA_1', timeSeries: [] }], activeWell: 'well_stub', results: {}, aiResults: {}, notes: '', activity: [], errors: [] }; }
        getActiveWell() { return this.project.wells.find(w => w.id === this.project.activeWell) || this.project.wells[0] || null; }
        addWell(name) { const w = { id: `well_${Math.random().toString(36).slice(2,8)}`, name: name || 'Well', timeSeries: [] }; this.project.wells.push(w); this.project.activeWell = w.id; return w; }
        removeActiveWell() { if (this.project.wells.length>1) this.project.wells.pop(); }
        setActiveWell(id) { if (this.project.wells.some(w=>w.id===id)) this.project.activeWell = id; }
        saveToLocalStorage() { try { localStorage.setItem('fieldnotes_stub', JSON.stringify(this.project)); } catch(e){} }
        loadFromLocalStorage() { return false; }
        exportJSON() { return JSON.stringify(this.project, null, 2); }
        importJSON(text) { try { const obj = JSON.parse(text); this.project = obj; } catch(e){} }
      };
      // show message on-screen too
      try { const el = document.querySelector('#statusMain'); if (el) el.textContent = 'ProjectManager fallback active'; } catch(e){}
    }

    try {
      const app = new AppController();
      window.AppControllerInstance = app;
      console.log("✓ AppController instantiated");
      app.init();
      console.log("✓ App initialized successfully");
    } catch (err) {
      console.error("❌ Initialization failed:", err);
      alert("App initialization failed. Check browser console for details:\n" + err.message);
    }
  });
})();
