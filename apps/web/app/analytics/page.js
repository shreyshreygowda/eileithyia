import Link from "next/link";

export default function AnalyticsPage() {
  const summary = {
    activePatients: 64,
    highRisk: 11,
    avgMrs: 37.4,
    syncDropRate: 18.2
  };

  const modelRows = [
    { name: "Hemorrhage Subscore", weight: "0.38", signal: "Swelling slope", value: 42, trend: "+6.1%" },
    { name: "Hypertension Subscore", weight: "0.34", signal: "BP + HRV suppression", value: 35, trend: "+3.4%" },
    { name: "Desync Subscore", weight: "0.28", signal: "Uterine-cardiac lag", value: 51, trend: "+8.8%" },
    { name: "Final Maternal Risk Score", weight: "Fusion", signal: "Weighted aggregate", value: 43, trend: "+5.9%" }
  ];

  return (
    <main className="page page--wide">
      <nav className="topnav">
        <Link href="/">Overview</Link>
        <Link href="/analytics" className="active">
          Analytics
        </Link>
        <Link href="/triage">Triage</Link>
      </nav>

      <section className="card panel">
        <h2>Digital Planning Pipeline</h2>
        <ol className="planList">
          <li>Edge stream ingests uterine tension, swelling, and HRV channels every 5 minutes.</li>
          <li>Transformer compares live data against each patient baseline trajectory.</li>
          <li>Risk model computes separate sub-scores: hemorrhage, hypertensive, desync.</li>
          <li>Escalation policy routes cases to clinician queue by severity and trend velocity.</li>
        </ol>
      </section>

      <section className="grid four">
        <article className="card kpi">
          <span>Active Mothers</span>
          <strong>{summary.activePatients}</strong>
        </article>
        <article className="card kpi">
          <span>High-Risk Cases</span>
          <strong>{summary.highRisk}</strong>
        </article>
        <article className="card kpi">
          <span>Average MRS</span>
          <strong>{summary.avgMrs}</strong>
        </article>
        <article className="card kpi">
          <span>Sync Drop Rate (24h)</span>
          <strong>{summary.syncDropRate}%</strong>
        </article>
      </section>

      <section className="grid three">
        <article className="card panel">
          <h2>Hemorrhage Subscore</h2>
          <p className="caption">Weights swelling slope, contraction irregularity, and motion-filtered tension drift.</p>
        </article>
        <article className="card panel">
          <h2>Hypertension Subscore</h2>
          <p className="caption">Weights BP proxy + HRV suppression + uterine-cardiac decoupling intensity.</p>
        </article>
        <article className="card panel">
          <h2>Final Maternal Risk Score</h2>
          <p className="caption">Weighted fusion of all subscores with trend-based escalation confidence.</p>
        </article>
      </section>

      <section className="card">
        <h2>Model Contribution Table</h2>
        <table className="triage">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Model Weight</th>
              <th>Primary Signal</th>
              <th>Current Value</th>
              <th>24h Trend</th>
            </tr>
          </thead>
          <tbody>
            {modelRows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.weight}</td>
                <td>{row.signal}</td>
                <td>{row.value}</td>
                <td>{row.trend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
