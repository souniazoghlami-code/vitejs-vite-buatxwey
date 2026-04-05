import React, { useEffect, useState } from "react";

const STORAGE_KEY = "girls-trip-stack-version-v1";

const defaultChecklist = [
  "Reisepass / Ausweis",
  "Handy + Ladegerät",
  "Powerbank",
  "Outfit für Tag",
  "Outfit für Abend",
  "1 Extra-Look",
  "3 Paar Schuhe: bequem / chic / Abend",
  "Schmuck passend zur Stadt",
  "Skincare light",
  "Make-up Basics",
  "Sonnenbrille",
  "Snacks",
];

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fff1f4 0%, #f7dce5 45%, #f7efe8 100%)",
    fontFamily: "Arial, sans-serif",
    color: "#2d1d22",
    padding: "24px",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  hero: {
    background: "rgba(255,255,255,0.88)",
    borderRadius: "26px",
    padding: "24px",
    marginBottom: "20px",
    boxShadow: "0 10px 30px rgba(122,68,87,0.12)",
  },
  badge: {
    display: "inline-block",
    background: "#b85f7d",
    color: "white",
    borderRadius: "999px",
    padding: "7px 12px",
    fontSize: "12px",
    fontWeight: 700,
    marginBottom: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "320px 1fr",
    gap: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.9)",
    borderRadius: "24px",
    padding: "20px",
    boxShadow: "0 10px 28px rgba(122,68,87,0.10)",
  },
  darkCard: {
    background: "linear-gradient(180deg, #44262f, #2c1a1f)",
    color: "white",
    borderRadius: "24px",
    padding: "20px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 14px",
    borderRadius: "14px",
    border: "1px solid #e5cfd6",
    marginBottom: "10px",
    fontSize: "14px",
  },
  inputDark: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 14px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.15)",
    marginBottom: "10px",
    fontSize: "14px",
    background: "rgba(255,255,255,0.08)",
    color: "white",
  },
  button: {
    width: "100%",
    border: "none",
    borderRadius: "14px",
    padding: "12px 16px",
    background: "linear-gradient(135deg, #d69ab0, #b85f7d)",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
  },
  softButton: {
    border: "none",
    borderRadius: "12px",
    padding: "8px 12px",
    background: "#f4dfe5",
    color: "#6b4250",
    fontWeight: 700,
    cursor: "pointer",
  },
  tripButton: {
    width: "100%",
    textAlign: "left",
    border: "1px solid #efdbe1",
    background: "white",
    borderRadius: "18px",
    padding: "14px",
    marginBottom: "10px",
    cursor: "pointer",
  },
  tripButtonActive: {
    width: "100%",
    textAlign: "left",
    border: "1px solid #b85f7d",
    background: "linear-gradient(135deg, #b85f7d, #d69ab0)",
    color: "white",
    borderRadius: "18px",
    padding: "14px",
    marginBottom: "10px",
    cursor: "pointer",
  },
  tabs: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "16px",
  },
  tab: {
    border: "1px solid #eedbe2",
    background: "white",
    color: "#6b4250",
    borderRadius: "999px",
    padding: "10px 14px",
    fontWeight: 700,
    cursor: "pointer",
  },
  tabActive: {
    border: "1px solid #b85f7d",
    background: "linear-gradient(135deg, #b85f7d, #d69ab0)",
    color: "white",
    borderRadius: "999px",
    padding: "10px 14px",
    fontWeight: 700,
    cursor: "pointer",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    padding: "12px",
    borderRadius: "14px",
    border: "1px solid #f0dde3",
    background: "white",
    marginBottom: "10px",
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "12px",
    marginBottom: "16px",
  },
  stat: {
    background: "linear-gradient(180deg, #fff7f9, #f8ebef)",
    borderRadius: "18px",
    padding: "14px",
    border: "1px solid #efdbe1",
  },
};

const uid = () => Math.random().toString(36).slice(2, 10);

export default function App() {
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [tripForm, setTripForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    type: "Girls Trip",
    budget: "",
  });
  const [customItem, setCustomItem] = useState("");
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "" });
  const [noteText, setNoteText] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      setTrips(saved.trips || []);
      setSelectedTripId(saved.selectedTripId || saved.trips?.[0]?.id || null);
    } catch {
      setTrips([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ trips, selectedTripId }));
  }, [trips, selectedTripId]);

  const selectedTrip = trips.find((trip) => trip.id === selectedTripId) || null;
  const spent = (selectedTrip?.expenses || []).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const budgetLeft = Number(selectedTrip?.budget || 0) - spent;
  const doneCount = selectedTrip ? selectedTrip.checklist.filter((item) => item.done).length : 0;

  function createTrip() {
    if (!tripForm.title || !tripForm.destination) return;
    const newTrip = {
      id: uid(),
      ...tripForm,
      budget: Number(tripForm.budget || 0),
      checklist: defaultChecklist.map((text) => ({ id: uid(), text, done: false })),
      expenses: [],
      notes: [],
    };
    const next = [newTrip, ...trips];
    setTrips(next);
    setSelectedTripId(newTrip.id);
    setTripForm({ title: "", destination: "", startDate: "", endDate: "", type: "Girls Trip", budget: "" });
    setActiveTab("overview");
  }

  function updateTrip(updater) {
    setTrips((prev) => prev.map((trip) => (trip.id === selectedTripId ? updater(trip) : trip)));
  }

  function deleteTrip(id) {
    const next = trips.filter((trip) => trip.id !== id);
    setTrips(next);
    if (selectedTripId === id) setSelectedTripId(next[0]?.id || null);
  }

  function toggleChecklist(id) {
    updateTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    }));
  }

  function addChecklistItem() {
    if (!customItem.trim()) return;
    updateTrip((trip) => ({
      ...trip,
      checklist: [...trip.checklist, { id: uid(), text: customItem.trim(), done: false }],
    }));
    setCustomItem("");
  }

  function removeChecklistItem(id) {
    updateTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.filter((item) => item.id !== id),
    }));
  }

  function addExpense() {
    if (!expenseForm.title || !expenseForm.amount) return;
    updateTrip((trip) => ({
      ...trip,
      expenses: [{ id: uid(), ...expenseForm, amount: Number(expenseForm.amount) }, ...trip.expenses],
    }));
    setExpenseForm({ title: "", amount: "" });
  }

  function removeExpense(id) {
    updateTrip((trip) => ({
      ...trip,
      expenses: trip.expenses.filter((item) => item.id !== id),
    }));
  }

  function addNote() {
    if (!noteText.trim()) return;
    updateTrip((trip) => ({
      ...trip,
      notes: [{ id: uid(), text: noteText.trim(), createdAt: new Date().toLocaleString("de-DE") }, ...trip.notes],
    }));
    setNoteText("");
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.hero}>
          <div style={styles.badge}>FRIENDS STACK VERSION</div>
          <h1 style={{ margin: 0, fontSize: 34 }}>Girls Trip Planner</h1>
          <p style={{ color: "#6f5960", lineHeight: 1.7, maxWidth: 780 }}>
            Eine einfache, hübsche Version für deine Freundinnen: Trip anlegen, Packliste abhaken, Budget im Blick behalten und kleine Notizen speichern.
          </p>
        </div>

        <div style={styles.grid}>
          <div>
            <div style={styles.darkCard}>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Neuen Trip anlegen</div>
              <input style={styles.inputDark} placeholder="Trip-Name" value={tripForm.title} onChange={(e) => setTripForm({ ...tripForm, title: e.target.value })} />
              <input style={styles.inputDark} placeholder="Destination" value={tripForm.destination} onChange={(e) => setTripForm({ ...tripForm, destination: e.target.value })} />
              <input style={styles.inputDark} type="date" value={tripForm.startDate} onChange={(e) => setTripForm({ ...tripForm, startDate: e.target.value })} />
              <input style={styles.inputDark} type="date" value={tripForm.endDate} onChange={(e) => setTripForm({ ...tripForm, endDate: e.target.value })} />
              <input style={styles.inputDark} type="number" placeholder="Budget in €" value={tripForm.budget} onChange={(e) => setTripForm({ ...tripForm, budget: e.target.value })} />
              <button style={styles.button} onClick={createTrip}>Trip speichern</button>
            </div>

            <div style={{ ...styles.card, marginTop: 20 }}>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Trips</div>
              {trips.length === 0 ? (
                <div>Noch kein Trip angelegt.</div>
              ) : (
                trips.map((trip) => (
                  <div key={trip.id}>
                    <button style={selectedTripId === trip.id ? styles.tripButtonActive : styles.tripButton} onClick={() => setSelectedTripId(trip.id)}>
                      <div style={{ fontWeight: 700 }}>{trip.title}</div>
                      <div style={{ fontSize: 13, opacity: 0.85 }}>{trip.destination}</div>
                      <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}>{trip.startDate || "ohne Datum"}{trip.endDate ? ` bis ${trip.endDate}` : ""}</div>
                    </button>
                    <button style={{ ...styles.softButton, marginBottom: 12 }} onClick={() => deleteTrip(trip.id)}>Löschen</button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            {!selectedTrip ? (
              <div style={styles.card}>
                <h2>Noch kein Trip ausgewählt</h2>
                <p>Lege links einen Trip an. Dann ist die Friends-Version direkt einsatzbereit.</p>
              </div>
            ) : (
              <>
                <div style={styles.tabs}>
                  {[
                    ["overview", "Übersicht"],
                    ["pack", "Packliste"],
                    ["budget", "Budget"],
                    ["notes", "Notizen"],
                  ].map(([key, label]) => (
                    <button key={key} style={activeTab === key ? styles.tabActive : styles.tab} onClick={() => setActiveTab(key)}>{label}</button>
                  ))}
                </div>

                {activeTab === "overview" && (
                  <div style={styles.card}>
                    <div style={styles.statGrid}>
                      <div style={styles.stat}><strong>Destination</strong><br />{selectedTrip.destination}</div>
                      <div style={styles.stat}><strong>Budget übrig</strong><br />{new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(budgetLeft)}</div>
                      <div style={styles.stat}><strong>Packstatus</strong><br />{doneCount}/{selectedTrip.checklist.length}</div>
                    </div>
                    <div style={{ color: "#6f5960" }}>Perfekt für einen einfachen Girls-Trip: leicht zu teilen, leicht zu nutzen, kein Overload.</div>
                  </div>
                )}

                {activeTab === "pack" && (
                  <div style={styles.card}>
                    <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Packliste</div>
                    <input style={styles.input} placeholder="Eigenen Punkt ergänzen" value={customItem} onChange={(e) => setCustomItem(e.target.value)} />
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addChecklistItem}>Hinzufügen</button>
                    {selectedTrip.checklist.map((item) => (
                      <div key={item.id} style={styles.item}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <input type="checkbox" checked={item.done} onChange={() => toggleChecklist(item.id)} />
                          <span style={{ textDecoration: item.done ? "line-through" : "none" }}>{item.text}</span>
                        </div>
                        <button style={styles.softButton} onClick={() => removeChecklistItem(item.id)}>X</button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "budget" && (
                  <div style={styles.card}>
                    <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Budget</div>
                    <input style={styles.input} placeholder="Ausgabe" value={expenseForm.title} onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })} />
                    <input style={styles.input} type="number" placeholder="Betrag" value={expenseForm.amount} onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })} />
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addExpense}>Speichern</button>
                    {(selectedTrip.expenses || []).map((item) => (
                      <div key={item.id} style={styles.item}>
                        <div>
                          <strong>{item.title}</strong>
                        </div>
                        <div>
                          <strong>{new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(item.amount)}</strong>{" "}
                          <button style={styles.softButton} onClick={() => removeExpense(item.id)}>X</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "notes" && (
                  <div style={styles.card}>
                    <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Notizen</div>
                    <textarea style={{ ...styles.input, minHeight: 120 }} placeholder="Adresse, Restaurant, Uhrzeit, kleiner Reminder ..." value={noteText} onChange={(e) => setNoteText(e.target.value)} />
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addNote}>Notiz speichern</button>
                    {(selectedTrip.notes || []).map((entry) => (
                      <div key={entry.id} style={styles.item}>
                        <div>
                          <div style={{ fontSize: 12, color: "#8f727b", marginBottom: 4 }}>{entry.createdAt}</div>
                          <div>{entry.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
