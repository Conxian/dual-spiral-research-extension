# AGENTS.md

## What this repository is

A derivative audit of the Dual-Spiral Hypothesis, not the original research. Read `ATTRIBUTION.md`
and `PROVENANCE.md` before citing anything here.

## Hard boundary

This is research, not a commercial capability. Do not describe its output as a Conxian product
feature, do not wire it into billing, and do not present it to prospects as evidence of delivery.
Commercial use requires the out-of-sample gate in `docs/CONXIAN_APPLICABILITY.md`.

## Commands

- Verify the harness: `node extension/verification/run_verification.mjs` (compares against
  `extension/verification/expected.json`).
- Findings: `extension/FINDINGS_2026-12-20.md`; traceability: `docs/TRACEABILITY.md`.

## Rules

- Never vendor an upstream change without updating `ATTRIBUTION.md`.
- Never delete a finding; supersede it with a dated note.
- Keep the upstream challenge (`upstream/CHALLENGE.md`) separate from our own claims.
