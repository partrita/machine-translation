#!/usr/bin/env python3
"""Split the oversized Wheel of Time chapter into smaller Quarto chapters for CI.

The combined Korean translation lives in a single ~31 MB QMD file. Pandoc needs
roughly 9 GB of RAM to render it, which exceeds the ~7 GB available on
GitHub-hosted runners. This script is used only by CI: it writes N smaller part
files and rewrites _quarto.yml to reference them instead of the original file.
The original index.qmd is left untouched in the repository.
"""

from __future__ import annotations

import argparse
import re
from pathlib import Path

# The combined file mixes heading styles across the different books:
#   "# 제1장", "## 프롤로그", "**37장**", "**CHAPTER 38**" ...
MARKER = re.compile(r"^(?:#{1,6}\s|\*\*(?:CHAPTER\s+\d+|\d+장|프롤로그|에필로그))")


def _frontmatter(lines: list[str]) -> tuple[list[str], list[str]]:
    if lines and lines[0].strip() == "---":
        close = next(i for i, line in enumerate(lines[1:], 1) if line.strip() == "---")
        return lines[: close + 1], lines[close + 1 :]
    return [], lines


def split(source: Path, config: Path, parts: int) -> list[Path]:
    text = source.read_text(encoding="utf-8")
    front, body = _frontmatter(text.splitlines(keepends=True))
    marks = [i for i, line in enumerate(body) if MARKER.match(line)]
    if len(marks) < parts:
        raise SystemExit(f"only {len(marks)} chapter markers found in {source}, need {parts}")

    # Group chapter headings into ``parts`` groups of roughly equal byte size.
    total = sum(len(line.encode("utf-8")) for line in body)
    target = total / parts
    boundaries: list[int] = [0]
    running = 0
    for idx, pos in enumerate(marks[1:], start=1):
        chunk = sum(len(line.encode("utf-8")) for line in body[marks[idx - 1] : pos])
        running += chunk
        if running >= target * len(boundaries) and len(boundaries) < parts:
            boundaries.append(pos)
    boundaries.append(len(body))

    # Make sure every part starts at a chapter heading.
    boundaries = [0] + [b for b in boundaries[1:-1] if b in marks] + [len(body)]
    while len(boundaries) - 1 < parts:
        # Not enough balanced boundaries: fall back to evenly spaced headings.
        step = len(marks) // parts
        boundaries = [0] + [marks[i * step] for i in range(1, parts)] + [len(body)]
        break

    out: list[Path] = []
    for n in range(parts):
        start, end = boundaries[n], boundaries[n + 1]
        part_front = [
            "---\n",
            'title: "시간의 수레바퀴 합본 (%d/%d)"\n' % (n + 1, parts),
            'author: "Robert Jordan, Brandon Sanderson"\n',
            "lang: ko\n",
            "---\n",
            "\n",
            "# 시간의 수레바퀴 (第%d부)\n" % (n + 1),
            "\n",
        ]
        content = part_front + body[start:end]
        path = source.with_name("ci-part-%02d.qmd" % (n + 1))
        path.write_text("".join(content), encoding="utf-8")
        out.append(path)

    # Point the book config at the generated parts.
    cfg = config.read_text(encoding="utf-8").splitlines(keepends=True)
    changed = False
    new_cfg: list[str] = []
    for line in cfg:
        if "wheel-of-time/index.qmd" in line:
            indent = line[: len(line) - len(line.lstrip())]
            for path in out:
                new_cfg.append(f"{indent}- {path.relative_to(config.parent)}\n")
            changed = True
        else:
            new_cfg.append(line)
    if not changed:
        raise SystemExit(f"wheel-of-time chapter not found in {config}")
    config.write_text("".join(new_cfg), encoding="utf-8")
    return out


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, default=Path("mybook/wheel-of-time/index.qmd"))
    parser.add_argument("--config", type=Path, default=Path("mybook/_quarto.yml"))
    parser.add_argument("--parts", type=int, default=8)
    args = parser.parse_args()
    parts = split(args.source, args.config, args.parts)
    for path in parts:
        print(f"{path}: {path.stat().st_size / 1024 / 1024:.1f} MiB")


if __name__ == "__main__":
    main()
