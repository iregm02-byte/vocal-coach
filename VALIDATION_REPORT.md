# Validation report

## Environment and scope

Validation for v1.1.0 used Linux, Node.js 24.22.3, npm 11.19.1, Chromium 156
and the committed npm lockfile on 1 December 2026.

| Check | Observed result |
| --- | --- |
| `npm ci` | Clean lockfile installation completed. npm emitted a transitive `node-domexception` deprecation notice and install-script coverage notices for core-js, esbuild and workerd. |
| `npm audit` | Reported zero known vulnerabilities at the time of the check. |
| `npm run typecheck` | Passed for application, configuration and tests. |
| `npm test` | 11 passed, zero failed. Covers the 180 generated settings and 2,400 combinations of piano pattern, octave, starting pitch and tempo. |
| `npm run build` | Production assets compiled, including the third-party notices. |
| `npm run verify:deploy` | Wrangler accepted the static assets in dry-run mode and found no runtime bindings. |
| Wrangler local preview | Served the compiled page and static JavaScript/CSS assets locally. |
| Source comparison | All exercise records, base generation rules and the three legacy files match the v1.0.0 source. The library has 18 entries. |

## Automated tests

Tests cover exact durations and pedagogical order for base routines,
customized routine duration and duplication checks, localized library search
and difficulty filtering, melody ranges, tuning, transposition, timer
transitions, translation keys and PDF content. The original source has 18
exercise records. The earlier count of 17 was corrected after the catalogue test.

The regression test `tests/piano-localization.test.ts` renders the interactive
piano in English and Spanish. It verifies the displayed keyboard range,
440 Hz tuning label, white and black key labels, starting-note options and
pattern notes. English uses C, D, E, F, G, A, B and Spanish uses Do, Re, Mi,
Fa, Sol, La, Si.

## Chromium verification

The production build was exercised in Chromium. The Spanish workflow covered:

- Navigating all six sections, entering and leaving a category and opening an exercise from category results and a library-wide search.
- Accent-insensitive name search, combined difficulty filtering, an empty result, and audio playback and stop on an exercise card.
- Adding the exercise to the current routine, verifying its duration remains exactly 10 minutes, exporting the personalized PDF, removing the addition and generating a new five-minute routine.
- Timer start, pause and reset, timed progress, manual exercise completion and undo, previous and next, +6 semitone transposition, session finish and restart.
- Piano note playback and highlighting, La4 at 440 Hz, octave movement, changing the starting pitch and tempo, pattern audio, repeat and cancellation. The browser check instrumented oscillator starts while using the browser's real Web Audio implementation.
- Switching to English, visiting all six localized sections and downloading the English PDF. Text extraction verified the localized exports, including authorship and the added exercise in the Spanish plan.

A separate piano check switched from Spanish to English and back while
keeping the same starting note and selected pitch. The starting-note
selector and first pattern note changed from Re3 to D3 in English. The
frequency readout changed from `Re3 · 146,83 Hz` to `D3 · 146.83 Hz` and
returned to Spanish after switching back.

The six sections were checked at 1440 × 1000, 820 × 1180, 390 × 844 and
320 × 740. The checks confirmed no page-wide horizontal overflow and zero
violations in the selected axe WCAG 2.0 and 2.1 A/AA automated rules. Touch
input was emulated on the 390 px keyboard. The review images were inspected
visually. [Review captures](docs/review/)

## Coverage limits

Testing used Chromium on Linux and emulated mobile viewports. Physical mobile
devices, Safari, Firefox, screen readers and human listening assessment of
the synthesized timbre remain outside the executed checks. Accessibility
results apply to the automated rules used. PDFs are untagged. The publication
candidate has not been publicly deployed or deposited. The checks address
software behavior. Pedagogical value requires separate review and study.
