# Change record

CC BY 4.0 requires that adaptations indicate the changes made. This file is
that indication. Every change to vendored material, and every substantive
change to the audit, is recorded here with a date and a reason.

## 2026-12-20 — initial import

**Upstream:** `botshelomokoka/dual-spiral-hypothesis` at
`616829ce6e8bb64170dbfefcafc1588bd0c3cd03c4b9aacda668a01a10f7ba0b`
(version 1.1.0).

### Changes to upstream material

**None.** All files under `upstream/` are byte-for-byte copies. No file was
edited, reformatted, renamed, or removed within the vendored paths.

### Additions

- `ATTRIBUTION.md`, `PROVENANCE.md`, `CHANGES.md`, `NOTICE`, `CITATION.cff`,
  `CONTRIBUTING.md`, `SECURITY.md`, `README.md`.
- `docs/REFERENCES.md` — bibliography with per-item verification status.
  Verified against Crossref on 2026-12-20: R1, R2, R3, R4, R9, R13.
  Not re-verified: R5–R8, R10–R12, and datasets D7–D9.
- `docs/TRACEABILITY.md` — classifies every engine term and coefficient as
  derived, inspired, or assumed. Conclusion: no term is calibrated.
- `docs/CONXIAN_APPLICABILITY.md` — scope of permitted use.
- `extension/FINDINGS_2026-12-20.md` — nine verification checks and the
  pre-verification sweep.
- `extension/UPSTREAM_REPORT.md` — defect report for the sensitivity routine.
- `extension/verification/run_verification.mjs`, `expected.json`.

### Removals

Bulk third-party datasets, build assets, and the interactive atlas. Enumerated
with reasons in `PROVENANCE.md` §4.

### Effect on conclusions

None. This import adds audit material only. It makes no new scientific claim
and does not alter any upstream result.

## 2026-12-20 — synthesis and org alignment

**Upstream commit now vendored:** unchanged (`616829c`).

### Changes to upstream material
None.

### Additions
- `docs/SYNTHESIS_2026-12-20.md` — re-read of the thesis. Records the
  two-register contradiction between the synthesis documents and the
  methodology documents, identifies what survives (the narrowed
  non-compensating-interaction claim plus the NVD/DTCC/LBNL evidence),
  recommends reframing from macro-history to operations research on
  verification pipelines, and lists eight research work packages with
  acceptance criteria.
- `docs/ORG_ALIGNMENT_2026-12-20.md` — code-level read of four Conxian
  repositories. Records six gateway defects (G1-G6), the nexus #858
  connection, the business claim-audit gate proposal, and a sequencing table.
  Includes issue text for the gateway instrumentation work, written without
  reference to Dual Spiral.

### Removals
None.

### Effect on conclusions
The engine-level findings are unchanged. Two new conclusions are added:

1. `conxian_verification_{requests,success,failure}_total` are never
   incremented in production; the only assignment in the repository is a test
   fixture at `cmd/gateway/tests/api_tests.rs:3061`. The three published
   counters are permanently zero while the test suite suggests otherwise.
2. `latency_tracker` is layered before the `/api/v1` and `/admin/v1` nests in
   `internal/api/src/routes.rs:697-726`, so request counting excludes the
   entire API surface.

Both are verification-by-reading, not inference. Neither changes any
statement about the upstream engine.

## Template for future entries

```
## YYYY-MM-DD — <short title>

**Upstream commit now vendored:** <sha> (was <sha>)

### Changes to upstream material
<file>: <what changed and why>

### Additions
<file>: <purpose>

### Removals
<file>: <reason>

### Effect on conclusions
<what a reader of the previous version must now believe differently>
```
