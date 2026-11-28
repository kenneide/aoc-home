# Website maintenance

Follow the sibling design system at `../aoc-design-system`. Read its `AGENTS.md`, `design/README.md`, `design/PROVENANCE.md` and `design/tokens.json` before visual changes. Remote source: https://github.com/kenneide/aoc-design-system.

Use its semantic light/dark roles, shared motion and unchanged eight-color spectrum artwork. `theme.js` is copied from that repo; keep behavior aligned with its implementation and tests. See README.md for provenance and update steps.

Edit `scripts/build.py` for shared page markup; homepage and CV HTML are generated. Run `npm run build` to rebuild and check links, CV and PDF. Inspect desktop/mobile, keyboard toggle, saved preference and reduced motion after interaction changes. Publishing is a push to `main` followed by successful `.github/workflows/pages.yml` deployment. Preserve public content and the asset allowlist.

## Extending Wiskunde practice

- Add a section to `practice_sections` in `scripts/build.py` with a Dutch route slug, Dutch and English titles and descriptions, and its browser entry module. The registry generates the landing-page card and section route. Reuse `wiskunde/page.html` and `practice.css`. Use the optional template slots for section-specific markup, such as the linear graph, and include new browser modules in the explicit publish allowlist and `scripts/check.py`.
- Keep questions and worked solutions separate from the UI. Use `algebra-bank.mjs` for editable, finite exercises and `lesson.mjs` plus `stories.mjs` for generated linear exercises. Give each fixed exercise a stable ID, one shared mathematical representation, and Dutch and English prompts and explanations. Keep units and original-expression restrictions with each applicable answer.
- Reuse `language.mjs` for the locale switch and `render-math.mjs` for fractions and powers. Follow the linear page's topic selector, one-question layout and reveal controls. Keep the current exercise when switching languages. For persisted section state, use a section-specific versioned storage key and handle missing or stale data.
- Run `npm run build`, `node scripts/test-wiskunde.mjs` and `node scripts/test-algebra.mjs`. Update bank coverage assertions when deliberately changing topic or group totals. Check both locales, keyboard controls, and long solutions at phone widths.
- Write pupil-facing copy for readers around age 13 in both languages. Use proper maths terms and explain them in short, concrete steps. Choose familiar, age-appropriate word-problem settings and keep the tone calm and encouraging.
- Reuse `share.mjs` for question links. Fixed exercises use their stable IDs as the `q` parameter. Generated linear exercises use the versioned input format in `linear-link.mjs`. Keep existing link versions readable and validate incoming parameters before rendering.
