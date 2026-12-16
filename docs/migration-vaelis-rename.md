# Vaelis: Migration Guide for the Kōshi Rename

Kōshi has been renamed **Vaelis**, and the `kos-` prefix is now `vl-`. This is a rename only. Layout behavior, the cascade layer's contents and the rendered output are unchanged.

---

## 1. What changed

| Area | Before (Kōshi) | After (Vaelis) |
| :--- | :--- | :--- |
| Attributes | `kos-cols`, `kos-col-span`, `kos-row-span`, `kos-offset`, `kos-subgrid`, `kos-collapse`, `kos-ratio`, `kos-order`, `kos-grow`, `kos-debug` | `vl-cols`, `vl-col-span`, `vl-row-span`, `vl-offset`, `vl-subgrid`, `vl-collapse`, `vl-ratio`, `vl-order`, `vl-grow`, `vl-debug` |
| Classes | `.kos-grid`, `.kos-composition`, `.kos-container`, `.kos-flex-grid`, `.kos-sidebar-grid`, `.kos-masonry-grid`, `.kos-cq`, `.kos-gap-*` | `.vl-grid`, `.vl-composition`, `.vl-container`, `.vl-flex-grid`, `.vl-sidebar-grid`, `.vl-masonry-grid`, `.vl-cq`, `.vl-gap-*` |
| Custom properties | `--kos-gutter`, `--kos-cols`, `--kos-col-span`, `--kos-section-space`, ... | `--vl-gutter`, `--vl-cols`, `--vl-col-span`, `--vl-section-space`, ... |
| Cascade layer | `@layer kos-grid` | `@layer vl-grid` |
| Stylesheet | `koshi.css` | `vaelis.css` |
| Agent skill folder | `skills/koshi/` | `skills/vaelis/` |

---

## 2. Migrate a project

From the project root, review the matches first, then replace them:

```bash
# 1. See what would change
grep -rIn --exclude-dir=node_modules --exclude-dir=.git -E "\bkos-|koshi\.css" .

# 2. Replace the prefix and the file name (GNU sed; on macOS use `sed -i ''`)
grep -rIl --exclude-dir=node_modules --exclude-dir=.git -E "\bkos-|koshi\.css" . \
  | xargs sed -i -E 's/\bkos-/vl-/g; s/koshi\.css/vaelis.css/g'
```

The first substitution also covers `--kos-*` custom properties and `@layer kos-grid`, because `\b` matches between `-` and `k`.

Then:

1. Replace your copy of `koshi.css` with `vaelis.css` (download it from the documentation site or copy `src/styles/vaelis.css`).
2. Update the `<link rel="stylesheet">` or `@import` that pointed at `koshi.css`.
3. If you pinned the stylesheet by checksum, re-pin to the new file.
4. If you use the agent skill, install `skills/vaelis/` in place of `skills/koshi/`.

---

## 3. Things to check

- **Your own selectors:** search for any custom CSS that targets `[kos-...]` attribute selectors or `.kos-...` classes; the command above rewrites them, but review the diff.
- **Layer order:** if you declared `@layer kos-grid, ...` in your own layer order statement, it is now `@layer vl-grid, ...`.
- **Generated HTML:** templates or components that build attribute names dynamically (for example `` `kos-${name}` ``) are not matched by a plain search and may need a manual edit.
- **Older guides:** the [v0.1.0 to v0.2.0 migration guide](migration-v0.2.0.md) is historical and still uses the `kos-` names.
