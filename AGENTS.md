# AGENTS.md

## Project

Static restaurant page built with Webpack. ES modules (`"type": "module"` in package.json).

## Commands

- `npm run dev` — start webpack-dev-server (hot reload)
- `npm run build` (or `npx webpack`) — one-off production build to `dist/`

## Key Files

- `src/index.js` — app entrypoint, imports CSS and calls `homeUI()`; wires up tab navigation via `switchTab()`
- `src/template.html` — HTML template (HtmlWebpackPlugin); contains nav buttons and `#content` render target
- `src/home-page.js` — Home tab (renders headline, paragraph, image)
- `src/menue.js` — Menu tab (renders item list)
- `src/contact.js` — Contact tab (renders phone/email)
- `webpack.config.js` — dev server watches `src/template.html` explicitly
- `dist/` — build output (gitignored, `clean: true` on build)

## Architecture

- **SPA with vanilla JS** — no framework. Each tab module exports a function that renders DOM into the `#content` div.
- **Navigation** — `switchTab()` in `index.js` attaches click listeners to nav buttons, clears `#content`, and calls the corresponding tab function.
- **CSS** — bundled via `style-loader` + `css-loader` (injected at runtime, no separate CSS file).
- **Images** — png/svg/jpg/jpeg/gif handled as `asset/resource` by webpack (import the image, use the returned path).

## Notes

- No tests, lint, or typecheck configured.
- `webpack.config.js` uses `import.meta.dirname` (requires Node 21+).
- `src/menue.js` is misspelled (should be "menu") — it's the real filename, don't "fix" it.
- `dist/` is gitignored and only exists after `npm run build`. The `clean: true` option wipes it each build.
- `home-page.js` exports `divContent` (a module-level `#content` querySelector). `index.js` imports it to clear content on tab switch. New tab modules should follow the same pattern as `menue.js`/`contact.js` and query `#content` internally.
