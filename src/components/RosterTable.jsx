import { useEffect, useState } from "react";
import { getRoster, saveRoster } from "../services/storage.js";

const seed = [
  {
    id: "1",
    date: "2025-10-20",
    memberId: "a1",
    name: "Anna Andersson",
    phone: "+46701234567",
  },
  {
    id: "2",
    date: "2025-10-21",
    memberId: "b2",
    name: "Björn Berg",
    phone: "+46707654321",
  },
];

export default function RosterTable() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    const r = getRoster();
    if (r.length === 0) {
      saveRoster(seed);
      setRows(seed);
    } else setRows(r);
  }, []);
  return (
    <table style={{ width: "100%" }}>
      <thead>
        <tr>
          <th>Datum</th>
          <th>Namn</th>
          <th>Telefon</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{r.date}</td>
            <td>{r.name}</td>
            <td>{r.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
