import { getSettings, saveSettings } from "../services/storage.js";
import { useState, useEffect } from "react";

export default function Settings() {
  const [s, setS] = useState({
    senderName: "Hamnvakt",
    provider: "mock",
    apiKey: "",
  });
  useEffect(() => {
    setS((prev) => ({ ...prev, ...getSettings() }));
  }, []);
  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault();
        saveSettings(s);
      }}
    >
      <h2>Inställningar</h2>
      <label>
        Avsändarnamn
        <br />
        <input
          value={s.senderName}
          onChange={(e) => setS({ ...s, senderName: e.target.value })}
        />
      </label>
      <br />
      <label>
        Leverantör
        <br />
        <select
          value={s.provider}
          onChange={(e) => setS({ ...s, provider: e.target.value })}
        >
          <option value="mock">Mock (lokal)</option>
          <option value="twilio
          ">Twilio</option>
          <option value="messagebird">MessageBird</option>
        </select>
      </label>
      <br />
      <label>
        API‑nyckel (för riktig drift)
        <br />
        <input
          value={s.apiKey}
          onChange={(e) => setS({ ...s, apiKey: e.target.value })}
        />
      </label>
      <br />
      <button>Spara</button>
    </form>
  );
}
