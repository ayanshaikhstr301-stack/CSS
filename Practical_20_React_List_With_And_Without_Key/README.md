# Practical No. 20 – React List with Key and Without Key

This folder includes both versions from the practical manual:
- `src/AppWithoutKey.js` – List rendered **without** `key` (shows a warning in the browser console).
- `src/AppWithKey.js` – List rendered **with** unique `key={student.id}` (no warning).
- `src/App.js` – Default recommended version (with `key`).

## Comparison
| Without Key | With Key |
|---|---|
| Warning in console | No warning |
| Poor performance | Better performance |
| Not recommended | Recommended |
| React confused during updates | React tracks items correctly |
