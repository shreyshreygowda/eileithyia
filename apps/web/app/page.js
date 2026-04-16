"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const BASELINE = {
  hrv: 42,
  uterineTone: 58,
  swellingDelta: 1.2,
  systolicBP: 126
};

function riskScore(v) {
  const coupling = Math.abs(v.hrv - v.uterineTone);
  const hrvRisk = Math.max(0, 50 - v.hrv) * 0.8;
  const pressureRisk = Math.max(0, v.systolicBP - 135) * 1.2;
  const swellingRisk = Math.max(0, v.swellingDelta - 1.8) * 18;
  const desyncRisk = coupling * 0.75;
  return Math.min(100, Math.round(hrvRisk + pressureRisk + swellingRisk + desyncRisk));
}

function level(score) {
  if (score >= 75) return "Critical";
  if (score >= 45) return "High";
  if (score >= 25) return "Moderate";
  return "Stable";
}

function makeWave(phase = 0, amplitude = 18, offset = 32, step = 10, width = 260) {
  const points = [];
  for (let x = 0; x <= width; x += step) {
    const y = offset + Math.sin((x + phase) / 18) * amplitude + Math.sin((x + phase) / 9) * 3;
    points.push(`${x},${y.toFixed(1)}`);
  }
  return points.join(" ");
}

export default function DoctorDashboard() {
  const [vitals, setVitals] = useState(BASELINE);
  const score = useMemo(() => riskScore(vitals), [vitals]);
  const severity = level(score);
  const syncBaseline = useMemo(() => makeWave(0, 8, 34), []);
  const syncLive = useMemo(
    () => makeWave(14 + vitals.uterineTone - vitals.hrv, 10 + Math.abs(vitals.uterineTone - vitals.hrv) / 3, 34),
    [vitals.uterineTone, vitals.hrv]
  );
  const swellingTrend = useMemo(() => {
    const values = [1.0, 1.1, 1.0, 1.2, 1.3, vitals.swellingDelta];
    return values.map((v, i) => `${i * 52},${110 - v * 48}`).join(" ");
  }, [vitals.swellingDelta]);
  const bpTrend = useMemo(() => {
    const values = [122, 124, 126, 125, 127, vitals.systolicBP];
    return values.map((v, i) => `${i * 52},${160 - v}`).join(" ");
  }, [vitals.systolicBP]);
  const riskTrend = useMemo(() => [20, 24, 27, 34, 39, score].map((v, i) => `${i * 52},${110 - v}`).join(" "), [score]);

  const nudge = (field, amount) =>
    setVitals((prev) => ({ ...prev, [field]: Math.max(0, +(prev[field] + amount).toFixed(1)) }));

  return (
    <main className="page">
      <nav className="topnav">
        <Link href="/" className="active">
          Overview
        </Link>
        <Link href="/analytics">Analytics</Link>
        <Link href="/triage">Triage</Link>
      </nav>
      <header className="hero">
        <img className="logo" src="/api/logo" alt="Eileithyia logo" />
        <div>
          <h1>Eileithyia Clinician Console</h1>
          <p>Maternal-Link Band: pre-eclampsia and PPH predictive monitoring.</p>
        </div>
      </header>

      <section className="grid wide">
        <article className="card score">
          <h2>Maternal Risk Score (MRS)</h2>
          <div className={`scoreValue ${severity.toLowerCase()}`}>{score}</div>
          <p className="severity">{severity} Priority</p>
          {score >= 45 ? (
            <p className="alert">Actionable result: desynchronization spike detected. Contact patient now.</p>
          ) : (
            <p className="ok">Actionable result: monitoring normal, continue passive follow-up.</p>
          )}
        </article>

        <article className="card">
          <h2>Signal Channels</h2>
          <ul>
            <li>Maternal ECG / HRV: {vitals.hrv} ms</li>
            <li>Uterine tension signal: {vitals.uterineTone}</li>
            <li>Abdominal girth signal: {vitals.swellingDelta}%</li>
            <li>BP stress proxy: {vitals.systolicBP} mmHg</li>
          </ul>
        </article>
      </section>

      <section className="grid three">
        <article className="card panel">
          <h2>Uterine-Cardiac Sync</h2>
          <svg viewBox="0 0 260 72" className="chart">
            <polyline points={syncBaseline} className="lineBase" />
            <polyline points={syncLive} className="lineRisk" />
          </svg>
          <p className="caption">Affected by: Autonomic Stress + Tone Spike controls.</p>
        </article>
        <article className="card panel">
          <h2>Swelling / Bleed Proxy</h2>
          <svg viewBox="0 0 280 110" className="chart">
            <polyline points={swellingTrend} className="lineRisk" />
            <line x1="0" y1="42" x2="280" y2="42" className="threshold" />
          </svg>
          <p className="caption">Affected by: Internal Bleed Proxy control only.</p>
        </article>
        <article className="card panel">
          <h2>Hypertensive Trajectory</h2>
          <svg viewBox="0 0 280 110" className="chart">
            <polyline points={bpTrend} className="lineRisk" />
            <line x1="0" y1="25" x2="280" y2="25" className="threshold" />
          </svg>
          <p className="caption">Affected by: Hypertensive Event control only.</p>
        </article>
      </section>

      <section className="card panel">
        <h2>MRS Trend Timeline</h2>
        <svg viewBox="0 0 280 110" className="chart">
          <polyline points={riskTrend} className="lineRisk" />
          <line x1="0" y1="55" x2="280" y2="55" className="threshold" />
        </svg>
      </section>

      <section className="card controls">
        <h2>Scenario Simulator</h2>
        <div className="buttons">
          <button onClick={() => nudge("hrv", -6)}>Autonomic Stress</button>
          <button onClick={() => nudge("uterineTone", +7)}>Tone Spike</button>
          <button onClick={() => nudge("swellingDelta", +0.4)}>Internal Bleed Proxy</button>
          <button onClick={() => nudge("systolicBP", +9)}>Hypertensive Event</button>
          <button className="reset" onClick={() => setVitals(BASELINE)}>
            Reset Baseline
          </button>
        </div>
      </section>
    </main>
  );
}
