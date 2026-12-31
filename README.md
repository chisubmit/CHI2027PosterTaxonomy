# NarVis Animation Atlas — Local edition (direct CSV)

The atlas reads papers.csv directly. It includes 195 papers with standardized venue names, five dimensions, fifteen animation elements, and SVG icons. No npm, Node.js, or additional Python packages are needed.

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
2. Keep the original column names: No., Venues, Year, title, doi, abstract, and the 15 element columns. Element values must be 1, 0, or blank.
3. Refresh the local website (Command + R on Mac). The atlas reloads the CSV without an intermediate data.js file.
4. The paper list, venue filters, counts, charts, and trends are recalculated from the CSV.

If you open index.html directly (file://), browsers do not permit automatic access to the adjacent CSV. A file picker allows manual loading. Use localhost for automatic updates on every refresh.

## Files

- index.html, styles.css, app.js: the website and interactive charts.
- csv-loader.js: directly loads and validates the CSV.
- papers.csv: the 195-paper research corpus with standardized venues.
- icons/: 15 individual SVG icons and an overview.
- Start_Atlas.command and serve.py: local launchers.

## Filtering and data interpretation

All selected taxonomy filters use AND logic. A paper may contain several elements. Annual shares use the number of corpus papers published that year as the denominator. Illustrative animations are schematic, not recordings extracted from the papers. DOI links require internet access; other features work offline.

## Element trends

The Trends page displays fifteen individual linear regressions grouped by narrative dimension. The default metric is each element's share of all corpus papers published that year; paper count is also available. Each nonempty year contributes one equally weighted observation. Dot size indicates that year's corpus size; the slope is in percentage points per year (share) or papers per year (count). R² is undefined for constant annual values. Fits describe this corpus, not statistical significance or predictions. Click a dot to see the associated papers.
