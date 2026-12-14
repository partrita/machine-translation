#!/usr/bin/env python3
"""Keep the mdBook bookshelf build under GitHub's 100 MB per-file limit.

`mdbook-bookshelf` composes one site-wide search index from every book and then
writes that same ~200 MB payload into every book directory as
`bookshelf-searchindex.js` (plus a root `searchindex.js`). GitHub rejects any
single file larger than 100 MB, so the gh-pages push fails.

Each book already has its own small `searchindex-<hash>.js`. The bookshelf
runtime normally overrides mdBook's per-book index path with the composed one,
so this script restores the per-book path and drops the oversized copies.
"""

import pathlib
import sys

LIMIT = 100 * 1024 * 1024


def main(dest: pathlib.Path) -> int:
    if not dest.is_dir():
        print(f"error: build directory not found: {dest}", file=sys.stderr)
        return 1

    # The generated runtime sets window.path_to_searchindex_js to the composed
    # index. Replace it with a no-op so mdBook's own per-book index stays in use.
    marker = "window.path_to_searchindex_js = metadata.searchIndexTarget;"
    neutralized = 0
    for js in dest.rglob("documentation-search.js"):
        text = js.read_text(encoding="utf-8", errors="ignore")
        if marker in text:
            js.write_text(
                "// Per-book mdBook search is used; the bookshelf-wide index is pruned.\n",
                encoding="utf-8",
            )
            neutralized += 1

    # Remove the composed site-wide payloads (per-book searchindex-<hash>.js stay).
    removed = 0
    for name in ("bookshelf-searchindex.js", "searchindex.js"):
        for path in dest.rglob(name):
            path.unlink()
            removed += 1

    oversized = sorted(
        (
            (path.stat().st_size, path)
            for path in dest.rglob("*")
            if path.is_file() and path.stat().st_size > LIMIT
        ),
        reverse=True,
    )
    print(f"neutralized {neutralized} bookshelf search runtime overrides")
    print(f"removed {removed} composed search index files")
    if oversized:
        for size, path in oversized[:20]:
            print(f"OVERSIZED {size / 1e6:.2f} MB {path}", file=sys.stderr)
        print("error: files still exceed the 100 MB GitHub limit", file=sys.stderr)
        return 1
    print("OK: no generated file exceeds 100 MB")
    return 0


if __name__ == "__main__":
    root = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path("book")
    raise SystemExit(main(root))
