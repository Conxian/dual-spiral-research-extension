#!/usr/bin/env node
/**
 * Reproducible Empirical Data Ingestion Script — Dual-Spiral Research Atlas
 *
 * Fetches verifiable public-domain / open-licence empirical records directly from:
 *  1. NIST National Vulnerability Database (NVD) CVE 2.0 Official Annual JSON Feeds (2019–2026)
 *  2. CISA Known Exploited Vulnerabilities (KEV) Catalog (US Federal Public Domain)
 *  3. arXiv Official Monthly Submissions Time Series (1991–2026, CSV)
 *  4. OpenAlex Global Works & Retracted Works Aggregate Counts by Year (2000–2026, CC0)
 *
 * Produces provenance-stamped derived census JSONs without altering source values.
 * Run: node data/fetch_empirical_pilots.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { Readable } from 'node:stream';
import { StringDecoder } from 'node:string_decoder';

const DATA_DIR = path.resolve('data');
const RETRIEVAL_DATE = new Date().toISOString();

/**
 * Streams a gzipped NVD 2.0 feed in O(N) time and invokes `onCve(cve)` for each item
 * inside top-level `"vulnerabilities": [ ... ]` (>512 MB safe).
 */
async function streamNvdFeed(url, onCve) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'DualSpiralResearchAtlas/1.0 (exploratory-research-audit)' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }

  const gunzip = zlib.createGunzip();
  Readable.fromWeb(res.body).pipe(gunzip);
  const decoder = new StringDecoder('utf8');

  let inArray = false;
  let objDepth = 0;
  let inString = false;
  let escaped = false;
  let headerCarry = '';
  let objParts = [];
  let feedTimestamp = null;

  for await (const chunk of gunzip) {
    let cur = decoder.write(chunk);
    if (!cur) continue;
    let i = 0;

    if (!inArray) {
      headerCarry += cur;
      if (!feedTimestamp) {
        const tsMatch = headerCarry.match(/"timestamp"\s*:\s*"([^"]+)"/);
        if (tsMatch) feedTimestamp = tsMatch[1];
      }
      const markerIdx = headerCarry.indexOf('"vulnerabilities"');
      if (markerIdx === -1) {
        if (headerCarry.length > 256) headerCarry = headerCarry.slice(-256);
        continue;
      }
      const bracketIdx = headerCarry.indexOf('[', markerIdx);
      if (bracketIdx === -1) {
        continue;
      }
      inArray = true;
      cur = headerCarry;
      i = bracketIdx + 1;
      headerCarry = '';
    }

    let sliceStart = objDepth > 0 ? i : -1;

    for (; i < cur.length; i++) {
      const ch = cur[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === '\\') {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '"') {
        inString = true;
        continue;
      }
      if (ch === '{') {
        if (objDepth === 0) {
          sliceStart = i;
          objParts = [];
        }
        objDepth++;
      } else if (ch === '}') {
        objDepth--;
        if (objDepth === 0 && sliceStart !== -1) {
          objParts.push(cur.slice(sliceStart, i + 1));
          const itemStr = objParts.length === 1 ? objParts[0] : objParts.join('');
          objParts = [];
          sliceStart = -1;
          const parsedItem = JSON.parse(itemStr);
          if (parsedItem && parsedItem.cve) {
            onCve(parsedItem.cve);
          }
        }
      } else if (ch === ']' && objDepth === 0) {
        return feedTimestamp;
      }
    }

    if (objDepth > 0 && sliceStart !== -1) {
      objParts.push(cur.slice(sliceStart));
    }
  }

  return feedTimestamp;
}

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'DualSpiralResearchAtlas/1.0 (exploratory-research-audit)' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const ab = await res.arrayBuffer();
  return Buffer.from(ab);
}

async function fetchJson(url) {
  const buf = await fetchBuffer(url);
  return JSON.parse(buf.toString('utf8'));
}

async function fetchArxiv() {
  const url = 'https://arxiv.org/stats/get_monthly_submissions';
  console.log('[1/4] Fetching arXiv official monthly submissions CSV...');
  const rawCsv = (await fetchBuffer(url)).toString('utf8');
  await fs.writeFile(path.join(DATA_DIR, 'raw_arxiv_monthly_submissions.csv'), rawCsv, 'utf8');

  const lines = rawCsv.trim().split(/\r?\n/);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const [month, countStr] = lines[i].split(',');
    const count = Number.parseInt(countStr, 10);
    if (month && Number.isFinite(count)) {
      const year = Number.parseInt(month.slice(0, 4), 10);
      rows.push({
        month: month.slice(0, 7),
        date: month,
        year,
        submissions: count,
        partial_month: month.startsWith('2026-12'),
      });
    }
  }

  const annualMap = new Map();
  for (const r of rows) {
    annualMap.set(r.year, (annualMap.get(r.year) ?? 0) + r.submissions);
  }
  const annual = Array.from(annualMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([year, submissions]) => ({
      year,
      submissions,
      partial_year: year === 2026,
    }));

  const payload = {
    dataset_id: 'arxiv_monthly_submissions',
    title: 'arXiv Monthly Submission Counts (1991–2026)',
    publisher: 'arXiv / Cornell University',
    source_url: url,
    retrieval_timestamp_utc: RETRIEVAL_DATE,
    licence_or_terms: 'Public institutional usage statistics (arXiv.org)',
    units: 'Manuscript submissions per calendar month',
    known_limitations: [
      'Final month (2026-12) is month-to-date partial count as of retrieval timestamp.',
      'Measures raw arrivals (submissions), not moderation hold time or referee rejection load.',
      'arXiv announced a 2-submission/month author cap effective 2026-10-01 following the 40,363 Sept 2026 peak; Oct–Nov totals reflect transition/exempted institutional traffic.',
    ],
    total_months: rows.length,
    monthly: rows,
    annual,
  };

  await fs.writeFile(
    path.join(DATA_DIR, 'arxiv_monthly_submissions.json'),
    JSON.stringify(payload, null, 2),
    'utf8'
  );
  console.log(`    Saved ${rows.length} monthly arXiv records.`);
  return payload;
}

async function fetchCisaKev() {
  const url = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';
  console.log('[2/4] Fetching CISA Known Exploited Vulnerabilities (KEV) Catalog...');
  const rawText = (await fetchBuffer(url)).toString('utf8');
  await fs.writeFile(path.join(DATA_DIR, 'raw_cisa_kev_catalog.json'), rawText, 'utf8');
  const kevJson = JSON.parse(rawText);
  const kevMap = new Map();
  const kevByYear = new Map();

  for (const item of kevJson.vulnerabilities ?? []) {
    kevMap.set(item.cveID, item);
    const yr = (item.dateAdded ?? '').slice(0, 4);
    if (yr) kevByYear.set(yr, (kevByYear.get(yr) ?? 0) + 1);
  }

  console.log(`    Saved ${kevMap.size} CISA KEV entries (catalog version ${kevJson.catalogVersion}).`);
  return { kevJson, kevMap, kevByYear, url };
}

async function fetchNvdFeeds(kevInfo) {
  const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  console.log('[3/4] Streaming & tallying NIST NVD 2.0 annual gzipped CVE feeds (2019–2026)...');

  const annual = [];
  const monthlyMap = new Map();
  const statusKeys = [
    'Analyzed',
    'Modified',
    'Received',
    'Awaiting Analysis',
    'Undergoing Analysis',
    'Deferred',
    'Rejected',
    'Other',
  ];

  let totalKevMatchedInNvd = 0;
  let kevUnanalyzedOrDeferred = 0;
  const kevStatusBreakdown = {};
  const kevUnanalyzedExamples = [];

  for (const year of years) {
    const url = `https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-${year}.json.gz`;
    const counts = {
      year,
      feed_timestamp: null,
      total_published: 0,
      non_rejected: 0,
      Analyzed: 0,
      Modified: 0,
      Received: 0,
      'Awaiting Analysis': 0,
      'Undergoing Analysis': 0,
      Deferred: 0,
      Rejected: 0,
      Other: 0,
      kev_count: 0,
      kev_unanalyzed_or_deferred: 0,
      median_modified_lag_days: null,
    };

    const lagDays = [];

    counts.feed_timestamp = await streamNvdFeed(url, (cve) => {
      counts.total_published += 1;
      const st = statusKeys.includes(cve.vulnStatus) ? cve.vulnStatus : 'Other';
      counts[st] += 1;
      if (st !== 'Rejected') {
        counts.non_rejected += 1;
      }

      const month = (cve.published ?? `${year}-01`).slice(0, 7);
      if (!monthlyMap.has(month)) {
        monthlyMap.set(month, {
          month,
          total: 0,
          non_rejected: 0,
          analyzed_or_modified: 0,
          received: 0,
          awaiting_or_undergoing: 0,
          deferred: 0,
          kev_total: 0,
          kev_unanalyzed: 0,
        });
      }
      const m = monthlyMap.get(month);
      m.total += 1;
      if (st !== 'Rejected') m.non_rejected += 1;
      if (st === 'Analyzed' || st === 'Modified') m.analyzed_or_modified += 1;
      if (st === 'Received') m.received += 1;
      if (st === 'Awaiting Analysis' || st === 'Undergoing Analysis') m.awaiting_or_undergoing += 1;
      if (st === 'Deferred') m.deferred += 1;

      if ((st === 'Analyzed' || st === 'Modified') && cve.published && cve.lastModified) {
        const diffDays = (Date.parse(cve.lastModified) - Date.parse(cve.published)) / 86400000;
        if (Number.isFinite(diffDays) && diffDays >= 0) {
          lagDays.push(diffDays);
        }
      }

      if (kevInfo.kevMap.has(cve.id) || cve.cisaExploitAdd) {
        counts.kev_count += 1;
        m.kev_total += 1;
        totalKevMatchedInNvd += 1;
        kevStatusBreakdown[st] = (kevStatusBreakdown[st] ?? 0) + 1;
        if (
          st === 'Received' ||
          st === 'Awaiting Analysis' ||
          st === 'Undergoing Analysis' ||
          st === 'Deferred'
        ) {
          counts.kev_unanalyzed_or_deferred += 1;
          m.kev_unanalyzed += 1;
          kevUnanalyzedOrDeferred += 1;
          if (kevUnanalyzedExamples.length < 15) {
            kevUnanalyzedExamples.push({
              id: cve.id,
              published: cve.published,
              vulnStatus: st,
            });
          }
        }
      }
    });

    if (lagDays.length > 0) {
      lagDays.sort((a, b) => a - b);
      counts.median_modified_lag_days = Number(lagDays[Math.floor(lagDays.length / 2)].toFixed(2));
    }

    counts.unanalyzed_or_deferred_total =
      counts.Received +
      counts['Awaiting Analysis'] +
      counts['Undergoing Analysis'] +
      counts.Deferred;
    counts.backlog_share_non_rejected =
      counts.non_rejected > 0
        ? Number((counts.unanalyzed_or_deferred_total / counts.non_rejected).toFixed(4))
        : 0;

    annual.push(counts);
    console.log(
      `    NVD ${year}: total=${counts.total_published}, received=${counts.Received}, awaiting=${counts['Awaiting Analysis']}, undergoing=${counts['Undergoing Analysis']}, deferred=${counts.Deferred}, backlog_share=${(counts.backlog_share_non_rejected * 100).toFixed(2)}%`
    );
  }

  const monthly = Array.from(monthlyMap.values())
    .filter((m) => m.month >= '2019-01' && m.month <= '2026-12')
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({
      ...m,
      backlog_share:
        m.non_rejected > 0
          ? Number(((m.received + m.awaiting_or_undergoing + m.deferred) / m.non_rejected).toFixed(4))
          : 0,
      partial_month: m.month === '2026-12',
    }));

  const payload = {
    dataset_id: 'nvd_backlog_census_2019_2026',
    title: 'NIST NVD 2.0 CVE Analysis Status Census & CISA KEV Cross-Check (2019–2026)',
    publisher: 'National Institute of Standards and Technology (NIST) & CISA',
    source_urls: [
      'https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-{2019..2026}.json.gz',
      kevInfo.url,
    ],
    retrieval_timestamp_utc: RETRIEVAL_DATE,
    licence_or_terms: 'US Federal Government Public Domain (17 U.S.C. § 105)',
    units: 'CVE records per publication year/month',
    known_limitations: [
      'Cross-sectional snapshot of vulnStatus as of Dec 2026; CVEs published in 2024 may have been retroactively analyzed in 2025–2026 or left in Deferred/Awaiting Analysis.',
      'lastModified - published captures latest modification (including CISA/re-enrichment updates), not strictly initial CPE enrichment timestamp.',
      'NIST pivoted enrichment triage toward CISA KEV / prioritized vulnerabilities after Feb 2024 (see Federal Register / NIST NVD announcements), so unanalyzed share tests epistemic triage collapse rather than uniform random queueing.',
    ],
    kev_summary: {
      catalog_version: kevInfo.kevJson.catalogVersion,
      catalog_count: kevInfo.kevMap.size,
      matched_in_2019_2026_feeds: totalKevMatchedInNvd,
      kev_unanalyzed_or_deferred_2019_2026: kevUnanalyzedOrDeferred,
      kev_status_breakdown_2019_2026: kevStatusBreakdown,
      sample_unanalyzed_kevs: kevUnanalyzedExamples,
    },
    annual,
    monthly,
  };

  await fs.writeFile(
    path.join(DATA_DIR, 'nvd_backlog_timeseries.json'),
    JSON.stringify(payload, null, 2),
    'utf8'
  );
  return payload;
}

async function fetchOpenAlexRetractions() {
  console.log('[4/4] Querying OpenAlex aggregate retractions & total works (2000–2026)...');
  const retUrl = 'https://api.openalex.org/works?filter=is_retracted:true&group_by=publication_year';
  const totUrl = 'https://api.openalex.org/works?group_by=publication_year';

  const [retJson, totJson] = await Promise.all([fetchJson(retUrl), fetchJson(totUrl)]);

  const totMap = new Map();
  for (const g of totJson.group_by ?? []) {
    const yr = Number.parseInt(g.key, 10);
    if (yr >= 2000 && yr <= 2026) totMap.set(yr, g.count);
  }

  const retMap = new Map();
  for (const g of retJson.group_by ?? []) {
    const yr = Number.parseInt(g.key, 10);
    if (yr >= 2000 && yr <= 2026) retMap.set(yr, g.count);
  }

  const annual = [];
  for (let yr = 2000; yr <= 2026; yr++) {
    const total_works = totMap.get(yr) ?? 0;
    const retracted_works = retMap.get(yr) ?? 0;
    annual.push({
      year: yr,
      total_works,
      retracted_works,
      retracted_per_10k_works:
        total_works > 0 ? Number(((retracted_works / total_works) * 10000).toFixed(3)) : 0,
      note:
        yr >= 2024
          ? 'Right-censored: post-publication retraction detection typically lags 1–3+ years.'
          : yr >= 2021 && yr <= 2022
            ? 'Peak Hindawi / Wiley special-issue paper-mill retraction wave.'
            : null,
    });
  }

  const payload = {
    dataset_id: 'openalex_retractions_2000_2026',
    title: 'OpenAlex Global Scholarly Works & Retracted Works by Publication Year (2000–2026)',
    publisher: 'OpenAlex (OurResearch)',
    source_urls: [retUrl, totUrl],
    retrieval_timestamp_utc: RETRIEVAL_DATE,
    licence_or_terms: 'CC0 1.0 Universal Public Domain Dedication',
    units: 'Indexed scholarly works per publication year',
    total_retracted_all_years: retJson.meta?.count ?? null,
    known_limitations: [
      'Grouped by publication_year rather than retraction_year: recent years (2024–2026) appear artificially low due to epistemic detection lag.',
      'OpenAlex indexing coverage expands slightly over time; normalized per 10,000 indexed works partially adjusts for corpus growth.',
    ],
    annual,
  };

  await fs.writeFile(
    path.join(DATA_DIR, 'openalex_retractions_timeseries.json'),
    JSON.stringify(payload, null, 2),
    'utf8'
  );
  console.log(`    Saved OpenAlex 2000–2026 series (total retracted works indexed: ${payload.total_retracted_all_years}).`);
  return payload;
}

async function fetchPlanetaryEarthHistory() {
  console.log('[5/5] Fetching Earth macro-history series (OWID/HYDE/UN Population -10000..2100, Maddison GDP, Energy 1800..2025)...');
  const urls = {
    popHist: 'https://ourworldindata.org/grapher/population.csv?v=1&csvType=full&useColumnShortNames=true',
    popProj: 'https://ourworldindata.org/grapher/population-with-un-projections.csv?v=1&csvType=full&useColumnShortNames=true',
    gdp: 'https://ourworldindata.org/grapher/gdp-per-capita-maddison.csv?v=1&csvType=full&useColumnShortNames=true',
    energy: 'https://ourworldindata.org/grapher/global-primary-energy.csv?v=1&csvType=full&useColumnShortNames=true',
  };

  const [popHistCsv, popProjCsv, gdpCsv, energyCsv] = await Promise.all([
    fetchBuffer(urls.popHist).then((b) => b.toString('utf8')),
    fetchBuffer(urls.popProj).then((b) => b.toString('utf8')),
    fetchBuffer(urls.gdp).then((b) => b.toString('utf8')),
    fetchBuffer(urls.energy).then((b) => b.toString('utf8')),
  ]);

  const parseWorldSeries = (csvText, mapper) => {
    const lines = csvText.trim().split(/\r?\n/);
    const out = [];
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].startsWith('World,OWID_WRL,')) continue;
      const parts = lines[i].split(',');
      const year = Number.parseInt(parts[2], 10);
      if (Number.isFinite(year)) {
        const mapped = mapper(year, parts);
        if (mapped) out.push(mapped);
      }
    }
    return out.sort((a, b) => a.year - b.year);
  };

  const popMap = new Map();
  parseWorldSeries(popHistCsv, (year, parts) => {
    const v = Number.parseFloat(parts[3]);
    return Number.isFinite(v) ? { year, population: Math.round(v), is_projection: false, source: 'HYDE 3.3 / Gapminder / UN WPP' } : null;
  }).forEach((row) => popMap.set(row.year, row));

  parseWorldSeries(popProjCsv, (year, parts) => {
    const histVal = Number.parseFloat(parts[3]);
    const projVal = Number.parseFloat(parts[4]);
    if (Number.isFinite(projVal) && year >= 2024) {
      return { year, population: Math.round(projVal), is_projection: true, source: 'UN WPP 2024 Medium Variant' };
    }
    if (Number.isFinite(histVal) && !popMap.has(year)) {
      return { year, population: Math.round(histVal), is_projection: false, source: 'UN WPP 2024 Historical' };
    }
    return null;
  }).forEach((row) => {
    if (!popMap.has(row.year) || row.year >= 2024) popMap.set(row.year, row);
  });

  const populationFull = Array.from(popMap.values()).sort((a, b) => a.year - b.year);

  const gdpSeries = parseWorldSeries(gdpCsv, (year, parts) => {
    const v = Number.parseFloat(parts[3]);
    return Number.isFinite(v) ? { year, gdp_per_capita_2011_usd: Number(v.toFixed(2)) } : null;
  });

  const energySeries = parseWorldSeries(energyCsv, (year, parts) => {
    // Columns: entity,code,year,other_renewables,biofuels,solar,wind,hydro,nuclear,gas,oil,coal,traditional_biomass
    let totalTwh = 0;
    let modernTwh = 0;
    for (let idx = 3; idx < parts.length; idx++) {
      const val = Number.parseFloat(parts[idx]);
      if (Number.isFinite(val)) {
        totalTwh += val;
        if (idx < 12) modernTwh += val;
      }
    }
    const biomassTwh = Number.parseFloat(parts[12]);
    return totalTwh > 0
      ? {
          year,
          total_primary_energy_twh: Number(totalTwh.toFixed(1)),
          modern_energy_twh: Number(modernTwh.toFixed(1)),
          traditional_biomass_twh: Number.isFinite(biomassTwh) ? Number(biomassTwh.toFixed(1)) : 0,
        }
      : null;
  });

  // Published Panov (2005) / Snooks (1996) / Korotayev (2018) 19-transition Earth biosphere + historical sequence
  // Stored explicitly as published literature chronology (years_before_2000 for uniform log scaling).
  const panovTransitions = [
    { index: 0, label: 'Origin of life (Prokaryotic biosphere)', yearsAgo: 4.0e9, calendarLabel: '~4.0 Ga', domain: 'Biosphere' },
    { index: 1, label: 'Neoproterozoic oxygen crisis & eukaryotes', yearsAgo: 1.5e9, calendarLabel: '~1.5 Ga', domain: 'Biosphere' },
    { index: 2, label: 'Cambrian explosion (Multicellular phyla)', yearsAgo: 5.7e8, calendarLabel: '~570 Ma', domain: 'Biosphere' },
    { index: 3, label: 'Mesozoic reptiles revolution (Permian-Triassic)', yearsAgo: 2.35e8, calendarLabel: '~235 Ma', domain: 'Biosphere' },
    { index: 4, label: 'Cenozoic mammalian radiation (K-Pg)', yearsAgo: 6.6e7, calendarLabel: '~66 Ma', domain: 'Biosphere' },
    { index: 5, label: 'Neogene hominoid divergence', yearsAgo: 2.4e7, calendarLabel: '~24 Ma', domain: 'Evolution' },
    { index: 6, label: 'Quaternary hominid / Homo transition', yearsAgo: 4.4e6, calendarLabel: '~4.4 Ma', domain: 'Hominin' },
    { index: 7, label: 'Lower Paleolithic (Oldowan stone tools)', yearsAgo: 1.6e6, calendarLabel: '~1.6 Ma', domain: 'Hominin' },
    { index: 8, label: 'Controlled fire & Chellean spread', yearsAgo: 7.0e5, calendarLabel: '~700 ka', domain: 'Hominin' },
    { index: 9, label: 'Acheulean standardized toolmaking', yearsAgo: 4.0e5, calendarLabel: '~400 ka', domain: 'Hominin' },
    { index: 10, label: 'Middle Paleolithic / Mousterian culture', yearsAgo: 1.5e5, calendarLabel: '~150 ka', domain: 'Human' },
    { index: 11, label: 'Upper Paleolithic symbolic revolution', yearsAgo: 4.0e4, calendarLabel: '~40 ka', domain: 'Human' },
    { index: 12, label: 'Neolithic agricultural revolution', yearsAgo: 1.1e4, calendarLabel: '~9000 BCE', domain: 'Civilization' },
    { index: 13, label: 'Urban & state/writing revolution', yearsAgo: 5.0e3, calendarLabel: '~3000 BCE', domain: 'Civilization' },
    { index: 14, label: 'Imperial antiquity & Axial Iron Age', yearsAgo: 2.75e3, calendarLabel: '~750 BCE', domain: 'Civilization' },
    { index: 15, label: 'Eurasian medieval & regional scaling', yearsAgo: 1.5e3, calendarLabel: '~500 CE', domain: 'Civilization' },
    { index: 16, label: 'Early modern print & oceanic globalization', yearsAgo: 5.0e2, calendarLabel: '~1500 CE', domain: 'Historical' },
    { index: 17, label: 'Industrial steam & energy revolution', yearsAgo: 1.7e2, calendarLabel: '~1830 CE', domain: 'Historical' },
    { index: 18, label: 'Information & computing revolution', yearsAgo: 5.0e1, calendarLabel: '~1950 CE', domain: 'Modern' },
    { index: 19, label: 'Global network & post-Cold War integration', yearsAgo: 9.0, calendarLabel: '~1991 CE', domain: 'Modern' },
  ];

  const payload = {
    dataset_id: 'planetary_earth_history_continuum',
    title: 'Earth Macro-Historical & Planetary Continuum (4.0 Ga to 2100 CE)',
    sources: [
      { name: 'OWID / HYDE 3.3 / Gapminder / UN WPP 2024 Population', url: urls.popHist, licence: 'CC BY 4.0' },
      { name: 'UN World Population Prospects 2024 Projections', url: urls.popProj, licence: 'CC BY 4.0' },
      { name: 'Maddison Project Database 2023 via OWID', url: urls.gdp, licence: 'CC BY 4.0' },
      { name: 'Energy Institute / Vaclav Smil via OWID', url: urls.energy, licence: 'CC BY 4.0' },
      { name: 'Panov (2005) / Snooks (1996) / Korotayev (2018) Phase Transition Chronology', url: 'https://arxiv.org/abs/physics/0412096', licence: 'Published academic chronology' },
    ],
    retrieval_timestamp_utc: RETRIEVAL_DATE,
    known_limitations: [
      'Deep geological/biological phase transition dates (Panov 2005) carry paleontological uncertainty and are kept separate from modern empirical censuses.',
      'Pre-1950 population and pre-1950 Maddison GDP per capita rely on historical reconstruction (HYDE 3.3 / MPD 2023).',
      '2024–2100 population figures are UN WPP 2024 medium-variant demographic projections, explicitly flagged with is_projection: true.',
    ],
    panov_transitions: panovTransitions,
    population_world: populationFull,
    gdp_per_capita_world: gdpSeries,
    primary_energy_world: energySeries,
  };

  await fs.writeFile(
    path.join(DATA_DIR, 'planetary_earth_history.json'),
    JSON.stringify(payload, null, 2),
    'utf8'
  );
  console.log(
    `    Saved planetary Earth history: ${populationFull.length} pop rows (${populationFull[0]?.year}..${populationFull.at(-1)?.year}), ${gdpSeries.length} GDP rows, ${energySeries.length} energy rows, ${panovTransitions.length} Panov transitions.`
  );
  return payload;
}

async function main() {
  const allowOverwrite = process.argv.includes('--overwrite-frozen-baseline');
  const sentinelPath = path.join(DATA_DIR, 'nvd_backlog_timeseries.json');
  try {
    await fs.access(sentinelPath);
    if (!allowOverwrite) {
      console.error(
        'Refusing to overwrite frozen 2026-12-17 pre-registration baselines in data/ (research independence lock). ' +
        'Use GET /api/verify-live or pass --overwrite-frozen-baseline intentionally.'
      );
      process.exit(1);
    }
  } catch {
    // Fresh directory without frozen baseline files: proceed normally.
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fetchArxiv();
  const kevInfo = await fetchCisaKev();
  await fetchNvdFeeds(kevInfo);
  await fetchOpenAlexRetractions();
  await fetchPlanetaryEarthHistory();
  console.log('Done: all empirical pilot & planetary datasets fetched and documented in data/.');
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
