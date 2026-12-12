#!/usr/bin/env python3
"""Fail if any text file under the given handback folders names a box, temp or absolute local path.

Usage: python3 handback-paths.py handback/<step>/r1 [more folders]
Exit 0 and print "handback paths: 0 hits" when clean; exit 1 and list file:line:hit otherwise.
"""
import pathlib
import re
import sys

NAMED = re.compile(r"(file://|/workspace\b|/tmp\b|/home/|/cursor/|/Users/|/root/|/private/|/var/folders/|/mnt/|[A-Za-z]:\\)")
ABSOLUTE = re.compile(r"(?:^|[\s(\"'`=<\[])(/[A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)+)")
TEXT = {".md", ".txt", ".json", ".tsv", ".csv", ".log", ".html", ".mjs", ".js", ".ts", ".py", ".sh", ".yml", ".yaml"}


def hits(path):
    found = []
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    for number, line in enumerate(lines, 1):
        for match in NAMED.finditer(line):
            found.append((number, match.group(1)))
        for match in ABSOLUTE.finditer(line):
            found.append((number, match.group(1)))
    return found


def main(roots):
    total = 0
    for root in roots:
        for path in sorted(pathlib.Path(root).rglob("*")):
            if not path.is_file() or path.suffix.lower() not in TEXT:
                continue
            for number, hit in hits(path):
                total += 1
                print(f"{path}:{number}: {hit}")
    print(f"handback paths: {total} hits")
    return 0 if total == 0 else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or ["handback"]))
