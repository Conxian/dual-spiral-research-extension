# Data policy

## Scope

This directory is for data used in the research, together with documentation
needed to understand provenance and transformations. No dataset is implied to
be present merely because this policy exists.

An initial check of selected proposed sources is in
`../research/DATA_SOURCE_AUDIT.md`. It is not a blanket approval to download,
redistribute, or combine those datasets.

## Provenance and reproducibility

For each dataset, document its creator or publisher, title, version, stable
identifier or source URL, retrieval date, licence or terms of use, coverage,
units, known limitations and any required citation. Preserve an unmodified
source copy when the terms permit it; otherwise record where and how it can be
obtained.

Keep source data separate from derived data. Record transformations,
conversions, filtering, linkage, exclusions and imputation in reproducible
scripts or a clear log. Preserve row-level or aggregate provenance where
practicable. Do not overwrite source values with cleaned or inferred values.

## Quality and uncertainty

Record missingness, measurement error, changes in definitions, coverage
limitations, selection effects and uncertainty. Distinguish observed values
from derived, estimated, interpreted and projected values. Explain any
imputation and assess its effect on results. Historical absence of a record
must not be treated as proof that an event did not occur.

## Rights, privacy and security

Respect copyright, licences, access controls, privacy obligations and
third-party terms. Do not commit credentials, private personal data, restricted
records or data whose redistribution is not authorized. Where data cannot be
redistributed, provide permitted metadata, access instructions and reproducible
processing steps without exposing protected information.

## File conventions

Use descriptive filenames and document formats, units, date conventions,
geographic scope and version. Keep raw, intermediate and analysis-ready
materials clearly distinguishable. Exclude generated, temporary, cached and
restricted files from version control as appropriate.

## Ingested public empirical datasets (Retrieved 2026-12-17 UTC)

Reproducible ingestion script: `data/fetch_empirical_pilots.mjs`.

1. **NIST National Vulnerability Database (NVD) CVE 2.0 Annual Feeds (2019–2026)**
   - **Derived census:** `data/nvd_backlog_timeseries.json`
   - **Source URL:** `https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-{2019..2026}.json.gz`
   - **Licence:** US Federal Government Public Domain (17 U.S.C. § 105)
   - **Units & coverage:** Exact CVE publication counts, `vulnStatus` tallies (`Analyzed`, `Modified`, `Received`, `Awaiting Analysis`, `Undergoing Analysis`, `Deferred`, `Rejected`), monthly rollups, and CISA KEV cross-checks from 2019-01 through 2026-12-10 feed snapshots.
   - **Limitations:** Cross-sectional status snapshot as of Dec 2026; `lastModified - published` includes subsequent re-modifications; Feb 2024+ reflects NIST's documented shift toward selective prioritization rather than uniform queueing.

2. **CISA Known Exploited Vulnerabilities (KEV) Catalog**
   - **Raw unmodified copy:** `data/raw_cisa_kev_catalog.json` (catalog version `2026.12.16`, 1,850 CVEs)
   - **Source URL:** `https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json`
   - **Licence:** US Federal Government Public Domain (17 U.S.C. § 105)
   - **Units & coverage:** Confirmed actively exploited CVEs with `dateAdded` and remediation due dates.

3. **arXiv Official Monthly Submissions (1991–2026)**
   - **Raw unmodified copy:** `data/raw_arxiv_monthly_submissions.csv` (426 monthly rows)
   - **Derived JSON:** `data/arxiv_monthly_submissions.json`
   - **Source URL:** `https://arxiv.org/stats/get_monthly_submissions`
   - **Publisher:** arXiv / Cornell University (public institutional usage statistics)
   - **Limitations:** Final row (`2026-12`) is partial month-to-date as of 2026-12-17; measures raw submission arrivals rather than moderation delay or peer-review acceptance.

4. **OpenAlex Global Works & Retracted Works by Publication Year (2000–2026)**
   - **Derived JSON:** `data/openalex_retractions_timeseries.json`
   - **Source URLs:** `https://api.openalex.org/works?filter=is_retracted:true&group_by=publication_year` and `https://api.openalex.org/works?group_by=publication_year`
   - **Licence:** CC0 1.0 Universal Public Domain Dedication
   - **Limitations:** Grouped by `publication_year` rather than `retraction_year`, creating 1–4 year right-censoring in 2024–2026; indexed `total_works` jumped sharply in 2025–2026 (14.6M and 20.9M vs 11.0M in 2024), creating a corpus-expansion denominator shift.

5. **Planetary Earth Continuum & Post-2033 Demographic/Macro-Historical Series (4.0 Ga – 2100 CE)**
   - **Derived JSON:** `data/planetary_earth_history.json`
   - **Source URLs:** OWID / HYDE 3.3 / UN WPP 2024 Population (`population.csv`, `population-with-un-projections.csv`), Maddison Project Database 2023 (`gdp-per-capita-maddison.csv`), Energy Institute / Vaclav Smil Global Primary Energy (`global-primary-energy.csv`), plus published Panov (2005) / Snooks (1996) / Korotayev (2018) 20-transition biosphere chronology (`arxiv:physics/0412096`).
   - **Licence:** CC BY 4.0 (OWID/MPD/UN) + cited academic chronology.
   - **Limitations:** Deep evolutionary transition dates carry paleontological uncertainty; pre-1950 demographic and Maddison series are historical reconstructions; 2024–2100 values are explicitly flagged `is_projection: true` (UN WPP 2024 Medium Variant).

6. **Quarantined Prospective Reconciliation Log (`2026-12-18+`)**
   - **File:** `data/prospective_reconciliation_log.json`
   - **Rule:** Live upstream queries after the `2026-12-17` pre-registration freeze (`GET /api/verify-live`, `GET /api/reconcile-live`) record deltas here and **never** overwrite frozen baseline datasets (`1`–`5`) used in pre-registered calibration.

