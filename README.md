# NarVis Animation Atlas — Local edition (direct CSV)

The atlas reads papers.csv directly over localhost. index.html contains only page markup; CSS, JavaScript and corpus data are separate files. If the CSV fails to load, the atlas reports the error rather than using stale embedded data. It includes 201 papers with standardized venue names, five dimensions, fifteen animation elements, and SVG icons. No npm, Node.js, or additional Python packages are needed.

## Quick start on Mac

1. Extract the entire ZIP, preserving its folder structure.
2. Double-click Start_Atlas.command (Python 3 is required).
3. The browser opens the local site automatically. Keep the Terminal window open while using the atlas.

If macOS blocks the launcher, open Terminal, type cd followed by a space, drag the extracted NarVis_Animation_Atlas folder into Terminal, press Enter, and run:

```bash
python3 serve.py
```

Alternatively, run python3 -m http.server 8000 and open http://localhost:8000/ .

## Updating the data

1. Rename your new CSV to papers.csv and replace the file in this folder.
2. Keep the original column names: No., Venues, Year, title, doi, abstract, and the 15 element columns (A1–E3). Element values must be 1, 0, or blank.
3. Refresh the local website (Command + R on Mac). The atlas reloads the CSV without an intermediate data.js file.
4. The paper list, venue filters, counts, charts, and trends are recalculated from the CSV.

If you open index.html directly (file://), browsers do not permit automatic access to the adjacent CSV. A file picker allows manual loading. Use localhost for automatic updates on every refresh.

## Files

- index.html, styles.css, app.js: the website and interactive charts.
- csv-loader.js: directly loads and validates the CSV.
- papers.csv: the 201-paper research corpus with standardized venues.
- Icons are embedded in app.js.
- Start_Atlas.command and serve.py: local launchers.

## Filtering and data interpretation

All selected taxonomy filters use AND logic. A paper may contain several elements. Annual shares use the number of corpus papers published that year as the denominator. Illustrative animations are schematic, not recordings extracted from the papers. DOI links require internet access; other features work offline.

## Element trends

The Trends page displays fifteen individual linear regressions grouped by narrative dimension. The default metric is each element's share of all corpus papers published that year; paper count is also available. Each nonempty year contributes one equally weighted observation. Dot size indicates that year's corpus size; the slope is in percentage points per year (share) or papers per year (count). R² is undefined for constant annual values. Fits describe this corpus, not statistical significance or predictions. Click a dot to see the associated papers.

## Element landscape totals

The Total column always includes all corpus years, even when Recent is selected. Share mode divides the number of papers coded with an element by the full corpus size; count mode shows the number of coded papers. Click Total to explore all matching papers.

## Major publication venues

The year-by-venue heatmap within Publication volume & venues uses the six venues in the reference figure: TVCG, VIS, EuroVis, CHI, InfoVis and VAST. Others groups all remaining venues. Each cell shows a paper count (not a percentage), uses the same count color scale across both year ranges, and opens the filtered Paper Library when selected. The chart follows the selected year range and is recalculated directly from papers.csv. Every paper is counted in exactly one row.

Publication volume and the venue heatmap form one chart with a shared year axis below the venue rows and a single horizontal scrollbar. The chart has a count axis with a zero baseline; the overall total in the header reflects the selected year range.

The home page Research across time chart uses the highest annual count in the full CSV as a fixed scale. Applying filters never rescales the bars; zero counts have zero bar height.
