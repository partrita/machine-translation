# Critical Constraints for Agents

## Project Overview
- **Purpose**: Document translation and publication as an mdBook-based Web Book.
- **Source Root**: `mybook/` (mdBook `src` configured in `book.toml`).
- **Configuration**: `book.toml` at repository root (book metadata, build/output options).
- **Table of Contents**: `mybook/SUMMARY.md` (parts as `# 헤딩`, chapters as markdown links).
- **Environment**: mdBook 0.5.4+ installed via cargo / `peaceiris/actions-mdbook`. No pixi, R, Python, or Jupyter dependency remains.

## Key Commands
- **Preview (Live Server)**: `mdbook serve` (serves at `http://localhost:3000`).
- **Build / Render**: `time mdbook build` (output: `book/`; currently ~4~13 seconds for all chapters).
- **Deploy**: push to `main` → `.github/workflows/publish.yml` builds and publishes `book/` to `gh-pages`.

## Conventions & Rules for AI Agents
1. **Table of Contents**: When adding new chapters or documents, add the file under `mybook/` and update `mybook/SUMMARY.md` under the appropriate `# 파트` heading.
2. **Content Files**: Place source content (`.md`) inside `mybook/`. Keep the one-file-per-chapter layout: `<topic>/index.md`.
3. **Single-page chapters**: Generate each translated chapter as one giant single-page `.md` file.
4. **Keep Quarto syntax out**: Do not introduce `.qmd`, Quarto callout fenced divs (`::: {.callout-*}`), Quarto cross-references (`@fig-`, `@tbl-`, `@sec-`), or `#|` cell options. Use plain markdown labels: `**[참고] ...` blockquotes, "그림 N"/"표 N" text, and section titles.
5. **Math**: Use `$...$`/`$$...$$` or `\(...\)`/`\[...\]` (MathJax is enabled in `book.toml`).
6. **Assets**: Keep image/data paths relative to the chapter directory (do not move existing assets).
7. **Validation**: Run `mdbook build` to verify builds before finalizing document edits.
8. **Search index**: The largest chapters are excluded from search indexing in `book.toml` to keep `searchindex-*.js` below GitHub's 100 MB file limit. Do not delete those entries without checking the generated index size.
9. **Print output**: Disabled (`[output.html.print] enable = false`) because a full print page would exceed GitHub's file size limit.
