"use client";

import { useMemo, useState } from "react";
import {
  parentPlans,
  type Medication,
  type ParentPlan,
  type PhasePlan,
} from "@/data/medication-plan";

type ScheduleItem = {
  time: string;
  minutes: number;
  medicationName: string;
  dosage: string;
};

type ChangeBadge = {
  label: string;
  tone: "base" | "new" | "changed";
};

const badgeCopy = {
  base: "Dauerplan",
  new: "Neu in dieser Phase",
  changed: "Anders als im Alltag",
} as const;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return Number.MAX_SAFE_INTEGER;
  }

  return hours * 60 + minutes;
}

function getBasePhase(plan: ParentPlan): PhasePlan {
  return plan.phases.find((phase) => phase.isBase) ?? plan.phases[0];
}

function buildSchedule(phase: PhasePlan): ScheduleItem[] {
  return phase.medications
    .flatMap((medication) =>
      medication.schedule.map((time) => ({
        time,
        minutes: toMinutes(time),
        medicationName: medication.name,
        dosage: medication.dosage,
      })),
    )
    .sort((left, right) => left.minutes - right.minutes);
}

function getMedicationBadge(
  medication: Medication,
  activePhase: PhasePlan,
  basePhase: PhasePlan,
): ChangeBadge {
  if (activePhase.id === basePhase.id) {
    return { label: badgeCopy.base, tone: "base" };
  }

  const baseMedication = basePhase.medications.find(
    (entry) => entry.name === medication.name,
  );

  if (!baseMedication || medication.status === "new") {
    return { label: badgeCopy.new, tone: "new" };
  }

  const scheduleChanged =
    [...baseMedication.schedule].sort().join("|") !==
    [...medication.schedule].sort().join("|");

  if (
    baseMedication.dosage !== medication.dosage ||
    baseMedication.mealHint !== medication.mealHint ||
    scheduleChanged ||
    medication.status === "adjusted"
  ) {
    return { label: badgeCopy.changed, tone: "changed" };
  }

  return { label: badgeCopy.base, tone: "base" };
}

export default function MedicationDashboard() {
  const [selectedParentId, setSelectedParentId] = useState(parentPlans[0].id);
  const [selectedPhaseId, setSelectedPhaseId] = useState(
    parentPlans[0].phases[0].id,
  );

  const selectedParent =
    parentPlans.find((plan) => plan.id === selectedParentId) ?? parentPlans[0];

  const selectedPhase =
    selectedParent.phases.find((phase) => phase.id === selectedPhaseId) ??
    selectedParent.phases[0];

  const basePhase = getBasePhase(selectedParent);

  const schedule = useMemo(() => buildSchedule(selectedPhase), [selectedPhase]);

  const nextDose = useMemo(() => {
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    return (
      schedule.find((entry) => entry.minutes >= nowMinutes) ??
      schedule[0] ?? {
        time: "--:--",
        minutes: 0,
        medicationName: "Keine feste Einnahme geplant",
        dosage: "",
      }
    );
  }, [schedule]);

  const changedMedicationCount = selectedPhase.medications.filter((medication) => {
    const badge = getMedicationBadge(medication, selectedPhase, basePhase);
    return badge.tone !== "base";
  }).length;

  const phaseSpecificNotes = selectedPhase.medications.filter(
    (medication) => medication.note,
  );

  function handleParentChange(plan: ParentPlan) {
    setSelectedParentId(plan.id);
    setSelectedPhaseId(plan.phases[0].id);
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <div>
          <span className="eyebrow">MediPlaner fuer Eltern</span>
          <h1>Medikationen nach Person und Phase klar organisieren</h1>
          <p className="hero-copy">
            Behalte fuer Mutter und Vater im Blick, welcher Medikamentenplan im
            Alltag, waehrend eines Infekts oder nach einer Klinikphase gilt.
            Die Seite zeigt die naechste Einnahme, wichtige Hinweise und die
            Unterschiede zur Basisphase.
          </p>
        </div>

        <div className="hero-highlight">
          <p className="highlight-label">Naechste feste Einnahme</p>
          <strong>{nextDose.time}</strong>
          <span>
            {nextDose.medicationName}
            {nextDose.dosage ? ` - ${nextDose.dosage}` : ""}
          </span>
          <p className="small-note">
            Demo-Daten: Bitte immer mit dem originalen aerztlichen Plan
            abgleichen.
          </p>
        </div>
      </section>

      <section className="selector-block">
        <div className="section-heading">
          <div>
            <span className="section-kicker">1. Person auswaehlen</span>
            <h2>Elternprofile</h2>
          </div>
          <p>
            Jede Person besitzt ihren eigenen Basisplan und zusaetzliche
            Phasenplaene.
          </p>
        </div>

        <div className="parent-grid">
          {parentPlans.map((plan) => {
            const isActive = plan.id === selectedParent.id;

            return (
              <button
                key={plan.id}
                className={`parent-card ${isActive ? "active" : ""}`}
                onClick={() => handleParentChange(plan)}
                type="button"
              >
                <div className="parent-card__top">
                  <span>{plan.role}</span>
                  <span>{plan.age} Jahre</span>
                </div>
                <strong>{plan.name}</strong>
                <p>{plan.conditions.join(" · ")}</p>
                <span className="parent-card__meta">
                  Letztes Update: {plan.lastUpdated}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="selector-block selector-block--compact">
        <div className="section-heading">
          <div>
            <span className="section-kicker">2. Phase waehlen</span>
            <h2>{selectedParent.name}</h2>
          </div>
          <p>{selectedParent.note}</p>
        </div>

        <div className="phase-tabs">
          {selectedParent.phases.map((phase) => {
            const isActive = phase.id === selectedPhase.id;

            return (
              <button
                key={phase.id}
                className={`phase-tab ${isActive ? "active" : ""}`}
                onClick={() => setSelectedPhaseId(phase.id)}
                type="button"
              >
                <span>{phase.label}</span>
                <small>{phase.timeframe}</small>
              </button>
            );
          })}
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-main">
          <div className="stat-grid">
            <article className="stat-card">
              <span>Aktive Phase</span>
              <strong>{selectedPhase.label}</strong>
              <p>{selectedPhase.goal}</p>
            </article>
            <article className="stat-card">
              <span>Feste Einnahmezeiten</span>
              <strong>{schedule.length}</strong>
              <p>ueber den Tag verteilt</p>
            </article>
            <article className="stat-card">
              <span>Abweichungen zum Alltag</span>
              <strong>{changedMedicationCount}</strong>
              <p>gezielt pruefen, bevor die Box befuellt wird</p>
            </article>
          </div>

          <article className="content-card">
            <div className="card-header">
              <div>
                <span className="section-kicker">Tagesansicht</span>
                <h3>Heutiger Einnahmeplan</h3>
              </div>
              <p>{selectedPhase.summary}</p>
            </div>

            <div className="schedule-list">
              {schedule.map((entry) => (
                <div className="schedule-row" key={`${entry.time}-${entry.medicationName}`}>
                  <div className="schedule-row__time">{entry.time}</div>
                  <div>
                    <strong>{entry.medicationName}</strong>
                    <p>{entry.dosage}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="content-card">
            <div className="card-header">
              <div>
                <span className="section-kicker">Medikationen</span>
                <h3>Plan fuer diese Phase</h3>
              </div>
              <p>
                Jede Karte zeigt Einnahmezeit, Zweck und ob die Medikation vom
                normalen Alltag abweicht.
              </p>
            </div>

            <div className="medication-grid">
              {selectedPhase.medications.map((medication) => {
                const badge = getMedicationBadge(
                  medication,
                  selectedPhase,
                  basePhase,
                );

                return (
                  <article className="medication-card" key={medication.id}>
                    <div className="medication-card__header">
                      <div>
                        <strong>{medication.name}</strong>
                        <p>{medication.dosage}</p>
                      </div>
                      <span className={`badge badge--${badge.tone}`}>
                        {badge.label}
                      </span>
                    </div>

                    <dl className="medication-meta">
                      <div>
                        <dt>Einnahme</dt>
                        <dd>{medication.schedule.join(" · ")}</dd>
                      </div>
                      <div>
                        <dt>Zweck</dt>
                        <dd>{medication.purpose}</dd>
                      </div>
                      <div>
                        <dt>Hinweis</dt>
                        <dd>{medication.mealHint}</dd>
                      </div>
                    </dl>

                    {medication.note ? (
                      <p className="medication-note">{medication.note}</p>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </article>
        </div>

        <aside className="dashboard-side">
          <article className="content-card">
            <div className="card-header">
              <div>
                <span className="section-kicker">Wichtige Beobachtung</span>
                <h3>Warnzeichen & Routine</h3>
              </div>
            </div>

            <ul className="bullet-list">
              {selectedPhase.watchouts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="content-card">
            <div className="card-header">
              <div>
                <span className="section-kicker">Checkliste</span>
                <h3>Was heute vorbereitet sein sollte</h3>
              </div>
            </div>

            <ul className="check-list">
              {selectedPhase.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="content-card">
            <div className="card-header">
              <div>
                <span className="section-kicker">Merkhilfen</span>
                <h3>Besonders notieren</h3>
              </div>
            </div>

            <div className="tips-stack">
              {phaseSpecificNotes.map((medication) => (
                <div className="tip-card" key={medication.id}>
                  <strong>{medication.name}</strong>
                  <p>{medication.note}</p>
                </div>
              ))}
              {phaseSpecificNotes.length === 0 ? (
                <div className="tip-card">
                  <strong>Keine zusaetzlichen Hinweise</strong>
                  <p>
                    Fuer diese Phase ist vor allem die regelmaessige Einnahme des
                    Basisplans wichtig.
                  </p>
                </div>
              ) : null}
            </div>
          </article>

          <article className="content-card">
            <div className="card-header">
              <div>
                <span className="section-kicker">Kontakte</span>
                <h3>Planquelle</h3>
              </div>
            </div>

            <div className="contact-block">
              <strong>{selectedParent.doctor}</strong>
              <p>Letzter Planabgleich: {selectedParent.lastUpdated}</p>
              <p className="small-note">
                Diese Webansicht ist eine Organisationshilfe und ersetzt keine
                aerztliche Anordnung.
              </p>
            </div>
          </article>
        </aside>
      </section>
    </main>
  );
}
