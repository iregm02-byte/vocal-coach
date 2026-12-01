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

The library has **18** unique entries. Seven have optional reference patterns. The previous report counted 17. All 18 records from the v1.0.0 source are preserved in v1.1.0.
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

## Feature inventory

| Feature | Behavior in v1.1.0 |
| --- | --- |
| Routine Studio | Same rules and 180 generated configurations, phase labels and short purposes, expanded instructions, editable library additions and localized PDF |
| Practice Room | Timer with pause/reset, previous and next exercise, elapsed progress, manual completion and undo, optional reference player and ±6 semitones |
| Exercise Library | Five category cards, counts, case- and accent-insensitive search in the active language, difficulty filter, exercise detail, optional audio and routine addition |
| Interactive Piano | 24 visible piano keys in a horizontally scrollable region when needed, octave selection from 2–6, note and frequency display, eight melodic patterns, selectable starting pitch, five tempi and repeat |
| User Guide and About | Localized operating instructions and project author, version, technology and limitations |

## Routine phases and library additions

Phase labels describe preparation, vocal activation, technical development
and musical integration. The Studio only shows phases represented in the
current sequence. Preparation includes body, breath and release work.
Activation introduces gentle voicing. Technical development focuses on a
specific skill and integration uses the short song phrase.

The deterministic generator and its allocation table remain the starting
point. A library addition is explicit and appears once. A customized plan
orders the combined steps by phase and editorial stage and apportions the
same total seconds evenly, assigning the remainder to the first steps. The
Studio explains the change and offers removal from the expanded exercise.
Removing all additions restores the generated sequence and allocations.
Generating a routine clears additions. Changing the active plan resets the
practice session. The PDF reflects the plan shown in the Studio.

## Implementation

- React renders four main workspace sections and two informational sections. TypeScript models the input domains and exercise records. Vite compiles the browser assets and CSS provides the responsive layout.
- The piano, library and practice room share one Web Audio synthesis implementation. One oscillator per note uses a periodic wave, short attack and exponential decay. Pitch is equal-tempered at A4 = 440 Hz. The keyboard displays two consecutive octaves starting at octave 2 through 6 and uses fixed-do note labels in both languages. Piano patterns offer 60, 80, 100, 120 and 144 BPM. Their pitch classes follow the selected starting octave. Descending patterns may play notes below the visible keyboard.
- A player schedules one cycle at a time for repetition. Starting a new note or pattern cancels the previous one. Stop cancels scheduled notes and visual indicators, and closing a view releases its audio context. Practice transposition applies the same bounded shift to visual and audible notes. Library preview uses the beginner pattern at the unspecified-range reference pitch. Adding the exercise to a routine recalculates its pattern using that routine's settings.
- The practice timer uses a monotonic deadline based on `performance.now()`. Pause and navigation retain elapsed time for the current exercise. The progress indicator sums timed work across exercises. Manual completion is a separate reversible marker and pauses the current timer without filling its time allocation. Timer expiry stops the current timer. Users choose when to continue.
- The PDF module loads on demand. It draws localized instructions, reference note names and durations, page numbers and a practice notice. Practice-room transposition applies to playback and its corresponding note display.
- All session data lives in browser memory. A page refresh resets it. There are no accounts, data stores, microphone permissions, user recordings, or external runtime services.

## File inventory

| Path | Contents |
| --- | --- |
| `src/main.tsx`, `src/copy.ts`, `src/styles.css` | Main navigation, studio, practice and design |
| `src/Library.tsx`, `src/Piano.tsx`, `src/Info.tsx` | Library, piano and information views |
| `src/exercises.ts`, `src/routine.ts`, `src/library.ts`, `src/phases.ts` | Exercise resource, generation, search and sequence presentation |
| `src/controls.tsx`, `src/audio.ts`, `src/piano.ts` | Shared controls and playback, piano tuning, keyboard and patterns |
| `src/timer.ts`, `src/pdf.ts` | Deadline timer and PDF output |
| `tests/routine.test.ts`, `tests/iteration.test.ts` | Base and new model assertions |
| `legacy/` | Original Streamlit source, manifest and README |
| `index.html`, `tsconfig.json`, `vite.config.ts`, `package.json`, `package-lock.json`, `.gitignore`, `.gitattributes` | Entry point, tooling and source-package exclusions |
| `wrangler.jsonc` | Cloudflare static asset configuration |
| `README.md`, `CHANGELOG.md`, `TECHNICAL_DOCUMENTATION.md`, `VALIDATION_REPORT.md` | Setup, release changes, implementation and evidence |
| `LICENSE`, `THIRD_PARTY_NOTICES.md`, `AI-NOTES.md` | Rights, upstream licenses and assisted development disclosure |
| `CITATION.cff`, `.zenodo.json`, `PUBLICATION_REVIEW.md` | Citation and deposit materials |
| `docs/review/` | Screenshots for development review |
