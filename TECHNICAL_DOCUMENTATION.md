# Technical documentation

## Legacy audit

The original repository was audited at commit
[`241c598db57172a3ad102880901b6c6ad601c725`](https://github.com/iregm02-byte/vocal-coach/tree/241c598db57172a3ad102880901b6c6ad601c725).
Its three historical commits add a short README, `streamlit_app.py` and
`requirements.txt`. The tree contains no separate data files, media, vendored
libraries, or license file. The dependency manifest declares unpinned
`streamlit`. Python's `random` is part of the standard library. The source embeds
its styling and content directly. The three original files are preserved
byte-for-byte in `legacy/` and remain available at their historical paths in Git.

The app presents an English Streamlit form for goal, range and duration.
`ROUTINES` is a nested dictionary with five goals, four ranges, and six strings
per goal/range pair (120 entries including overlapping variants).
`generate_routine` calls `random.sample` for three, four or five distinct entries
from the chosen bucket. The resulting order is random. `allocate_minutes` splits
whole minutes by quotient and gives the remainder to the first steps. The
result page lists the exercise names and allocations, a range-specific tip,
and one random general tip. The original source reports its Code in Place
origin. Its checked-in files establish no further institutional endorsement or
empirical findings.

## Exercise library

The migration groups the legacy strings by exercise family and revises the
instructions and tips. Library difficulty is described using stages 0–1
(gentle), 2–3 (moderate) and 4 (focused). These are editorial descriptions of
the activity demands. The experience setting adjusts how the exercise is
approached and which pattern is used.

| Category | Entries | Source material |
| --- | --- | --- |
| Breathing | Release & posture, Quiet inhalation, Steady S, Gentle F, Breath into speech | Full Warm-Up release and posture, plus inhalation, S/F and spoken-phrase variants |
| Resonance | Gentle humming, M slides, NG glide, Hum into a vowel | Humming, M slides, NG sirens and light-vowel variants |
| High notes | Lip trills, Soft sirens, Light interval glides, Easy descending notes | Lip trills, sirens, fifth-based slides and short descending patterns |
| Articulation | Tongue & jaw release, Spoken rhythm, Pitched TA–KA–PA, Clear lyric diction | Tongue stretches, speaking rhythm, syllable drills and lyric pronunciation |
| Full warm-up | Short song phrase | Short song-phrase variants |

The library has **17** unique entries. Seven have optional reference patterns.
Overlapping strings were merged into common activities. Larger octave slides,
fast upper-range drills and register-specific prompts were streamlined into
smaller intervals and gentler, consistent cues. Practice can include rest within
each timed window. Exercise descriptions make no efficacy claims.

## Personalization

The four inputs produce 5 × 4 × 3 × 3 = 180 valid settings. For each goal and
duration, a small sequence table provides distinct exercises. All sequences
start with release and posture before moving to goal-specific activities. Stage
order is nondecreasing. Full warm-ups introduce breath and voicing, adding a
short familiar musical phrase in longer plans. The 15-minute high-notes plan
uses a gentle descent after upward work.

| Minutes | Exercises | Seconds per exercise |
| --- | ---: | --- |
| 5 | 3 | 60, 120, 120 |
| 10 | 4 | 90, 150, 180, 180 |
| 15 | 5 | 120, 180, 180, 210, 210 |

Experience changes repetition guidance, note counts, intervals and beat
lengths (0.72, 0.58 and 0.48 seconds). Unpitched exercises use experience
guidance without a melody. Self-reported range sets a MIDI reference root
(48, 55, 60 or 53). It is a preference. Spoken and free-glide activities do
not impose pitches. Notes and instructions are derived from the same
deterministic plan each time a given settings set is submitted.

## Implementation

- React renders the three sections and the language state. TypeScript models the input domains and exercise records. Vite compiles the browser assets and CSS provides the responsive layout.
- Web Audio uses sine partials, short attack and exponential decay to approximate a piano-like tone. Pitch uses the equal-tempered formula `440 × 2^((MIDI − 69)/12)`. The semitone shift is clamped to −6 through +6. Visual note names and audio both use the same transposed pitch list. Switching exercises, navigating away or pressing Stop cancels playback. The app closes the audio context when leaving practice or replacing the routine.
- The timer uses a monotonic deadline based on `performance.now()`. A 100 ms callback updates the display without decrementing a counter. Pause and navigation retain elapsed time for the current exercise. Reset restores a full duration. Progress sums timed work across exercises. Expiry stops the current timer and users choose when to continue.
- The PDF module loads on demand. It draws localized text, note names at the plan's reference pitch, page numbers and a practice notice. Practice-room transposition applies to playback and its corresponding note display.
- All session data lives in browser memory. A page refresh resets it. There are no accounts, data stores, microphone permissions, user recordings, or external runtime services.

## File inventory

| Path | Contents |
| --- | --- |
| `src/main.tsx`, `src/copy.ts`, `src/styles.css` | Interface, bilingual labels and responsive layout |
| `src/exercises.ts`, `src/routine.ts` | Exercise resource, personalization and notation |
| `src/audio.ts`, `src/timer.ts`, `src/pdf.ts` | Synthesis, deadline timer and PDF output |
| `tests/routine.test.ts` | Data, algorithm, timer and PDF assertions |
| `legacy/` | Original Streamlit source, manifest and README |
| `index.html`, `tsconfig.json`, `vite.config.ts`, `package.json`, `package-lock.json`, `.gitignore` | Entry point, tooling and source-package exclusions |
| `wrangler.jsonc` | Cloudflare static asset configuration |
| `README.md`, `CHANGELOG.md`, `TECHNICAL_DOCUMENTATION.md`, `VALIDATION_REPORT.md` | Setup, release changes, implementation and evidence |
| `LICENSE`, `THIRD_PARTY_NOTICES.md`, `AI-NOTES.md` | Rights, upstream licenses and assisted development disclosure |
| `CITATION.cff`, `.zenodo.json`, `PUBLICATION_REVIEW.md` | Citation and deposit materials |
