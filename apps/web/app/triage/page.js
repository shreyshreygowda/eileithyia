"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const initialRows = [
  { id: "PT-1021", mrs: 67, status: "High", action: "Immediate tele-triage", notes: "Post-C section Day 2", resolved: false },
  { id: "PT-1047", mrs: 44, status: "Moderate", action: "Repeat vitals + band check", notes: "", resolved: false },
  { id: "PT-1062", mrs: 23, status: "Stable", action: "Routine follow-up", notes: "Improving trend", resolved: false },
  { id: "PT-1098", mrs: 14, status: "Stable", action: "Passive monitoring", notes: "", resolved: false }
];

export default function TriagePage() {
  const [rows, setRows] = useState(initialRows);
  const [newNote, setNewNote] = useState("");
  const openCases = useMemo(() => rows.filter((row) => !row.resolved).length, [rows]);

  const toggleResolved = (id) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, resolved: !row.resolved } : row)));
  };

  const updateNote = (id, note) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, notes: note } : row)));
  };

  const addGlobalNote = () => {
    if (!newNote.trim()) return;
    setRows((prev) =>
      prev.map((row) =>
        row.resolved ? row : { ...row, notes: row.notes ? `${row.notes}; ${newNote.trim()}` : newNote.trim() }
      )
    );
    setNewNote("");
  };

  const clearResolved = () => {
    setRows((prev) => prev.filter((row) => !row.resolved));
  };

  return (
    <main className="page page--wide">
      <nav className="topnav">
        <Link href="/">Overview</Link>
        <Link href="/analytics">Analytics</Link>
        <Link href="/triage" className="active">
          Triage
        </Link>
      </nav>

      <section className="card">
        <div className="triageHeader">
          <h2>Clinician Queue</h2>
          <p className="caption">{openCases} open cases</p>
        </div>
        <div className="triageActions">
          <input
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add note to all open cases..."
            className="noteInput"
          />
          <button onClick={addGlobalNote}>Add Global Note</button>
          <button className="reset" onClick={clearResolved}>
            Remove Resolved
          </button>
        </div>
        <table className="triage">
          <thead>
            <tr>
              <th>Patient</th>
              <th>MRS</th>
              <th>Status</th>
              <th>Next Action</th>
              <th>Notes</th>
              <th>Resolve</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className={r.resolved ? "resolvedRow" : ""}>
                <td>{r.id}</td>
                <td>{r.mrs}</td>
                <td>{r.status}</td>
                <td>{r.action}</td>
                <td>
                  <input
                    value={r.notes}
                    onChange={(e) => updateNote(r.id, e.target.value)}
                    placeholder="Add note..."
                    className="noteInput"
                  />
                </td>
                <td>
                  <label className="resolveToggle">
                    <input type="checkbox" checked={r.resolved} onChange={() => toggleResolved(r.id)} />
                    Done
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
