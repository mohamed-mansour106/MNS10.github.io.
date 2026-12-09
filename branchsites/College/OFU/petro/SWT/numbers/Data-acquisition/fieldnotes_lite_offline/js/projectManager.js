(function () {
  "use strict";
  console.log('loading projectManager.js');

  class Well {
    constructor(name) {
      this.id = `well_${Math.random().toString(36).slice(2, 10)}`;
      this.name = name;
      this.timeSeries = [];
    }
  }

  class Project {
    constructor() {
      this.config = {};
      this.header = {};
      this.wells = [];
      this.activeWell = null;
      this.results = {};
      this.aiResults = {};
      this.notes = "";
      this.activity = [];
      this.errors = [];
    }
  }

  class ProjectManager {
    constructor(storageKey) {
      this.storageKey = storageKey || "fieldnotes_pro_project";
      this.project = this.createNewProject();
    }

    createNewProject() {
      const p = new Project();
      const well = new Well("WellA_1");
      p.wells.push(well);
      p.activeWell = well.id;
      return p;
    }

    getActiveWell() {
      return this.project.wells.find((w) => w.id === this.project.activeWell) || null;
    }

    addWell(name) {
      const w = new Well(name || `Well_${this.project.wells.length + 1}`);
      this.project.wells.push(w);
      this.project.activeWell = w.id;
      return w;
    }

    removeActiveWell() {
      if (this.project.wells.length <= 1) throw new Error("At least one well must remain.");
      const idx = this.project.wells.findIndex((w) => w.id === this.project.activeWell);
      if (idx < 0) return;
      const removed = this.project.wells[idx];
      this.project.wells.splice(idx, 1);
      this.project.activeWell = this.project.wells[Math.max(0, idx - 1)].id;
      delete this.project.results[removed.id];
      delete this.project.aiResults[removed.id];
    }

    setActiveWell(id) {
      if (!this.project.wells.some((w) => w.id === id)) throw new Error("Well not found.");
      this.project.activeWell = id;
    }

    _idb(fn) {
      return new Promise((resolve, reject) => {
        if (!window.indexedDB) { reject(new Error("IndexedDB unavailable")); return; }
        const req = indexedDB.open("fieldnotes_pro_db", 1);
        req.onupgradeneeded = () => { req.result.createObjectStore("kv"); };
        req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
        req.onsuccess = () => {
          const db = req.result;
          let out;
          try { out = fn(db.transaction("kv", "readwrite").objectStore("kv")); } catch (e) { db.close(); reject(e); return; }
          out.onsuccess = () => { const v = out.result; db.close(); resolve(v); };
          out.onerror = () => { db.close(); reject(out.error || new Error("IndexedDB request failed")); };
        };
      });
    }

    _totalRows() {
      return this.project.wells.reduce((n, w) => n + (Array.isArray(w.timeSeries) ? w.timeSeries.length : 0), 0);
    }

    saveToLocalStorage() {
      // Large projects: save at most every 20 s (a full JSON write per tick would freeze the page).
      const now = Date.now();
      if (this._totalRows() > 2000 && this._lastSave && now - this._lastSave < 20000) {
        if (!this._saveTimer) this._saveTimer = setTimeout(() => { this._saveTimer = null; try { this.saveToLocalStorage(); } catch (e) { /* ignore */ } }, 20000 - (now - this._lastSave));
        return;
      }
      this._lastSave = now;
      const warn = (m) => { if (typeof this.onWarn === "function") this.onWarn(m); };
      let json;
      try { json = JSON.stringify(this.project); } catch (e) { return; }
      try {
        localStorage.setItem(this.storageKey, json);
        return;
      } catch (e) { /* too big for localStorage: fall back below */ }
      // Keep the full project in IndexedDB, and a small copy (last rows) in localStorage as an index.
      const capRows = (wells, n) => wells.map((w) => Object.assign({}, w, {
        timeSeries: Array.isArray(w.timeSeries) && w.timeSeries.length > n ? w.timeSeries.slice(-n) : w.timeSeries
      }));
      const total = this._totalRows();
      const small = Object.assign({}, this.project, { wells: capRows(this.project.wells, 500), _fullRows: total });
      let wroteSmall = false;
      try { localStorage.setItem(this.storageKey, JSON.stringify(small)); wroteSmall = true; } catch (e) {
        try {
          const tiny = Object.assign({}, small, { wells: capRows(this.project.wells, 100), activity: [], results: {}, aiResults: {} });
          localStorage.setItem(this.storageKey, JSON.stringify(tiny)); wroteSmall = true;
        } catch (e2) { /* storage full */ }
      }
      this._idb((st) => st.put(json, "project")).then(() => {
        if (!this._idbWarned) { this._idbWarned = true; warn("Large project (" + total + " rows) is autosaved in browser database storage."); }
      }).catch(() => {
        if (!this._saveWarned) { this._saveWarned = true; warn("Autosave could not store all " + total + " rows (browser storage full). Only the last rows are kept after refresh. Use Save to download the project file."); }
      });
      if (!wroteSmall && !this._saveWarned) { this._saveWarned = true; warn("Autosave failed: browser storage is full. Use Save to download the project file."); }
    }

    loadFromLocalStorage() {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return false;
      const obj = JSON.parse(raw);
      this.loadFromObject(obj);
      if (obj && obj._fullRows) this._pendingFull = obj._fullRows;
      return true;
    }

    // If the small copy was loaded, fetch the full project from IndexedDB. Resolves to true when replaced.
    restoreFullFromIdb() {
      if (!this._pendingFull) return Promise.resolve(false);
      const want = this._pendingFull;
      this._pendingFull = null;
      return this._idb((st) => st.get("project")).then((json) => {
        if (!json) return false;
        const obj = JSON.parse(json);
        const n = (obj.wells || []).reduce((a, w) => a + (Array.isArray(w.timeSeries) ? w.timeSeries.length : 0), 0);
        if (n < this._totalRows() || n < want * 0.5) return false;
        this.loadFromObject(obj);
        return true;
      }).catch(() => false);
    }

    loadFromObject(obj) {
      if (!obj || !Array.isArray(obj.wells)) throw new Error("Invalid project schema.");
      const p = new Project();
      p.config = obj.config || {};
      p.results = obj.results || {};
      p.aiResults = obj.aiResults || {};
      p.notes = obj.notes || "";
      p.header = (obj.header && typeof obj.header === "object") ? obj.header : {};
      p.activity = Array.isArray(obj.activity) ? obj.activity : [];
      p.errors = Array.isArray(obj.errors) ? obj.errors : [];
      p.wells = obj.wells.map((w, i) => {
        const well = new Well(w.name || `Well_${i + 1}`);
        well.id = w.id || well.id;
        well.timeSeries = Array.isArray(w.timeSeries) ? w.timeSeries : [];
        if (w.orifice_plate_size != null && Number.isFinite(Number(w.orifice_plate_size))) well.orifice_plate_size = Number(w.orifice_plate_size);
        return well;
      });
      p.activeWell = obj.activeWell && p.wells.some((w) => w.id === obj.activeWell)
        ? obj.activeWell
        : (p.wells[0] ? p.wells[0].id : null);
      this.project = p;
      if (!this.project.wells.length) {
        const nw = new Well("WellA_1");
        this.project.wells.push(nw);
        this.project.activeWell = nw.id;
      }
    }

    exportJSON() {
      return JSON.stringify(this.project, null, 2);
    }

    importJSON(text) {
      const obj = JSON.parse(text);
      this.loadFromObject(obj);
    }
  }

  console.log('projectManager.js initialized - ProjectManager exported');
  window.Project = Project;
  window.ProjectManager = ProjectManager;
})();
