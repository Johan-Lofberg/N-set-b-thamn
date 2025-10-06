import { useState } from "react";
import { getSettings } from "../services/storage.js";
import { sendSms } from "../services/sms/client.js";

export default function ReminderForm() {
  const [to, setTo] = useState("+4670xxxxxxx");
  const [message, setMessage] = useState(
    "Påminnelse: Du har nattvakt i hamnen i morgon 21:00–06:00. // Näsets hamn"
  );
  const [status, setStatus] = useState("");

  async function onSend(e) {
    e.preventDefault();
    setStatus("Skickar…");
    const s = getSettings();
    try {
      const res = await sendSms({
        to,
        message,
        provider: s.provider,
        apiKey: s.apiKey,
      });
      setStatus("OK – " + res.status);
    } catch (err) {
      setStatus("Fel: " + err.message);
    }
  }

  return (
    <form onSubmit={onSend}>
      <label>
        Telefonnummer
        <br />
        <input value={to} onChange={(e) => setTo(e.target.value)} />
      </label>
      <br />
      <label>
        Meddelande
        <br />
        <input value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <br />
      <button>Skicka test</button>
      <span style={{ marginLeft: 12 }}>{status}</span>
    </form>
  );
}
