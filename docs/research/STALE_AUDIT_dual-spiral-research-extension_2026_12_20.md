# Stale-claim audit — dual-spiral-research-extension (session 15 of 16)

> **Date:** 2026-12-20 | **Commit:** `7ccc580` | **Method:** docs vs pinned upstream
> **Scope:** `README.md`, `CITATION.cff`, `PROVENANCE.md`, `extension/**`, `docs/**`
> **Excluded by design:** vendored `upstream/**` (unchanged by contract).

## Verdicts

| # | Claim | Source | Evidence | Verdict |
|:--|:---|:---|:---|:---|
| 1 | Upstream pinned at `616829c`, "v1.1.0" | README, PROVENANCE | Upstream has **no tags or releases**; `v1.1.0` is the commit's version label | Accurate (pin is intentional) |
| 2 | This repo `version: "0.1.0"`; upstream `1.1.0` | `CITATION.cff` | Consistent with README/PROVENANCE | Accurate |
| 3 | "9/9 checks pass against the pinned commit" | README | Harness at `extension/verification`; not re-run in this doc audit | Unverified here, plausible |
| 4 | Ecosystem version strings (`0.4.23`, `0.1.5`, `0.3.3`, `2.1.0`) | all docs | None found | Clean |

## Changes

No claim corrections were needed. This PR adds only this audit record.

## Note

Because upstream publishes no tags, cite the commit (`616829c`) rather than a tag. The
existing docs already pair the commit with the version label, so no change was made.

## Next session

`governance-provider` (the last repo in the plan).
