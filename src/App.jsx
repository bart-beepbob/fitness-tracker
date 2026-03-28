import React, { useEffect, useState } from "react";

const AUTOSAVE_KEY = "fitness_tracker_active_workout_v1";

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f1f5f9",
    padding: 12,
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
  },
  container: {
    maxWidth: 860,
    margin: "0 auto",
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    boxShadow: "0 1px 4px rgba(15, 23, 42, 0.04)",
  },
  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 800,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    color: "#475569",
    lineHeight: 1.4,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 17,
    fontWeight: 800,
  },
  label: {
    display: "block",
    fontSize: 12,
    fontWeight: 700,
    color: "#475569",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #cbd5e1",
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    background: "#fff",
    color: "#0f172a",
    caretColor: "#0f172a",
    resize: "vertical",
  },
  buttonPrimary: {
    border: "none",
    borderRadius: 10,
    padding: "11px 14px",
    background: "#0f172a",
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
  },
  buttonSecondary: {
    border: "1px solid #cbd5e1",
    borderRadius: 10,
    padding: "11px 14px",
    background: "#fff",
    color: "#0f172a",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
  },
  badge: {
    display: "inline-block",
    padding: "4px 8px",
    background: "#e2e8f0",
    color: "#334155",
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 700,
  },
  exerciseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    flexWrap: "wrap",
  },
  exerciseName: {
    margin: 0,
    fontSize: 17,
    fontWeight: 800,
  },
  exerciseMeta: {
    marginTop: 4,
    fontSize: 13,
    color: "#475569",
    lineHeight: 1.3,
  },
  tableWrap: {
    marginTop: 12,
    overflowX: "auto",
  },
  tableInner: {
    minWidth: 330,
  },
  headerRow: {
    display: "grid",
    gridTemplateColumns: "52px 86px 86px 86px",
    gap: 8,
    paddingBottom: 6,
  },
  dataRow: {
    display: "grid",
    gridTemplateColumns: "52px 86px 86px 86px",
    gap: 8,
    alignItems: "center",
    padding: "8px 0",
    borderTop: "1px solid #e2e8f0",
  },
  headCell: {
    fontSize: 11,
    fontWeight: 800,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  setLabel: {
    fontSize: 14,
    fontWeight: 700,
  },
  cellInput: {
    width: "100%",
    boxSizing: "border-box",
    height: 36,
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "6px 8px",
    fontSize: 14,
    textAlign: "center",
    background: "#fff",
    color: "#0f172a",
    caretColor: "#0f172a",
  },
  notesArea: {
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #cbd5e1",
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    background: "#fff",
    color: "#0f172a",
    caretColor: "#0f172a",
    resize: "vertical",
    minHeight: 72,
  },
  buttonRow: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
};

function ScoreButton({ active, score, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: active ? "1px solid #0f172a" : "1px solid #cbd5e1",
        background: active ? "#0f172a" : "#fff",
        color: active ? "#fff" : "#0f172a",
        borderRadius: 8,
        minWidth: 36,
        height: 34,
        fontSize: 13,
        fontWeight: 700,
        cursor: "pointer",
      }}
    >
      {score}
    </button>
  );
}

function ExerciseCard({ exercise, performed, index, onSetChange, onNoteChange }) {
  return (
    <div style={styles.card}>
      <div style={styles.exerciseHeader}>
        <div>
          <h3 style={styles.exerciseName}>{exercise.name}</h3>
          <div style={styles.exerciseMeta}>
            {exercise.prescribed_sets} sets • {exercise.prescribed_rep_range} • RIR {exercise.prescribed_rir} • {exercise.prescribed_weight} kg
          </div>
        </div>
        <div style={styles.badge}>Exercise {index + 1}</div>
      </div>

      <div style={styles.tableWrap}>
        <div style={styles.tableInner}>
          <div style={styles.headerRow}>
            <div style={styles.headCell}>Set</div>
            <div style={styles.headCell}>Kg</div>
            <div style={styles.headCell}>Reps</div>
            <div style={styles.headCell}>RIR</div>
          </div>

          {performed.sets.map((set, setIndex) => (
            <div key={setIndex} style={styles.dataRow}>
              <div style={styles.setLabel}>#{setIndex + 1}</div>
              <input
                style={styles.cellInput}
                value={set.weight}
                inputMode="decimal"
                placeholder="kg"
                onChange={(e) => onSetChange(index, setIndex, "weight", e.target.value)}
              />
              <input
                style={styles.cellInput}
                value={set.reps}
                inputMode="numeric"
                placeholder="reps"
                onChange={(e) => onSetChange(index, setIndex, "reps", e.target.value)}
              />
              <input
                style={styles.cellInput}
                value={set.rir}
                inputMode="decimal"
                placeholder="rir"
                onChange={(e) => onSetChange(index, setIndex, "rir", e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <label style={styles.label}>Notitie bij oefening</label>
        <textarea
          style={styles.notesArea}
          value={performed.notes}
          placeholder="Bijvoorbeeld: techniek goed, laatste set zwaar"
          onChange={(e) => onNoteChange(index, e.target.value)}
        />
      </div>
    </div>
  );
}

export default function FitnessWorkoutTracker() {
  const [workout, setWorkout] = useState(null);
  const [importText, setImportText] = useState("");
  const [exportText, setExportText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTOSAVE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setWorkout(parsed);
      }
    } catch {
      // ignore invalid autosave
    }
  }, []);

  useEffect(() => {
    try {
      if (workout) {
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(workout));
      }
    } catch {
      // ignore storage errors
    }
  }, [workout]);

  function showMessage(text) {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 2200);
  }

  function importWorkout() {
    try {
      const parsed = JSON.parse(importText);
      if (!parsed.workout || !Array.isArray(parsed.exercises)) {
        throw new Error("Workout JSON mist verplichte velden");
      }

      const normalizedExercises = parsed.exercises.map((ex) => {
        const prescribedSets = Number(ex.prescribed_sets || 0);
        const prescribedWeight = ex.prescribed_weight ?? "";

        return {
          name: ex.name,
          prescribed_sets: prescribedSets,
          prescribed_rep_range: ex.prescribed_rep_range || "",
          prescribed_rir: ex.prescribed_rir ?? "",
          prescribed_weight: prescribedWeight,
          notes: ex.notes || "",
        };
      });

      const prepared = {
        workout: parsed.workout,
        exercises: normalizedExercises.map((ex) => ({
          name: ex.name,
          prescribed_sets: ex.prescribed_sets,
          prescribed_rep_range: ex.prescribed_rep_range,
          prescribed_rir: ex.prescribed_rir,
          prescribed_weight: ex.prescribed_weight,
        })),
        performed: normalizedExercises.map((ex) => ({
          name: ex.name,
          sets: Array.from({ length: ex.prescribed_sets }, () => ({
            weight: ex.prescribed_weight === "" ? "" : String(ex.prescribed_weight),
            reps: "",
            rir: "",
          })),
          notes: ex.notes,
        })),
        session_score: "",
        session_notes: "",
      };

      setWorkout(prepared);
      setImportText("");
      setExportText("");
      showMessage("Workout geïmporteerd");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Ongeldige JSON";
      alert(text);
    }
  }

  function updateSet(exerciseIndex, setIndex, field, value) {
    setWorkout((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      next.performed[exerciseIndex].sets[setIndex][field] = value;
      return next;
    });
  }

  function updateExerciseNote(exerciseIndex, value) {
    setWorkout((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      next.performed[exerciseIndex].notes = value;
      return next;
    });
  }

  function updateSession(field, value) {
    setWorkout((prev) => {
      if (!prev) return prev;
      return { ...prev, [field]: value };
    });
  }

  function exportWorkout() {
    if (!workout) return;

    const exportData = {
      date: new Date().toISOString().slice(0, 10),
      workout: workout.workout,
      session_score: workout.session_score,
      session_notes: workout.session_notes,
      exercises: workout.exercises.map((ex, i) => ({
        name: ex.name,
        prescribed: {
          sets: ex.prescribed_sets,
          rep_range: ex.prescribed_rep_range,
          rir: ex.prescribed_rir,
          weight: ex.prescribed_weight,
        },
        performed: workout.performed[i].sets.map((set) => ({
          weight: set.weight === "" ? "" : Number(set.weight),
          reps: set.reps === "" ? "" : Number(set.reps),
          rir: set.rir === "" ? "" : Number(set.rir),
        })),
        notes: workout.performed[i].notes,
      })),
    };

    setExportText(JSON.stringify(exportData, null, 2));
    showMessage("Workout export klaar");
  }

  function closeWorkout() {
    setWorkout(null);
    setExportText("");
    localStorage.removeItem(AUTOSAVE_KEY);
    showMessage("Workout afgerond en gewist");
  }

  async function copyExport() {
    if (!exportText) return;
    try {
      await navigator.clipboard.writeText(exportText);
      showMessage("Export gekopieerd");
    } catch {
      alert("Kopiëren lukte niet in deze browser");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.card}>
          <h1 style={styles.title}>Fitness App MVP</h1>
          <div style={styles.subtitle}>
            Importeer 1 voorgeschreven workout, vul je echte sets in en exporteer daarna 1 JSON bestand voor feedback in je fitness project.
          </div>
          {message ? <div style={{ marginTop: 10, ...styles.badge }}>{message}</div> : null}
          {workout ? <div style={{ marginTop: 8, ...styles.badge }}>Autosave actief</div> : null}
        </div>

        {!workout ? (
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Import workout</h2>
            <label style={styles.label}>Plak hier je voorgeschreven workout JSON</label>
            <textarea
              style={{ ...styles.textarea, minHeight: 260, fontFamily: "monospace" }}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='{
  "workout": "Upper",
  "exercises": []
}'
            />
            <div style={{ marginTop: 10 }}>
              <button style={styles.buttonPrimary} onClick={importWorkout}>
                Import workout
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={styles.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <div>
                  <h2 style={styles.sectionTitle}>{workout.workout}</h2>
                  <div style={styles.subtitle}>1 actieve workout geladen</div>
                </div>
                <div style={styles.badge}>{workout.exercises.length} oefeningen</div>
              </div>
            </div>

            {workout.exercises.map((exercise, index) => (
              <ExerciseCard
                key={`${exercise.name}-${index}`}
                exercise={exercise}
                performed={workout.performed[index]}
                index={index}
                onSetChange={updateSet}
                onNoteChange={updateExerciseNote}
              />
            ))}

            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Sessiebeoordeling</h3>
              <div style={{ marginTop: 10 }}>
                <label style={styles.label}>Geef de sessie een cijfer</label>
                <div style={styles.buttonRow}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                    <ScoreButton
                      key={score}
                      score={score}
                      active={String(workout.session_score) === String(score)}
                      onClick={() => updateSession("session_score", String(score))}
                    />
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <label style={styles.label}>Algemene sessienotitie</label>
                <textarea
                  style={{ ...styles.textarea, minHeight: 90 }}
                  value={workout.session_notes}
                  placeholder="Bijvoorbeeld: energiek, weinig focus, tijdsdruk"
                  onChange={(e) => updateSession("session_notes", e.target.value)}
                />
              </div>

              <div style={{ ...styles.buttonRow, marginTop: 12 }}>
                <button style={styles.buttonPrimary} onClick={exportWorkout}>
                  Maak export JSON
                </button>
                <button style={styles.buttonSecondary} onClick={copyExport}>
                  Kopieer export
                </button>
                <button style={styles.buttonSecondary} onClick={closeWorkout}>
                  Workout afronden en wissen
                </button>
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Export JSON</h3>
              <label style={styles.label}>Kopieer dit bestand terug naar je fitness project</label>
              <textarea
                style={{ ...styles.textarea, minHeight: 220, fontFamily: "monospace", fontSize: 13 }}
                value={exportText}
                readOnly
                placeholder="Na export verschijnt hier je JSON"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
