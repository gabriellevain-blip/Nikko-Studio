#!/usr/bin/env python3
"""Build a local manifest from a Mozilla Common Voice release.

This inventories the corpus; it does not train a voice or identify speakers.
"""
from __future__ import annotations
import argparse
import csv
import json
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--tsv", required=True, type=Path, help="Path to validated.tsv")
    parser.add_argument("--clips", required=True, type=Path, help="Path to the release clips/ directory")
    parser.add_argument("--output", default=Path("common_voice_manifest.jsonl"), type=Path)
    parser.add_argument("--language", default="unknown", help="Dataset language label, e.g. fr or ja")
    args = parser.parse_args()
    count = 0
    missing = 0
    with args.tsv.open("r", encoding="utf-8", newline="") as source, args.output.open("w", encoding="utf-8") as target:
        reader = csv.DictReader(source, delimiter="\t")
        for row in reader:
            rel = row.get("path", "")
            sentence = (row.get("sentence") or "").strip()
            if not rel or not sentence:
                continue
            audio = (args.clips / rel).resolve()
            if not audio.is_file():
                missing += 1
                continue
            target.write(json.dumps({"audio": str(audio), "text": sentence, "language": args.language}, ensure_ascii=False) + "\n")
            count += 1
    print(f"Manifest créé : {args.output}")
    print(f"Clips référencés : {count} ; fichiers manquants : {missing}")
    print("Aucun entraînement effectué. Ne cherchez pas à identifier les contributeurs.")

if __name__ == "__main__":
    main()
