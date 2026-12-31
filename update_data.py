#!/usr/bin/env python3
"""Regenerate Atlas data.js from a paper-level CSV (Python 3, no packages)."""
from pathlib import Path
import csv
import json
import argparse

ROOT = Path(__file__).resolve().parent
EXPECTED = [
    "D1.1 Timesteps", "D1.2 Real-time Data Updates", "D1.3 Trajectory",
    "D2.1 Visual Consistency", "D2.2 Animated Transitions", "D2.3 Schema Transformation",
    "D3.1 Camera Animation", "D3.2 Animated Close-ups", "D3.3 Animated Zoom",
    "D4.1 Feature Emphasis", "D4.2 Character Direction", "D4.3 Animation-based Guidance",
    "D5.1 Visual Onboarding", "D5.2 Hierarchical Revelation", "D5.3 Animated Grouping",
]
META = ["No.", "Venues", "Year", "title", "doi", "abstract"]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv_path", nargs="?", default=ROOT / "papers.csv", type=Path)
    args = parser.parse_args()
    papers = []
    ids = set()
    with args.csv_path.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        missing = set(META + EXPECTED) - set(reader.fieldnames or [])
        if missing:
            raise SystemExit("Missing column(s): " + ", ".join(sorted(missing)))
        for line, row in enumerate(reader, 2):
            try:
                year = int(row["Year"])
            except (TypeError, ValueError):
                raise SystemExit(f"Line {line}: invalid publication year.")
            if not row["No."] or row["No."] in ids:
                raise SystemExit(f"Line {line}: missing or duplicate No.")
            ids.add(row["No."])
            invalid = [key for key in EXPECTED if row[key] not in ("1", "", "0")]
            if invalid:
                raise SystemExit(f"Line {line}: expected 1, 0 or blank for {invalid}")
            papers.append({
                "id": row["No."], "venue": row["Venues"], "year": year,
                "title": row["title"], "doi": row["doi"], "abstract": row["abstract"],
                "elements": [key.split(" ", 1)[0] for key in EXPECTED if row[key] == "1"],
            })
    if not papers:
        raise SystemExit("No paper records found.")
    payload = {
        "elements": [dict(id=key.split(" ",1)[0], name=key.split(" ",1)[1]) for key in EXPECTED],
        "papers": papers,
    }
    target = ROOT / "data.js"
    target.write_text("window.ATLAS_DATA = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"Updated {target.name}: {len(papers)} papers, {len(EXPECTED)} elements.")
if __name__ == "__main__":
    main()
