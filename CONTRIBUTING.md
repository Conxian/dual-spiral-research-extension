# Contributing

## The one rule

If you use someone's idea, name them. If you use a number, say where it came
from or say that you chose it.

## Where to make a change

| Kind of change | Where |
| --- | --- |
| Fix a citation, licence statement, or attribution error | Any file, in place. Record it in `CHANGES.md`. |
| Disagree with an upstream result or find a defect | `extension/`, plus `extension/UPSTREAM_REPORT.md`. Do not edit `upstream/`. |
| Improve the verification harness | `extension/verification/` |
| Change a Conxian use policy | `docs/CONXIAN_APPLICABILITY.md`, with a reason |

## Do not edit `upstream/`

That tree is a byte-for-byte copy of an external project at a pinned commit.
Editing it destroys the provenance claim in `PROVENANCE.md` §2 and makes every
figure in `extension/FINDINGS_2026-12-20.md` unreproducible.

To move to a newer upstream commit, follow `PROVENANCE.md` §1, record the new
commit in `upstream/UPSTREAM_COMMIT`, re-run the verification harness, and add a
`CHANGES.md` entry stating whether any conclusion changed.

## Adding a reference

1. Confirm author, title, venue, volume, pages and year against Crossref or the
   publisher. Record the DOI where one exists.
2. Add it to `docs/REFERENCES.md` with its verification status.
3. If it supports a specific engine term, add the row to
   `docs/TRACEABILITY.md` and classify it: derived, inspired, or assumed.
4. Never cite a work for a coefficient it does not contain. "Inspired by" and
   "taken from" are different claims.

## Adding a coefficient

Classify it in `docs/TRACEABILITY.md` before merging. If it is a modelling
choice, say so. If you calibrated it, say against what data, with what
procedure, and what the residuals were.

## Prohibited

- Adjusting a constant so a scenario produces a preferred regime. That is the
  retrospective fitting `upstream/research/PROGRAM_SPEC.md` lists as out of
  scope.
- Describing this repository, or the upstream project, as validated,
  peer-reviewed, or endorsed.
- Adding third-party datasets. Use the ingestion scripts; keep data out of git.
- Committing credentials, private data, or restricted records.

## Commits

Conventional commits. One logical change per commit. Reference the issue.
