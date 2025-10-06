import RosterTable from "../components/RosterTable.jsx";
import ReminderForm from "../components/ReminderForm.jsx";

export default function Dashboard() {
  return (
    <div className="grid" style={{ display: "grid", gap: 16 }}>
      <section className="card">
        <h2>Kommande nattvakter</h2>
        <RosterTable />
      </section>
      <section className="card">
        <h2>Skicka test‑SMS</h2>
        <ReminderForm />
      </section>
    </div>
  );
}
