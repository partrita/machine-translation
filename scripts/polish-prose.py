#!/usr/bin/env python3
"""Conservative, auditable first-pass prose polishing for mybook/**/index.md.

Applies only high-confidence rules to narrative prose, leaving code fences,
front matter, math, inline code, tables, headings, and blockquotes untouched.
Run with --dry-run to preview without writing.
"""
import argparse
import glob
import os
import re
import sys

FENCE = re.compile(r'^\s*(`{3,}|~{3,})')
TOKEN = re.compile(r'(`[^`]*`|\$[^$\n]*\$|\\\([^)]*\\\)|\\\[[^\]]*\\\])')
# C-11: comma directly after a connective ending in narrative prose
CONNECTIVE_COMMA = re.compile(r'(?<=[가-힣])(고|며|지만|면서|아서|어서|으나|어도|므로),(?=\s|[가-힣])')
# A-17: mechanical plural after a quantifier ("많은 문제들", "여러 연구자들이")
QUANT_PLURAL = re.compile(
    r'(?P<q>많은|수많은|여러|모든|대부분의|다수의|수십 개의|수백 개의|수천 개의)\s+'
    r'(?P<w>[가-힣]{2,})들(?P<p>이|가|은|는|을|를|의|에|와|과|로|도|만)?(?=[\s.,;:!?)\]])'
)
# H-1 / D-1: paragraph-initial additive or summary connectors
PARA_CONNECTIVE = re.compile(r'^(?:또한|게다가|더욱이|나아가|아울러|결론적으로|요약하면|정리하면)\s+')
HANGUL = re.compile(r'[가-힣]')


def has_batchim(ch: str) -> bool:
    cp = ord(ch)
    return 0xAC00 <= cp <= 0xD7A3 and (cp - 0xAC00) % 28 != 0


def is_prose_line(line: str) -> bool:
    s = line.lstrip()
    if not s:
        return False
    if s.startswith(('#', '>', '|', '![', '```', '~~~', '---', '***', '___', '^', ':')):
        return False
    if re.match(r'^\[[^\]]+\]:', s):  # markdown link definition
        return False
    if not HANGUL.search(s):
        return False
    return True


def polish_plural(m: re.Match) -> str:
    word = m.group('w')
    p = m.group('p') or ''
    if p == '이':
        p = '이' if has_batchim(word[-1]) else '가'
    return f"{m.group('q')} {word}{p}"


def polish_segment(text: str) -> str:
    text = CONNECTIVE_COMMA.sub(r'\1', text)
    text = QUANT_PLURAL.sub(polish_plural, text)
    return text


def polish_line(line: str) -> str:
    if not is_prose_line(line):
        return line
    line = PARA_CONNECTIVE.sub('', line)
    out = []
    last = 0
    for m in TOKEN.finditer(line):
        out.append(polish_segment(line[last:m.start()]))
        out.append(m.group())
        last = m.end()
    out.append(polish_segment(line[last:]))
    return ''.join(out)


def polish_text(text: str):
    lines = text.splitlines(keepends=True)
    nl = '\n' if any(l.endswith('\n') for l in lines) else ''
    out = []
    infence = False
    fence_char = None
    front_matter = False
    stats = {'trailing_ws': 0, 'blank_runs': 0, 'dup_lines': 0,
             'connective_comma': 0, 'plural': 0, 'para_connective': 0}

    for idx, raw in enumerate(lines):
        # YAML front matter at very start of file
        if idx == 0 and raw.strip() == '---':
            front_matter = True
        if front_matter:
            out.append(raw)
            if idx > 0 and raw.strip() == '---':
                front_matter = False
            continue

        m = FENCE.match(raw)
        if m:
            if not infence:
                infence = True
                fence_char = m.group(1)[0]
            elif fence_char == m.group(1)[0]:
                infence = False
            out.append(raw.rstrip('\r\n'))
            continue

        if infence:
            out.append(raw.rstrip('\r\n'))
            continue

        body = raw.rstrip('\r\n')
        cleaned = body.rstrip(' \t')
        if cleaned != body:
            stats['trailing_ws'] += 1
            body = cleaned

        # Collapse blank-line runs to a single blank line
        if not body.strip():
            if out and not out[-1].strip():
                stats['blank_runs'] += 1
                continue
            out.append('')
            continue

        # Drop exact duplicate consecutive prose lines (translation glitches)
        stripped = body.lstrip()
        prev = out[-1].lstrip() if out else ''
        if (is_prose_line(body) and len(stripped) >= 20 and
                stripped == prev and HANGUL.search(stripped)):
            stats['dup_lines'] += 1
            continue

        new = polish_line(body)
        stats['connective_comma'] += len(CONNECTIVE_COMMA.findall(body)) - len(CONNECTIVE_COMMA.findall(new))
        stats['plural'] += len(QUANT_PLURAL.findall(body)) - len(QUANT_PLURAL.findall(new))
        stats['para_connective'] += len(PARA_CONNECTIVE.findall(body)) - len(PARA_CONNECTIVE.findall(new))
        out.append(new)

    return ''.join(l + nl for l in out), stats


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--file', help='limit to one file')
    ap.add_argument('--root', default='mybook')
    args = ap.parse_args()

    files = [args.file] if args.file else sorted(glob.glob(os.path.join(args.root, '**', 'index.md'), recursive=True))
    total = {'trailing_ws': 0, 'blank_runs': 0, 'dup_lines': 0,
             'connective_comma': 0, 'plural': 0, 'para_connective': 0}
    changed_files = 0
    for f in files:
        with open(f, encoding='utf-8') as fh:
            orig = fh.read()
        new, stats = polish_text(orig)
        if new != orig:
            changed_files += 1
            if not args.dry_run:
                with open(f, 'w', encoding='utf-8') as fh:
                    fh.write(new)
        for k in total:
            total[k] += stats[k]
        print(f'{f}: ws={stats["trailing_ws"]} blank={stats["blank_runs"]} '
              f'dup={stats["dup_lines"]} comma={stats["connective_comma"]} '
              f'plural={stats["plural"]} conn={stats["para_connective"]} '
              f'delta={len(new)-len(orig):+d}')
    print(f'TOTAL files={len(files)} changed={changed_files} {total}', file=sys.stderr)


if __name__ == '__main__':
    main()
