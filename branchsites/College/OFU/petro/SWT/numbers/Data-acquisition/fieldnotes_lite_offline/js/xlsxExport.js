(function () {
  "use strict";
  // Minimal offline .xlsx writer (no libraries): stored ZIP + SpreadsheetML.
  const enc = new TextEncoder();
  const crcTable = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; } return t; })();
  const crc32 = (u8) => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = crcTable[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const colName = (n) => { let s = ""; n++; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };

  function zip(files) {
    const parts = [], central = [];
    let offset = 0;
    files.forEach((f) => {
      const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data;
      const crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, 0, true); lh.setUint16(12, 0x21, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true);
      lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, 0, true); ch.setUint16(14, 0x21, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true);
      ch.setUint16(28, name.length, true); ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    let csize = 0; central.forEach((p) => { csize += p.length; });
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, csize, true); end.setUint32(16, offset, true);
    const all = parts.concat(central, [new Uint8Array(end.buffer)]);
    let total = 0; all.forEach((p) => { total += p.length; });
    const out = new Uint8Array(total); let o = 0; all.forEach((p) => { out.set(p, o); o += p.length; });
    return out;
  }

  // Style ids (see styles xml below)
  const S = { def: 0, head: 1, data: 2, label: 3, logo: 4, input: 5, box: 6, title: 7, green: 8, labelBox: 9 };
  const STYLES = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<fonts count="4"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="9"/><name val="Arial"/></font><font><b/><sz val="30"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font></fonts>' +
    '<fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FF9DC3E6"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FF70AD47"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFFFFF00"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFDDEBF7"/></patternFill></fill></fills>' +
    '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF000000"/></left><right style="thin"><color rgb="FF000000"/></right><top style="thin"><color rgb="FF000000"/></top><bottom style="thin"><color rgb="FF000000"/></bottom><diagonal/></border></borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="10">' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>' +
    '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
    '<xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>' +
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';

  function sheetXml(sh) {
    const rows = {};
    Object.keys(sh.cells).forEach((addr) => {
      const m = /^([A-Z]+)(\d+)$/.exec(addr);
      const r = Number(m[2]);
      (rows[r] = rows[r] || []).push({ addr, col: m[1], c: sh.cells[addr] });
    });
    const colNum = (L) => { let n = 0; for (let i = 0; i < L.length; i++) n = n * 26 + (L.charCodeAt(i) - 64); return n; };
    let x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">';
    x += '<sheetViews><sheetView workbookViewId="0" showGridLines="0">' + (sh.freezeRow ? '<pane ySplit="' + (sh.freezeRow - 1) + '" topLeftCell="A' + sh.freezeRow + '" activePane="bottomLeft" state="frozen"/>' : "") + "</sheetView></sheetViews>";
    x += '<sheetFormatPr defaultRowHeight="15"/><cols>' + sh.widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join("") + "</cols><sheetData>";
    Object.keys(rows).map(Number).sort((a, b) => a - b).forEach((r) => {
      const ht = sh.heights && sh.heights[r];
      x += '<row r="' + r + '"' + (ht ? ' ht="' + ht + '" customHeight="1"' : "") + ">";
      rows[r].sort((a, b) => colNum(a.col) - colNum(b.col)).forEach((e) => {
        const c = e.c, s = ' s="' + (c.s || 0) + '"';
        if (c.v === "" || c.v == null) x += '<c r="' + e.addr + '"' + s + "/>";
        else if (typeof c.v === "number" && Number.isFinite(c.v)) x += '<c r="' + e.addr + '"' + s + "><v>" + c.v + "</v></c>";
        else x += '<c r="' + e.addr + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + esc(c.v) + "</t></is></c>";
      });
      x += "</row>";
    });
    x += "</sheetData>";
    if (sh.merges && sh.merges.length) x += '<mergeCells count="' + sh.merges.length + '">' + sh.merges.map((m) => '<mergeCell ref="' + m + '"/>').join("") + "</mergeCells>";
    x += '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>' + (sh.png ? '<drawing r:id="rId1"/>' : "") + "</worksheet>";
    return x;
  }

  function buildWorkbook(sheets) {
    const files = [];
    files.push({ name: "[Content_Types].xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + sheets.map((s, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' + (s.png ? '<Override PartName="/xl/drawings/drawing' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>' : "")).join("") + "</Types>" });
    files.push({ name: "_rels/.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' });
    files.push({ name: "xl/workbook.xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + sheets.map((s, i) => '<sheet name="' + esc(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join("") + "</sheets></workbook>" });
    files.push({ name: "xl/_rels/workbook.xml.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map((s, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join("") + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' });
    files.push({ name: "xl/styles.xml", data: STYLES });
    sheets.forEach((s, i) => {
      const n = i + 1;
      files.push({ name: "xl/worksheets/sheet" + n + ".xml", data: sheetXml(s) });
      if (!s.png) return;
      files.push({ name: "xl/worksheets/_rels/sheet" + n + ".xml.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing' + n + '.xml"/></Relationships>' });
      files.push({ name: "xl/drawings/_rels/drawing" + n + ".xml.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image' + n + '.png"/></Relationships>' });
      files.push({ name: "xl/drawings/drawing" + n + ".xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><xdr:oneCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>2</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:ext cx="' + (s.pngW * 9525) + '" cy="' + (s.pngH * 9525) + '"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="2" name="Chart ' + n + '"/><xdr:cNvPicPr/></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + (s.pngW * 9525) + '" cy="' + (s.pngH * 9525) + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>' });
      files.push({ name: "xl/media/image" + n + ".png", data: s.png });
    });
    return zip(files);
  }

  // Well test report layout: header block (rows 1-13) + data table (header row 15, data from row 16).
  function reportSheet(name, H, head, rows, nCols) {
    const cells = {}, merges = [];
    const put = (addr, v, s) => { cells[addr] = { v: v, s: s }; };
    const box = (a, b, v, s) => { // merged range a..b on one row, or block
      const m1 = /^([A-Z]+)(\d+)$/.exec(a), m2 = /^([A-Z]+)(\d+)$/.exec(b);
      const cn = (L) => { let n = 0; for (let i = 0; i < L.length; i++) n = n * 26 + (L.charCodeAt(i) - 64); return n; };
      for (let r = Number(m1[2]); r <= Number(m2[2]); r++) for (let c = cn(m1[1]); c <= cn(m2[1]); c++) put(colName(c - 1) + r, "", s);
      put(a, v, s);
      if (a !== b) merges.push(a + ":" + b);
    };
    H = H || {};
    box("A1", "C4", "OFU", S.logo);
    box("D1", "G1", "COMPANY", S.labelBox); box("H1", "J1", H.company || "", S.box); box("K1", "K1", "TOWER", S.labelBox); box("L1", "M1", H.tower || "", S.input);
    box("N1", "Q1", "WELL NO.", S.labelBox); box("R1", "T1", H.wellNo || "", S.input);
    box("D2", "G2", "FIELD", S.labelBox); box("H2", "J2", H.field || "", S.box); box("N2", "Q2", "FLOW PERIOD", S.labelBox); box("R2", "T2", H.flowPeriod || "", S.box);
    box("D3", "G3", "COUNTRY", S.labelBox); box("H3", "J3", H.country || "", S.box); box("N3", "Q3", "MPS SUPERVISOR", S.labelBox); box("R3", "T3", H.mps || "", S.box);
    box("D4", "G4", "DATE", S.labelBox); box("H4", "J4", H.date || "", S.green);
    box("W1", "Z2", "WELL TEST REPORT", S.title); box("W3", "Z4", "DATA ACQUISITION", S.title);
    box("A5", "C5", "ORIFICE FITTING TYPE", S.labelBox); box("D5", "G5", H.orificeType || "", S.box); box("H5", "J5", "ORIFICE FITTING SIZE", S.labelBox); box("K5", "L5", H.orificeSize || "", S.input);
    box("N5", "Q5", "FLANGE TAPS", S.labelBox); box("R5", "T5", H.flangeTaps || "", S.box);
    box("A6", "C6", "GAS FLOW RECORDER TYPE", S.labelBox); box("D6", "G6", H.recorderType || "", S.box); box("H6", "J6", "WELL HEAD PRESSURE RANGE", S.labelBox); box("K6", "L6", H.whpRange || "", S.box);
    box("N6", "Q6", "DIFFERENTIAL RANGE", S.labelBox); box("R6", "T6", H.diffRange || "", S.box);
    box("A7", "C7", "DATE OF CALIBRATION", S.labelBox); box("D7", "G7", H.calibDate || "", S.box); box("H7", "J7", "GAS SPECIFIC GRAVITY", S.labelBox); box("K7", "L7", H.gasSG || "", S.input);
    box("N7", "Q7", "CALIBRATED BY", S.labelBox); box("R7", "T7", H.calibBy || "", S.box);
    box("A9", "C9", "OIL METER CALIBRATION", S.labelBox);
    box("A10", "B10", "2\" Oil Meter", S.labelBox); box("C10", "C10", H.om2 || "", S.input);
    box("A11", "B11", "1\" Oil Meter", S.labelBox); box("C11", "C11", H.om1 || "", S.input);
    box("A12", "B12", "2\" Water Meter", S.labelBox); box("C12", "C12", H.wm2 || "", S.input);
    box("D9", "L9", "OIL SHRINKAGE", S.title);
    box("D10", "E10", "METER VOLUME (cc)", S.labelBox); box("F10", "G10", H.shVol || "", S.input); box("H10", "I10", "TIME (hour)", S.labelBox); box("J10", "K10", H.shTime || "", S.input);
    box("D11", "E11", "TEMP (F)", S.labelBox); box("F11", "G11", H.shTemp || "", S.input); box("H11", "I11", "RECOVERY (cc)", S.labelBox); box("J11", "K11", H.shRec || "", S.input);
    box("D12", "E12", "PERCENT RECOVERED", S.labelBox); box("F12", "G12", H.shPct || "", S.input); box("H12", "I12", "SHRINKAGE (corr.)", S.labelBox); box("J12", "K12", H.shrinkage || "", S.input);
    box("M9", "O9", "OIL GRAVITY", S.title);
    box("M10", "N10", "OBSERVED API", S.labelBox); box("O10", "O10", H.api || "", S.input);
    box("M11", "N11", "CORRECTED API @60F", S.labelBox); box("O11", "O11", H.apiCorr || "", S.box);
    box("M12", "N12", "BS&W %", S.labelBox); box("O12", "O12", H.bsw || "", S.box);
    box("Q9", "S9", "SEPARATOR SIZE / W.P.", S.labelBox); box("T9", "V9", H.sepSize || "", S.box);
    box("Q10", "S10", "SEPARATOR PRESSURE RANGE", S.labelBox); box("T10", "V10", H.sepRange || "", S.box);
    box("Q11", "S11", "LIQUID VOLUME CAP.", S.labelBox); box("T11", "V11", H.liqCap || "", S.box);
    box("Q12", "S12", "GAS VOLUME CAP.", S.labelBox); box("T12", "V12", H.gasCap || "", S.box);
    box("Q13", "S13", "TYPE LIQUID METER", S.labelBox); box("T13", "V13", H.liqMeter || "", S.box);
    box("W9", "X9", "PTB", S.labelBox); box("Y9", "Z9", H.ptb || "", S.box);
    box("W10", "X10", "CO2", S.labelBox); box("Y10", "Z10", H.co2 || "", S.box);
    box("W11", "X11", "H2S", S.labelBox); box("Y11", "Z11", H.h2s || "", S.box);
    if (H.calNote) box("A14", "Z14", H.calNote, S.box);
    head.forEach((h, i) => put(colName(i) + "15", h, S.head));
    rows.forEach((row, ri) => row.forEach((v, i) => {
      const n = (typeof v === "string" && /^-?\d+(\.\d+)?$/.test(v.trim())) ? Number(v) : v;
      put(colName(i) + (16 + ri), (v === "N/A" ? "" : n), S.data);
    }));
    const widths = []; for (let i = 0; i < Math.max(26, nCols); i++) widths.push(i < 3 ? 12 : (i === 10 || i === 11 ? 16 : 11));
    return { name: name, cells: cells, merges: merges, widths: widths, heights: { 15: 36 }, freezeRow: 16 };
  }

  function chartSheet(name, title, png, w, h) {
    const cells = { A1: { v: title, s: S.title } };
    return { name: name, cells: cells, merges: [], widths: [14, 14, 14, 14, 14, 14, 14, 14], png: png, pngW: w, pngH: h };
  }

  window.XlsxExport = { buildWorkbook: buildWorkbook, reportSheet: reportSheet, chartSheet: chartSheet };
  console.log("xlsxExport.js initialized");
})();
