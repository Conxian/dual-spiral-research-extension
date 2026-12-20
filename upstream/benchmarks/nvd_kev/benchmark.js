const kpiGrid = document.querySelector("#bench-kpi-grid");
const annualBody = document.querySelector("#bench-annual-body");
const kevBody = document.querySelector("#bench-kev-body");
const noteEl = document.querySelector("#bench-meta-note");
const exportBtn = document.querySelector("#bench-export-btn");

let latestReport = null;

function createCell(text, cls = "") {
  const td = document.createElement("td");
  if (cls) td.className = cls;
  td.textContent = text;
  return td;
}

async function renderBenchmark(report) {
  latestReport = report;
  const w = report.window2024_2026;
  const feedDay = report.nvd2026FeedTimestamp ? report.nvd2026FeedTimestamp.slice(0, 10) : "2026-12-10";
  let liveSuffix = "";
  try {
    const recRes = await fetch("/api/reconcile-live");
    if (recRes.ok) {
      const rec = await recRes.json();
      const nvdLive = rec?.feeds?.nist_nvd_2026?.live;
      const kevLive = rec?.feeds?.cisa_kev?.live;
      if (nvdLive && kevLive) {
        liveSuffix = ` | Live ${nvdLive.feed_timestamp.slice(0, 10)} delta: ${nvdLive.non_rejected.toLocaleString()} CVEs (${nvdLive.backlog_share_pct}% backlog, KEV 2026 unanalyzed ${nvdLive.kev_2026_unanalyzed}/${nvdLive.kev_2026_matched} = ${nvdLive.kev_2026_unanalyzed_pct}%, KEV v${kevLive.catalog_version}: ${kevLive.catalog_count}) — frozen Dec 17 baseline preserved read-only.`;
      }
    }
  } catch {
    // Offline/static fallback cleanly ignored
  }
  noteEl.textContent = `Frozen Baseline: 2026-12-17 (NVD feed ts ${feedDay}) · CISA KEV: ${report.kevCatalogVersion} (${report.kevCatalogCount} entries) · Peak month: ${report.peakFullMonth.month} (${(report.peakFullMonth.backlog_share * 100).toFixed(2)}% unanalyzed)${liveSuffix}`;

  const kpis = [
    {
      label: "Dual-track odds ratio (inclusive)",
      val: `${w.inclusiveDefinition.oddsRatio}×`,
      sub: `95% CI: ${w.inclusiveDefinition.ci95[0]}–${w.inclusiveDefinition.ci95[1]}× (incl. Received)`
    },
    {
      label: "Post-Received sensitivity OR",
      val: `${w.postInitialTriageSensitivity.oddsRatio}×`,
      sub: `Excl. initial Received queue (${w.postInitialTriageSensitivity.kevUnanalyzedExclReceived} KEVs)`
    },
    {
      label: "2024–26 CISA KEV unanalyzed",
      val: `${w.kevUnanalyzedPct}%`,
      sub: `${w.kevUnanalyzedInclReceived} of ${w.kevTotal} matched KEV CVEs`
    },
    {
      label: "2024–26 Non-KEV unanalyzed",
      val: `${w.nonKevUnanalyzedPct}%`,
      sub: `${w.nonKevUnanalyzedInclReceived.toLocaleString()} of ${w.nonKevTotal.toLocaleString()} non-KEV CVEs`
    }
  ];

  const kpiCards = kpis.map((item) => {
    const box = document.createElement("div");
    box.className = "engine-kpi-cell";
    const span = document.createElement("span");
    span.textContent = item.label;
    const strong = document.createElement("strong");
    strong.className = "tabular-num";
    strong.textContent = item.val;
    const sub = document.createElement("span");
    sub.textContent = item.sub;
    box.append(span, strong, sub);
    return box;
  });
  kpiGrid.replaceChildren(...kpiCards);

  const annualRows = (report.annualSeries || []).map((row) => {
    const tr = document.createElement("tr");
    tr.append(
      createCell(String(row.year), "tabular-num"),
      createCell(row.nonRejected.toLocaleString(), "tabular-num"),
      createCell(row.analyzedOrModified.toLocaleString(), "tabular-num"),
      createCell(row.received.toLocaleString(), "tabular-num"),
      createCell(row.awaitingOrUndergoing.toLocaleString(), "tabular-num"),
      createCell(row.deferred.toLocaleString(), "tabular-num"),
      createCell(`${row.backlogSharePct.toFixed(2)}%`, "tabular-num"),
      createCell(`${row.kevUnanalyzed} / ${row.kevCount}`, "tabular-num")
    );
    return tr;
  });
  annualBody.replaceChildren(...annualRows);

  const kevRows = (report.unanalyzedKevsSample || []).map((item) => {
    const tr = document.createElement("tr");
    tr.append(
      createCell(item.id, "tabular-num"),
      createCell(String(item.published || "").slice(0, 10), "tabular-num"),
      createCell(item.vulnStatus)
    );
    return tr;
  });
  kevBody.replaceChildren(...kevRows);
}

async function init() {
  try {
    const res = await fetch("/api/benchmarks/nvd-kev");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    await renderBenchmark(data);
  } catch (err) {
    noteEl.textContent = `Could not load benchmark report: ${err.message}`;
  }
}

if (exportBtn) {
  exportBtn.addEventListener("click", () => {
    if (!latestReport) return;
    const blob = new Blob([JSON.stringify(latestReport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nvd_kev_benchmark_report.json";
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

init();
