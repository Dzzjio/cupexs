"use client";

import { useState } from "react";
import { EXPERIENCE, type EventRole } from "@/data/site";

const ROLES: Record<EventRole, string> = { main: "Main organizer", local: "Local organizing committee" };

export function Experience() {
  const [role, setRole] = useState<EventRole | null>(null);
  return (
    <div>
      <div className="section-head">
        <h2 className="h2-small">Our International Experience</h2>
        <div className="legend">
          {(Object.keys(ROLES) as EventRole[]).map((r) => (
            <button key={r} type="button" aria-pressed={role === r} data-dim={role !== null && role !== r} onClick={() => setRole(role === r ? null : r)}>
              <span className={`node node-${r}`} aria-hidden="true" />{ROLES[r]}
            </button>
          ))}
        </div>
      </div>
      <div className="timeline">
        {EXPERIENCE.map(({ year, events }) => (
          <div key={year} className="timeline-year" style={{ flexGrow: events.length }}>
            <h3>{year}</h3>
            <ul>
              {events.map((e) => (
                <li key={e.name + e.city} data-dim={role !== null && role !== e.role}>
                  <span className={`node node-${e.role}`} aria-hidden="true" />
                  <strong>{e.name}</strong>
                  <span>{e.city}</span>
                  <span className="sr-only">{ROLES[e.role]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
