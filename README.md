# Dual-Spiral Research Extension

An audit of the [Dual-Spiral Hypothesis](https://github.com/botshelomokoka/dual-spiral-hypothesis)
verification-dynamics engine, plus a statement of what Conxian will and will not
use it for.

This is not the original research. It is a derivative that vendors upstream
unchanged, adds a reproducible verification harness, and traces every engine
term back to the literature it came from. Read [ATTRIBUTION.md](ATTRIBUTION.md)
before citing anything here.

## Status

| | |
| --- | --- |
| Upstream | `botshelomokoka/dual-spiral-hypothesis` @ `616829c`, v1.1.0 |
| Scientific status | Hypothesis under investigation upstream. Pre-registered disconfirmation checkpoint: end-2029. |
| This repository | Audit only. No new scientific claims. |
| Operational status | **Not approved for any Conxian operational decision.** See [docs/CONXIAN_APPLICABILITY.md](docs/CONXIAN_APPLICABILITY.md). |
| Verification | 9/9 checks pass against the pinned commit |

## What this repository found

Short version, with numbers and reproduction in
[`extension/FINDINGS_2026-12-20.md`](extension/FINDINGS_2026-12-20.md):

1. The `dtcc_t0` profile models a system that is **over capacity for its entire
   horizon** (raw ratio 1.05 → 1.13). Its "equilibrated" verdict comes from
   dividing that ratio by 5.22 — the assumed 94% pre-verification share.
2. `verifiedIndex` equals `arrivalsIndex` by construction, and
   `backlogSharePct` is an algebraic function of load. Neither can corroborate
   the other.
3. The cascade axis cannot fire in this profile (peak 0.064 against a 0.68
   threshold) and does not read backlog.
4. `runMorrisSensitivity` reports the highest-leverage parameter as having no
   directional effect, because it compares only the positive delta arm.

None of this invalidates the hypothesis. It characterises the engine.

## Where it attaches in the org

[`docs/ORG_ALIGNMENT_2026-12-20.md`](docs/ORG_ALIGNMENT_2026-12-20.md) records
the code-level read of four Conxian repositories. The headline: the gateway
cannot currently measure its own request path, and three published verification
counters are never incremented outside a test fixture. The gateway and nexus
already exhibit two of the failure mechanisms the thesis describes, by accident.

[`docs/SYNTHESIS_2026-12-20.md`](docs/SYNTHESIS_2026-12-20.md) argues the thesis
should move from macro-history to operations research on verification
pipelines, keeps the negative results as its strongest asset, and lists eight
research work packages with acceptance criteria.

## What is worth using

| Artifact | Why it stands on its own |
| --- | --- |
| The component vector (λ, μ, burstiness, triage share, Δμ/N) | Upstream's own replacement for the retired composite ratio; maps onto observable request-path metrics |
| Dual-track triage, OR 46.0 (95% CI 26.3–80.5) | Strongest empirical result in the programme; predicts per-route backlog divergence |
| Proofreading stage curve | A real design trade-off: accuracy is bought with stages, and stages cost throughput |
| FT-04, FT-05 | Two methodological traps — quota limiting that redistributes rather than reduces; and denominator/censoring artefacts in any rate metric |

## What must not be used

The composite ratio (retired upstream as `FT-01`), the `dtcc_t0` equilibrium
verdict, `cascadeRisk` as a risk number, the `modularity` parameter as applied
to software, and the 1450–2035 historical framing. Reasons in
[`docs/CONXIAN_APPLICABILITY.md`](docs/CONXIAN_APPLICABILITY.md) §2.

## Layout

```
ATTRIBUTION.md        credit: upstream, cited literature, data owners
PROVENANCE.md         what was taken, from where, what was excluded and why
CHANGES.md            CC BY 4.0 change record
NOTICE                MIT notice preservation
docs/
  REFERENCES.md       bibliography with per-item verification status
  TRACEABILITY.md     engine term -> literature -> coefficient class
  CONXIAN_APPLICABILITY.md   permitted and prohibited use
  SYNTHESIS_2026-12-20.md    thesis re-read, reframing, research agenda
  ORG_ALIGNMENT_2026-12-20.md  per-repo attachment, defects found, sequencing
extension/
  FINDINGS_2026-12-20.md     verification results
  UPSTREAM_REPORT.md         defect report for upstream
  verification/              reproducible checks
upstream/             vendored unchanged (code + methodology, no bulk data)
```

## Reproduce

```bash
node --check upstream/engine/dual_spiral_engine.mjs
node extension/verification/run_verification.mjs
```

Expected: nine checks pass. `extension/verification/expected.json` records the
observed values.

Regenerating the empirical pilots requires network access and is **not**
performed here; no third-party data is redistributed. See `PROVENANCE.md` §4.

## Licensing

Code: MIT ([LICENSE-CODE](LICENSE-CODE)). Research text: CC BY 4.0
([LICENSE-RESEARCH.md](LICENSE-RESEARCH.md)). Third-party material retains its
own terms. Neither licence implies endorsement by the upstream author or by any
cited researcher.
