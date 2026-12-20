# Security policy

## Scope

This repository contains research code and documentation. It has no runtime,
no network surface, and no production deployment. The relevant risks are
supply-chain and data-handling risks, not application vulnerabilities.

## Report

For anything in this repository, open a private security advisory on the
repository, or contact the Conxian maintainers through the channels listed in
the organisation profile. Do not open a public issue for a suspected secret
exposure.

For defects in the upstream project, report upstream at
https://github.com/botshelomokoka/dual-spiral-hypothesis/issues.

## Handling rules

1. **No credentials, ever.** Not in code, not in examples, not in test
   fixtures, not in commit messages.
2. **No third-party data.** `PROVENANCE.md` §4 explains why datasets are
   excluded. Do not add them. If a result needs data, extend
   `upstream/data/fetch_empirical_pilots.mjs` and document the terms.
3. **No personal data.** The empirical pilots use aggregate public series only.
   Do not introduce individual-level or identifying records.
4. **Stage explicit paths.** Do not `git add -A` in this repository or any
   Conxian repository. A committed `.openhands/` or editor cache file has
   previously exposed cloud key identifiers in this organisation.
5. **Pin dependencies by commit SHA.** The upstream project is pinned by commit,
   not by version string, because version strings drift — see
   `extension/FINDINGS_2026-12-20.md` §8.

## Supply chain

The verification harness imports only the vendored engine and Node built-ins.
There are no third-party npm dependencies. Keep it that way: this repository
must remain runnable offline, from a clean checkout, with no install step.

## Known limits

The audit in `extension/` establishes what the engine computes. It does not
establish that the engine's assumptions hold for any real system. Do not treat
a passing verification run as a safety or correctness assurance for any
Conxian service.
