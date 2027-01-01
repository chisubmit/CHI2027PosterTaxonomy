"use strict";
(() => {
  const columns = [
    "A1 Timesteps", "A2 Real-time Data Updates", "A3 Trajectory",
    "B1 Visual Consistency", "B2 Animated Transitions", "B3 Schema Transformation",
    "C1 Camera Animation", "C2 Animated Close-ups", "C3 Animated Zoom",
    "D1 Feature Emphasis", "D2 Character Direction", "D3 Animation-based Guidance",
    "E1 Visual Onboarding", "E2 Hierarchical Revelation", "E3 Animated Grouping"
  ];
  const meta = ["No.", "Venues", "Year", "title", "doi", "abstract"];

  // RFC 4180-style parser: handles quoted commas, double quotes, multiline fields,
  // CRLF/LF line endings and a UTF-8 BOM.
  function parseCSV(text) {
    text = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [], field = "", quoted = false, closed = false;
    function pushField() { row.push(field); field = ""; closed = false; }
    function pushRow() { pushField(); if (row.some(value => value.trim() !== "")) rows.push(row); row = []; }
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i+1] === '"') { field += '"'; i++; }
          else { quoted = false; closed = true; }
        } else field += c;
      } else if (c === ",") pushField();
      else if (c === "\r" || c === "\n") {
        if (c === "\r" && text[i+1] === "\n") i++;
        pushRow();
      } else if (c === '"' && field === "" && !closed) quoted = true;
      else if (closed) throw new Error("Unexpected character after a quoted CSV field.");
      else field += c;
    }
    if (quoted) throw new Error("A quoted CSV field is not closed.");
    if (row.length || field !== "" || closed) pushRow();
    return rows;
  }

  function parseAtlas(text) {
    const rows = parseCSV(text);
    if (!rows.length) throw new Error("The CSV is empty.");
    const header = rows.shift().map(s => {
      s = s.trim();
      return s.replace(/^D([1-5])\.([1-3])\s+/, (_, d, e) => "ABCDE"[Number(d)-1] + e + " ");
    });
    if (new Set(header).size !== header.length) throw new Error("Duplicate CSV column names.");
    const missing = [...meta, ...columns].filter(k => !header.includes(k));
    if (missing.length) throw new Error("Missing columns: " + missing.join(", "));
    const ids = new Set();
    const papers = rows.map((row, i) => {
      const label = "CSV record " + (i + 2);
      if (row.length !== header.length) throw new Error(label + ": column count does not match the header.");
      const v = Object.fromEntries(header.map((k, j) => [k, row[j]]));
      const year = Number(v.Year.trim()), id = v["No."].trim();
      if (!Number.isInteger(year) || year < 1000 || year > 9999) throw new Error(label + ": invalid publication year.");
      if (!id || ids.has(id)) throw new Error(label + ": missing or duplicate No.");
      ids.add(id);
      const invalid = columns.filter(k => !["", "0", "1"].includes(v[k].trim()));
      if (invalid.length) throw new Error(label + ": expected 1, 0 or blank for " + invalid.join(", "));
      return {id, venue: v.Venues.trim(), year, title: v.title, doi: v.doi, abstract: v.abstract, elements: columns.filter(k => v[k].trim() === "1").map(k => k.split(" ")[0])};
    });
    if (!papers.length) throw new Error("No paper records found.");
    return {papers, elements: columns.map(k => ({id:k.split(" ")[0], name:k.slice(k.indexOf(" ")+1)}))};
  }

  const $ = id => document.getElementById(id);
  let loaded = false;
  function error(message) {
    $("data-status-title").textContent = "Paper library could not load";
    $("data-status-message").textContent = message;
    $("data-actions").hidden = false;
  }
  function start(text) {
    if (loaded) return;
    window.ATLAS_DATA = parseAtlas(text);
    const script = document.createElement("script");
    script.src = "app.js?v=ABCDE-2";
    // Reveal before app.js executes so its initial layout and diagrams have dimensions.
    $("main").hidden = false;
    $("atlas-footer").hidden = false;
    $("data-status").hidden = true;
    loaded = true;
    script.onerror = () => {
      $("main").hidden = true;
      $("atlas-footer").hidden = true;
      $("data-status").hidden = false;
      error("Unable to load app.js. Make sure all website files are in the same folder.");
    };
    document.head.appendChild(script);
  }
  async function loadCurrentCSV() {
    if (loaded) return;
    if (location.protocol === "file:") {
      error("Direct file mode cannot automatically read a neighbouring CSV. Use the local server for automatic updates, or select the CSV below.");
      return;
    }
    $("data-status-title").textContent = "Loading paper library…";
    $("data-status-message").textContent = "Reading the current papers.csv file.";
    $("data-actions").hidden = true;
    try {
      const response = await fetch("papers.csv", { cache: "no-store" });
      if (!response.ok) throw new Error("papers.csv returned HTTP " + response.status + ".");
      start(await response.text());
    } catch (e) { error(e.message || "Cannot read papers.csv."); }
  }
  $("csv-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try { start(await file.text()); } catch (e) { error(e.message); }
  });
  $("retry-data").addEventListener("click", loadCurrentCSV);
  loadCurrentCSV();
})();
