# Publication review

## Candidate record

| Field | Candidate value |
| --- | --- |
| Title | The Vocal Warm-Up: Design and Development of an Interactive Digital Platform for Personalized Vocal Training and Music Education. |
| Creator | Irene García Martín |
| Affiliation | University of Zaragoza |
| ORCID | 0009-0000-4904-6665 |
| Resource | Software |
| Version | 1.1.0 |
| Languages | English and Spanish |

The candidate metadata is available in `CITATION.cff` and `.zenodo.json`.
Record the release date and assigned DOI only once the deposit process establishes them.
Confirm the rights, access setting and Zenodo license choice before publishing.
The rights reservation in `LICENSE` applies to original protected contributions
within the stated ownership scope. Dependencies keep their upstream licenses.
If Zenodo prompts for a license, review its compatibility with the reserved
rights and select an appropriate deposit configuration before proceeding.
The candidate deliberately omits an access decision and release date.

## Package the approved source

After review and release approval, run the following from the intended release
commit. Git's archive includes the tracked source, lockfile, materials and
legacy snapshot. Private files, dependencies installed locally, build output,
Git metadata and temporary test artifacts stay outside the package as long as
they remain untracked. The review screenshots are also excluded by Git archive attributes. The Git repository retains its full commit history.

```sh
git archive --format=zip --prefix=the-vocal-warm-up-1.1.0/ \
  --output=../the-vocal-warm-up-1.1.0.zip HEAD
unzip -l ../the-vocal-warm-up-1.1.0.zip
```

Create a Zenodo software draft, attach the reviewed source archive and confirm
the metadata and file list. Record the repository and version-specific source
location in the published record. A DOI and publication date can then be added
to the corresponding citation metadata using the values supplied by Zenodo.

## Evidence for the technical and pedagogical report

- Document provenance with the legacy commit, the original `ROUTINES` and its random sampling, and the reviewed release commit.
- Describe the design rationale as a progression from physical preparation and breath to more focused vocal or articulation work. Include one concrete sequence and two variants showing how duration, experience or pitch preference change the plan.
- Document the intended instructional role of the optional reference pitches, the practice timer, the bilingual descriptions and the downloadable practice plan.
- Describe potential uses in a music-education lesson, in guided exploration of routines or as a teacher-assigned warm-up. These are proposed uses.
- Report validation using the executed checks in `VALIDATION_REPORT.md`. These checks address technical behavior. The appropriateness of individual exercises and pedagogical value need expert review and empirical study before claims about learning or efficacy.
- Credit Irene García Martín as the software author and describe the use of AI-assisted programming from `AI-NOTES.md`. Describe Code in Place as the origin of the original project.

For example, the 5-minute high-notes plan allocates 1:00 to release and posture,
2:00 to lip trills and 2:00 to soft sirens. Its beginner trill reference with a
middle preference is G3–A3–G3. An advanced user with the same preference hears
a nine-note rise and fall at a faster pace. Changing the preference to low
moves the same offsets to a C3 root. The 15-minute plan adds interval glides
and a gentle descent after the sirens.
