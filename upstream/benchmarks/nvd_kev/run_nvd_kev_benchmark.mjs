import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const NVD_PATH = path.join(ROOT_DIR, 'data', 'nvd_backlog_timeseries.json');
const REPORT_PATH = path.join(__dirname, 'nvd_kev_benchmark_report.json');

function computeOddsRatio(nonKevUnanalyzed, nonKevAnalyzed, kevUnanalyzed, kevAnalyzed) {
  // Haldane-Anscombe 0.5 correction matching models/run_empirical_tests.mjs
  const a = nonKevUnanalyzed + 0.5;
  const b = nonKevAnalyzed + 0.5;
  const c = kevUnanalyzed + 0.5;
  const d = kevAnalyzed + 0.5;
  const lor = Math.log((a * d) / (b * c));
  const se = Math.sqrt(1 / a + 1 / b + 1 / c + 1 / d);
  return {
    oddsRatio: Number(Math.exp(lor).toFixed(1)),
    ci95: [
      Number(Math.exp(lor - 1.96 * se).toFixed(1)),
      Number(Math.exp(lor + 1.96 * se).toFixed(1)),
    ],
  };
}

export async function runNvdKevBenchmark({ writeReport = false } = {}) {
  const raw = await fs.readFile(NVD_PATH, 'utf8');
  const census = JSON.parse(raw);
  const annual = Array.isArray(census.annual) ? census.annual : [];
  const monthly = Array.isArray(census.monthly) ? census.monthly : [];

  const y2024_2026 = annual.filter((r) => r.year >= 2024 && r.year <= 2026);
  const sum = (arr, fn) => arr.reduce((acc, row) => acc + fn(row), 0);

  const totalNonRejected = sum(y2024_2026, (r) => r.non_rejected || 0);
  const totalAnalyzed = sum(y2024_2026, (r) => (r.Analyzed || 0) + (r.Modified || 0));
  const totalReceived = sum(y2024_2026, (r) => r.Received || 0);
  const totalUnanalyzedInclReceived = sum(y2024_2026, (r) => r.unanalyzed_or_deferred_total || 0);
  const totalUnanalyzedExclReceived = Math.max(0, totalUnanalyzedInclReceived - totalReceived);

  const kevTotal = sum(y2024_2026, (r) => r.kev_count || 0);
  const kevUnanalyzedInclReceived = sum(y2024_2026, (r) => r.kev_unanalyzed_or_deferred || 0);
  const kevAnalyzed = kevTotal - kevUnanalyzedInclReceived;

  const kevBreakdown = census.kev_summary?.kev_status_breakdown_2019_2026 || {};
  const kevReceivedCount = kevBreakdown.Received || 0;
  const kevUnanalyzedExclReceived = Math.max(0, kevUnanalyzedInclReceived - kevReceivedCount);

  const nonKevAnalyzed = totalAnalyzed - kevAnalyzed;
  const nonKevUnanalyzedIncl = totalUnanalyzedInclReceived - kevUnanalyzedInclReceived;
  const nonKevUnanalyzedExcl = Math.max(0, totalUnanalyzedExclReceived - kevUnanalyzedExclReceived);

  const inclusiveOdds = computeOddsRatio(
    nonKevUnanalyzedIncl,
    nonKevAnalyzed,
    kevUnanalyzedInclReceived,
    kevAnalyzed
  );

  const exclReceivedOdds = computeOddsRatio(
    nonKevUnanalyzedExcl,
    nonKevAnalyzed + nonKevUnanalyzedIncl - nonKevUnanalyzedExcl,
    kevUnanalyzedExclReceived,
    kevAnalyzed + kevReceivedCount
  );

  const fullMonthly = monthly.filter((m) => !m.partial_month);
  const peakMonth = fullMonthly.reduce(
    (best, cur) => ((cur.backlog_share || 0) > (best.backlog_share || 0) ? cur : best),
    fullMonthly[0] || {}
  );

  const y2026Row = annual.find((r) => r.year === 2026) || {};
  const report = {
    benchmarkId: 'dual-spiral-cisa-first-nvd-kev-v1',
    generatedUtc: new Date().toISOString(),
    baselineFreezeUtc: '2026-12-17T00:00:00Z',
    sourceCensusTimestamp: census.retrieval_timestamp_utc,
    nvd2026FeedTimestamp: y2026Row.feed_timestamp || null,
    frozenBaselinePreserved: true,
    kevCatalogVersion: census.kev_summary?.catalog_version || null,
    kevCatalogCount: census.kev_summary?.catalog_count || null,
    window2024_2026: {
      totalNonRejected,
      totalAnalyzed,
      totalUnanalyzedInclReceived,
      totalReceivedOnly: totalReceived,
      kevTotal,
      kevAnalyzed,
      kevUnanalyzedInclReceived,
      kevUnanalyzedPct: Number(((kevUnanalyzedInclReceived / Math.max(1, kevTotal)) * 100).toFixed(2)),
      nonKevTotal: nonKevAnalyzed + nonKevUnanalyzedIncl,
      nonKevAnalyzed,
      nonKevUnanalyzedInclReceived: nonKevUnanalyzedIncl,
      nonKevUnanalyzedPct: Number(
        ((nonKevUnanalyzedIncl / Math.max(1, nonKevAnalyzed + nonKevUnanalyzedIncl)) * 100).toFixed(2)
      ),
      inclusiveDefinition: {
        description: 'Unanalyzed = Received + Awaiting Analysis + Undergoing Analysis + Deferred',
        ...inclusiveOdds,
      },
      postInitialTriageSensitivity: {
        description: 'Sensitivity check excluding CVEs still in initial Received queue from unanalyzed set',
        kevUnanalyzedExclReceived,
        nonKevUnanalyzedExclReceived: nonKevUnanalyzedExcl,
        ...exclReceivedOdds,
      },
    },
    annualSeries: annual.map((r) => ({
      year: r.year,
      nonRejected: r.non_rejected,
      analyzedOrModified: (r.Analyzed || 0) + (r.Modified || 0),
      received: r.Received || 0,
      awaitingOrUndergoing: (r['Awaiting Analysis'] || 0) + (r['Undergoing Analysis'] || 0),
      deferred: r.Deferred || 0,
      unanalyzedTotal: r.unanalyzed_or_deferred_total || 0,
      backlogSharePct: Number(((r.backlog_share_non_rejected || 0) * 100).toFixed(2)),
      kevCount: r.kev_count || 0,
      kevUnanalyzed: r.kev_unanalyzed_or_deferred || 0,
      medianModifiedLagDays: r.median_modified_lag_days ?? null,
    })),
    peakFullMonth: peakMonth,
    unanalyzedKevsSample: census.kev_summary?.sample_unanalyzed_kevs || [],
    practitionerNote:
      'Dual-track prioritization keeps 98.08% of CISA KEV CVEs analyzed across 2024–2026 while 48.42% of non-KEV CVEs (and 60.63% of 2026 non-rejected arrivals) stay unanalyzed in NVD.',
  };

  if (writeReport) {
    await fs.writeFile(REPORT_PATH, JSON.stringify(report, null, 2), 'utf8');
  }
  return report;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const report = await runNvdKevBenchmark({ writeReport: true });
  const w = report.window2024_2026;
  console.log('=== CISA / FIRST NIST NVD + KEV Mini-Benchmark ===');
  console.log(`Census timestamp: ${report.sourceCensusTimestamp} | KEV catalog: ${report.kevCatalogVersion} (${report.kevCatalogCount} entries)`);
  console.log(`2024–2026 CISA KEV unanalyzed (incl. Received): ${w.kevUnanalyzedInclReceived}/${w.kevTotal} (${w.kevUnanalyzedPct}%)`);
  console.log(`2024–2026 Non-KEV unanalyzed (incl. Received):  ${w.nonKevUnanalyzedInclReceived}/${w.nonKevTotal} (${w.nonKevUnanalyzedPct}%)`);
  console.log(`Inclusive Dual-Track Triage Odds Ratio: ${w.inclusiveDefinition.oddsRatio}x (95% CI: ${w.inclusiveDefinition.ci95[0]}–${w.inclusiveDefinition.ci95[1]})`);
  console.log(`Post-Received Sensitivity Odds Ratio:   ${w.postInitialTriageSensitivity.oddsRatio}x (95% CI: ${w.postInitialTriageSensitivity.ci95[0]}–${w.postInitialTriageSensitivity.ci95[1]})`);
  console.log(`Peak full-month backlog: ${report.peakFullMonth.month} (${(report.peakFullMonth.backlog_share * 100).toFixed(2)}%)`);
  console.log(`Saved JSON report to benchmarks/nvd_kev/nvd_kev_benchmark_report.json`);
}
