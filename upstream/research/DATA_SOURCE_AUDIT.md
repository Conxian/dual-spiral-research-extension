# Initial candidate data-source audit

## Status

Checked on 17 December 2026 against source-owner documentation where
retrievable. This is a preliminary audit of six candidate source families
from the submitted proposal, not a complete catalogue, licence opinion,
download, or approval for use. A dataset is suitable only for a specified
variable, case, version and research design. Confirm the terms again when
selecting and obtaining data.

## Preliminary checks

### Maddison Project Database (MPD)

- **Source checked:** [Maddison Project Database 2023, Groningen Growth and
  Development Centre](https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023).
- **What the source owner says:** version 2023 covers 169 countries through
  2022; it is hosted on Dataverse under DOI
  [10.34894/INZBF2](https://doi.org/10.34894/INZBF2). The page states CC BY
  4.0 and requires attribution. It also says original underlying papers must
  be cited when data are graphed or a subset of fewer than 12 countries is
  used for statistical analysis.
- **Research relevance:** a candidate source for long-run comparative income
  and growth measures, not for coordination speed, institutional latency,
  verification capacity or crisis outcomes by itself.
- **Limits to check:** series definitions, benchmark years, territorial
  changes, uncertainty, revisions, country coverage and how far back each
  variable actually extends. The page's “through 2022” statement does not
  imply every country has a continuous series for the whole historical span.
- **Disposition:** potentially usable for a specific economic scale measure
  after reading the 2023 paper and data documentation. Preserve the dataset
  version and cite both the database and required original sources.

### Correlates of War (COW)

- **Source checked:** [COW data-set terms and index](https://correlatesofwar.org/data-sets/).
- **What the project says:** users must not use COW datasets for commercial
  activity, must cite each selected dataset as specified, and must not
  redistribute the datasets without written permission from the COW director
  and data host. Other dissemination or use may require permission.
- **Research relevance:** candidate conflict, interstate-dispute, alliance,
  state-system and national-material-capability records. The exact dataset,
  codebook and coverage period must be selected independently.
- **Limits to check:** event and state inclusion definitions, missing cases,
  version history, coding decisions and suitability of the particular outcome.
  COW data cannot simply be bundled into a CC BY 4.0 research repository or
  treated as commercially reusable.
- **Disposition:** link to the authorized source and retain permitted
  metadata/code only; request permission before redistribution or any
  uncertain form of reuse.

### Uppsala Conflict Data Program (UCDP)

- **Source checked:** [UCDP Dataset Download Center](https://ucdp.uu.se/downloads/).
- **What the project says:** current datasets have downloads, codebooks and,
  where available, version histories; the page states that datasets are
  available under CC BY 4.0 subject to citation of the relevant publications.
  The page lists multiple products with different periods and resolutions.
- **Research relevance:** a candidate source for specified organized-violence
  outcomes and event timing. It does not measure the proposed information,
  verification or institutional-capacity constructs.
- **Limits to check:** choose the correct product and version; read its
  definitions, event inclusion rules, uncertainty and codebook. Do not mix
  yearly conflict totals with georeferenced events as if they were the same
  unit. Candidate-event releases and finalized annual datasets can have
  different publication lags.
- **Disposition:** potentially usable after codebook review, with the
  appropriate version citation and a clearly stated outcome definition.

### Incunabula Short Title Catalogue (ISTC) and Universal Short Title Catalogue (USTC)

- **Source checked:** Secondary documentation for the University of St Andrews
  [Universal Short Title Catalogue (USTC)](https://www.ustc.ac.uk/) retrieved on
  17 December 2026; CERL ISTC search remained blocked by an anti-bot challenge.
- **What the source owner says:** USTC covers early modern European print from
  1450 to 1700, tracking over 1.6 million distinct print editions across >20
  languages and millions of surviving copies. Public web search is free, but
  site terms prohibit automated harvesting, text/data mining (TDM), and AI
  training without explicit institutional permission
  (`research-data@st-andrews.ac.uk`).
- **Research relevance:** possible bibliographic evidence for early printed
  editions and locations, if the data definitions and record coverage support
  the target question.
- **Limits to check:** catalogue inclusion, editions versus copies, date and
  location uncertainty, surviving-copy and cataloguing bias, and permission for
  bulk export. Counts of recorded editions are not equivalent to circulation,
  readership, transmission speed or trust.
- **Disposition:** USTC scope and restrictive TDM terms verified; ISTC remains
  unverified. Request formal data access from St Andrews before any bulk
  extraction; do not scrape.

### World Values Survey (WVS)

- **Sources checked:** [WVS data documentation](https://www.worldvaluessurvey.org/WVSContents.jsp?CMSID=Documentation), [Wave 7 documentation](https://www.worldvaluessurvey.org/WVSDocumentationWV7.jsp), and the [WVS conditions of use for the legacy integrated file](https://www.worldvaluessurvey.org/WVSContents.jsp?CMSID=intconduse).
- **What the source owner says:** the Wave 7 page describes 64 surveys conducted in 2017–2022, covering 64 countries/societies and more than 80,000 respondents. It lists files in SPSS, Stata, SAS, R and Excel formats. Access is free after registration and agreement to a non-redistribution data-use licence. The cited Wave 7 release is version 4.0.0, DOI [10.14281/18241.18](https://doi.org/10.14281/18241.18); the 1981–2022 pooled file is version 3.0.0, DOI [10.14281/18241.17](https://doi.org/10.14281/18241.17).
- **Research relevance:** a candidate source for specified survey-reported values, attitudes, social or institutional confidence, subject to item-level review. It does not directly measure whether information is true, the rate or quality of verification, or institutional response latency.
- **Limits to check:** Wave 7 is periodic and country fieldwork dates differ; it is not an annual panel. Verify the exact item wording, response scales, translations, sampling, nonresponse, weighting, country coverage and cross-wave harmonization. Do not treat general or institutional trust items as an objective measure of epistemic accuracy or operational capacity. The cited non-redistribution requirement applies to the dataset; the current registration licence must be checked at download. The separate legacy integrated-file page describes additional conditions for its 1981–2014 file and must not be assumed to govern every WVS release.
- **Disposition:** potentially useful for a narrowly defined survey construct, not as a substitute for direct verification or institutional-capacity measures. Record release, item, country-wave, sampling details and licence; do not redistribute the files.

### International Telecommunication Union (ITU) ICT statistics

- **Sources checked:** ITU's [ICT statistics page](https://www.itu.int/en/ITU-D/Statistics/Pages/stat/default.aspx), [definitions, standards and methodology](https://www.itu.int/en/ITU-D/Statistics/Pages/definitions/default.aspx), and general [Terms of Use](https://www.itu.int/en/about/Pages/terms-of-use.aspx). The DataHub itself returned 403 in this pass.
- **What the source owner says:** the official page links global and regional time series for 2005–2026, including subscriptions, broadband traffic, mobile-network coverage, individuals using the Internet and mobile-phone ownership. Country data are directed to ITU DataHub. The general website terms allow attributed personal, educational or non-commercial use unless a more specific term applies, but prohibit redistribution, modification and commercial use without prior written permission.
- **Research relevance:** candidate indicators of communications infrastructure, access and potential reach. These are exposure/availability measures, not observations of actual information flow, message verification, trust, misinformation, or institutional response.
- **Limits to check:** the DataHub access restriction prevented verification of country-level variable definitions, release/version metadata and dataset-specific reuse terms. The general website terms expressly allow more specific terms to govern a service or dataset; therefore they are not a definitive licence determination for the linked data. Inspect each selected indicator's source, estimation methodology, denominator, revisions, country comparability and terms before downloading or reproducing it. The separate historical-statistics page is only a lead; its data were not audited here.
- **Disposition:** suitable only as a candidate for specified connectivity/access variables after DataHub documentation and terms are available. Do not infer actual exposure or verification capacity from subscriptions or coverage alone.

## Cross-source cautions

1. Licence terms are source-specific. The repository's CC BY 4.0 research
   licence does not relicense third-party datasets; COW's restrictions are
   materially different from MPD and UCDP's stated CC BY 4.0 terms.
2. The proposed datasets do not provide one aligned panel from 1450 through
   2026. The checks found MPD version 2023 through 2022, conflict data with
   differing COW and UCDP products and periods, periodic WVS survey waves, and
   ITU ICT indicators available on different temporal and geographic bases.
   They do not form an integrated time series of verification throughput,
   institutional response time, or trust.
   A list of sources spanning periods does not establish longitudinal
   comparability or fill the central capacity-measurement gap.
3. Conflict outcomes, GDP, population, printed-edition records, trust proxies
   and institutional response times have different units, coverage and
   error-generating processes. Do not combine them until a specific design
   justifies the linkage.
4. Record observation date, release version, source URL, codebook, licence,
   access conditions, citation requirements, geographic/time coverage and
   known uncertainty before any import.
5. Do not infer “no conflict,” “no response,” or “no information” from absent
   catalogue or administrative records.

## Newly audited contemporary & institutional datasets (2nd pass, 17 Dec 2026)

### Varieties of Democracy (V-Dem Dataset v16)

- **Source checked:** V-Dem v16 documentation and `vdemdata` release notes
  (March 2026).
- **What the source owner says:** V-Dem v16 covers 179 countries through 2025
  (with historical series back to 1789 for select polities), spanning 531
  indicators, 251 indices, and 62 external indicators (CSV, R, Stata, SPSS).
  Distributed under **CC BY-SA**.
- **Research relevance:** Candidate institutional-constraint, media-censorship,
  and state-impartiality context variables.
- **Limits to check:** Expert-coded latent ratings include rater uncertainty
  and retrospective framing; CC BY-SA share-alike terms require any bundled
  derivative dataset to carry compatible share-alike licensing.

### NIST National Vulnerability Database (NVD) & CISA KEV / VulnCheck Audits

- **Source checked:** NIST NVD announcements, VulnCheck 2024 backlog audits,
  and Cloud Security Alliance / industry summaries (checked 17 Dec 2026).
- **What the records show:** Following a February 2024 processing disruption and
  a +263% surge in CVE submissions (2020–2025), 93.4% of newly submitted CVEs
  were unanalyzed by May 2024 (including 55.9% of weaponized CVEs and 50.8% of
  KEVs) and 72.4% remained unanalyzed by September 2024. Despite a +45%
  throughput increase in 2025 (~42,000 CVEs enriched), NIST formally moved
  ~29,000 legacy CVEs to `"not scheduled"` and adopted risk-based triage.
- **Disposition:** Strongest candidate Stage-1 bounded pilot for verification
  queue overload and epistemic triage collapse.

### LBNL *Queued Up* Grid Interconnection Queue Dataset (2025 & 2026 Editions)

- **Source checked:** Lawrence Berkeley National Laboratory (`emp.lbl.gov/queues`)
  2025 and 2026 report documentation (data through end of 2024 and 2025).
- **What the source owner says:** Project-level Excel dataset + codebook across
  7 U.S. ISOs/RTOs and non-ISO balancing authorities (~2.06 TW active capacity
  across ~8,200 projects at end-2025; median wait time 55 months in 2024 vs.
  <2 years in 2008; 70%–77% historical withdrawal rate).
- **Limits to check:** Speculative duplicate queue filings create endogenous
  arrival inflation; FERC Order 2023 cluster reforms introduce structural regime
  breaks.
- **Disposition:** Strong candidate pilot for queue delay, withdrawal
  abandonment, and endogenous arrival confounding.

### DTCC / SEC U.S. Securities T+1 Settlement Transition (May 2024)

- **Source checked:** DTCC T+1 post-implementation operational reports (May–July
  2024).
- **What the records show:** Same-day trade affirmation jumped from ~73%
  (Jan 2024) to 94.55% (May 29, 2024); CNS fail rate was 1.90% (below the
  2.01% May T+2 average), DTC non-CNS fails were 2.92% (below 3.24%), and NSCC
  clearing fund requirements fell 29% (-$3.7B).
- **Disposition:** Essential falsifying counter-example showing that halving
  time-to-impact does not produce strain when pre-deadline verification is
  automated.

## Not yet audited

The pasted proposal also names Clio Infra, railway and telegraph statistical
abstracts, historical financial series, energy datasets, BIS, FRED, Our World
in Data, IEA and other sources. Their current versions, exact variable
definitions, coverage, licences and reproducibility conditions remain
unverified. Audit each selected source at the point of use.
