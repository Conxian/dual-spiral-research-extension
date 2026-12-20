# Provenance

An artifact-level ledger. Every file here is either (a) vendored unchanged from
upstream, (b) written for this repository, or (c) deliberately excluded.

## 1. Upstream identity

| Field | Value |
| --- | --- |
| Repository | https://github.com/botshelomokoka/dual-spiral-hypothesis |
| Commit | `616829ce6e8bb64170dbfefcafc1588bd0c3cd03c4b9aacda668a01a10f7ba0b` |
| Commit date | 2026-12-20 |
| Commit subject | `feat(v1.1.0): upgrade to v1.1.0-expanded with research governance gates and engine enhancements` |
| Retrieved | 2026-12-20 |

Recorded in machine-readable form at `upstream/UPSTREAM_COMMIT`.

To re-derive this tree:

```bash
git clone https://github.com/botshelomokoka/dual-spiral-hypothesis.git
cd dual-spiral-hypothesis
git checkout 616829ce6e8bb64170dbfefcafc1588bd0c3cd03c4b9aacda668a01a10f7ba0b
git diff --stat 616829c -- . ':!data/*.json' ':!data/raw_*' ':!dist' ':!public' ':!visualization' ':!favicon.ico'
```

## 2. Vendored unchanged

Copied byte-for-byte. No edits, no reformatting, no renames.

| Path | Contents |
| --- | --- |
| `upstream/engine/` | `dual_spiral_engine.mjs` |
| `upstream/models/` | empirical test runner, failed-tests ledger, pilot results, stage-3 spec |
| `upstream/research/` | charter, programme spec, methodology, falsifiability, measurement register, pre-registration, data-source audit, cross-domain frontiers, critical challenges |
| `upstream/references/` | scoping bibliography |
| `upstream/submissions/` | outreach briefs |
| `upstream/benchmarks/` | NVD/KEV mini-benchmark |
| `upstream/data/` | `README.md`, `fetch_empirical_pilots.mjs`, `register_schema.csv` |
| `upstream/` (root) | `README.md`, `CHANGELOG.md`, `CHALLENGE.md`, `CITATION.cff`, `LICENSE-CODE`, `LICENSE-RESEARCH.md` |

Verification of non-modification: the vendored tree is a plain copy. Compare
against the upstream commit with the command in §1; `git diff` over the vendored
paths returns empty.

## 3. Written for this repository

| Path | Author | Purpose |
| --- | --- | --- |
| `README.md` | Conxian | Orientation, scope, status |
| `ATTRIBUTION.md` | Conxian | Credit for upstream, cited literature, data owners |
| `PROVENANCE.md` | Conxian | This ledger |
| `CHANGES.md` | Conxian | Change record required by CC BY 4.0 |
| `NOTICE` | Conxian | MIT notice preservation |
| `CITATION.cff` | Conxian | Citation metadata for the derivative |
| `CONTRIBUTING.md` | Conxian | Attribution rules for contributors |
| `SECURITY.md` | Conxian | Reporting and data-handling policy |
| `docs/REFERENCES.md` | Conxian | Verified bibliography |
| `docs/TRACEABILITY.md` | Conxian | Engine term → literature → coefficient class |
| `docs/CONXIAN_APPLICABILITY.md` | Conxian | What Conxian will and will not use |
| `extension/FINDINGS_2026-12-20.md` | Conxian | Verification results |
| `extension/UPSTREAM_REPORT.md` | Conxian | Defect report for upstream |
| `extension/verification/run_verification.mjs` | Conxian | Reproducible checks |
| `extension/verification/expected.json` | Conxian | Expected check output |

## 4. Deliberately excluded

### 4.1 Bulk third-party data

| Excluded | Size | Reason |
| --- | --- | --- |
| `data/raw_cisa_kev_catalog.json` | 1.9 MB | Public domain, but no need to redistribute; fetchable from CISA |
| `data/nvd_backlog_timeseries.json` | 37 KB | Derived from NIST feeds; regenerate via `fetch_empirical_pilots.mjs` |
| `data/arxiv_monthly_submissions.json`, `data/raw_arxiv_monthly_submissions.csv` | 72 KB | arXiv asserts no redistribution licence for its statistics; link-only |
| `data/openalex_retractions_timeseries.json` | 5 KB | CC0, but regenerate rather than pin |
| `data/planetary_earth_history.json` | 67 KB | CC BY 4.0 with per-source citation duties (Maddison, UN WPP); regenerate |

Rationale: the upstream project's own rules require that no dataset is imported
before its redistribution terms are checked
(`upstream/research/PROGRAM_SPEC.md` R-09) and that data be regenerable rather
than copied where terms are unclear (R-14). Vendoring the *ingestion script*
satisfies reproducibility without asserting redistribution rights that are not
ours to assert.

To regenerate:

```bash
node upstream/data/fetch_empirical_pilots.mjs
```

This requires network access to NIST, CISA, arXiv, OpenAlex and OWID. Check the
current terms at that time; terms change.

### 4.2 Build and presentation assets

`dist/`, `public/`, `visualization/`, `favicon.ico`, `server.js`, `package.json`
— excluded. They serve the upstream interactive atlas and add roughly 1 MB of
binary and generated content without contributing to the audit. They remain
available upstream.

### 4.3 Repository metadata

`.gitignore`, `.github/`, `data/community_challenges.json`,
`data/prospective_reconciliation_log.json` — upstream-specific operational
files, superseded here.

## 5. Integrity

| Check | Command | Expected |
| --- | --- | --- |
| Engine parses | `node --check upstream/engine/dual_spiral_engine.mjs` | no output |
| Verification harness | `node extension/verification/run_verification.mjs` | 9/9 pass |
| No bulk data | `find . -name '*.json' -size +100k` | empty |
| No secrets | `grep -rIn -E '(AKIA\|ghp_\|sk-[A-Za-z0-9]{20})' .` | empty |

Re-run all four after any change to `upstream/` or `extension/`.
