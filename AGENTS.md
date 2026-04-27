# Repository Guidelines

## Project Structure & Module Organization
This repository is a small static web app with no build system.

- `index.html`: page shell and DOM entrypoint
- `styles.css`: all visual styling and animations
- `script.js`: app state, input handling, audio, particles, and fullscreen behavior
- `baby_keyboard_v2.html`: legacy single-file source kept for reference during refactors

Keep new code split by concern. Avoid moving logic back into inline `<script>` or `<style>` blocks.

## Build, Test, and Development Commands
No package manager or task runner is configured.

- `open index.html`
  Opens the app locally in the default browser on macOS.
- `python3 -m http.server 8000`
  Serves the repo over HTTP if the browser blocks some local-file behavior.
- `node --check script.js`
  Performs a syntax check on the JavaScript file.

For manual verification, test keyboard input, touch input, audio startup, fullscreen entry, and the top-right exit zone.

## Coding Style & Naming Conventions
Use plain HTML, CSS, and modern vanilla JavaScript.

- Indentation: 2 spaces in HTML/CSS, 2 spaces or consistent multi-line formatting in JS
- Naming: `camelCase` for functions/variables, `UPPER_SNAKE_CASE` for constants, kebab-case for file names
- Keep DOM selectors centralized rather than scattering `getElementById` calls
- Prefer small helper functions over large inline event handlers

No formatter or linter is configured here, so keep style consistent with the existing files.

## Testing Guidelines
There is no automated test suite yet. Treat syntax checks plus browser validation as the minimum bar.

- Run `node --check script.js` before submitting changes
- Re-test on desktop and touch devices or mobile emulation
- If you add tests later, place them in a `tests/` directory and name files `*.test.js`

## Commit & Pull Request Guidelines
This directory does not include local Git history, so no repository-specific commit convention can be derived here.

- Use short, imperative commit messages, for example: `Refactor input handling into helpers`
- Keep commits scoped to one logical change
- PRs should include a concise summary, risk notes, manual test steps, and screenshots/video for UI changes

## Security & Configuration Tips
This app intentionally intercepts keyboard, context menu, and fullscreen behavior. Review changes in those paths carefully. Avoid adding external dependencies unless they are necessary for offline-safe behavior.
